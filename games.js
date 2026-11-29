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
      clueBar.textContent = "Grille complétée, félicitations !";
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
  const colors = ["#e0243c", "#f2a516", "#1f8a57", "#e0569a", "#3a6fd8", "#ff7a2f"];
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
      sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: Math.random() < .2 ? "#f2a516" : r.c });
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

// Devine la photo : l'épreuve se « développe » à chaque erreur (moins floue, moins sépia, plus lumineuse).
window.GAMES.guessPhoto = (root, cfg, done, saveKey) => {
  const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
  const answers = cfg.answers.map(norm);
  const hints = cfg.hints || [];
  let st = { tries: 0, won: false };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(saveKey)) }; } catch {}
  const persist = () => { try { localStorage.setItem(saveKey, JSON.stringify(st)); } catch {} };

  root.innerHTML = `
    <div class="gp-wall">
      <i class="gp-string"></i>
      <figure class="gp-print">
        <span class="gp-pin gp-pin-l"></span><span class="gp-pin gp-pin-r"></span>
        <div class="gp-photo"><img src="${cfg.image}" alt="Photo mystère"></div>
        <figcaption>Photo mystère</figcaption>
      </figure>
    </div>
    <p class="gp-q">${cfg.question}</p>
    <form class="gp-form">
      <input id="gp-input" type="text" autocomplete="off" placeholder="Ta réponse…" aria-label="Ta réponse">
      <button class="btn btn-primary" type="submit">Valider</button>
    </form>
    <p class="gp-feedback" aria-live="polite"></p>
    <ul class="gp-hints"></ul>`;
  const img = root.querySelector("img"), fb = root.querySelector(".gp-feedback"), list = root.querySelector(".gp-hints");
  const form = root.querySelector("form"), input = root.querySelector("input"), cap = root.querySelector("figcaption");

  function render() {
    const t = st.tries;
    img.style.filter = st.won ? "none" : `blur(${Math.max(1, Math.round(28 * Math.pow(0.72, t)))}px) sepia(${Math.max(0, 0.9 - t * 0.12).toFixed(2)}) brightness(${Math.min(1, 0.62 + t * 0.07).toFixed(2)})`;
    list.innerHTML = hints.slice(0, t).map((h, i) => `<li><b>Indice ${i + 1}</b> ${h}</li>`).join("");
    if (st.won) {
      form.hidden = true;
      fb.className = "gp-feedback gp-ok";
      fb.textContent = "Bravo, tu as trouvé !";
      cap.textContent = cfg.reveal || "Trouvé";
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
  if (!st.won) setTimeout(() => input.focus({ preventScroll: true }), 50);
};

// Carte à gratter : un bon doré à gratter au doigt ou à la souris, avec des paillettes qui s'envolent.
window.GAMES.scratchCard = (root, cfg, done, saveKey) => {
  let won = false;
  try { won = localStorage.getItem(saveKey) === "won"; } catch {}
  root.innerHTML = `
    <div class="sc-table">
      <div class="sc-ticket">
        <div class="sc-stub">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 40S8 31 8 19a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 21-16 21z"/></svg>
          <span>${cfg.stub || "Pour toi"}</span>
        </div>
        <div class="sc-face">
          <p class="sc-title">${cfg.prize}</p>
          <p class="sc-note">${cfg.detail || ""}</p>
        </div>
        <canvas class="sc-foil" aria-label="Zone à gratter"></canvas>
        <i class="sc-shine"></i>
        <canvas class="sc-fx"></canvas>
      </div>
    </div>
    <p class="sc-hint" aria-live="polite">Gratte avec le doigt ou la souris.</p>`;
  const card = root.querySelector(".sc-ticket"), cv = root.querySelector(".sc-foil"), fx = root.querySelector(".sc-fx"), hint = root.querySelector(".sc-hint");
  if (won) { cv.remove(); fx.remove(); card.classList.add("cleared"); hint.textContent = "Déjà gratté."; return; }

  const ctx = cv.getContext("2d", { willReadFrequently: true });
  const fctx = fx.getContext("2d");
  const dpr = devicePixelRatio || 1;
  function paint() {
    const r = card.getBoundingClientRect();
    cv.width = fx.width = r.width * dpr; cv.height = fx.height = r.height * dpr;
    const g = ctx.createLinearGradient(0, 0, cv.width, cv.height);
    g.addColorStop(0, "#d4607f"); g.addColorStop(.28, "#fbd0dc"); g.addColorStop(.5, "#e07a96"); g.addColorStop(.75, "#f9c2d0"); g.addColorStop(1, "#c9506f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < 420; i++) { ctx.fillStyle = `rgba(255,255,255,${Math.random() * .4})`; ctx.fillRect(Math.random() * cv.width, Math.random() * cv.height, 1.5 * dpr, 1.5 * dpr); }
    ctx.strokeStyle = "rgba(255,255,255,.14)"; ctx.lineWidth = 2 * dpr;
    for (let x = -cv.height; x < cv.width; x += 16 * dpr) { ctx.beginPath(); ctx.moveTo(x, cv.height); ctx.lineTo(x + cv.height, 0); ctx.stroke(); }
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = `700 ${24 * dpr}px Figtree, sans-serif`;
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillText("Gratte ici", cv.width / 2, cv.height / 2 + 2 * dpr);
    ctx.fillStyle = "#8f0d22"; ctx.fillText("Gratte ici", cv.width / 2, cv.height / 2);
  }
  requestAnimationFrame(paint);

  // Paillettes dorées qui retombent
  let flakes = [], loop = false;
  function flakeLoop() {
    fctx.clearRect(0, 0, fx.width, fx.height);
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.x += f.vx; f.y += f.vy; f.vy += .22 * dpr; f.l -= .025;
      if (f.l <= 0) { flakes.splice(i, 1); continue; }
      fctx.globalAlpha = f.l; fctx.fillStyle = f.c; fctx.fillRect(f.x, f.y, f.s, f.s);
    }
    fctx.globalAlpha = 1;
    if (flakes.length) requestAnimationFrame(flakeLoop); else loop = false;
  }
  function spawn(p) {
    for (let i = 0; i < 3; i++) flakes.push({ x: p[0], y: p[1], vx: (Math.random() - .5) * 4 * dpr, vy: -Math.random() * 3.5 * dpr, l: 1, s: (1.5 + Math.random() * 2.5) * dpr, c: Math.random() < .5 ? "#fbd0dc" : "#e07a96" });
    if (!loop) { loop = true; requestAnimationFrame(flakeLoop); }
  }

  let down = false, lastPt = null, moves = 0;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr]; };
  function scratch(p) {
    ctx.globalCompositeOperation = "destination-out"; ctx.strokeStyle = "#000";
    ctx.lineWidth = 46 * dpr; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(...(lastPt || p)); ctx.lineTo(...p); ctx.stroke();
    lastPt = p; spawn(p);
    if (++moves % 8 === 0) measure();
  }
  function measure() {
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < data.length; i += 4 * 16) { n++; if (data[i] === 0) clear++; }
    if (clear / n > .55 && !won) win();
  }
  function win() {
    won = true;
    try { localStorage.setItem(saveKey, "won"); } catch {}
    cv.classList.add("sc-gone"); card.classList.add("cleared");
    hint.textContent = "Gagné !";
    setTimeout(done, 1600);
  }
  cv.addEventListener("pointerdown", (e) => { down = true; lastPt = null; cv.setPointerCapture(e.pointerId); scratch(pt(e)); });
  cv.addEventListener("pointermove", (e) => { if (down) scratch(pt(e)); });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => { down = false; measure(); }));
};

