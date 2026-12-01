(() => {
  // #test dans l'URL, ou UNLOCK_ALL = true dans surprises.js : toutes les fenêtres sont ouvrables.
  const ADMIN = (() => { try { return localStorage.getItem("advent-admin") === "1"; } catch { return false; } })();
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test" || window.UNLOCK_ALL === true || ADMIN;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const now = new Date();
  const isDecember = now.getMonth() === 11;
  const H = window.OPEN_HOUR ?? 8;
  // Avant l'heure d'ouverture, la fenêtre du jour reste voilée
  const todayNum = isDecember ? now.getDate() - (now.getHours() < H ? 1 : 0) : 0;
  const unlocked = (d) => TEST || (isDecember && d <= todayNum);

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} },
  };
  // Remise à zéro de la progression quand RESET_VERSION change (surprises.js)
  try {
    const rv = String(window.RESET_VERSION || "");
    if (localStorage.getItem("advent-reset") !== rv) {
      Object.keys(localStorage).filter((k) => /^advent-(seen|done|game)-/.test(k)).forEach((k) => localStorage.removeItem(k));
      localStorage.setItem("advent-reset", rv);
    }
  } catch {}
  const gameKey = (d) => `advent-game-${d}`;
  const doneKey = (d) => `advent-done-${d}`;
  const seenKey = (d) => `advent-seen-${d}`;
  const surprise = (d) => (window.SURPRISES || {})[d] || {};
  const hasGame = (d) => { const g = surprise(d).game; return !!(g && window.GAMES?.[g.type]); };
  const REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
  const root = document.documentElement;
  // Bouton de déconnexion : oublie le code sur cet appareil (la progression est conservée). Deux appuis pour éviter un faux geste.
  const out = document.createElement("button");
  out.type = "button"; out.className = "logout"; out.setAttribute("aria-label", "Se déconnecter");
  out.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M15 8l4 4-4 4M19 12H9"/></svg><span>Se déconnecter ?</span>';
  let armed = 0;
  out.addEventListener("click", () => {
    if (!armed) { out.classList.add("armed"); armed = setTimeout(() => { armed = 0; out.classList.remove("armed"); }, 3500); return; }
    try { localStorage.removeItem("advent-unlocked"); localStorage.removeItem("advent-admin"); } catch {}
    location.reload();
  });
  document.body.appendChild(out);
  if (ADMIN) {
    const a = document.createElement("button");
    a.type = "button"; a.className = "admin-out"; a.title = "Quitter le mode admin"; a.setAttribute("aria-label", "Quitter le mode admin");
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>';
    a.addEventListener("click", () => { try { localStorage.removeItem("advent-admin"); } catch {} location.reload(); });
    document.body.appendChild(a);
  }

  // ---------- Le tintement (synthétisé, aucun fichier son) ----------
  let audio = null, soundOn = store.get("advent-sound") !== "off";
  const soundBtn = document.getElementById("sound");
  function syncSound() {
    soundBtn.setAttribute("aria-pressed", soundOn);
    soundBtn.setAttribute("aria-label", soundOn ? "Couper le tintement" : "Activer le tintement");
  }
  soundBtn.addEventListener("click", () => { soundOn = !soundOn; store.set("advent-sound", soundOn ? "on" : "off"); syncSound(); if (soundOn) chime(); });
  syncSound();
  function chime() {
    if (!soundOn) return;
    try {
      audio ||= new (window.AudioContext || window.webkitAudioContext)();
      const t0 = audio.currentTime + 0.02;
      [[1318.5, 0], [1975.5, 0.14], [2637, 0.14]].forEach(([f, dt], i) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + dt);
        g.gain.exponentialRampToValueAtTime(i === 2 ? 0.03 : 0.09, t0 + dt + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 1.6);
        o.connect(g).connect(audio.destination);
        o.start(t0 + dt); o.stop(t0 + dt + 1.7);
      });
    } catch {}
  }

  // La fenêtre ouverte grandit jusqu'à devenir la lettre ou la pièce du jeu (View Transitions).
  // shortcut: sans View Transitions (navigateurs anciens), on garde l'ouverture simple sans zoom.
  const canVT = !reduced && typeof document.startViewTransition === "function";
  const frameOf = (el) => el?.querySelector(".w-glass");
  function morph(from, to, update) {
    if (!canVT || !from || !to) return update();
    root.classList.add("vt");
    from.style.viewTransitionName = "zoom";
    const vt = document.startViewTransition(() => { from.style.viewTransitionName = ""; to.style.viewTransitionName = "zoom"; update(); });
    vt.finished.catch(() => {}).finally(() => { to.style.viewTransitionName = ""; root.classList.remove("vt"); });
  }

  // ---------- L'immeuble : 6 lucarnes + 3 étages de 6 fenêtres ----------
  const shop = document.getElementById("shop");
  shop.innerHTML = window.SHOP_SVG();
  const G = window.WIN_GRID;
  const treats = {};
  function makeWin(d) {
    const k = d - 1, fl = Math.floor(k / 6), col = k % 6, F = G.floors[fl];
    const x = G.x0 + G.pitch * col + F.dx, y = F.y;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "win";
    b.dataset.day = d;
    b.style.cssText = `left:${(x / 4).toFixed(3)}%;top:${(y / 6.4).toFixed(3)}%;width:${(F.w / 4).toFixed(3)}%;height:${(F.h / 6.4).toFixed(3)}%`;
    if (d === 24) b.classList.add("grand");
    b.setAttribute("aria-label", `Fenêtre du ${d} décembre`);
    b.innerHTML = `<span class="w-glass"><span class="w-room">${window.ROOM(d)}</span><i class="w-curtain l"></i><i class="w-curtain r"></i></span><i class="tag">${d}</i>`;
    if (!unlocked(d)) { b.classList.add("locked"); b.setAttribute("aria-label", `Fenêtre du ${d} décembre, pas encore ouverte`); }
    if (d === todayNum) b.classList.add("today");
    if (store.get(seenKey(d))) b.classList.add("seen");
    b.addEventListener("click", () => openDay(d, b));
    shop.appendChild(b);
    if (unlocked(d) && hasGame(d)) {
      const r = document.createElement("button");
      r.type = "button";
      r.className = "t-replay";
      r.dataset.replay = d;
      r.style.cssText = `left:${((x + F.w - 10) / 4).toFixed(3)}%;top:${((y - 9) / 6.4).toFixed(3)}%`;
      r.setAttribute("aria-label", `Rejouer le défi du ${d} décembre`);
      r.innerHTML = REPLAY;
      r.addEventListener("click", () => replayGame(d, b));
      shop.appendChild(r);
    }
    treats[d] = b;
  }
  for (let d = 1; d <= 24; d++) makeWin(d);

  const hint = document.getElementById("hint");
  function updateHint() {
    const seen = Object.keys(treats).filter((d) => store.get(seenKey(d))).length;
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

  function show(d, { caption, message = "", image, link, replay, scene }, el) {
    pending = Math.max(0, pending - 1);
    modal.querySelector(".stamp-day").textContent = d;
    const sc = modal.querySelector(".letter-scene");
    sc.querySelector("svg")?.remove();
    sc.hidden = !scene; if (scene) sc.insertAdjacentHTML("beforeend", scene);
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
    show(d, { caption: s.title || `Jour ${d}`, message: s.message, image: s.image, link: s.link, scene: window.ROOM(d), replay: hasGame(d) ? () => replayGame(d, el) : null }, el);
  };

  // ---------- Mini-jeux : on entre dans la boutique ----------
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
  // La fenêtre se soulève et tinte avant d'ouvrir la lettre ; déjà ouverte, on entre aussitôt.
  const openTime = (el) => (reduced ? 250 : el.classList.contains("seen") ? 300 : 1000);
  function openTreat(el) {
    const wait = openTime(el);
    chime();
    el.classList.add("open"); el.classList.remove("today");
    lastWin = el; pending++;
    return wait;
  }
  function playGame(d, el) {
    const wait = openTreat(el);
    setTimeout(() => openGame(d, surprise(d).game, () => { store.set(doneKey(d), "1"); letter(d, el)(); }, el), wait);
  }
  function replayGame(d, el) {
    store.del(gameKey(d)); store.del(doneKey(d));
    playGame(d, el);
  }

  // En revenant à la devanture, la fenêtre se repose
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
        message: wait ? `Encore ${wait} jour${wait > 1 ? "s" : ""} avant que cette fenêtre sorte de la vitrine.` : "Cette fenêtre sortira de la vitrine en décembre.",
      }, el);
      return;
    }
    if (hasGame(d) && !store.get(doneKey(d))) return playGame(d, el);
    const wait = openTreat(el);
    setTimeout(letter(d, el), wait);
  }

  // ---------- Neige : gros flocons doux ----------
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  let flakes = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 8) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2.6 + .8, s: Math.random() * .5 + .25, w: Math.random() * 6.28,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    for (const f of flakes) {
      f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .3;
      if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  addEventListener("resize", resize); resize();
  if (!reduced) tick();
})();
