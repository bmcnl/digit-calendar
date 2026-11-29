(() => {
  // Ajoute ?test ou #test à l'URL pour débloquer toutes les fenêtres (pratique pour vérifier).
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test" || window.UNLOCK_ALL === true;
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
  const surprise = (d) => (window.SURPRISES || {})[d] || {};
  const hasGame = (d) => { const g = surprise(d).game; return !!(g && window.GAMES?.[g.type]); };
  const REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
  const root = document.documentElement;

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

  // ---------- La façade : des toits (le 1er) jusqu'à la vitrine du rez-de-chaussée (le 24) ----------
  const FLOORS = [
    { cls: "roof-row", days: [1, 2, 3] },
    { cls: "f5 balcony", days: [4, 5, 6, 7] },
    { cls: "f4", days: [8, 9, 10, 11] },
    { cls: "f3", days: [12, 13, 14, 15] },
    { cls: "f2 balcony", days: [16, 17, 18, 19] },
    { cls: "f1", days: [20, 21, 22, 23] },
  ];
  const wins = {};

  function makeSlot(d) {
    const slot = document.createElement("div");
    slot.className = "slot";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "win";
    b.dataset.day = d;
    b.setAttribute("aria-label", `Fenêtre du ${d} décembre`);
    b.innerHTML = `<span class="w-frame"><span class="w-glass"><span class="w-room">${window.SCENE_OF(d)}<i class="w-dark"></i><i class="w-lamp"></i></span><i class="w-fog"></i><i class="w-bars"></i><i class="w-shutter l"></i><i class="w-shutter r"></i></span></span>`;
    if (!unlocked(d)) { b.classList.add("locked"); b.setAttribute("aria-label", `Fenêtre du ${d} décembre, pas encore ouverte`); }
    if (d === todayNum) b.classList.add("today", "lit");
    if (store.get(seenKey(d))) b.classList.add("seen", "lit", "open");
    b.addEventListener("click", () => openDay(d, b));
    slot.appendChild(b);
    const plaque = document.createElement("span");
    plaque.className = "plaque";
    plaque.textContent = d;
    slot.appendChild(plaque);
    if (unlocked(d) && hasGame(d)) {
      const r = document.createElement("button");
      r.type = "button";
      r.className = "w-replay";
      r.dataset.replay = d;
      r.setAttribute("aria-label", `Rejouer le défi du ${d} décembre`);
      r.innerHTML = `${REPLAY}<span>Rejouer</span>`;
      r.addEventListener("click", () => replayGame(d, b));
      slot.appendChild(r);
    }
    wins[d] = b;
    return slot;
  }

  const building = document.getElementById("building");
  building.innerHTML = `<div class="roof"><div class="chimneys"><i></i><i></i><i></i></div><div class="mansard"></div></div><div class="cornice"></div>`;
  const mansard = building.querySelector(".mansard");
  FLOORS.forEach((f, i) => {
    const row = i === 0 ? mansard : document.createElement("div");
    if (i > 0) { row.className = `floor ${f.cls}`; building.appendChild(row); }
    f.days.forEach((d) => row.appendChild(makeSlot(d)));
  });
  const ground = document.createElement("div");
  ground.className = "ground";
  ground.innerHTML = `
    <div class="shop"><p class="fascia">Maison des Surprises</p><div class="shop-slot"></div></div>
    <div class="porte" aria-hidden="true"><i class="porte-arch"></i><i class="wreath"></i></div>
    <div class="cafe" aria-hidden="true"><i class="awning"></i><i class="cafe-win"></i></div>`;
  ground.querySelector(".shop-slot").appendChild(makeSlot(24));
  wins[24].classList.add("vitrine");
  building.appendChild(ground);

  // ---------- Décorations de Noël ----------
  const D = window.DECOR;
  document.querySelectorAll(".mansard .win, .f3 .win").forEach((w) => w.insertAdjacentHTML("beforeend", `<i class="w-wreath">${D.WREATH}</i>`));
  document.querySelectorAll(".f4 .win").forEach((w) => w.insertAdjacentHTML("beforeend", `<i class="w-box">${D.box(false)}</i>`));
  document.querySelectorAll(".f1 .win").forEach((w) => w.insertAdjacentHTML("beforeend", `<i class="w-box">${D.box(true)}</i>`));
  building.querySelector(".roof").insertAdjacentHTML("beforeend", `<i class="santa">${D.SANTA}</i><i class="deco deco-roof"></i>`);
  building.querySelector(".f5").insertAdjacentHTML("beforeend", `<i class="deco deco-balcony"></i><i class="elf elf-a">${D.elf("sit")}</i>`);
  building.querySelector(".f2").insertAdjacentHTML("beforeend", `<i class="deco deco-balcony"></i><i class="elf elf-b">${D.elf("hang")}</i>`);
  building.querySelectorAll(".f4, .f3, .f1").forEach((f) => f.insertAdjacentHTML("beforeend", `<i class="deco deco-cornice"></i>`));
  ground.insertAdjacentHTML("beforeend", `<i class="elf elf-c">${D.elf("gift")}</i>`);
  ground.querySelector(".porte").insertAdjacentHTML("beforeend", `<i class="deco deco-porte"></i>`);
  ground.querySelector(".cafe").insertAdjacentHTML("beforeend", `<i class="deco deco-cafe"></i>`);
  ground.querySelector(".shop").insertAdjacentHTML("beforeend", `<i class="deco deco-shop"></i>`);
  document.querySelector(".pavement").insertAdjacentHTML("beforeend", `<i class="xmas-tree">${D.TREE}</i>`);
  building.querySelector(".roof").insertAdjacentHTML("beforeend", `<i class="robin robin-a">${D.ROBIN}</i><i class="robin robin-c">${D.ROBIN}</i>`);
  const pav = document.querySelector(".pavement");
  pav.insertAdjacentHTML("beforeend", `<i class="robin robin-b">${D.ROBIN}</i><div class="chalk"><span>Une fenêtre<br>par jour</span></div>`);
  // Lumières floues, comme une guirlande vue de près sur un arbre
  const bokeh = document.createElement("div");
  bokeh.className = "bokeh"; bokeh.setAttribute("aria-hidden", "true");
  bokeh.innerHTML = Array.from({ length: 16 }, (_, i) => {
    const left = i % 2 ? 100 - Math.random() * 7 : Math.random() * 7, size = 14 + Math.random() * 20;
    return `<i style="left:${left.toFixed(1)}%;top:${(4 + (i * 6.1) % 90).toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;animation-delay:${(Math.random() * 3).toFixed(1)}s"></i>`;
  }).join("");
  document.body.appendChild(bokeh);
  // Les guirlandes sont dessinées à la largeur réelle de l'écran
  function dress() {
    const w = building.clientWidth, put = (sel, svg) => building.querySelectorAll(sel).forEach((el) => { el.innerHTML = svg; });
    put(".deco-roof", D.lights(Math.round(w * 0.86), 8, 56));
    put(".deco-balcony", D.garland(Math.round(w * 0.98), 8, 86));
    put(".deco-cornice", D.lights(Math.round(w * 1.02), 7, 62));
    const pw = ground.querySelector(".porte").clientWidth, cw = ground.querySelector(".cafe").clientWidth, sw = ground.querySelector(".shop").clientWidth;
    put(".deco-porte", D.garland(Math.round(pw * 1.3), 7, Math.round(pw * 0.65)));
    put(".deco-cafe", D.lights(Math.round(cw * 1.1), 6, 34));
    put(".deco-shop", D.garland(Math.round(sw), 6, Math.round(sw / 2)));
  }
  dress();
  let dressT;
  addEventListener("resize", () => { clearTimeout(dressT); dressT = setTimeout(dress, 150); });

  // La rue s'allume : réverbères puis fenêtres déjà ouvertes, d'en haut vers le bas
  building.classList.add("dusk");
  requestAnimationFrame(() => setTimeout(() => building.classList.remove("dusk"), reduced ? 0 : 350));

  const hint = document.getElementById("hint");
  function updateHint() {
    const seen = Object.keys(wins).filter((d) => store.get(seenKey(d))).length;
    if (seen) hint.textContent = seen === 24 ? "Toutes les fenêtres sont allumées" : `Encore ${24 - seen} fenêtre${24 - seen > 1 ? "s" : ""} à ouvrir`;
  }
  updateHint();

  // On arrive face à la fenêtre du jour (sinon la première encore fermée)
  const startDay = todayNum >= 1 && todayNum <= 24 ? todayNum
    : (Array.from({ length: 24 }, (_, i) => i + 1).find((d) => unlocked(d) && !store.get(seenKey(d))) || 1);
  setTimeout(() => wins[startDay].scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }), reduced ? 0 : 900);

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
    sc.hidden = !scene; sc.innerHTML = scene || "";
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
    show(d, { caption: s.title || `Jour ${d}`, message: s.message, image: s.image, link: s.link, scene: window.SCENE_OF(d), replay: hasGame(d) ? () => replayGame(d, el) : null }, el);
  };

  // ---------- Mini-jeux : on entre dans la pièce ----------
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
  // La persienne met un peu plus d'une seconde à s'ouvrir ; si elle est déjà ouverte, on entre aussitôt.
  const openTime = (el) => (reduced ? 250 : el.classList.contains("open") ? 300 : 1500);
  function openWindow(el) {
    const wait = openTime(el);
    chime();
    el.classList.add("lit", "open"); el.classList.remove("today");
    lastWin = el; pending++;
    return wait;
  }
  function playGame(d, el) {
    const wait = openWindow(el);
    setTimeout(() => openGame(d, surprise(d).game, () => { store.set(doneKey(d), "1"); letter(d, el)(); }, el), wait);
  }
  function replayGame(d, el) {
    store.del(gameKey(d)); store.del(doneKey(d));
    playGame(d, el);
  }

  // En revenant à la façade, une fenêtre jamais terminée referme sa persienne ; une fenêtre ouverte reste allumée.
  let lastWin = null, pending = 0;
  document.querySelectorAll("#modal, #game").forEach((dlg) => dlg.addEventListener("close", () => {
    setTimeout(() => {
      if (lastWin && !pending && !document.querySelector("#modal[open], #game[open]")) {
        if (!lastWin.classList.contains("seen")) lastWin.classList.remove("open", "lit");
        lastWin = null;
      }
    }, 50);
  }));

  function openDay(d, el) {
    if (!unlocked(d)) {
      el.classList.remove("nope"); void el.offsetWidth; el.classList.add("nope");
      const wait = isDecember ? d - todayNum : null;
      show(d, {
        caption: "Pas encore",
        message: wait ? `Encore ${wait} jour${wait > 1 ? "s" : ""} avant que cette fenêtre s'allume.` : "Cette fenêtre s'allumera en décembre.",
      });
      return;
    }
    if (hasGame(d) && !store.get(doneKey(d))) return playGame(d, el);
    const wait = openWindow(el);
    setTimeout(letter(d, el), wait);
  }

  // ---------- Neige légère ----------
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  let flakes = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 9) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 1.8 + .5, s: Math.random() * .45 + .2, w: Math.random() * 6.28,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.75)";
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
