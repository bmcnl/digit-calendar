// Ambiance du ciel : étoiles, silhouettes de la ville, feux d'artifice lointains, étoile filante, parallaxe.
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Étoiles
  const stars = document.getElementById("stars");
  if (stars) {
    const r = rng(42);
    stars.innerHTML = Array.from({ length: 90 }, () => {
      const s = (r() * 2 + 1).toFixed(1);
      return `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 62).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(r() * 5).toFixed(1)}s;animation-duration:${(2 + r() * 3).toFixed(1)}s"></i>`;
    }).join("");
  }

  // Silhouettes de la ville, avec des fenêtres allumées
  function city(id, seed, fill, lit, h0) {
    const svg = document.getElementById(id);
    if (!svg) return;
    const r = rng(seed), W = 1200, H = 300;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMax slice");
    let x = -20, out = "";
    while (x < W + 20) {
      const w = 50 + r() * 70, h = h0 * (0.55 + r() * 0.45), top = H - h;
      out += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${fill}"/>`;
      if (r() < 0.5) out += `<polygon points="${x.toFixed(0)},${top.toFixed(0)} ${(x + w / 2).toFixed(0)},${(top - 16 - r() * 16).toFixed(0)} ${(x + w).toFixed(0)},${top.toFixed(0)}" fill="${fill}"/>`;
      out += `<rect x="${x.toFixed(0)}" y="${(top - 2).toFixed(0)}" width="${w.toFixed(0)}" height="4" fill="#dfe6ff" opacity=".5"/>`;
      for (let wy = top + 14; wy < H - 10; wy += 20) for (let wx = x + 8; wx < x + w - 10; wx += 16)
        if (r() < lit) out += `<rect class="lw" style="animation-delay:${(r() * 6).toFixed(1)}s" x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="7" height="10" fill="#ffc66b"/>`;
      x += w + (r() < 0.3 ? 6 : 0);
    }
    svg.innerHTML = out;
  }
  city("city-far", 7, "#1c2766", 0.35, 190);
  city("city-near", 19, "#11184a", 0.3, 150);

  // Parallaxe douce (souris) et défilement
  const root = document.documentElement;
  if (!reduced) {
    addEventListener("pointermove", (e) => {
      root.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
    }, { passive: true });
  }
  addEventListener("scroll", () => root.style.setProperty("--sy", Math.min(scrollY / 1400, 1).toFixed(3)), { passive: true });

  if (reduced) return;

  // Étoile filante
  const shoot = document.getElementById("shoot");
  if (shoot) {
    setInterval(() => {
      if (document.hidden) return;
      shoot.style.left = 30 + Math.random() * 60 + "%";
      shoot.style.top = 4 + Math.random() * 24 + "%";
      shoot.classList.remove("go"); void shoot.offsetWidth; shoot.classList.add("go");
    }, 11000);
  }

  // Feux d'artifice au loin
  const cv = document.getElementById("sky-fx");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  let W, H, parts = [], running = false;
  const resize = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
  resize(); addEventListener("resize", resize);
  const cols = ["#ffd77a", "#ff8fa3", "#9bd1ff", "#ffffff", "#b6ffcf"];
  function burst() {
    const x = W * (0.12 + Math.random() * 0.76), y = H * (0.08 + Math.random() * 0.28);
    const c = cols[(Math.random() * cols.length) | 0], n = 46 + ((Math.random() * 30) | 0);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, sp = (Math.random() * 0.5 + 0.7) * dpr * 2.6;
      parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 1, c });
    }
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  function frame() {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.16)"; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.035 * dpr; p.l -= 0.012;
      if (p.l <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = p.l * 0.9; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.7 * dpr, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(frame);
    else { ctx.clearRect(0, 0, W, H); running = false; }
  }
  setTimeout(burst, 1400);
  setInterval(() => { if (!document.hidden) { burst(); if (Math.random() < 0.4) setTimeout(burst, 450); } }, 7000);
})();
