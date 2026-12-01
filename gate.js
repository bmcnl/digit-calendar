(() => {
  const adminOn = () => { try { return localStorage.getItem("advent-admin") === "1"; } catch { return false; } };
  const TEST = new URLSearchParams(location.search).has("test") || location.hash === "#test" || !window.COUNTDOWN || adminOn();
  const H = window.OPEN_HOUR ?? 8;
  const now = new Date();
  // Prochain 1er décembre à 8h (ou celui de cette année si on est déjà en décembre)
  const year = now.getMonth() === 11 ? now.getFullYear() : now.getFullYear();
  const target = new Date(year, 11, 1, H, 0, 0);
  const KEY = "advent-unlocked";
  const gate = document.getElementById("gate");
  const form = document.getElementById("pw-form");
  const box = document.getElementById("countdown-box");

  const house = gate.querySelector(".gate-house");
  if (window.SHOP_SVG) house.innerHTML = window.SHOP_SVG();
  const btn = document.getElementById("gate-enter");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let entering = false;
  let loaded = false;
  const loadApp = () => { if (loaded) return; loaded = true; const s = document.createElement("script"); s.src = "app.js"; document.body.appendChild(s); };
  const reveal = () => {
    house.innerHTML = ""; // évite deux jeux d'identifiants SVG identiques
    gate.hidden = true;
    const scene = document.getElementById("scene");
    scene.hidden = false; scene.classList.add("enter");
    loadApp();
  };
  const enter = () => {
    if (entering) return; entering = true;
    if (reduced) return reveal();
    // Le zoom ramène aussi l'immeuble au centre de l'écran (utile sur ordinateur, où il est à gauche)
    const r = house.getBoundingClientRect();
    setTimeout(loadApp, 120); // la façade se prépare pendant le zoom, pour qu'il reste fluide
    house.style.setProperty("--dx", `${Math.round(innerWidth / 2 - (r.left + r.width / 2))}px`);
    house.style.setProperty("--dy", `${Math.round(innerHeight / 2 - (r.top + r.height * .46))}px`);
    void gate.offsetWidth; gate.classList.add("zoom");
    setTimeout(reveal, 1250);
  };

  let ok = false; try { ok = localStorage.getItem(KEY) === window.PASSWORD_SHA256; } catch {}
  // Accès discret au champ du code, même pendant le compte à rebours : 5 appuis sur le titre, ou #admin dans l'adresse.
  const showForm = () => { btn.hidden = true; form.hidden = false; document.getElementById("pw").focus({ preventScroll: true }); };
  let taps = 0, tapT;
  gate.querySelector(".gate-title").addEventListener("click", () => { taps++; clearTimeout(tapT); tapT = setTimeout(() => { taps = 0; }, 3000); if (taps >= 5) showForm(); });
  if (location.hash === "#admin") showForm();
  // Une fois le code donné sur cet appareil, « Entrer » ouvre directement ; sinon il montre le champ du code.
  btn.addEventListener("click", () => {
    if (ok) return enter();
    btn.hidden = true; form.hidden = false; document.getElementById("pw").focus({ preventScroll: true });
  });

  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    const ms = target - Date.now();
    if (TEST || ms <= 0) { box.hidden = true; if (form.hidden) btn.hidden = false; return; }
    const t = Math.floor(ms / 1000);
    document.getElementById("cd-d").textContent = Math.floor(t / 86400);
    document.getElementById("cd-h").textContent = pad(Math.floor(t / 3600) % 24);
    document.getElementById("cd-m").textContent = pad(Math.floor(t / 60) % 60);
    document.getElementById("cd-s").textContent = pad(t % 60);
    setTimeout(tick, 1000);
  }
  tick();

  async function sha256(str) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = form.querySelector(".pw-err");
    if (!document.getElementById("pw").value.trim()) { err.textContent = "Il te faut le code, Bibiche."; err.hidden = false; return; }
    err.textContent = "Ce n'est pas le bon code. Réessaie.";
    const h = await sha256(document.getElementById("pw").value.trim());
    if (window.ADMIN_SHA256 && h === window.ADMIN_SHA256) {
      try { localStorage.setItem(KEY, window.PASSWORD_SHA256); localStorage.setItem("advent-admin", "1"); } catch {}
      return enter();
    }
    if (h === window.PASSWORD_SHA256) {
      try { localStorage.setItem(KEY, h); } catch {}
      enter();
    } else {
      form.querySelector(".pw-err").hidden = false;
      form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake");
    }
  });

  // Neige pendant l'attente
  const c = document.getElementById("snow"), ctx = c.getContext("2d");
  c.width = innerWidth; c.height = innerHeight;
  const fl = Array.from({ length: 80 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2 + .6 }));
  (function loop() {
    if (gate.hidden) return;
    ctx.clearRect(0, 0, c.width, c.height); ctx.fillStyle = "rgba(255,255,255,.85)";
    for (const f of fl) { f.y = (f.y + .5) % c.height; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill(); }
    requestAnimationFrame(loop);
  })();
})();
