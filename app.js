(() => {
  // Ajoute ?test ou #test à l'URL pour débloquer toutes les fenêtres (pratique pour vérifier).
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const now = new Date();
  const isDecember = now.getMonth() === 11;
  const H = window.OPEN_HOUR ?? 8;
  // Avant l'heure d'ouverture, la fenêtre du jour reste fermée
  const todayNum = isDecember ? now.getDate() - (now.getHours() < H ? 1 : 0) : 0;
  const unlocked = (d) => TEST || (isDecember && d <= todayNum);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  const gameKey = (d) => `advent-game-${d}`;
  const doneKey = (d) => `advent-done-${d}`;
  const seenKey = (d) => `advent-seen-${d}`;
  const S = window.SCENES, V = window.WINDOWS;
  const REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';

  // Ordre mélangé, comme sur un vrai calendrier
  const order = [1, 15, 9, 22, 19, 3, 12, 6, 10, 24, 17, 4, 14, 7, 20, 11, 2, 18, 5, 23, 8, 13, 21, 16];
  const surprise = (d) => (window.SURPRISES || {})[d] || {};
  const hasGame = (d) => { const g = surprise(d).game; return !!(g && window.GAMES?.[g.type]); };

  // Overdrive : la fenêtre ouverte grandit jusqu'à devenir la lettre ou la pièce du jeu (View Transitions).
  // shortcut: sans View Transitions (Firefox ancien), on garde l'ouverture simple sans zoom.
  const canVT = !reduced && typeof document.startViewTransition === "function";
  const root = document.documentElement;
  const frameOf = (el) => el?.querySelector(".win-frame");
  function morph(from, to, update) {
    if (!canVT || !from || !to) return update();
    root.classList.add("vt");
    from.style.viewTransitionName = "zoom";
    const vt = document.startViewTransition(() => { from.style.viewTransitionName = ""; to.style.viewTransitionName = "zoom"; update(); });
    vt.finished.catch(() => {}).finally(() => { to.style.viewTransitionName = ""; root.classList.remove("vt"); });
  }

  // ---------- Décor : scènes, toit, guirlande ----------
  document.querySelectorAll("[data-scene]").forEach((el) => { el.innerHTML = S[el.dataset.scene] || ""; });
  const dormers = ["cat", "candles", "couple", "cocoa", "tree"];
  document.getElementById("mansard").innerHTML = dormers.map((s) =>
    `<div class="dormer"><span class="hood"></span><div class="room">${S[s]}</div><i class="dm-sill"></i></div>`).join("");
  (function lights() {
    const svg = document.getElementById("roof-lights");
    let out = '<g fill="none" stroke="#14142a" stroke-width="1.4">';
    const segs = 3, w = 540 / segs;
    for (let i = 0; i < segs; i++) out += `<path d="M${i * w} 4Q${i * w + w / 2} 38 ${(i + 1) * w} 4"/>`;
    out += "</g>";
    let k = 0;
    for (let i = 0; i < segs; i++) for (let t = 0.07; t < 1; t += 0.11) {
      const x0 = i * w, x1 = x0 + w / 2, x2 = x0 + w, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = u * u * 4 + 2 * u * t * 38 + t * t * 4;
      out += `<circle class="b${k % 3}" style="animation-delay:${((k * 0.37) % 1.8).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3.4"/>`;
      k++;
    }
    svg.innerHTML = out;
  })();

  // ---------- Fenêtres ----------
  function makeSlot(d) {
    const v = V[d];
    const slot = document.createElement("div");
    slot.className = "slot";
    const b = document.createElement("button");
    b.className = `win v-${v.shape} d-${v.deco} off`;
    b.dataset.day = d;
    b.style.setProperty("--cur", v.cur);
    b.style.setProperty("--fd", `${((d * 0.43) % 3).toFixed(2)}s`);
    b.setAttribute("aria-label", `Fenêtre ${d}`);
    b.innerHTML = `<span class="win-frame"><span class="win-glass"><span class="room">${S[v.scene]}<i class="curtain cl"></i><i class="curtain cr"></i></span><i class="sash sl"></i><i class="sash sr"></i></span></span><span class="deco"></span><span class="badge">${d}</span>`;
    if (!unlocked(d)) { b.classList.add("locked"); b.setAttribute("aria-label", `Fenêtre ${d}, pas encore ouverte`); }
    if (d === todayNum) b.classList.add("today");
    if (store.get(seenKey(d))) b.classList.add("seen");
    b.addEventListener("click", () => openDay(d, b));
    slot.appendChild(b);
    if (unlocked(d) && hasGame(d)) {
      const r = document.createElement("button");
      r.className = "win-replay";
      r.dataset.replay = d;
      r.setAttribute("aria-label", `Rejouer le jeu du jour ${d}`);
      r.innerHTML = `${REPLAY}<span>Rejouer</span>`;
      r.addEventListener("click", () => replayGame(d, b));
      slot.appendChild(r);
    }
    return slot;
  }

  const facade = document.getElementById("facade");
  for (let r = 0; r < 6; r++) {
    const floor = document.createElement("div");
    floor.className = "floor" + (r % 2 === 1 ? " balcony" : "");
    order.slice(r * 4, r * 4 + 4).forEach((d) => floor.appendChild(makeSlot(d)));
    facade.appendChild(floor);
  }

  // Le moment fort : la rue s'allume, fenêtre après fenêtre, du bas vers le haut
  const wins = [...document.querySelectorAll(".win")].reverse();
  wins.forEach((w, i) => (reduced ? w.classList.remove("off") : setTimeout(() => w.classList.remove("off"), 350 + i * 70)));

  const hint = document.getElementById("hint");
  function updateHint() {
    const seen = order.filter((d) => store.get(seenKey(d))).length;
    if (seen) hint.textContent = seen === 24 ? "Toutes les fenêtres sont ouvertes" : `Encore ${24 - seen} fenêtre${24 - seen > 1 ? "s" : ""} à ouvrir`;
  }
  updateHint();

  // ---------- La lettre du jour ----------
  const modal = document.getElementById("modal");
  const game = document.getElementById("game");
  const panelOf = (dlg) => (dlg === game ? game : modal.querySelector(".letter"));
  const closeDlg = (dlg) => morph(panelOf(dlg), frameOf(dlg._win), () => dlg.close());
  modal.querySelector(".close").onclick = () => closeDlg(modal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeDlg(modal); });
  [modal, game].forEach((dlg) => dlg.addEventListener("cancel", (e) => { e.preventDefault(); closeDlg(dlg); }));

  function show(d, { caption, message = "", image, link, replay }, el) {
    pending = Math.max(0, pending - 1);
    modal.querySelector(".stamp-day").textContent = d;
    const fig = modal.querySelector(".letter-photo");
    fig.hidden = !image;
    if (image) fig.querySelector("img").src = image;
    modal.querySelector(".caption").textContent = caption;
    modal.querySelector(".day-label").textContent = `${d} décembre`;
    modal.querySelector(".msg").textContent = message;
    const a = modal.querySelector(".link");
    a.hidden = !link; if (link) a.href = link;
    const rp = modal.querySelector(".replay");
    rp.hidden = !replay; rp.onclick = replay ? () => { modal.close(); replay(); } : null;
    modal._win = el;
    morph(frameOf(el), panelOf(modal), () => modal.showModal());
  }
  const letter = (d, el) => () => {
    const s = surprise(d);
    store.set(seenKey(d), "1"); el.classList.add("seen"); updateHint();
    show(d, { caption: s.title || `Jour ${d}`, message: s.message, image: s.image, link: s.link, replay: hasGame(d) ? () => replayGame(d, el) : null }, el);
  };

  // ---------- Mini-jeux ----------
  game.querySelector(".game-close").onclick = () => closeDlg(game);
  function openGame(d, cfg, onWin, el) {
    pending = Math.max(0, pending - 1);
    game.querySelector(".game-day").textContent = `${d} décembre`;
    game.querySelector(".game-title").textContent = cfg.name || "Jeu";
    const zone = game.querySelector(".game-zone");
    zone.className = "game-zone"; zone.dataset.type = cfg.type;
    game._win = el;
    morph(frameOf(el), game, () => {
      game.showModal();
      game.scrollTop = 0;
      window.GAMES[cfg.type](zone, cfg, () => { game.close(); onWin(); }, gameKey(d));
    });
  }
  function playGame(d, el) {
    el.classList.add("open"); el.classList.remove("today"); lastWin = el; pending++;
    setTimeout(() => openGame(d, surprise(d).game, () => { store.set(doneKey(d), "1"); letter(d, el)(); }, el), 800);
  }
  function replayGame(d, el) {
    store.del(gameKey(d)); store.del(doneKey(d));
    playGame(d, el);
  }

  // En revenant à la rue, la fenêtre se referme
  let lastWin = null, pending = 0;
  document.querySelectorAll("#modal, #game").forEach((dlg) => dlg.addEventListener("close", () => {
    setTimeout(() => {
      if (lastWin && !pending && !document.querySelector("#modal[open], #game[open]")) { lastWin.classList.remove("open"); lastWin = null; }
    }, 50);
  }));

  function openDay(d, el) {
    if (!unlocked(d)) {
      el.classList.remove("nope"); void el.offsetWidth; el.classList.add("nope");
      const wait = isDecember ? d - todayNum : null;
      show(d, {
        caption: "Pas encore",
        message: wait ? `Encore ${wait} jour${wait > 1 ? "s" : ""} avant d'ouvrir cette fenêtre.` : "Cette fenêtre s'ouvrira en décembre.",
      });
      return;
    }
    if (hasGame(d) && !store.get(doneKey(d))) return playGame(d, el);
    el.classList.add("open"); el.classList.remove("today"); lastWin = el; pending++;
    setTimeout(letter(d, el), 800);
  }

  // ---------- Neige ----------
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  let flakes = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 6) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2.2 + .6, s: Math.random() * .7 + .3, w: Math.random() * 6.28,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (const f of flakes) {
      f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .35;
      if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize); resize();
  if (!reduced) tick();
})();
