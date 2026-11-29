(() => {
  // Ajoute ?test à l'URL pour ouvrir toutes les fenêtres (pratique pour vérifier).
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test";
  const now = new Date();
  const isDecember = now.getMonth() === 11;
  const H = window.OPEN_HOUR ?? 8;
  // Avant l'heure d'ouverture, la fenêtre du jour reste fermée
  const todayNum = isDecember ? now.getDate() - (now.getHours() < H ? 1 : 0) : 0;
  const unlocked = (d) => TEST || (isDecember && d <= todayNum);

  const KEY = "advent-opened";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
  const opened = new Set(load());

  // Ordre de la façade (comme une vraie maison : de haut en bas, droite à gauche)
  const rows = [[21, 20, 19], [18, 17, 16], [15, 14, 13], [12, 11, 10], [9, 8, 7], [6, 5, 4], [3, 2, 1]];
  const styles = {
    21: "wood", 20: "arch balcony bow", 19: "wood balcony", 18: "arch snowy balcony wood",
    17: "arch wood", 16: "snowy", 15: "arch wood snowy", 14: "snowy", 13: "arch bow",
    12: "arch wood balcony bow", 11: "wood", 10: "arch", 9: "snowy", 8: "wood snowy",
    7: "wood snowy", 6: "arch wood", 5: "arch bow", 4: "wood snowy", 3: "bow",
    2: "door bow", 1: "bow", 22: "", 23: "", 24: "",
  };
  const emojis = ["🎁", "⭐", "🍪", "❤️", "🎄", "☕", "🧦", "🍫", "✨", "🦌", "🔔", "⛄"];

  function makeWindow(d) {
    const b = document.createElement("button");
    b.className = `win ${styles[d] || ""}`;
    b.setAttribute("aria-label", `Fenêtre ${d}`);
    b.innerHTML = `<span class="num">${d}</span>
      <span class="frame"><span class="inside">${emojis[d % emojis.length]}</span><span class="pane"></span><span class="deco"></span></span>`;
    if (opened.has(d)) b.classList.add("open");
    if (!unlocked(d)) b.classList.add("locked");
    if (d === todayNum && !opened.has(d)) b.classList.add("today");
    b.addEventListener("click", () => openDay(d, b));
    return b;
  }

  const facade = document.getElementById("facade");
  rows.flat().forEach((d) => facade.appendChild(makeWindow(d)));
  document.querySelectorAll("[data-slot]").forEach((el) => el.appendChild(makeWindow(+el.dataset.slot)));

  // Modale
  const modal = document.getElementById("modal");
  modal.querySelector(".close").onclick = () => modal.close();
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

  function show(d, title, message, s = {}) {
    modal.querySelector(".day-label").textContent = `${d} décembre`;
    modal.querySelector("h2").textContent = title;
    modal.querySelector(".msg").textContent = message;
    const img = modal.querySelector("img");
    img.hidden = !s.image; if (s.image) img.src = s.image;
    const a = modal.querySelector(".link");
    a.hidden = !s.link; if (s.link) a.href = s.link;
    modal.showModal();
  }

  function openDay(d, el) {
    if (!unlocked(d)) {
      const wait = isDecember ? d - todayNum : null;
      show(d, "Patience…", wait ? `Encore ${wait} jour${wait > 1 ? "s" : ""} avant d'ouvrir cette fenêtre 🤫` : "Rendez-vous en décembre pour ouvrir cette fenêtre 🤫");
      return;
    }
    const s = (window.SURPRISES || {})[d] || { title: `Jour ${d}`, message: "" };
    const first = !el.classList.contains("open");
    document.querySelectorAll(`.win[aria-label="Fenêtre ${d}"]`).forEach((w) => w.classList.add("open"));
    el.classList.remove("today");
    opened.add(d); save([...opened]);
    setTimeout(() => show(d, s.title, s.message, s), first ? 700 : 0);
  }

  // Neige
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  let flakes = [];
  function resize() {
    c.width = innerWidth; c.height = innerHeight;
    flakes = Array.from({ length: Math.round(innerWidth / 6) }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: Math.random() * 2 + .6, s: Math.random() * .6 + .3, w: Math.random() * 2 * Math.PI,
    }));
  }
  function tick() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(255,255,255,.85)";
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
