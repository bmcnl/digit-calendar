// Mini-jeux des portes. Chaque jeu reçoit (zone, config, finir) et appelle finir() une fois gagné.
window.GAMES = {
  crossword(root, cfg, done, saveKey) {
    const words = cfg.words.map((w) => ({ ...w, answer: w.answer.toUpperCase() }));
    const rows = Math.max(...words.map((w) => w.row + (w.dir === "D" ? w.answer.length : 1)));
    const cols = Math.max(...words.map((w) => w.col + (w.dir === "A" ? w.answer.length : 1)));
    const cells = {}; // "r,c" -> { letter, input, words: [] }
    const key = (r, c) => `${r},${c}`;
    const at = (w, i) => (w.dir === "A" ? [w.row, w.col + i] : [w.row + i, w.col]);

    // Numérotation classique : de gauche à droite, de haut en bas
    const starts = [...new Set(words.map((w) => key(w.row, w.col)))]
      .sort((a, b) => { const [ra, ca] = a.split(",").map(Number), [rb, cb] = b.split(",").map(Number); return ra - rb || ca - cb; });
    words.forEach((w) => { w.num = starts.indexOf(key(w.row, w.col)) + 1; });

    words.forEach((w) => [...w.answer].forEach((ch, i) => {
      const k = key(...at(w, i));
      (cells[k] ||= { letter: ch, words: [] }).words.push(w);
    }));

    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(saveKey)) || {}; } catch {}

    root.innerHTML = `
      <div class="cw-clue" aria-live="polite"></div>
      <div class="cw-grid" style="--cols:${cols}"></div>
      <div class="cw-lists">
        <div><h3>Horizontal</h3><ol class="cw-a"></ol></div>
        <div><h3>Vertical</h3><ol class="cw-d"></ol></div>
      </div>`;
    const grid = root.querySelector(".cw-grid");
    const clueBar = root.querySelector(".cw-clue");

    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cell = cells[key(r, c)];
      const box = document.createElement("div");
      box.className = cell ? "cw-cell" : "cw-cell cw-empty";
      if (cell) {
        const n = starts.indexOf(key(r, c));
        if (n >= 0) box.insertAdjacentHTML("beforeend", `<span class="cw-num">${n + 1}</span>`);
        const inp = document.createElement("input");
        inp.maxLength = 1; inp.autocapitalize = "characters"; inp.autocomplete = "off"; inp.spellcheck = false;
        inp.setAttribute("aria-label", `Case ligne ${r + 1}, colonne ${c + 1}`);
        inp.value = saved[key(r, c)] || "";
        cell.input = inp; cell.box = box; cell.r = r; cell.c = c;
        box.appendChild(inp);
      }
      grid.appendChild(box);
    }

    const lists = { A: root.querySelector(".cw-a"), D: root.querySelector(".cw-d") };
    words.slice().sort((a, b) => a.num - b.num).forEach((w) => {
      const li = document.createElement("li");
      li.value = w.num;
      li.innerHTML = `<span>${w.clue}</span> <em>(${w.answer.length})</em>`;
      li.onclick = () => focusWord(w);
      w.li = li;
      lists[w.dir].appendChild(li);
    });

    let current = null, dir = "A";
    const wordCells = (w) => [...w.answer].map((_, i) => cells[key(...at(w, i))]);

    function highlight() {
      Object.values(cells).forEach((c) => c.box.classList.remove("cw-hl", "cw-cur"));
      words.forEach((w) => w.li.classList.remove("cw-active"));
      if (!current) return;
      const w = current.words.find((x) => x.dir === dir) || current.words[0];
      dir = w.dir;
      wordCells(w).forEach((c) => c.box.classList.add("cw-hl"));
      current.box.classList.add("cw-cur");
      w.li.classList.add("cw-active");
      if (root.classList.contains("cw-won")) return showWon();
      clueBar.innerHTML = `<b>${w.num} ${w.dir === "A" ? "→" : "↓"}</b> ${w.clue}`;
    }
    function showWon() {
      clueBar.classList.add("cw-clue-won");
      clueBar.textContent = "🎉 Grille complétée, félicitations !";
    }
    function focusWord(w) {
      dir = w.dir;
      const first = wordCells(w).find((c) => !c.input.value) || wordCells(w)[0];
      first.input.focus();
    }
    function step(cell, delta) {
      const [dr, dc] = dir === "A" ? [0, delta] : [delta, 0];
      return cells[key(cell.r + dr, cell.c + dc)];
    }

    function check() {
      const vals = {};
      Object.entries(cells).forEach(([k, c]) => { vals[k] = c.input.value; });
      try { localStorage.setItem(saveKey, JSON.stringify(vals)); } catch {}
      let all = true;
      words.forEach((w) => {
        const ok = wordCells(w).every((c) => c.input.value === c.letter);
        w.li.classList.toggle("cw-ok", ok);
        if (!ok) all = false;
      });
      Object.values(cells).forEach((c) => c.box.classList.toggle("cw-good", c.words.some((w) => w.li.classList.contains("cw-ok"))));
      if (all && !root.classList.contains("cw-won")) {
        root.classList.add("cw-won");
        showWon();
        window.fireworks?.(6000);
        setTimeout(done, 2600);
      }
    }

    Object.values(cells).forEach((cell) => {
      const inp = cell.input;
      inp.addEventListener("focus", () => {
        if (current !== cell && !cell.words.some((w) => w.dir === dir)) dir = cell.words[0].dir;
        current = cell; highlight(); inp.select();
      });
      inp.addEventListener("click", () => {
        if (current === cell && cell.words.length > 1) { dir = dir === "A" ? "D" : "A"; highlight(); }
      });
      inp.addEventListener("input", () => {
        inp.value = inp.value.normalize("NFD").replace(/[^A-Za-z]/g, "").slice(-1).toUpperCase();
        if (inp.value) { const nx = step(cell, 1); if (nx) nx.input.focus(); }
        check();
      });
      inp.addEventListener("keydown", (e) => {
        const moves = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] };
        if (e.key === "Backspace" && !inp.value) {
          const pv = step(cell, -1);
          if (pv) { pv.input.value = ""; pv.input.focus(); check(); }
          e.preventDefault();
        } else if (moves[e.key]) {
          const [dr, dc] = moves[e.key];
          dir = dr ? "D" : "A";
          const nx = cells[key(cell.r + dr, cell.c + dc)];
          if (nx) nx.input.focus(); else highlight();
          e.preventDefault();
        }
      });
    });

    const wasWon = Object.values(cells).every((c) => c.input.value === c.letter);
    if (wasWon) { root.classList.add("cw-won"); showWon(); }
    check();
    if (!wasWon) focusWord(words.slice().sort((a, b) => a.num - b.num)[0]);
  },
};

