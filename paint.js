// L'immeuble haussmannien de nuit et les 24 pièces éclairées, « peints » en SVG (aplats, pas de contours).
// Le relief d'aquarelle vient des filtres #paint (immeuble) et #hand (scènes), définis dans index.html.
(() => {
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const f = (n) => +n.toFixed(1);

  // ---------- Les 24 pièces (viewBox 0 0 44 84) ----------
  const SKIN = ["#f1c9a5", "#c98f66", "#8a5a3a", "#f6d3b8"];
  const HAIR = ["#3a2a22", "#7a4a2a", "#1d1818", "#c9a05a"];
  const COL = [["#d63a2e", "#2f6a45", "#3b5ca8"], ["#c43a6a", "#2a6a6a", "#d98a2a"], ["#8a3ab0", "#d63a2e", "#2f7a8a"]];
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const person = (x, y, body, skin, hair, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6.5 0q6.5-5 13 0l2 25h-17z" fill="${body}"/><circle cy="-5.6" r="5" fill="${skin}"/><path d="M-5.3 -6q0-6.4 5.3-6.4t5.3 6.4q-5.3-3.4-10.6 0z" fill="${hair}"/><circle cx="-1.8" cy="-5.4" r=".6" fill="#3a2a22"/><circle cx="1.8" cy="-5.4" r=".6" fill="#3a2a22"/></g>`;
  const lamp = `<path d="M22 0v6" stroke="#8a5a3a" stroke-width=".8"/><path d="M16 12q6-9 12 0z" fill="#ffd36e"/><ellipse cx="22" cy="13" rx="6" ry="1.4" fill="#fff3b8"/>`;
  const gifts = (x, y, c) => `<rect x="${x}" y="${y}" width="9" height="7" fill="${c[0]}"/><rect x="${x + 3.8}" y="${y}" width="1.4" height="7" fill="#f6d27a"/><rect x="${x + 6}" y="${y + 3}" width="7" height="5" fill="${c[2]}"/><rect x="${x + 9}" y="${y + 3}" width="1.2" height="5" fill="#f6d27a"/>`;
  const treeSm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -26l8 12h-4l7 10h-5l8 12H-14l8-12h-5l7-10h-4z" fill="#2f6a45"/><path d="M0 -26l4 8-4 3z" fill="#4a9a68" opacity=".7"/><path d="M-9 -2q9 3 18 0" stroke="#fff" stroke-width="1" stroke-opacity=".6" fill="none"/>${dot(-3, -12, 1.5, "#d63a2e")}${dot(4, -6, 1.5, "#f6d27a")}${dot(-6, -3, 1.4, "#f6d27a")}${dot(3, -17, 1.3, "#fff")}<path d="M0 -29l1.4 3 3 .3-2.3 2 .8 3-2.9-1.7-2.9 1.7.8-3-2.3-2 3-.3z" fill="#f6cc5a"/></g>`;

  const SCENES = [
    (v, c) => `${lamp}${treeSm(22, 68, 1.6)}${gifts(4, 62, [c[0], "#f6d27a", c[2]])}${gifts(25, 63, [c[2], "#f6d27a", c[0]])}`,
    (v, c) => `${lamp}<path d="M6 56q16-22 32 0z" fill="#fff" opacity="0"/><g transform="translate(22 44)"><path d="M-9 -3q9-8 18 0l3 26h-24z" fill="#d6262e"/><rect x="-9.5" y="12" width="19" height="3" fill="#2a2024"/><rect x="-2" y="11.4" width="4" height="4.2" fill="none" stroke="#f6d27a" stroke-width="1"/><circle cy="-9" r="6" fill="#f1c9a5"/><path d="M-6 -8q0 11 6 12.5 6-1.5 6-12.5-3 3-6 3t-6-3z" fill="#fff"/><path d="M-6.4 -12q1-9 9-8 5 1 5.4 8z" fill="#d6262e"/><rect x="-6.8" y="-13.2" width="13.6" height="3.4" rx="1.6" fill="#fff"/><circle cx="8" cy="-18" r="2" fill="#fff"/><circle cx="-1.8" cy="-9.6" r=".6" fill="#2a1d18"/><circle cx="1.8" cy="-9.6" r=".6" fill="#2a1d18"/><path d="M-10 4l-6 12" stroke="#d6262e" stroke-width="4" stroke-linecap="round"/><circle cx="-16" cy="17" r="2.4" fill="#2f6a45"/></g><path d="M30 60q8-6 12 6v8H28z" fill="#7a5238"/>`,
    (v, c) => `${lamp}<path d="M22 18l-5 -5q-3-3 0-5 3-2 5 2 2-4 5-2 3 2 0 5z" fill="#2f6a45" opacity="0"/><path d="M14 20q8-6 16 0-8 3-16 0z" fill="#2f6a45"/>${dot(18, 22, 1.4, "#fff")}${dot(22, 23, 1.4, "#fff")}${dot(26, 22, 1.4, "#fff")}<path d="M22 22v-5" stroke="#d63a2e" stroke-width="1.2"/>${person(15, 40, c[0], SKIN[0], HAIR[1])}${person(29, 40, c[1], SKIN[1], HAIR[2])}<path d="M17 36q5 -3 10 0" stroke="#e8606f" stroke-width="0" fill="none"/>`,
    (v, c) => `${lamp}<rect x="3" y="62" width="38" height="5" rx="1" fill="#8a5a3a"/><rect x="5" y="67" width="3" height="14" fill="#6a4228"/><rect x="36" y="67" width="3" height="14" fill="#6a4228"/>${person(22, 36, c[2], SKIN[2], HAIR[0])}<rect x="14" y="55" width="16" height="7" rx="1.5" fill="#fbeedd"/><rect x="14" y="55" width="16" height="2.4" fill="#e8606f"/>${[17, 22, 27].map((x) => `<rect x="${x - .7}" y="49" width="1.4" height="6" fill="#fff"/><ellipse cx="${x}" cy="47.6" rx="1.1" ry="1.8" fill="#ffcf4a"/>`).join("")}`,
    (v, c) => `${lamp}<path d="M2 26q20 10 40 0" stroke="#2f6a45" stroke-width="3" fill="none"/>${dot(8, 29, 1.5, "#d63a2e")}${dot(22, 32, 1.5, "#f6d27a")}${dot(36, 29, 1.5, "#d63a2e")}<rect x="8" y="56" width="16" height="14" fill="${c[0]}"/><rect x="14.6" y="56" width="2.8" height="14" fill="#f6d27a"/><rect x="8" y="61" width="16" height="2.6" fill="#f6d27a"/><rect x="22" y="44" width="14" height="12" fill="${c[2]}"/><rect x="28" y="44" width="2.4" height="12" fill="#f6d27a"/><rect x="22" y="49" width="14" height="2.4" fill="#f6d27a"/><rect x="12" y="46" width="10" height="10" fill="${c[1]}"/><path d="M16 46c-3-5-6-2-3 0zM16 46c3-5 6-2 3 0z" fill="#f6d27a"/><rect x="26" y="70" width="12" height="9" fill="${c[1]}"/>`,
    (v, c) => `${lamp}<path d="M2 20q20 8 40 0" stroke="#2f6a45" stroke-width="3" fill="none"/>${dot(10, 24, 1.4, "#f6d27a")}${dot(22, 26, 1.4, "#d63a2e")}${dot(34, 24, 1.4, "#f6d27a")}<g transform="translate(22 42)"><path d="M-9 0q9-5 18 0l-1 26h-16z" fill="#c43a2e"/>${[-4, 0, 4].map((x, i) => `<circle cx="${x}" cy="${7 + i * 5}" r="1.3" fill="#fff"/>`).join("")}<circle cy="-6" r="5" fill="${SKIN[3]}"/><path d="M-5.4 -7q0-6.6 5.4-6.6t5.4 6.6q-5.4-3.4-10.8 0z" fill="#7a4a2a"/><path d="M-8 2l-7-14M8 2l7-14" stroke="#c43a2e" stroke-width="4" stroke-linecap="round"/><circle cx="-15" cy="-13" r="2.2" fill="${SKIN[3]}"/><circle cx="15" cy="-13" r="2.2" fill="${SKIN[3]}"/></g>`,
    (v, c) => `${lamp}${person(13, 42, c[1], SKIN[1], HAIR[0])}${person(31, 42, c[0], SKIN[0], HAIR[3])}<path d="M10 28l3-10 3 10z" fill="#f6d27a"/><path d="M28 28l3-10 3 10z" fill="#e8606f"/><circle cx="13" cy="17" r="1.2" fill="#fff"/><circle cx="31" cy="17" r="1.2" fill="#fff"/><path d="M19 48l3-6 3 6z" fill="#fff" opacity=".8"/><path d="M22 48v5M20 53h4" stroke="#fff" stroke-width=".9" opacity=".8"/>${dot(20, 38, 1, "#ffe08a")}${dot(24, 36, 1, "#e8606f")}`,
    (v, c) => `<rect x="0" y="52" width="44" height="6" fill="#fff6e6"/><rect x="0" y="58" width="44" height="3" fill="#c9a06a" opacity=".7"/>${dot(36, 12, 4, "#fff3b0")}<path d="M10 20l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.5-2.5 1.5.6-2.8L6 22.9l2.8-.3z" fill="#fff3b0" opacity=".8"/><rect x="8" y="46" width="2.4" height="9" fill="#fbeedd"/><ellipse cx="9.2" cy="44.4" rx="1.4" ry="2.2" fill="#ffcf4a"/><g><ellipse cx="26" cy="49" rx="8" ry="6.4" fill="#201a22"/><circle cx="26" cy="40" r="5.4" fill="#201a22"/><path d="M21.4 36.6l.4-5 3.2 3zM30.6 36.6l-.4-5-3.2 3z" fill="#201a22"/><ellipse cx="24" cy="40" rx="1.1" ry="1.5" fill="#ffd45a"/><ellipse cx="28" cy="40" rx="1.1" ry="1.5" fill="#ffd45a"/><path d="M33 52q8-2 7-10" stroke="#201a22" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>${[[6, 68], [20, 71], [34, 69]].map(([x, y]) => dot(x, y, .8, "#fff")).join("")}`,
  ];

  window.ROOM = (d) => {
    const t = (d - 1) % 8, v = Math.floor((d - 1) / 8);
    return `<svg viewBox="0 0 44 84" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="44" height="84" fill="url(#gRoom${v})"/><rect y="73" width="44" height="11" fill="#b9793f" opacity=".5"/>${SCENES[t](v, COL[v])}</svg>`;
  };

  // ---------- L'immeuble (viewBox 0 0 400 640) ----------
  const FLOORS = [{ y: 106, h: 52, w: 42, dx: 1 }, { y: 212, h: 84, w: 40, dx: 2 }, { y: 330, h: 84, w: 40, dx: 2 }, { y: 448, h: 84, w: 40, dx: 2 }];
  window.WIN_GRID = { x0: 38, pitch: 56, floors: FLOORS };

  const festoon = (x0, x1, y, sag, seg, seed) => {
    const r = rng(seed), n = Math.max(1, Math.round((x1 - x0) / seg)), sw = (x1 - x0) / n;
    let path = "", deco = "";
    for (let i = 0; i < n; i++) {
      const a = x0 + i * sw, m = a + sw / 2, b = a + sw;
      path += `M${f(a)} ${y}Q${f(m)} ${y + sag * 2} ${f(b)} ${y}`;
      [.22, .5, .78].forEach((t, j) => {
        const u = 1 - t, x = u * u * a + 2 * u * t * m + t * t * b, yy = y + 2 * u * t * sag * 2;
        deco += j === 1 ? `<circle cx="${f(x)}" cy="${f(yy + 3)}" r="2.8" fill="${["#d63a2e", "#e8b64c", "#f4a6b5"][Math.floor(r() * 3)]}"/>` : `<circle class="tl" style="--d:${(r() * 2).toFixed(1)}s" cx="${f(x)}" cy="${f(yy)}" r="1.8" fill="#ffe9a8"/>`;
      });
    }
    return `<path d="${path}" fill="none" stroke="#2c6a47" stroke-width="5.5"/><path d="${path}" fill="none" stroke="#5aa57a" stroke-width="2.4" stroke-dasharray="1.6 3.2"/>${deco}`;
  };

  const fir = (cx, y0, y1, hw) => {
    const mid = (y0 + y1) / 2;
    return `<path d="M${cx} ${y0}Q${cx + hw * .45} ${mid} ${cx + hw} ${y1 - 7}q-${hw * .3} 7 -${hw * .5} 2q-${hw * .25} 7 -${hw * .5} 1q-${hw * .25} 7 -${hw * .5} -1q-${hw * .25} 6 -${hw * .5} -2Q${cx - hw * .45} ${mid} ${cx} ${y0}Z" fill="url(#gFir)"/>`;
  };
  const bigTree = (cx, top, base, hw, seed) => {
    const r = rng(seed), h = base - top;
    let o = `<rect x="${cx - 5}" y="${base - 10}" width="10" height="12" fill="#6a4a3a"/>`;
    o += fir(cx, top, top + h * .42, hw * .5) + fir(cx, top + h * .26, top + h * .7, hw * .78) + fir(cx, top + h * .5, base - 4, hw);
    for (let i = 0; i < 16; i++) { const y = top + 14 + r() * (h - 30), w = hw * (.12 + .88 * (y - top) / h) * .8, x = cx + (r() - .5) * 2 * w; o += `<circle cx="${f(x)}" cy="${f(y)}" r="3.3" fill="${["#d63a2e", "#f4a6b5", "#fbeedd", "#e8b64c"][i % 4]}"/><circle cx="${f(x - 1)}" cy="${f(y - 1)}" r=".9" fill="#fff" opacity=".7"/>`; }
    for (let i = 0; i < 12; i++) { const y = top + 10 + r() * (h - 20), w = hw * (.1 + .9 * (y - top) / h) * .85; o += `<circle class="tl" style="--d:${(r() * 2).toFixed(1)}s" cx="${f(cx + (r() - .5) * 2 * w)}" cy="${f(y)}" r="1.7" fill="#ffe9a8"/>`; }
    return o + `<path d="M${cx} ${top - 9}l2.4 5.4 5.8.5-4.4 3.8 1.4 5.7-5.2-3.1-5.2 3.1 1.4-5.7-4.4-3.8 5.8-.5z" fill="#f6cc5a"/>`;
  };

  window.SHOP_SVG = () => {
    const r = rng(8), X = (i) => 38 + 56 * i;
    let roofSeams = "";
    for (let x = 50; x <= 350; x += 26) roofSeams += `<path d="M${x} 78V186" stroke="#fff" stroke-opacity=".3" stroke-width="1.3"/>`;
    let dormers = "", frames = "", rails = "";
    for (let i = 0; i < 6; i++) {
      const x = X(i) + 1;
      dormers += `<path d="M${x - 5} 108L${x + 21} 90l26 18z" fill="#34425c"/><path d="M${x - 5} 108L${x + 21} 90l26 18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" opacity=".9"/><rect x="${x - 3}" y="106" width="48" height="56" fill="#e9dcc3"/><rect x="${x}" y="109" width="42" height="52" fill="#f0b968"/><ellipse cx="${x + 20}" cy="91" rx="11" ry="2.8" fill="#fff"/><rect x="${x - 5}" y="160" width="52" height="5" fill="#e9dcc3"/><ellipse cx="${x + 21}" cy="160" rx="18" ry="2.4" fill="#fff"/>`;
    }
    [[212, 0], [330, 1], [448, 2]].forEach(([y, k]) => {
      for (let i = 0; i < 6; i++) {
        const x = X(i) + 2;
        let top = "";
        if (k === 0) top = `<path d="M${x - 5} ${y - 4}h50v-2q-4-8-11-8h-28q-7 0-11 8z" fill="#ecdfc6"/><ellipse cx="${x + 20}" cy="${y - 13}" rx="12" ry="2.4" fill="#fff"/>`;
        else if (k === 1) top = `<path d="M${x - 6} ${y - 4}L${x + 20} ${y - 18}L${x + 46} ${y - 4}z" fill="#ecdfc6"/><path d="M${x - 6} ${y - 4}L${x + 20} ${y - 18}L${x + 46} ${y - 4}" fill="none" stroke="#fff" stroke-width="1.8" opacity=".85"/>`;
        else top = `<rect x="${x - 6}" y="${y - 11}" width="52" height="8" fill="#ecdfc6"/><ellipse cx="${x + 20}" cy="${y - 11}" rx="20" ry="2.6" fill="#fff"/>`;
        frames += `<rect x="${x - 3}" y="${y - 4}" width="46" height="94" fill="#ecdfc6"/>${top}<rect x="${x}" y="${y}" width="40" height="84" fill="#f0b968"/><rect x="${x - 6}" y="${y + 84}" width="52" height="6" fill="#ecdfc6"/><ellipse cx="${x + 20}" cy="${y + 84}" rx="18" ry="2.6" fill="#fff"/>`;
      }
      const by = y + 88;
      rails += `<rect x="24" y="${by + 12}" width="352" height="7" fill="#e9dcc3"/><rect x="30" y="${by}" width="340" height="13" fill="url(#pIron)"/><path d="M30 ${by + 1}H370" stroke="#1c1c26" stroke-width="2"/><ellipse cx="200" cy="${by + 12}" rx="168" ry="2.6" fill="#fff"/>${festoon(32, 368, by + 1, 5, 62, 20 + k)}`;
    });
    const door = `<path d="M170 640V600Q170 568 200 568Q230 568 230 600V640Z" fill="url(#gDoor)"/><path d="M170 640V600Q170 568 200 568Q230 568 230 600V640" fill="none" stroke="#f0e2c8" stroke-width="4"/><path d="M200 570V640" stroke="#7a1218" stroke-width="2"/><path d="M178 600Q200 578 222 600" stroke="#f8c9c0" stroke-width="1.4" fill="none" opacity=".7"/><path d="M180 640V610Q180 592 190 588M220 640V610Q220 592 210 588" stroke="#e8606f" stroke-width="1.2" fill="none" opacity=".6"/><rect x="172" y="560" width="56" height="8" rx="2" fill="#e8b64c"/><circle cx="200" cy="610" r="12" fill="none" stroke="#2c6a47" stroke-width="6"/><circle cx="200" cy="610" r="12" fill="none" stroke="#5aa57a" stroke-width="2" stroke-dasharray="1.6 3"/>${[[190, 606], [210, 606], [200, 622], [194, 616], [207, 616]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2" fill="${i % 2 ? "#f4a6b5" : "#d63a2e"}"/>`).join("")}<circle cx="193" cy="625" r="2" fill="#f0c862"/><circle cx="207" cy="625" r="2" fill="#f0c862"/>`;
    const shop = `<rect x="34" y="560" width="128" height="80" fill="#1f3d32"/><rect x="34" y="560" width="128" height="24" fill="#183228"/><text x="98" y="577" text-anchor="middle" font-family="Josefin Sans, sans-serif" font-weight="700" font-size="8.6" fill="#f3e6cb" letter-spacing=".6">MAISON DES SURPRISES</text><rect x="40" y="590" width="68" height="46" fill="url(#gShop)"/><rect x="116" y="590" width="40" height="50" fill="#264a3c"/><rect x="122" y="596" width="28" height="30" fill="url(#gShop)"/><circle cx="136" cy="611" r="8" fill="none" stroke="#2c6a47" stroke-width="4"/><circle cx="136" cy="611" r="8" fill="none" stroke="#5aa57a" stroke-width="1.4" stroke-dasharray="1.4 2.6"/><circle cx="136" cy="620" r="2.4" fill="#d63a2e"/>
      <rect x="46" y="614" width="12" height="18" fill="#d63a2e"/><rect x="50.4" y="614" width="3" height="18" fill="#f6d27a"/><rect x="60" y="620" width="14" height="12" fill="#2f6aa8"/><rect x="65.4" y="620" width="3" height="12" fill="#f6d27a"/><rect x="76" y="610" width="12" height="22" fill="#e8b64c"/><rect x="80.4" y="610" width="3" height="22" fill="#d63a2e"/><rect x="90" y="622" width="14" height="10" fill="#d63a2e"/>
      ${[48, 70, 92].map((x, i) => `<path d="M${x} 594q4 10 0 16" stroke="${["#d63a2e", "#2c6a47", "#e8b64c"][i]}" stroke-width="2.4" fill="none"/>`).join("")}<ellipse cx="98" cy="560" rx="60" ry="3" fill="#fff"/>`;
    const cafe = `<rect x="240" y="566" width="132" height="74" fill="#3a2330"/><rect x="246" y="596" width="120" height="44" fill="url(#gShop)"/>${[[262, 616], [290, 618]].map(([x, y], i) => `<circle cx="${x}" cy="${y - 7}" r="4.2" fill="${["#c98f66", "#f1c9a5"][i]}"/><path d="M${x - 6} ${y + 14}q6-24 12 0z" fill="${["#c43a3a", "#2f6a45"][i]}"/>`).join("")}<ellipse cx="276" cy="626" rx="16" ry="2.6" fill="#8a5a3a"/><path d="M276 626v10" stroke="#6a4228" stroke-width="2"/><rect x="326" y="608" width="26" height="16" rx="2" fill="#fbeedd"/><path d="M330 612h18M330 616h14" stroke="#c9a06a" stroke-width="1.3"/>${[[310, 610], [345, 600]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff3b0" opacity=".9"/>`).join("")}
      <path d="M236 570L246 566H366L376 570V594Q371 600 366 594Q361 600 356 594Q351 600 346 594Q341 600 336 594Q331 600 326 594Q321 600 316 594Q311 600 306 594Q301 600 296 594Q291 600 286 594Q281 600 276 594Q271 600 266 594Q261 600 256 594Q251 600 246 594Q241 600 236 594Z" fill="#e2492e"/><path d="M246 566L240 594M266 566L261 594M286 566L281 594M306 566L301 594M326 566L321 594M346 566L341 594M366 566L361 594" stroke="#c4351f" stroke-width="2.4" opacity=".7"/><text x="306" y="585" text-anchor="middle" font-family="Yellowtail, cursive" font-size="16" fill="#fff0dc">chez Bibiche</text>${festoon(238, 374, 564, 4, 42, 31)}<ellipse cx="306" cy="566" rx="66" ry="2.6" fill="#fff"/>`;

    return `<svg class="shop-art" viewBox="0 0 400 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="gZinc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6c8a"/><stop offset="1" stop-color="#394762"/></linearGradient>
        <linearGradient id="gDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e03a2c"/><stop offset="1" stop-color="#b31f1c"/></linearGradient>
        <linearGradient id="gShop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6ae"/><stop offset="1" stop-color="#f2a95a"/></linearGradient>
        <linearGradient id="gFir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8a5e"/><stop offset="1" stop-color="#1c4f36"/></linearGradient>
        <radialGradient id="gLamp"><stop offset="0" stop-color="#fff2c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
        <pattern id="pStone" width="64" height="36" patternUnits="userSpaceOnUse"><rect width="64" height="36" fill="#e6d2ad"/><rect x="2" y="2" width="28" height="15" rx="4" fill="#b98962"/><rect x="33" y="2" width="29" height="15" rx="4" fill="#a8774f"/><rect x="-12" y="20" width="26" height="14" rx="4" fill="#c49670"/><rect x="17" y="20" width="30" height="14" rx="4" fill="#b2825a"/><rect x="50" y="20" width="22" height="14" rx="4" fill="#a8774f"/><circle cx="14" cy="9" r="2" fill="#d4ab86" opacity=".6"/><circle cx="40" cy="27" r="2.2" fill="#8f6240" opacity=".5"/></pattern>
        <pattern id="pIron" width="28" height="13" patternUnits="userSpaceOnUse"><path d="M3 0V13M25 0V13" stroke="#1c1c26" stroke-width="1.6"/><path d="M14 1.5c-6 1.6-6 5 0 5s6 3.4 0 5M14 1.5c6 1.6 6 5 0 5s-6 3.4 0 5" fill="none" stroke="#1c1c26" stroke-width="1.2"/><circle cx="14" cy="6.5" r="1.6" fill="none" stroke="#1c1c26" stroke-width="1.1"/></pattern>
      </defs>
      <g filter="url(#paint)">
        <g transform="translate(330 42) rotate(-14)"><path d="M-14 4q0-8 12-8t14 6l7-4-2 8q-4 5-10 5h-12q-9 0-9-7z" fill="#d9a85a"/><path d="M12 -2l8-4v6zM-16 4l-6 10M-8 10l-4 10M6 10l4 10M12 8l8 8" stroke="#d9a85a" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M14 -4l2-8m-2 8l6-6m-6 6l-1-7" stroke="#d9a85a" stroke-width="1.6" fill="none"/></g>
        <path d="M28 36Q120 56 200 40T372 36" stroke="#1c1c26" stroke-width="1.1" fill="none"/>${[...Array(26)].map((_, i) => { const t = i / 25, x = 28 + t * 344, y = 36 + Math.sin(t * Math.PI * 3) * 6 + (t < .5 ? t : 1 - t) * 8; return `<ellipse class="tl" style="--d:${((i * .31) % 2).toFixed(1)}s" cx="${f(x)}" cy="${f(y + 5)}" rx="3.2" ry="4" fill="${["#ffe08a", "#ff8a6b", "#fff2c8", "#9fe0b0"][i % 4]}"/>`; }).join("")}
        <rect x="52" y="22" width="34" height="58" fill="url(#pStone)"/><rect x="47" y="16" width="44" height="9" fill="#e9dcc3"/><ellipse cx="69" cy="16" rx="23" ry="4" fill="#fff"/>
        <rect x="184" y="44" width="26" height="34" fill="url(#pStone)"/><rect x="180" y="38" width="34" height="8" fill="#e9dcc3"/><ellipse cx="197" cy="38" rx="18" ry="3.4" fill="#fff"/>
        <rect x="316" y="24" width="34" height="56" fill="url(#pStone)"/><rect x="311" y="18" width="44" height="9" fill="#e9dcc3"/><ellipse cx="333" cy="18" rx="23" ry="4" fill="#fff"/>
        <path d="M20 192L46 74H354L380 192Z" fill="url(#gZinc)"/>${roofSeams}<path d="M44 74H356" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M26 186H374" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>${dormers}
        <rect x="22" y="190" width="356" height="14" fill="#e9dcc3"/><path d="M22 204H378" stroke="#a58b66" stroke-width="1.6"/><ellipse cx="200" cy="190" rx="176" ry="2.8" fill="#fff"/>
        <rect x="28" y="204" width="344" height="352" fill="url(#pStone)"/><rect x="28" y="204" width="13" height="352" fill="#e9dcc3" opacity=".95"/><rect x="359" y="204" width="13" height="352" fill="#e9dcc3" opacity=".95"/>
        ${frames}${rails}
        <rect x="28" y="556" width="344" height="84" fill="url(#pStone)"/>
        ${shop}${cafe}${door}
        <path d="M-6 640V556h40v84z" fill="#000" opacity="0"/>
        ${bigTree(374, 520, 640, 34, 6)}${bigTree(18, 540, 640, 26, 9)}
        <path d="M340 442l3 7 7.4.6-5.6 4.8 1.7 7.2-6.5-3.9-6.5 3.9 1.7-7.2-5.6-4.8 7.4-.6z" fill="#f6cc5a"/>
        <rect x="9.5" y="560" width="5" height="80" fill="#15151f"/><rect x="5" y="548" width="14" height="14" rx="3" fill="#ffe9a8"/><circle cx="12" cy="555" r="26" fill="url(#gLamp)" opacity=".7"/>
        <path d="M-10 636Q60 626 120 634T260 632T410 634V644H-10Z" fill="#fff"/>
      </g>
    </svg>`;
  };
})();
