(() => {
  // Ajoute ?test ou #test à l'URL pour débloquer toutes les portes (pratique pour vérifier).
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test";
  const now = new Date();
  const isDecember = now.getMonth() === 11;
  const H = window.OPEN_HOUR ?? 8;
  // Avant l'heure d'ouverture, la porte du jour reste fermée
  const todayNum = isDecember ? now.getDate() - (now.getHours() < H ? 1 : 0) : 0;
  const unlocked = (d) => TEST || (isDecember && d <= todayNum);

  const KEY = "advent-opened";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const opened = new Set(load());

  const ICONS = {
    candy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M9 22V8a4 4 0 0 1 8 0v1"/></svg>',
    wreath: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="12" cy="12" r="7"/><path d="M12 19l-3 3M12 19l3 3" stroke-linecap="round"/></svg>',
    bow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 11C9 6 3 5 3 9s5 4 9 2zM12 11c3-5 9-6 9-2s-5 4-9 2z"/><path d="M11 11l-4 10 3-1 2-7 2 7 3 1-4-10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 10h16v3H4zM5 13h6v8H5zM13 13h6v8h-6zM11 10h2v11h-2z"/><path d="M12 9C10 5 6 5 7 8s5 1 5 1zm0 0c2-4 6-4 5-1s-5 1-5 1z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a6 6 0 0 0-6 6v5l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/><circle cx="12" cy="20" r="2"/></svg>',
    tree: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l5 7h-2.5l4 6h-3l3.5 5h-14L8.5 15h-3l4-6H7z"/></svg>',
  };
  const iconNames = Object.keys(ICONS);
  const COLORS = [["--red", "#fff"], ["--green", "#fff"], ["--card", "var(--red)"], ["--pink", "#fff"]];

  // Ordre mélangé, comme sur un vrai calendrier
  const order = [1, 15, 9, 22, 19, 3, 12, 6, 10, 24, 17, 4, 14, 7, 20, 11, 2, 18, 5, 23, 8, 13, 21, 16];

  function makeDoor(d, i) {
    const b = document.createElement("button");
    b.className = "door";
    b.dataset.day = d;
    const [bg, fg] = COLORS[i % COLORS.length];
    b.style.setProperty("--c", `var(${bg})`); b.style.setProperty("--fg", fg);
    const icon = ICONS[iconNames[(d * 5) % iconNames.length]];
    b.setAttribute("aria-label", `Porte ${d}`);
    b.innerHTML = `<span class="inside">${ICONS.heart}</span>
      <span class="leaf"><span class="num">${d}</span>${icon}</span>`;
    if (!unlocked(d)) b.classList.add("locked");
    if (d === todayNum && !opened.has(d)) b.classList.add("today");
    b.addEventListener("click", () => openDay(d, b));
    return b;
  }

  const facade = document.getElementById("facade");
  for (let r = 0; r < 6; r++) {
    const floor = document.createElement("div");
    floor.className = "floor";
    order.slice(r * 4, r * 4 + 4).forEach((d, k) => floor.appendChild(makeDoor(d, r * 4 + k + r)));
    facade.appendChild(floor);
  }
  const hint = document.getElementById("hint");
  function updateHint() {
    const left = 24 - opened.size;
    if (opened.size) hint.textContent = left ? `Encore ${left} porte${left > 1 ? "s" : ""} à ouvrir` : "Toutes les portes sont ouvertes ❤";
  }
  updateHint();

  // Carte polaroïd
  const modal = document.getElementById("modal");
  modal.querySelector(".close").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  function show(d, { caption, message = "", image, link, color, icon = "heart", replay, fit }) {
    const rp = modal.querySelector(".replay");
    rp.hidden = !replay; rp.onclick = replay ? () => { modal.close(); replay(); } : null;
    const badge = modal.querySelector(".badge-day");
    badge.textContent = d;
    
    const photo = modal.querySelector(".photo");
    photo.innerHTML = "";
    photo.classList.toggle("fit-contain", fit === "contain");
    if (image) { const img = new Image(); img.src = image; img.alt = ""; photo.appendChild(img); }
    else photo.innerHTML = ICONS[icon];
    modal.querySelector(".caption").textContent = caption;
    modal.querySelector(".day-label .priority").textContent = `${d} décembre`;
    modal.querySelector(".msg").textContent = message;
    const a = modal.querySelector(".link");
    a.hidden = !link; if (link) a.href = link;
    modal.showModal();
  }

  function openDay(d, el) {
    if (!unlocked(d)) {
      const wait = isDecember ? d - todayNum : null;
      show(d, {
        caption: "Pas encore…",
        message: wait ? `Encore ${wait} dodo${wait > 1 ? "s" : ""} avant d'ouvrir cette porte.` : "Cette porte s'ouvrira en décembre.",
        icon: "star",
      });
      return;
    }
    const s = (window.SURPRISES || {})[d] || {};
    el.classList.add("open"); el.classList.remove("today");
    lastDoor = el;
    opened.add(d); save([...opened]); updateHint();
    const reveal = () => show(d, {
      caption: s.title || `Jour ${d}`, message: s.message, image: s.image, link: s.link, fit: s.imageFit,
      color: el.style.getPropertyValue("--c"),
      replay: s.game ? () => {
        try { localStorage.removeItem(`advent-game-${d}`); } catch {}
        lastDoor = el; el.classList.add("open");
        openGame(d, s.game, reveal);
      } : null,
    });
    setTimeout(() => (s.game && window.GAMES?.[s.game.type] ? openGame(d, s.game, reveal) : reveal()), 750);
  }

  // En revenant à la rue, la porte se referme
  let lastDoor = null;
  document.querySelectorAll("#modal, #game").forEach((dlg) => dlg.addEventListener("close", () => {
    setTimeout(() => {
      if (lastDoor && !document.querySelector("#modal[open], #game[open]")) { lastDoor.classList.remove("open"); lastDoor = null; }
    }, 50);
  }));

  // Mini-jeux
  const game = document.getElementById("game");
  game.querySelector(".game-close").onclick = () => game.close();
  function openGame(d, cfg, reveal) {
    game.querySelector(".game-day").textContent = `${d} décembre`;
    game.querySelector(".game-title").textContent = cfg.name || "Jeu";
    const zone = game.querySelector(".game-zone");
    zone.className = "game-zone";
    game.showModal();
    window.GAMES[cfg.type](zone, cfg, () => { game.close(); reveal(); }, `advent-game-${d}`);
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
