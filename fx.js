// Ciel de Paris : étoiles, toits de zinc avec lucarnes et cheminées, étoile filante, parallaxe douce.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const stars = document.getElementById("stars");
  if (stars) {
    const r = rng(42);
    stars.innerHTML = Array.from({ length: 80 }, () => {
      const s = (r() * 1.8 + 0.8).toFixed(1);
      return `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 60).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(r() * 5).toFixed(1)}s;animation-duration:${(2.5 + r() * 3).toFixed(1)}s"></i>`;
    }).join("");
  }

  // Immeubles haussmanniens : toit mansardé, lucarnes, souches de cheminée, fenêtres allumées
  function roofs(id, seed, fill, lit, h0) {
    const svg = document.getElementById(id);
    if (!svg) return;
    const r = rng(seed), W = 1400, H = 300;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
    let x = -30, out = "";
    const f = (n) => n.toFixed(0);
    while (x < W + 30) {
      const w = 90 + r() * 90, h = h0 * (0.6 + r() * 0.4), top = H - h, rh = 26 + r() * 14;
      out += `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" fill="${fill}"/>`;
      out += `<polygon points="${f(x)},${f(top)} ${f(x + 10)},${f(top - rh)} ${f(x + w - 10)},${f(top - rh)} ${f(x + w)},${f(top)}" fill="${fill}"/>`;
      out += `<rect x="${f(x + 8)}" y="${f(top - rh - 2)}" width="${f(w - 16)}" height="3" fill="#dfe6ff" opacity=".45"/>`;
      for (let c = 0, n = 1 + Math.floor(r() * 3); c < n; c++) {
        const cx = x + 16 + r() * (w - 40);
        out += `<rect x="${f(cx)}" y="${f(top - rh - 16)}" width="14" height="16" fill="${fill}"/>`;
        for (let p = 0; p < 3; p++) out += `<rect x="${f(cx + 1 + p * 4.5)}" y="${f(top - rh - 21)}" width="3" height="6" fill="${fill}"/>`;
      }
      for (let dx = x + 18; dx < x + w - 24; dx += 34) {
        out += `<rect x="${f(dx)}" y="${f(top - rh + 8)}" width="12" height="14" fill="${r() < lit ? "#ffc979" : "#2b3570"}" ${r() < 0.5 ? 'class="lw"' : ""}/>`;
      }
      for (let wy = top + 14; wy < H - 10; wy += 24) for (let wx = x + 10; wx < x + w - 14; wx += 18)
        if (r() < lit) out += `<rect class="lw" style="animation-delay:${(r() * 6).toFixed(1)}s" x="${f(wx)}" y="${f(wy)}" width="8" height="13" fill="#ffc979"/>`;
      x += w + 2;
    }
    svg.innerHTML = out;
  }
  roofs("city-far", 7, "#1a2257", 0.3, 210);
  roofs("city-near", 19, "#0e1440", 0.24, 170);

  const root = document.documentElement;
  if (!reduced) {
    addEventListener("pointermove", (e) => {
      root.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
    }, { passive: true });
  }
  if (reduced) return;

  const shoot = document.getElementById("shoot");
  if (shoot) {
    setInterval(() => {
      if (document.hidden) return;
      shoot.style.left = 30 + Math.random() * 60 + "%";
      shoot.style.top = 2 + Math.random() * 8 + "%";
      shoot.classList.remove("go"); void shoot.offsetWidth; shoot.classList.add("go");
    }, 13000);
  }
})();