// Feu d'artifice plein écran, au-dessus des fenêtres ouvertes (couche "popover").
window.fireworks = (duration = 5000) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let host = document.getElementById("fireworks");
  if (!host) {
    host = document.createElement("canvas");
    host.id = "fireworks";
    host.setAttribute("popover", "manual");
    document.body.appendChild(host);
  }
  const raise = () => { try { host.hidePopover(); } catch {} try { host.showPopover(); } catch {} };
  raise();
  // Garde le feu d'artifice au premier plan si une autre fenêtre s'ouvre
  const obs = new MutationObserver(raise);
  document.querySelectorAll("dialog").forEach((d) => obs.observe(d, { attributes: true, attributeFilter: ["open"] }));

  const ctx = host.getContext("2d");
  const W = (host.width = innerWidth * devicePixelRatio), H = (host.height = innerHeight * devicePixelRatio);
  const colors = ["#c4262e", "#e9b44c", "#2f8a4c", "#f2a7b3", "#ff4d5e", "#1f6b3a"];
  const rockets = [], sparks = [];
  const end = performance.now() + duration;
  let last = 0;

  function launch() {
    rockets.push({ x: W * (.15 + Math.random() * .7), y: H, vx: (Math.random() - .5) * 2, vy: -(H / 75) * (.8 + Math.random() * .35), c: colors[(Math.random() * colors.length) | 0] });
  }
  function burst(r) {
    const n = 60 + ((Math.random() * 40) | 0);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, sp = (Math.random() * .6 + .6) * devicePixelRatio * 4.5;
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < .2 ? "#e9b44c" : r.c });
    }
  }
  function frame(t) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.22)";
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
    if (t < end && t - last > 380) { launch(); if (Math.random() < .5) launch(); last = t; }
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.x += r.vx; r.y += r.vy; r.vy += .12 * devicePixelRatio;
      ctx.fillStyle = r.c; ctx.fillRect(r.x, r.y, 3 * devicePixelRatio, 6 * devicePixelRatio);
      if (r.vy >= -1) { burst(r); rockets.splice(i, 1); }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .06 * devicePixelRatio; p.life -= .013;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = p.life; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.2 * devicePixelRatio, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (t < end || rockets.length || sparks.length) requestAnimationFrame(frame);
    else { obs.disconnect(); ctx.clearRect(0, 0, W, H); try { host.hidePopover(); } catch {} }
  }
  requestAnimationFrame(frame);
};