// Qui de nous deux : une question à la fois, trois réponses, pas de bonne réponse. Bilan à la fin.
window.GAMES.whoOfUs = (root, cfg, done, saveKey) => {
  const qs = cfg.questions, CHOICES = [["toi", "Toi"], ["moi", "Moi"], ["nous", "Nous deux"]];
  let answers = [];
  try { answers = JSON.parse(localStorage.getItem(saveKey)) || []; } catch {}
  const persist = () => { try { localStorage.setItem(saveKey, JSON.stringify(answers)); } catch {} };
  const REACT = { toi: ["Toi, vraiment ? Elle va en entendre parler.", "Noté. Je ne dis rien.", "Aïe. C'est dit."], moi: ["Moi ? Bon… ça se tient.", "J'assume. À moitié.", "Tu m'as démasqué."], nous: ["Nous deux, évidemment.", "Les deux. Quelle équipe.", "Match nul, ça arrange tout le monde."] };

  function ask() {
    const n = answers.length;
    if (n >= qs.length) return recap();
    root.innerHTML = `
      <div class="wu-progress" role="img" aria-label="Question ${n + 1} sur ${qs.length}">${qs.map((_, i) => `<i class="${i < n ? "on" : i === n ? "now" : ""}"></i>`).join("")}</div>
      <p class="wu-count">Question ${n + 1} sur ${qs.length}</p>
      <h3 class="wu-q">${qs[n]}</h3>
      <div class="wu-choices">${CHOICES.map(([k, l]) => `<button class="wu-btn wu-${k}" type="button" data-k="${k}">${l}</button>`).join("")}</div>
      <p class="wu-react" aria-live="polite"></p>`;
    root.querySelectorAll(".wu-btn").forEach((b) => b.addEventListener("click", () => {
      root.querySelectorAll(".wu-btn").forEach((x) => { x.disabled = true; });
      b.classList.add("picked");
      const rs = REACT[b.dataset.k]; root.querySelector(".wu-react").textContent = rs[answers.length % rs.length];
      answers.push(b.dataset.k); persist();
      setTimeout(ask, 800);
    }));
  }

  function recap() {
    const c = { toi: 0, moi: 0, nous: 0 };
    answers.forEach((a) => c[a]++);
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0];
    const line = { toi: "Tu as surtout répondu « Toi ». Je m'en souviendrai.", moi: "Tu as surtout répondu « Moi ». J'assume tout.", nous: "Tu as surtout répondu « Nous deux ». Un duo, alors." }[top];
    root.innerHTML = `
      <h3 class="wu-q">Voilà ton bilan</h3>
      <div class="wu-tally">${CHOICES.map(([k, l]) => `<div class="wu-bar"><span>${l}</span><i style="--w:${(c[k] / qs.length * 100).toFixed(0)}%"></i><b>${c[k]}</b></div>`).join("")}</div>
      <p class="wu-react wu-final">${line}</p>
      <ol class="wu-list">${qs.map((q, i) => `<li><span>${q}</span> <em>${CHOICES.find(([k]) => k === answers[i])?.[1] || ""}</em></li>`).join("")}</ol>
      <button class="btn btn-primary wu-next" type="button">Continuer</button>`;
    root.querySelector(".wu-next").addEventListener("click", () => { window.fireworks?.(4000); setTimeout(done, 900); });
  }
  ask();
};

