// La devanture et les 24 friandises, « peintes » en SVG : aplats doux, reflets, grain, pas de contours.
// Le relief de pinceau vient des filtres #paint (devanture) et #hand (friandises), définis dans index.html.
(() => {
  const f = (n) => +n.toFixed(1);
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- Les friandises (viewBox 0 0 44 56) ----------
  const sh = '<ellipse cx="22" cy="52.5" rx="15" ry="2.4" fill="#6b2230" opacity=".28"/>';
  const hi = (d, o = 0.5, w = 1.6) => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dots = (pts, c, r = 1.3) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
  const holly = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0q-8-6-9 2 4 4 9-2zM0 0q8-6 9 2-4 4-9-2z" fill="#2f6a45"/><path d="M-8 1l7-1M8 1l-7-1" stroke="#9ed0a8" stroke-width=".6" opacity=".7"/><circle cx="-1" cy="1" r="1.7" fill="#d8283f"/><circle cx="2" cy="1.5" r="1.7" fill="#c21f38"/><circle cx="0" cy="-.8" r="1.5" fill="#e8445a"/></g>`;

  const T = [
    (v) => { const b = v ? "#a8683a" : "#cf9658", k = v ? "#d8283f" : "#e8445a"; return `${sh}<circle cx="22" cy="15" r="8.6" fill="${b}"/><path d="M9 25q13-5 26 0l1 6q-7-3-10 0l2 17q0 4-4 4h-3q-3 0-4-4l2-17q-3-3-10 0z" fill="${b}"/><path d="M12 28q10 3 20 0" stroke="#000" stroke-opacity=".12" fill="none" stroke-width="1.6"/><path d="M13 11.5q9 4 18 0" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="1 2.6"/><path d="M9.5 28.5l-1 2.2q2 1 4 .2M34.5 28.5l1 2.2q-2 1-4 .2" stroke="#fff" fill="none" stroke-width="1.7" stroke-linecap="round"/><circle cx="19" cy="14" r="1.1" fill="#4a2a1c"/><circle cx="25" cy="14" r="1.1" fill="#4a2a1c"/><path d="M19.6 18q2.4 2 4.8 0" fill="none" stroke="#4a2a1c" stroke-width="1" stroke-linecap="round"/>${dots([[22, 30], [22, 36]], k, 1.9)}<path d="M18 47h8" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>${hi("M15 10q4-3 8-2", .4)}`; },
    (v) => { const w = v ? "#a8683a" : "#d4a06a", r = v ? "#f7d6dc" : "#fbf2f0"; return `${sh}<rect x="8" y="30" width="28" height="21" rx="2" fill="${w}"/><path d="M3 32L22 11l19 21z" fill="${r}"/><path d="M3 32L22 11l19 21" stroke="#e9b8c0" stroke-width="1.2" fill="none" opacity=".8"/><path d="M5 31q4 3 8 0 4 3 8 0 4 3 8 0 4 3 8 0" fill="${r}" stroke="${r}" stroke-width="2"/><path d="M19 51v-9q3-4 6 0v9z" fill="#c21f38"/><rect x="11" y="35" width="6" height="6" rx="1" fill="#ffe3a8"/><rect x="28" y="35" width="6" height="6" rx="1" fill="#ffe3a8"/>${dots([[14, 24], [22, 19], [30, 24]], "#d8283f", 1.5)}<path d="M9 46h6M29 46h6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>${hi("M10 33v14", .25)}`; },
    (v) => `${sh}<path d="M5 50q0-26 17-26t17 26z" fill="${v ? "#4a2a22" : "#5e3426"}"/><path d="M8 37q14-20 28 0q-3-3-5 2-3-5-6 2-3-6-6 1-3-6-6 1-2-4-5-1z" fill="#fff"/><path d="M12 33q8-6 16-4" stroke="#fff" stroke-opacity=".9" stroke-width="2" fill="none" stroke-linecap="round"/>${holly(22, 22)}${hi("M9 46q2-8 6-11", .25)}`,
    (v) => { const c = v ? "#e8a0b4" : "#f4c24a", f1 = v ? "#fff" : "#f7b7c6"; return `${sh}<path d="M10 33h24l-4 18H14z" fill="${c}"/><path d="M15 33l1.5 18M22 33v18M29 33l-1.5 18" stroke="#000" stroke-opacity=".1" stroke-width="1.4"/><ellipse cx="22" cy="32" rx="13.5" ry="5.4" fill="${f1}"/><ellipse cx="22" cy="25.5" rx="10.5" ry="5" fill="${f1}"/><ellipse cx="22" cy="19.5" rx="6.8" ry="4.2" fill="${f1}"/>${hi("M13 30q6 2 12 0", .6)}<circle cx="22" cy="14.5" r="3.4" fill="#d8283f"/>${dots([[17, 24], [27, 26], [20, 31], [26, 20]], "#d8283f", .9)}${dots([[15, 28], [29, 30]], "#2f6a45", .9)}`; },
    (v) => { const c = v ? "#5a3426" : "#f08aa0", t = v ? "#8a5a44" : "#f7b6c4"; return `${sh}<ellipse cx="22" cy="51" rx="19" ry="3" fill="#fff1dc"/><rect x="7" y="35" width="30" height="14" rx="2" fill="${c}"/><rect x="10" y="25" width="24" height="11" rx="2" fill="${t}"/><path d="M8 35q3 4 6 0 3 4 6 0 3 4 6 0 3 4 6 0 3 4 6 0" fill="#fff" stroke="#fff" stroke-width="2"/><path d="M10 25q3 3.5 6 0 3 3.5 6 0 3 3.5 6 0 3 3.5 6 0" fill="#fff" stroke="#fff" stroke-width="1.6"/>${dots([[15, 21], [22, 19], [29, 21]], "#d8283f", 2.4)}${dots([[16, 18.5], [30, 18.5]], "#2f6a45", 1.4)}${hi("M9 42h26", .22, 1.2)}`; },
    (v) => { const a = v ? "#2f7a4f" : "#d8283f"; return `${sh}<path d="M13 52V19q0-9 9-9t9 9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M13 52V19q0-9 9-9t9 9" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 4.5"/><path d="M13 52V19q0-9 9-9t9 9" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round" transform="translate(-1.4 -1.4)"/><path d="M22 52V28q0-6 6-6" fill="none" stroke="#fff" stroke-width="0"/><path d="M33 50V24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M33 50V24" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 4"/>`; },
    (v) => `${sh}<rect x="3" y="27" width="32" height="20" rx="9" fill="${v ? "#6a3a2a" : "#7a4430"}"/><ellipse cx="35" cy="37" rx="7.5" ry="10" fill="${v ? "#8a5a44" : "#9a6044"}"/><path d="M35 37m-4 0a4 5 0 1 0 8 0a2.4 3 0 1 0-4.8 0a1 1.5 0 1 0 2 0" fill="none" stroke="#f7e6cf" stroke-width="1.3"/><path d="M6 31q4-3 7 0t7-1 7 1" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M5 43q15 4 29 0" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/>${holly(14, 26)}${dots([[24, 27.5], [28, 28]], "#d8283f", 1.3)}${hi("M6 36q8-3 18-1", .25)}`,
    (v) => `${sh}<circle cx="22" cy="34" r="16.5" fill="${v ? "#c4844a" : "#e0a96b"}"/><path d="M22 34m-3 0a3 3 0 1 1 6 0a7 7 0 1 1-14 0a11 11 0 1 1 22 0" fill="none" stroke="${v ? "#8a5230" : "#a86a3a"}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><path d="M9 28q13-9 26 0M12 42q10 6 22-2" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".92"/><path d="M14 22q4-4 9-4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>`,
    (v) => `${sh}<path d="M22 6l5.2 13 14 .9-10.8 9 3.6 13.6L22 34.4l-12 8.1 3.6-13.6-10.8-9 14-.9z" fill="${v ? "#f1b6c4" : "#e6b350"}"/>${dots([[22, 17], [14, 27], [30, 27], [17, 38], [27, 38]], v ? "#fff" : "#fff6dc", 1.7)}${hi("M13 20l5-9", .5)}<path d="M20 28q2 2 4 0" stroke="#fff" fill="none" stroke-width="1.3" opacity=".8"/>`,
    (v) => { const a = v ? "#a7d6b0" : "#f48aa4", b = v ? "#dff1d6" : "#f9c1ce"; return `${sh}<ellipse cx="22" cy="43" rx="15" ry="5.8" fill="${a}"/><ellipse cx="22" cy="38.6" rx="14.4" ry="3.2" fill="#fff7ea"/><path d="M7.5 33q0-14 14.5-14t14.5 14q-14.5 5-29 0z" fill="${b}"/><path d="M8 33q14 4 28 0" stroke="${a}" stroke-width="3.4" fill="none" stroke-linecap="round"/>${hi("M12 28q1-6 7-8", .6, 2)}${dots([[27, 26], [31, 30]], "#fff", .9)}`; },
    (v) => { const c = v ? "#f2b0bf" : "#d8283f"; return `${sh}<circle cx="22" cy="34" r="16" fill="${c}"/><circle cx="22" cy="34" r="16" fill="url(#gBall)"/><rect x="18.5" y="14" width="7" height="5.6" rx="1.4" fill="#e6b350"/><path d="M22 14v-3.5q0-3 3-3" stroke="#e6b350" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M9 33q13 7 26 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M11 40q11 7 22 0" stroke="#e6b350" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".9"/>${hi("M12 27q2-7 8-9", .6, 2.2)}`; },
    (v) => { const g = v ? "#2f7a4f" : "#3a8a5c"; return `${sh}<ellipse cx="22" cy="51" rx="18" ry="3" fill="#fff1dc"/><path d="M22 7L36 24q-3 2-6 0l8 12q-3 2-7 0l8 14H3l8-14q-4 2-7 0l8-12q-3 2-6 0z" fill="${g}"/><path d="M22 7L30 22q-4 2-8-1z" fill="#fff" opacity=".16"/><path d="M8 38q14 4 28 0M12 26q10 3 20 0" stroke="#fff" stroke-opacity=".75" stroke-width="2" fill="none" stroke-linecap="round"/>${dots([[16, 44], [27, 41], [21, 32], [26, 21], [15, 33], [30, 46], [22, 14]], "#fff", 1.1)}${dots([[24, 45], [18, 38]], "#d8283f", 1.5)}<path d="M22 .6l2.2 4.6 5 .6-3.7 3.4 1 5L22 11.5l-4.5 2.7 1-5-3.7-3.4 5-.6z" fill="${v ? "#f6cc5a" : "#f48aa4"}"/>`; },
  ];

  // Du 1 au 12, puis du 13 au 24 dans une autre teinte ; le 24 est le sapin en gâteau, la grande pièce de la vitrine.
  window.TREAT = (d) => `<svg viewBox="0 0 44 56" aria-hidden="true">${T[(d - 1) % 12](d > 12 ? 1 : 0)}</svg>`;

  // ---------- La devanture ----------
  const robin = (x, y, s = 1, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})"><path d="M10 6q10-1 12 7-8 0-13-3z" fill="#7a5238"/><ellipse cx="0" cy="0" rx="11" ry="9.4" fill="#8f6444"/><path d="M-9 1q4 10 12 8 6-3 5-11-8 4-17 3z" fill="#ee6a3d"/><circle cx="-6" cy="-6" r="6.4" fill="#8f6444"/><path d="M-11 -4q3 4 8 2l-1-6z" fill="#ee6a3d"/><path d="M-12 -6l-5 1.6 5 1.5z" fill="#3b2a20"/><circle cx="-7.4" cy="-7" r="1.3" fill="#1d130e"/><circle cx="-7" cy="-7.4" r=".4" fill="#fff"/><path d="M-3 9l-1 6M3 9l1 6" stroke="#3b2a20" stroke-width="1.2" stroke-linecap="round"/><path d="M-4 -2q6 3 10-1" stroke="#fff" stroke-opacity=".25" stroke-width="1.4" fill="none"/></g>`;

  const stripes = (x, y0, y1, w) => { let o = ""; for (let y = y0; y < y1; y += 14) o += `<path d="M${x} ${y + 14}l${w} -9v7l-${w} 9z" fill="#f9c9cf" opacity=".85"/>`; return o; };

  const win = (x) => {
    const w = 144, top = 120, bot = 404;
    const p = `M${x} ${bot}V${top + 58}Q${x} ${top} ${x + w / 2} ${top}Q${x + w} ${top} ${x + w} ${top + 58}V${bot}Z`;
    let shelves = "";
    for (let k = 0; k < 4; k++) shelves += `<rect x="${x + 5}" y="${216 + 56 * k}" width="${w - 10}" height="6.5" rx="2" fill="#fff0d8"/><rect x="${x + 5}" y="${222 + 56 * k}" width="${w - 10}" height="3" fill="#c07a4a" opacity=".35"/>`;
    return `<path d="${p}" fill="url(#gWin)"/><path d="${p}" fill="url(#gGlow)"/>${shelves}
      <path d="${p}" fill="none" stroke="#9c1229" stroke-width="7"/><path d="${p}" fill="none" stroke="#f6a9aa" stroke-width="1.6" stroke-opacity=".75" transform="translate(0 0)"/>
      <path d="M${x - 9} 414Q${x - 5} 392 ${x + 14} 398Q${x + 30} 386 ${x + 50} 397Q${x + 72} 385 ${x + 96} 397Q${x + 120} 389 ${x + 136} 398Q${x + 153} 394 ${x + w + 9} 414Z" fill="url(#gSnow)"/>
      <rect x="${x - 2}" y="410" width="${w + 4}" height="34" fill="url(#gSkirt)"/>${[...Array(16)].map((_, i) => `<path d="M${x + 4 + i * 9} 412Q${x + 6 + i * 9} 428 ${x + 4 + i * 9} 444" stroke="#3d0b22" stroke-opacity=".35" stroke-width="1.3" fill="none"/>`).join("")}${[...Array(6)].map((_, i) => `<path d="M${x + 12 + i * 24} 414q3 14 0 26" stroke="#d4668c" stroke-opacity=".32" stroke-width="1.6" fill="none"/>`).join("")}`;
  };

  const cobbles = () => {
    const r = rng(11), cols = ["#e9a6a6", "#dc8f8a", "#f2c3a8", "#cfdcb4", "#e8b690", "#e59aa6", "#f0cdb8"];
    let o = "";
    for (let row = 0; row < 7; row++) {
      const y = 456 + row * 15, half = 38 + row * 15, n = 4 + row * 2;
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : i / (n - 1), cx = 200 - half + t * 2 * half + (row % 2 ? 4 : -2), w = 11 + row * 1.6 + r() * 4;
        o += `<ellipse cx="${f(cx)}" cy="${f(y + r() * 4)}" rx="${f(w)}" ry="${f(5.2 + row * .9)}" fill="${cols[Math.floor(r() * cols.length)]}" opacity=".95"/>`;
      }
    }
    return o;
  };

  const treeLayer = (cx, y0, y1, hw) => `<path d="M${cx} ${y0}Q${cx + hw * .5} ${y0 + (y1 - y0) * .5} ${cx + hw} ${y1 - 8}q-${hw * .25} 8 -${hw * .5} 3q-${hw * .25} 8 -${hw * .5} 2q-${hw * .25} 8 -${hw * .5} 3q-${hw * .25} 8 -${hw * .5} -3q-${hw * .25} 6 -${hw * .5} -2q-${hw * .25} 6-${hw * .5} -3Q${cx - hw * .5} ${y0 + (y1 - y0) * .5} ${cx} ${y0}Z" fill="url(#gTree)"/>`;

  window.SHOP_SVG = () => {
    const r = rng(5);
    let garland = "";
    for (let x = 6; x < 396; x += 15) garland += `<g transform="translate(${x} ${70 + Math.sin(x / 38) * 4}) rotate(${(r() - .5) * 50})"><path d="M0 0q9-9 18-4-6 8-18 4z" fill="${r() > .5 ? "#2f6a45" : "#3a8458"}"/><path d="M2 -1q7-5 13-3" stroke="#bfe6c8" stroke-width=".8" fill="none" opacity=".7"/></g>`;
    let berries = "";
    for (let x = 12; x < 392; x += 21) berries += `<circle cx="${x + r() * 6}" cy="${72 + r() * 8}" r="${3 + r() * 1.4}" fill="${["#d8283f", "#f48aa4", "#f9c9d2", "#c21f38"][Math.floor(r() * 4)]}"/>`;
    let snowTips = "";
    for (let x = 14; x < 394; x += 27) snowTips += `<ellipse cx="${x + r() * 8}" cy="${64 + Math.sin(x / 38) * 4}" rx="${6 + r() * 4}" ry="2.2" fill="#fff" opacity=".95" transform="rotate(${(r() - .5) * 24} ${x} 66)"/>`;
    let lightsDots = "";
    for (let x = 14; x < 390; x += 11) lightsDots += `<circle cx="${x}" cy="${123}" r="1.7" fill="#ffe08a"/>`;
    const spokes = [...Array(5)].map((_, i) => { const a = Math.PI * (1 - i / 4); return `<path d="M200 150L${f(200 + Math.cos(a) * 24)} ${f(150 - Math.sin(a) * 26)}" stroke="#a3122e" stroke-width="2.4"/>`; }).join("");
    const berriesW = [[181, 232, "#d8283f"], [192, 214, "#f48aa4"], [214, 216, "#d8283f"], [222, 236, "#f9c9d2"], [200, 256, "#c21f38"], [182, 246, "#f48aa4"], [219, 250, "#d8283f"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/>`).join("");
    const tree = [[350, 410, 452, 26], [350, 436, 494, 36], [350, 466, 538, 46]].map((a) => treeLayer(...a)).join("");
    const ball = [[336, 450, "#d8283f"], [358, 462, "#f9c9d2"], [344, 490, "#fff2dc"], [368, 498, "#d8283f"], [330, 512, "#f48aa4"], [354, 520, "#e6b350"], [376, 526, "#fff2dc"], [340, 530, "#d8283f"], [352, 438, "#e6b350"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${c}"/><circle cx="${x - 1.4}" cy="${y - 1.5}" r="1.2" fill="#fff" opacity=".7"/>`).join("");
    const tl = [[342, 432], [358, 444], [336, 474], [366, 482], [350, 508], [324, 520], [372, 514], [346, 530]].map(([x, y], i) => `<circle class="tl" style="--d:${(i * .4).toFixed(1)}s" cx="${x}" cy="${y}" r="2" fill="#ffe9a8"/>`).join("");

    return `<svg class="shop-art" viewBox="0 0 400 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2324a"/><stop offset="1" stop-color="#b01631"/></linearGradient>
        <linearGradient id="gRedDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bd1830"/><stop offset="1" stop-color="#930f28"/></linearGradient>
        <linearGradient id="gWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a8"/><stop offset=".55" stop-color="#ffc07a"/><stop offset="1" stop-color="#f29458"/></linearGradient>
        <radialGradient id="gGlow" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <linearGradient id="gSkirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e2552"/><stop offset="1" stop-color="#5e1237"/></linearGradient>
        <linearGradient id="gSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f0dde6"/></linearGradient>
        <linearGradient id="gTree" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a9a68"/><stop offset="1" stop-color="#1f5a3b"/></linearGradient>
        <linearGradient id="gDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3122e"/><stop offset="1" stop-color="#7a0d24"/></linearGradient>
        <linearGradient id="gTrunk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3f33"/><stop offset="1" stop-color="#8a6652"/></linearGradient>
        <radialGradient id="gBall" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
        <linearGradient id="gGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#f1dfe8"/></linearGradient>
      </defs>
      <g filter="url(#paint)">
        <rect x="-6" y="-4" width="16" height="480" fill="url(#gTrunk)"/>
        <path d="M2 40v18M4 130v26M2 230v22M5 330v20" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".9"/>
        <rect x="8" y="76" width="384" height="368" rx="5" fill="url(#gRed)"/>
        ${stripes(8, 80, 440, 10)}${stripes(382, 80, 440, 10)}
        <rect x="8" y="76" width="384" height="44" fill="url(#gRedDark)"/>${lightsDots}
        <text x="200" y="108" text-anchor="middle" font-family="Yellowtail, cursive" font-size="31" fill="#fbe7d4" letter-spacing=".5">Maison des Surprises</text>
        <path d="M176 150Q176 124 200 124Q224 124 224 150Z" fill="url(#gWin)"/>${spokes}<path d="M176 150Q176 124 200 124Q224 124 224 150" fill="none" stroke="#a3122e" stroke-width="3"/><path d="M178 132Q200 122 222 132" stroke="#fff" stroke-opacity=".45" fill="none" stroke-width="1.6"/>
        ${win(18)}${win(238)}
        <path d="M172 444V170Q172 150 200 150Q228 150 228 170V444Z" fill="url(#gDoor)"/>
        <path d="M172 444V170Q172 150 200 150Q228 150 228 170V444" fill="none" stroke="#f8c9ce" stroke-width="3.2"/>
        <rect x="179" y="168" width="19" height="86" rx="2" fill="url(#gWin)"/><rect x="202" y="168" width="19" height="86" rx="2" fill="url(#gWin)"/>
        ${[178, 194, 210].map((x) => `<rect x="${x}" y="338" width="13" height="96" rx="1.5" fill="#8a0f27" stroke="#e8606f" stroke-width="1.4" stroke-opacity=".7"/>`).join("")}
        <rect x="188" y="300" width="24" height="5" rx="2" fill="#e6b350"/><circle cx="219" cy="318" r="3.6" fill="#f0c862"/><circle cx="218" cy="317" r="1.2" fill="#fff" opacity=".7"/>
        <circle cx="200" cy="234" r="22.5" fill="none" stroke="#2f6a45" stroke-width="11"/><circle cx="200" cy="234" r="22.5" fill="none" stroke="#5aa57a" stroke-width="3.6" stroke-dasharray="2 4"/>${berriesW}
        <path d="M184 222q6-9 16-8M214 220q-5-9-12-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
        <rect x="190" y="228" width="20" height="10" rx="1.5" fill="#fbf0e0" transform="rotate(-4 200 233)"/><text x="200" y="236" text-anchor="middle" font-family="Josefin Sans, sans-serif" font-weight="700" font-size="6.6" fill="#8a0f27" transform="rotate(-4 200 233)" letter-spacing=".6">OPEN</text>
        <path d="M0 454Q60 436 130 448T270 446T400 440V560H0Z" fill="url(#gGround)"/>
        <path d="M0 470Q70 456 140 468T290 464T400 458" stroke="#e8c9d8" stroke-width="3" fill="none" opacity=".5"/>
        ${cobbles()}
        <path d="M0 530Q90 520 170 532T330 528T400 524V560H0Z" fill="#fff" opacity=".9"/>
        <g transform="rotate(-4 46 490)"><path d="M26 520L22 452M66 520L70 452" stroke="#b98a55" stroke-width="3.4" stroke-linecap="round"/><rect x="24" y="456" width="44" height="58" rx="2" fill="#2e3a47" stroke="#c9975c" stroke-width="4.5"/><text x="46" y="478" text-anchor="middle" font-family="Yellowtail, cursive" font-size="9.6" fill="#f6f1e6">Une friandise</text><text x="46" y="492" text-anchor="middle" font-family="Yellowtail, cursive" font-size="9.6" fill="#f6f1e6">par jour</text><path d="M34 502h24M40 507h12" stroke="#f6f1e6" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>${[[28, 450, "#f48aa4"], [38, 446, "#f9c9d2"], [50, 448, "#d8283f"], [60, 451, "#f48aa4"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/>`).join("")}<path d="M26 452q10-9 40 0" stroke="#2f6a45" stroke-width="4" fill="none" stroke-linecap="round"/></g>
        ${robin(116, 508, 1.05)}${robin(42, 442, .8, -1)}
        <rect x="334" y="534" width="12" height="14" fill="#6a4a3a"/>${tree}${ball}${tl}
        <path d="M350 396l3.4 8 8.6.6-6.5 5.6 2 8.6-7.5-4.6-7.5 4.6 2-8.6-6.5-5.6 8.6-.6z" fill="#f6cc5a"/>
        <path d="M-10 16Q50 20 110 36T210 24" stroke="#6a4a3a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 22Q70 4 120 8" stroke="#6a4a3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-6 12Q50 14 108 30T208 20" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".95"/><path d="M42 18Q72 2 118 5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        ${garland}${berries}${snowTips}
        <path d="M-2 76Q100 100 200 92" stroke="#cc1733" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>
        <path d="M14 84Q80 108 168 88M232 88Q320 108 388 84" stroke="#d8283f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 82Q80 106 168 86M232 86Q320 106 388 82" stroke="#f2677a" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
        <g transform="translate(200 62)"><path d="M0 8Q-34 -24 -38 -2Q-34 18 0 8Z" fill="#d8283f"/><path d="M0 8Q34 -24 38 -2Q34 18 0 8Z" fill="#c21f38"/><path d="M-30 -2Q-14 -8 -4 6M30 -2Q14 -8 4 6" stroke="#f2677a" stroke-width="1.6" fill="none" opacity=".7"/><path d="M-6 12Q-18 36 -24 40l8-2 8-14zM6 12Q18 36 24 40l-8-2-8-14z" fill="#b31a30"/><ellipse cx="0" cy="8" rx="9" ry="9.6" fill="#e83a52"/><path d="M-4 3q4-3 8 0" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
        ${robin(348, 60, .9, -1)}
        <g transform="translate(386 8)">${[0, 1, 2, 3].map((i) => `<path d="M0 0q-22 ${6 + i * 12} -${24 + i * 4} ${16 + i * 12}q${14 - i * 2} 2 ${24 + i * 4} -${16 + i * 12}z" fill="#2f6a45" transform="rotate(${i * -8} 0 0)"/>`).join("")}<circle cx="-12" cy="14" r="3.2" fill="#d8283f"/><circle cx="-18" cy="22" r="3.2" fill="#c21f38"/><circle cx="-9" cy="22" r="3" fill="#e8445a"/></g>
      </g>
    </svg>`;
  };
})();
