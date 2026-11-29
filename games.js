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
      clueBar.innerHTML = `<b>${w.num} ${w.dir === "A" ? "→" : "↓"}</b> ${w.clue}`;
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
      if (all) { root.classList.add("cw-won"); setTimeout(done, 900); }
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

    check();
    if (!root.classList.contains("cw-won")) focusWord(words.slice().sort((a, b) => a.num - b.num)[0]);
  },
};