// Puzzle : la photo est coupée en pièces mélangées sous le cadre ; on les glisse à leur place, elles s'aimantent.
window.GAMES.puzzle = (root, cfg, done, saveKey) => {
  const cols = cfg.cols || 4, rows = cfg.rows || 3, n = cols * rows;
  let locked = [];
  try { locked = JSON.parse(localStorage.getItem(saveKey)) || []; } catch {}
  const persist = () => { try { localStorage.setItem(saveKey, JSON.stringify(locked)); } catch {} };
  const W = Math.min(root.clientWidth || 340, 420), pw = W / cols, ph = pw * 0.75 * cols / rows * (rows / cols) * (cols / rows);
  const imgRatio = 0.75, bh = W * imgRatio, pH = bh / rows, pW = W / cols, GAP = 14;
  const stageH = bh + GAP + bh;
  root.innerHTML = `
    <p class="pz-hint">Glisse chaque pièce à sa place. À toi de deviner la photo.</p>
    <div class="pz-stage" style="width:${W}px;height:${stageH}px">
      <div class="pz-board" style="width:${W}px;height:${bh}px;--c:${cols};--r:${rows}"></div>
      <div class="pz-tray" style="top:${bh + GAP}px;height:${bh}px"></div>
    </div>
    <p class="pz-count" aria-live="polite"></p>`;
  const stage = root.querySelector(".pz-stage"), board = root.querySelector(".pz-board"), count = root.querySelector(".pz-count");

  const order = [...Array(n).keys()].sort(() => Math.random() - 0.5);
  const pieces = [];
  let z = 10;
  function updateCount() {
    count.textContent = locked.length === n ? "Bravo, c'est complet !" : `${locked.length} pièce${locked.length > 1 ? "s" : ""} sur ${n}`;
  }
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols), el = document.createElement("div");
    el.className = "pz-piece";
    el.style.cssText = `width:${pW}px;height:${pH}px;background-image:url('${cfg.image}');background-size:${W}px ${bh}px;background-position:${-c * pW}px ${-r * pH}px`;
    const place = (x, y) => { el.style.left = x + "px"; el.style.top = y + "px"; };
    const slot = [c * pW, r * pH];
    if (locked.includes(i)) { el.classList.add("locked"); place(...slot); }
    else {
      const k = order.indexOf(i), tc = k % cols, tr = Math.floor(k / cols);
      place(Math.max(0, Math.min(W - pW, tc * pW + (Math.random() - .5) * 8)), bh + GAP + tr * pH + (Math.random() - .5) * 8);
      el.style.transform = `rotate(${((Math.random() - .5) * 8).toFixed(1)}deg)`;
    }
    el.addEventListener("pointerdown", (e) => {
      if (el.classList.contains("locked")) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      const sr = stage.getBoundingClientRect(), ox = e.clientX - sr.left - parseFloat(el.style.left), oy = e.clientY - sr.top - parseFloat(el.style.top);
      el.style.zIndex = ++z; el.classList.add("drag"); el.style.transform = "none";
      const move = (ev) => { place(Math.max(0, Math.min(W - pW, ev.clientX - sr.left - ox)), Math.max(0, Math.min(stageH - pH, ev.clientY - sr.top - oy))); };
      const up = () => {
        el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
        el.classList.remove("drag");
        const dx = parseFloat(el.style.left) - slot[0], dy = parseFloat(el.style.top) - slot[1];
        if (Math.hypot(dx, dy) < Math.min(pW, pH) * 0.45) {
          place(...slot); el.classList.add("locked", "snap"); locked.push(i); persist(); updateCount();
          if (locked.length === n) { root.classList.add("pz-won"); window.fireworks?.(6000); setTimeout(done, 2600); }
        }
      };
      el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    });
    stage.appendChild(el); pieces.push(el);
  }
  updateCount();
  if (locked.length === n) { root.classList.add("pz-won"); const b = document.createElement("button"); b.className = "btn btn-primary"; b.type = "button"; b.textContent = "Continuer"; b.addEventListener("click", done); root.appendChild(b); }
};