// Devine la photo : la photo floue se précise à chaque essai raté, avec un indice.
window.GAMES.guessPhoto = (root, cfg, done, saveKey) => {
  const norm = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const answers = cfg.answers.map(norm);
  const hints = cfg.hints || [];
  let st = { tries: 0, won: false };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(saveKey)) }; } catch {}
  const persist = () => { try { localStorage.setItem(saveKey, JSON.stringify(st)); } catch {} };

  root.innerHTML = `
    <div class="gp-photo"><img src="${cfg.image}" alt="Photo mystère"></div>
    <p class="gp-q">${cfg.question}</p>
    <form class="gp-form">
      <input id="gp-input" type="text" autocomplete="off" placeholder="Ta réponse…" aria-label="Ta réponse">
      <button type="submit">Valider</button>
    </form>
    <p class="gp-feedback" aria-live="polite"></p>
    <ul class="gp-hints"></ul>`;
  const img = root.querySelector("img"), fb = root.querySelector(".gp-feedback"), list = root.querySelector(".gp-hints");
  const form = root.querySelector("form"), input = root.querySelector("input");

  function render() {
    const blur = st.won ? 0 : Math.max(1, Math.round(28 * Math.pow(0.72, st.tries)));
    img.style.filter = `blur(${blur}px)`;
    list.innerHTML = hints.slice(0, st.tries).map((h, i) => `<li><b>Indice ${i + 1}</b> ${h}</li>`).join("");
    if (st.won) {
      form.hidden = true;
      fb.className = "gp-feedback gp-ok";
      fb.textContent = "Bravo, c'est bien Bruges ! 🎉";
    }
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = norm(input.value);
    if (!v) return;
    if (answers.some((a) => v.includes(a))) {
      st.won = true; persist(); render();
      window.fireworks?.(6000);
      setTimeout(done, 2600);
    } else {
      st.tries++; persist(); render();
      fb.className = "gp-feedback gp-no";
      fb.textContent = st.tries <= hints.length ? "Pas tout à fait… la photo se précise, et voilà un indice." : "Pas tout à fait… la photo se précise !";
      input.value = ""; input.focus();
      form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
    }
  });
  render();
  if (!st.won) setTimeout(() => input.focus(), 50);
};

// Carte à gratter : on gratte la couche dorée au doigt ou à la souris.
window.GAMES.scratchCard = (root, cfg, done, saveKey) => {
  let won = false;
  try { won = localStorage.getItem(saveKey) === "won"; } catch {}
  root.innerHTML = `
    <p class="sc-intro">${cfg.intro || "Gratte la carte"}</p>
    <div class="sc-card">
      <div class="sc-prize">
        <img src="${cfg.image}" alt="">
        <div>
          <p class="sc-label">Tu as gagné</p>
          <p class="sc-title">${cfg.prize}</p>
          <p class="sc-detail">${cfg.detail || ""}</p>
        </div>
      </div>
      <canvas class="sc-foil" aria-label="Zone à gratter"></canvas>
    </div>
    <p class="sc-progress" aria-live="polite"></p>`;
  const card = root.querySelector(".sc-card"), cv = root.querySelector("canvas"), prog = root.querySelector(".sc-progress");
  if (won) { cv.remove(); prog.textContent = "Carte grattée 🎉"; return; }

  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const dpr = devicePixelRatio || 1;
  function paint() {
    const r = card.getBoundingClientRect();
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
    g.addColorStop(0, "#c9a24a"); g.addColorStop(.35, "#f6df8f"); g.addColorStop(.6, "#b98a2e"); g.addColorStop(1, "#ecd07a");
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "rgba(255,255,255,.18)";
    for (let i = 0; i < 260; i++) ctx.fillRect(Math.random() * cv.width, Math.random() * cv.height, 2 * dpr, 2 * dpr);
    ctx.fillStyle = "#5a3d0c"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `700 ${20 * dpr}px Quicksand, sans-serif`;
    ctx.fillText("✦ GRATTE ICI ✦", cv.width / 2, cv.height / 2);
  }
  requestAnimationFrame(paint);

  let down = false, lastPt = null, moves = 0;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
  function scratch(p) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 46 * dpr; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(...(lastPt || p)); ctx.lineTo(...p); ctx.stroke();
    lastPt = p;
    if (++moves % 8 === 0) measure();
  }
  function measure() {
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < data.length; i += 4 * 16) { n++; if (data[i] === 0) clear++; }
    const pct = clear / n;
    prog.textContent = pct > .05 ? `${Math.min(100, Math.round(pct / .55 * 100))} %` : "";
    if (pct > .55 && !won) win();
  }
  function win() {
    won = true;
    try { localStorage.setItem(saveKey, "won"); } catch {}
    cv.classList.add("sc-gone");
    prog.textContent = "Bravo ! 🎉";
    window.fireworks?.(6000);
    setTimeout(done, 2800);
  }
  cv.addEventListener("pointerdown", (e) => { down = true; lastPt = null; cv.setPointerCapture(e.pointerId); scratch(pt(e)); });
  cv.addEventListener("pointermove", (e) => { if (down) scratch(pt(e)); });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => { down = false; measure(); }));
};
