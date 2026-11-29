(() => {
  // Ajoute ?test ou #test à l'URL pour débloquer toutes les portes (pratique pour vérifier).
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test";
  const now = new Date();
  const isDecember = now.getMonth() === 11;
  const H = window.OPEN_HOUR ?? 8;
  // Avant l'heure d'ouverture, la porte du jour reste fermée
  const todayNum = isDecember ? now.getDate() - (now.getHours() < H ? 1 : 0) : 0;
  const unlocked = (d) => TEST || (isDecember && d <= todayNum);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  const gameKey = (d) => `advent-game-${d}`;
  const doneKey = (d) => `advent-done-${d}`;
  const opened = new Set();

  const HEART = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>';
  const REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';

  // Ordre mélangé, comme sur un vrai calendrier
  const order = [1, 15, 9, 22, 19, 3, 12, 6, 10, 24, 17, 4, 14, 7, 20, 11, 2, 18, 5, 23, 8, 13, 21, 16];
  const surprise = (d) => (window.SURPRISES || {})[d] || {};
  const hasGame = (d) => { const g = surprise(d).game; return !!(g && window.GAMES?.[g.type]); };

  function makeSlot(d, row, col) {
    const slot = document.createElement("div");
    slot.className = "slot";
    const b = document.createElement("button");
    b.className = `door ${(row + col) % 2 ? "is-green" : "is-red"}`;
    b.dataset.day = d;
    b.setAttribute("aria-label", `Porte ${d}`);
    b.innerHTML = `<span class="inside">${HEART}</span><span class="leaf"><span class="num">${d}</span></span>`;
    if (!unlocked(d)) { b.classList.add("locked"); b.setAttribute("aria-label", `Porte ${d}, pas encore ouverte`); }
    if (d === todayNum) b.classList.add("today");
    b.addEventListener("click", () => openDay(d, b));
    slot.appendChild(b);
    if (unlocked(d) && hasGame(d)) {
      const r = document.createElement("button");
      r.className = "door-replay";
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
    floor.className = "floor";
    order.slice(r * 4, r * 4 + 4).forEach((d, k) => floor.appendChild(makeSlot(d, r, k)));
    facade.appendChild(floor);
  }
  const hint = document.getElementById("hint");
  function updateHint() {
    const left = 24 - opened.size;
    if (opened.size) hint.textContent = left ? `Encore ${left} porte${left > 1 ? "s" : ""} à ouvrir` : "Toutes les portes sont ouvertes";
  }

  // La lettre du jour
  const modal = document.getElementById("modal");
  modal.querySelector(".close").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  function show(d, { caption, message = "", image, link, replay }) {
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
    modal.showModal();
  }
  const letter = (d, el) => () => {
    const s = surprise(d);
    show(d, { caption: s.title || `Jour ${d}`, message: s.message, image: s.image, link: s.link, replay: hasGame(d) ? () => replayGame(d, el) : null });
  };

  // Mini-jeux
  const game = document.getElementById("game");
  game.querySelector(".game-close").onclick = () => game.close();
  function openGame(d, cfg, onWin) {
    game.querySelector(".game-day").textContent = `${d} décembre`;
    game.querySelector(".game-title").textContent = cfg.name || "Jeu";
    const zone = game.querySelector(".game-zone");
    zone.className = "game-zone"; zone.dataset.type = cfg.type;
    game.showModal();
    window.GAMES[cfg.type](zone, cfg, () => { game.close(); onWin(); }, gameKey(d));
  }
  function playGame(d, el) {
    el.classList.add("open"); el.classList.remove("today"); lastDoor = el;
    opened.add(d); updateHint();
    setTimeout(() => openGame(d, surprise(d).game, () => { store.set(doneKey(d), "1"); letter(d, el)(); }), 750);
  }
  function replayGame(d, el) {
    store.del(gameKey(d)); store.del(doneKey(d));
    playGame(d, el);
  }

  // En revenant à la rue, la porte se referme
  let lastDoor = null;
  document.querySelectorAll("#modal, #game").forEach((dlg) => dlg.addEventListener("close", () => {
    setTimeout(() => {
      if (lastDoor && !document.querySelector("#modal[open], #game[open]")) { lastDoor.classList.remove("open"); lastDoor = null; }
    }, 50);
  }));

  function openDay(d, el) {
    if (!unlocked(d)) {
      const wait = isDecember ? d - todayNum : null;
      show(d, {
        caption: "Pas encore",
        message: wait ? `Encore ${wait} jour${wait > 1 ? "s" : ""} avant d'ouvrir cette porte.` : "Cette porte s'ouvrira en décembre.",
      });
      return;
    }
    if (hasGame(d) && !store.get(doneKey(d))) return playGame(d, el);
    el.classList.add("open"); el.classList.remove("today"); lastDoor = el;
    opened.add(d); updateHint();
    setTimeout(letter(d, el), 750);
  }

  // Neige
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  let flakes = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 7) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2.2 + .6, s: Math.random() * .6 + .3, w: Math.random() * 6.28,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(196,38,46,.22)";
    for (const f of flakes) {
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .3;
      if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize); resize();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) tick();
})();