// Vietnamien de Saïgon : des fiches (mot, prononciation, sens, astuce, écoute) puis un quiz. Ne bloque jamais.
window.GAMES.viet = (root, cfg, done) => {
  const L = cfg.lessons;
  let step = 0, mode = "learn", qi = 0, score = 0;
  const order = [...L.keys()].sort(() => Math.random() - 0.5);
  const hasSpeech = "speechSynthesis" in window;
  let voice = null;
  const pick = () => { voice = hasSpeech ? speechSynthesis.getVoices().find((v) => /^vi/i.test(v.lang)) || null : null; };
  if (hasSpeech) { pick(); speechSynthesis.addEventListener?.("voiceschanged", pick); }
  const say = (t) => {
    if (!hasSpeech) return false;
    pick();
    if (!voice) return false;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = "vi-VN"; u.voice = voice; u.rate = .8;
    speechSynthesis.speak(u); return true;
  };
  const listen = (t, note) => `<button class="vi-listen" type="button" data-say="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>Écouter</button><span class="vi-nov" hidden>Pas de voix vietnamienne sur cet appareil : lis la prononciation.</span>`;
  const wire = () => root.querySelectorAll(".vi-listen").forEach((b) => b.addEventListener("click", () => { if (!say(b.dataset.say)) b.nextElementSibling.hidden = false; }));
  const bar = (n, total) => `<div class="wu-progress" role="img" aria-label="${n} sur ${total}">${[...Array(total).keys()].map((i) => `<i class="${i < n ? "on" : i === n ? "now" : ""}"></i>`).join("")}</div>`;

  function learn() {
    if (step >= L.length) { mode = "quiz"; return quiz(); }
    const c = L[step];
    root.innerHTML = `${bar(step, L.length)}<p class="wu-count">Leçon ${step + 1} sur ${L.length}</p>
      <div class="vi-card"><p class="vi-word">${c.vi}</p><p class="vi-sound">${c.sound}</p><p class="vi-fr">${c.fr}</p>${listen(c.say)}</div>
      <p class="vi-note">${c.note}</p>
      <button class="btn btn-primary vi-next" type="button">${step + 1 === L.length ? "Passer au quiz" : "Mot suivant"}</button>`;
    wire(); root.querySelector(".vi-next").addEventListener("click", () => { step++; learn(); });
  }

  function quiz() {
    if (qi >= order.length) return end();
    const c = L[order[qi]];
    const wrong = L.filter((x) => x !== c).sort(() => Math.random() - 0.5).slice(0, 2);
    const opts = [c, ...wrong].sort(() => Math.random() - 0.5);
    root.innerHTML = `${bar(qi, order.length)}<p class="wu-count">Quiz ${qi + 1} sur ${order.length}</p>
      <h3 class="wu-q">Que veut dire <span class="vi-q">${c.vi}</span> ?</h3>${listen(c.say)}
      <div class="vi-opts">${opts.map((o) => `<button class="wu-btn vi-opt" type="button" data-k="${L.indexOf(o)}">${o.fr}</button>`).join("")}</div>
      <p class="wu-react" aria-live="polite"></p>`;
    wire();
    root.querySelectorAll(".vi-opt").forEach((b) => b.addEventListener("click", () => {
      const ok = +b.dataset.k === L.indexOf(c);
      root.querySelectorAll(".vi-opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === L.indexOf(c)) x.classList.add("good"); });
      if (!ok) b.classList.add("bad"); else score++;
      root.querySelector(".wu-react").textContent = ok ? "Oui, c'est ça !" : `Presque : « ${c.vi} » veut dire « ${c.fr} ».`;
      setTimeout(() => { qi++; quiz(); }, ok ? 800 : 1700);
    }));
  }

  function end() {
    const n = order.length;
    root.innerHTML = `<h3 class="wu-q">${score} sur ${n}</h3>
      <p class="wu-react wu-final">${score === n ? "Sans faute. Les Saïgonnais seraient fiers." : score >= n / 2 ? "Pas mal du tout, le reste viendra en pratiquant." : "C'est un début. Rejoue le cours quand tu veux."}</p>
      <ol class="wu-list">${L.map((c) => `<li><span>${c.vi}</span> <em>${c.fr}</em></li>`).join("")}</ol>
      <button class="btn btn-primary vi-end" type="button">Continuer</button>`;
    root.querySelector(".vi-end").addEventListener("click", () => { window.fireworks?.(3500); setTimeout(done, 700); });
  }
  learn();
};

// Hotline Amoureux : un téléphone, un clavier, un vocal par touche. Elle raccroche quand elle veut (après un message).
window.GAMES.hotline = (root, cfg, done) => {
  const menu = cfg.menu, heard = new Set();
  let audio = null, ac = null;
  const ring = () => {
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      [0, .45].forEach((dt) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + dt; o.frequency.value = 440; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .35); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .4); });
    } catch {}
  };
  const beep = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.value = 880; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.0001, t + .12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .13); } catch {} };
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
  root.innerHTML = `
    <div class="hl-phone">
      <div class="hl-screen"><p class="hl-title">Hotline Amoureux</p><p class="hl-status" aria-live="polite"></p><div class="hl-menu">${menu.map((m) => `<p><b>${m.key}</b> pour ${m.label}</p>`).join("")}</div></div>
      <div class="hl-pad">${keys.map((k) => `<button class="hl-key${menu.some((m) => m.key === k) ? " hl-on" : ""}" type="button" data-k="${k}">${k}</button>`).join("")}</div>
      <button class="hl-hang" type="button"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9c-3.3 0-6.3 1-8.5 2.6-.6.5-.7 1.400-.1 2l1.700 1.700c.5.5 1.200.5 1.700.1l2.200-1.700c.3-.3.5-.6.5-1v-1.300c1.500-.5 3.100-.5 4.600 0v1.300c0 .4.200.8.500 1l2.200 1.700c.5.4 1.200.4 1.700-.1l1.700-1.700c.6-.6.5-1.500-.1-2C18.300 10 15.300 9 12 9z"/></svg>Raccrocher</button>
    </div>`;
  const status = root.querySelector(".hl-status"), hang = root.querySelector(".hl-hang");
  const say = (t) => { status.textContent = t; };
  const stop = () => { if (audio) { audio.pause(); audio = null; } root.querySelectorAll(".hl-key").forEach((k) => k.classList.remove("hl-play")); };
  const play = (m, keyEl) => {
    stop(); heard.add(m.key); keyEl.classList.add("hl-play"); say(`Message ${m.key} : ${m.label}…`);
    audio = new Audio(m.audio);
    audio.addEventListener("ended", () => { heard.add(m.key); stop(); say("Tape 1, 2 ou 3 pour un autre message."); });
    audio.addEventListener("error", () => { stop(); say("Le message arrive bientôt, rappelle plus tard."); });
    audio.play().then(() => heard.add(m.key)).catch(() => {});
  };
  root.querySelectorAll(".hl-key").forEach((k) => k.addEventListener("click", () => {
    beep();
    const m = menu.find((x) => x.key === k.dataset.k);
    if (m) play(m, k); else { stop(); say("Cette touche n'existe pas. Tape 1, 2 ou 3."); }
  }));
  hang.addEventListener("click", () => {
    stop();
    if (!heard.size) { say("Écoute au moins un message avant de raccrocher."); return; }
    say("Au revoir, Bibiche."); setTimeout(done, 700);
  });
  say("Appel en cours…"); ring();
  setTimeout(() => say("Bonjour, ici la Hotline Amoureux. Tape 1, 2 ou 3."), 1200);
};
