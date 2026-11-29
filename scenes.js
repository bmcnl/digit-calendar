// Les petites scènes de Paris en hiver, dessinées au trait fin avec des aplats doux.
// Cases 1 à 7 et 24 : scènes définitives. Cases 8 à 23 : « toits sous la neige » en attendant leur scène.
// Les dégradés #dusk, #glow et #warm sont définis une fois dans index.html.
(() => {
  const C = { ink: "#2b2540", night: "#1d2747", night2: "#2c3a66", cream: "#f2e8d5", ivory: "#fbf6ea", stone: "#d9ccb2",
    gold: "#c9a35a", gold2: "#e7c98a", light: "#f6d38c", bord: "#7b2232", rose: "#e3b5b8", sapin: "#2f5a47", snow: "#f4f6fb", brown: "#6a4a35" };
  const line = (inner) => `<g stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const flakes = (pts) => pts.map(([x, y, r]) => `<circle class="fl" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`).join("");
  const sv = (inner, ground = "url(#dusk)") => `<svg class="scene" viewBox="0 0 120 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="120" height="160" fill="${ground}"/>${inner}</svg>`;
  const moon = (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="url(#glow)"/><circle cx="${x}" cy="${y}" r="6" fill="#f6e7bf"/>`;
  const SNOW = flakes([[14, 30, 1], [40, 18, .8], [66, 40, 1.1], [104, 22, .9], [22, 62, .8], [88, 58, 1], [52, 70, .7]]);

  const S = {

  // 1. Un bouquiniste sur les quais
  bouquiniste: sv(`${moon(92, 34)}
    <path d="M0 80h12v-10h10v6h12v-12h14v10h12v-6h16v12h10v-8h14v8h20v18H0z" fill="${C.night2}"/>
    <rect y="94" width="120" height="14" fill="${C.night}"/>
    <path d="M8 99h18M44 103h22M80 98h16" stroke="${C.gold2}" stroke-width="1" opacity=".7"/>
    ${line(`
      <rect x="-2" y="106" width="124" height="56" fill="${C.stone}"/>
      <path d="M0 118h120M32 106v12M74 106v12M104 106v12" fill="none" opacity=".45"/>
      <path d="M22 84 84 70 86 79 24 92z" fill="${C.sapin}"/>
      <rect x="40" y="76" width="16" height="11" transform="rotate(-12 48 81)" fill="${C.ivory}"/>
      <rect x="27" y="86" width="5" height="10" fill="${C.bord}"/><rect x="32" y="84" width="4" height="12" fill="${C.rose}"/>
      <rect x="36" y="87" width="6" height="9" fill="${C.gold}"/><rect x="42" y="85" width="4" height="11" fill="${C.ivory}"/>
      <rect x="46" y="86" width="5" height="10" fill="${C.night2}"/><rect x="51" y="84" width="4" height="12" fill="${C.bord}"/>
      <rect x="55" y="86" width="6" height="10" fill="${C.cream}"/><rect x="61" y="85" width="4" height="11" fill="${C.sapin}"/>
      <rect x="65" y="87" width="5" height="9" fill="${C.rose}"/><rect x="70" y="84" width="4" height="12" fill="${C.gold}"/>
      <rect x="74" y="86" width="6" height="10" fill="${C.bord}"/>
      <rect x="24" y="95" width="62" height="13" fill="${C.sapin}"/>
      <path d="M22 84c8-3 18-4 30-7s22-6 32-7" fill="none" stroke="#fff" stroke-width="2.2"/>
      <path d="M102 106V58" fill="none"/>
      <rect x="97.5" y="49" width="9" height="11" rx="1.5" fill="${C.light}"/>`)}
    <circle cx="102" cy="54" r="14" fill="url(#glow)"/>${SNOW}`),

  // 2. Les quais de Seine sous la neige
  quais: sv(`${moon(28, 30)}
    <path d="M0 74h16v-8h12v4h14v-10h12v12h18v-6h14v8h14v-4h20v20H0z" fill="${C.night2}"/>
    ${[[8, 70], [20, 66], [46, 64], [58, 70], [84, 70], [100, 72]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="4" fill="${C.light}"/>`).join("")}
    <rect y="88" width="120" height="44" fill="${C.night}"/>
    <path d="M14 104h16M52 112h20M90 102h14M30 120h12M74 124h18" stroke="${C.gold2}" stroke-width="1.1" opacity=".7"/>
    ${line(`
      <path d="M-2 78H122V90H106A14 13 0 0 0 78 90H64A14 13 0 0 0 36 90H22A14 13 0 0 0 -6 90z" fill="${C.stone}"/>
      <path d="M-2 78H122" fill="none"/>
      <path d="M30 78v-6M60 78v-6M90 78v-6" fill="none"/>
      <path d="M0 132c18-6 40-8 60-6s40 6 60 2V162H0z" fill="${C.snow}"/>
      <path d="M18 132V104M18 112l-7-6M18 118l8-7M18 108l5-7M12 106l-3-4M26 111l3-5" fill="none"/>`)}
    <circle cx="30" cy="70" r="7" fill="url(#glow)"/><circle cx="60" cy="70" r="7" fill="url(#glow)"/><circle cx="90" cy="70" r="7" fill="url(#glow)"/>
    ${SNOW}`),

  // 3. Un chocolat chaud en terrasse chauffée
  terrasse: sv(`
    <rect y="40" width="120" height="120" fill="#4a2a2c"/>
    <rect x="12" y="56" width="96" height="52" fill="url(#warm)"/>
    <rect x="12" y="56" width="96" height="52" fill="#fff" opacity=".28"/>
    <path d="M30 72c6-2 12 2 18 0M64 66c8-2 14 2 22 0M40 92c10-2 16 2 26 0" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/>
    ${line(`
      <path d="M12 56h96M60 56v52M12 108h96" fill="none"/>
      <path d="M4 34h112v10c-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0-4 6-10 6-14 0z" fill="${C.bord}"/>
      <path d="M30 39h60" stroke="${C.gold2}" fill="none"/>
      <rect y="108" width="120" height="54" fill="#3a3340"/>
      <path d="M0 122c30-4 80-4 120 0V162H0z" fill="${C.snow}"/>
      <ellipse cx="60" cy="114" rx="24" ry="5" fill="${C.ivory}"/>
      <path d="M60 119v22M52 141h16" fill="none"/>
      <path d="M46 105h9l-1 7h-7z" fill="${C.ivory}"/><path d="M55 107c3 0 3 4 0 4" fill="none"/>
      <path d="M65 105h9l-1 7h-7z" fill="${C.ivory}"/><path d="M74 107c3 0 3 4 0 4" fill="none"/>
      <path d="M26 112c-2-8 0-16 6-18M26 112v20M32 94v38M22 132h14" fill="none"/>
      <path d="M94 112c2-8 0-16-6-18M94 112v20M88 94v38M84 132h14" fill="none"/>
      <path d="M108 140V70M102 70h12l-2 6h-8z" fill="${C.gold}"/>`)}
    <path class="st" d="M49 102c-2-3 2-5 0-8M70 102c-2-3 2-5 0-8" stroke="#fff" stroke-width="1.2" fill="none" opacity=".85"/>
    <circle cx="108" cy="80" r="20" fill="url(#glow)"/>`),

  // 4. Les marrons chauds
  marrons: sv(`${moon(96, 26)}
    <path d="M0 96h10v-24h16v-8h12v32" fill="${C.night2}"/><path d="M84 96v-30h14v10h22v20" fill="${C.night2}"/>
    ${line(`
      <rect y="96" width="120" height="66" fill="#3a3340"/>
      <path d="M0 116c40-6 80-6 120 0V162H0z" fill="${C.snow}"/>
      <path d="M64 60V34" fill="none"/>
      <rect x="34" y="60" width="52" height="40" rx="4" fill="#2b2433"/>
      <path d="M30 60h60" fill="none" stroke-width="1.6"/>
      <circle cx="46" cy="78" r="3" fill="#e8743b"/><circle cx="60" cy="82" r="3" fill="#e8743b"/><circle cx="74" cy="78" r="3" fill="#e8743b"/>
      <path d="M40 100l-4 16M80 100l4 16" fill="none"/>
      <circle cx="44" cy="56" r="3.6" fill="${C.brown}"/><circle cx="52" cy="55" r="3.6" fill="${C.brown}"/><circle cx="60" cy="56" r="3.6" fill="${C.brown}"/><circle cx="68" cy="55" r="3.6" fill="${C.brown}"/><circle cx="76" cy="56" r="3.6" fill="${C.brown}"/>
      <path d="M90 76l8 22 8-22z" fill="${C.cream}"/><path d="M98 76l6 20 7-20z" fill="${C.ivory}"/>
      <rect x="10" y="62" width="20" height="14" fill="${C.ivory}"/><path d="M20 76v24" fill="none"/>`)}
    <text x="20" y="71.5" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="600" font-size="5.2" fill="${C.bord}">MARRONS</text>
    <circle cx="94" cy="74" r="2.4" fill="${C.brown}"/><circle cx="101" cy="74" r="2.4" fill="${C.brown}"/><circle cx="106" cy="74" r="2.4" fill="${C.brown}"/>
    <circle cx="60" cy="80" r="16" fill="#ff9a4d" opacity=".25"/>
    <path class="st" d="M64 32c-4-4 4-8 0-12s4-8 0-12" stroke="#d9dbe6" stroke-width="2" fill="none" opacity=".7"/>
    ${SNOW}`),

  // 5. Une bouche de métro Guimard sous la neige
  guimard: sv(`${moon(90, 24)}
    <path d="M0 60h18v-8h14v12h20v-6h22v8h16v-10h30v30H0z" fill="${C.night2}"/>
    ${line(`
      <rect y="84" width="120" height="78" fill="#3a3340"/>
      <path d="M0 102c40-4 80-4 120 0V162H0z" fill="${C.snow}"/>
      <path d="M38 104h44l6 40H32z" fill="#20202b"/>
      <path d="M36 112h48M35 120h50M34 128h52M33 136h54" fill="none" opacity=".6"/>
      <path d="M26 104V58c0-10 6-16 12-18M94 104V58c0-10-6-16-12-18" fill="none" stroke="${C.sapin}" stroke-width="3.6"/>
      <path d="M26 104V58c0-10 6-16 12-18M94 104V58c0-10-6-16-12-18" fill="none"/>
      <path d="M32 60h56v12H32z" fill="${C.cream}"/>
      <path d="M22 104c4-10 10-10 14-2M84 102c4-8 10-8 14 2" fill="none" stroke="${C.sapin}" stroke-width="2.4"/>`)}
    <text x="60" y="68.4" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="600" font-size="6" letter-spacing=".3" fill="${C.sapin}">METROPOLITAIN</text>
    <ellipse cx="38" cy="40" rx="4" ry="6" fill="#f0a840" stroke="${C.ink}" stroke-width="1"/><ellipse cx="82" cy="40" rx="4" ry="6" fill="#f0a840" stroke="${C.ink}" stroke-width="1"/>
    <circle cx="38" cy="40" r="13" fill="url(#glow)"/><circle cx="82" cy="40" r="13" fill="url(#glow)"/>
    <path d="M24 57c4-2 6 0 8-2M88 57c4-2 6 0 8-2" stroke="#fff" stroke-width="2.4" fill="none"/>
    ${SNOW}`),

  // 6. Un carrousel illuminé
  carrousel: sv(`${moon(100, 22)}
    ${line(`
      <rect y="120" width="120" height="42" fill="#3a3340"/>
      <path d="M0 130c40-4 80-4 120 0V162H0z" fill="${C.snow}"/>
      <path d="M60 22 14 54h92z" fill="${C.ivory}"/>
      <path d="M60 22 37 54h12zM60 22 71 54h12zM60 22l-46 32h10zM60 22l46 32H96z" fill="${C.bord}"/>
      <path d="M14 54h92v6c-4 5-8 5-11 0-4 5-8 5-11 0-4 5-8 5-12 0-3 5-7 5-11 0-4 5-8 5-12 0-3 5-7 5-11 0-4 5-8 5-12 0-3 5-7 5-11 0z" fill="${C.bord}"/>
      <path d="M60 14v8" fill="none"/><circle cx="60" cy="13" r="2.4" fill="${C.gold}"/>
      <path d="M60 60v60M30 60v60M90 60v60" fill="none" stroke="${C.gold}" stroke-width="1.8"/>
      <ellipse cx="60" cy="122" rx="52" ry="7" fill="${C.cream}"/>
      <g transform="translate(20 88)"><ellipse cx="10" cy="8" rx="10" ry="5" fill="${C.ivory}"/><path d="M3 6-2-3l3-3 4 4 3 6" fill="${C.ivory}"/><path d="M4 12l-2 8M16 12l2 8M20 7q5 0 6 6" fill="none"/></g>
      <g transform="translate(78 80)"><ellipse cx="10" cy="8" rx="10" ry="5" fill="${C.rose}"/><path d="M3 6-2-3l3-3 4 4 3 6" fill="${C.rose}"/><path d="M4 12l-2 8M16 12l2 8M20 7q5 0 6 6" fill="none"/></g>`)}
    ${Array.from({ length: 9 }, (_, i) => `<circle class="tw" style="--d:${(i * .27).toFixed(2)}s" cx="${18 + i * 10.5}" cy="61" r="1.8" fill="${C.gold2}"/>`).join("")}
    <circle cx="60" cy="90" r="40" fill="url(#glow)" opacity=".6"/>${SNOW}`),

  // 7. Une boîte de chocolats
  chocolats: sv(`
    ${line(`
      <path d="M22 30l70-10 8 52-70 10z" fill="${C.rose}"/>
      <path d="M27 35l60-8 6 42-60 8z" fill="none" stroke="${C.gold}"/>
      <rect x="10" y="78" width="100" height="60" rx="3" fill="${C.rose}"/>
      <rect x="15" y="83" width="90" height="50" rx="2" fill="${C.cream}"/>
      ${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${27 + c * 22}" cy="${92 + r * 16}" r="6.4" fill="${["#5b3a2a", "#7a4f35", "#3e2a22", "#8c5f3f"][(r + c) % 4]}"/>`).join("")).join("")}
      <path d="M8 120c20-6 30-18 34-30M42 90c4 10 14 18 30 22" fill="none" stroke="${C.bord}" stroke-width="4"/>
      <path d="M8 120c20-6 30-18 34-30M42 90c4 10 14 18 30 22" fill="none"/>
      <path d="M42 90c-10-10-20-4-14 4zM42 90c4-12 16-10 12-1z" fill="${C.bord}"/>`)}
    ${[[27, 92], [71, 108], [49, 124], [93, 92]].map(([x, y]) => `<path d="M${x - 2} ${y - 1}l2-2 2 2-2 2z" fill="${C.gold2}"/>`).join("")}
    <circle cx="60" cy="100" r="48" fill="url(#glow)" opacity=".35"/>`, "#efe0d2"),

  // 24. La bûche de Noël dans la grande vitrine
  buche: sv(`
    <rect width="120" height="160" fill="url(#warm)"/>
    <path d="M0 18c10 8 20 8 30 0 10 8 20 8 30 0 10 8 20 8 30 0 10 8 20 8 30 0" stroke="${C.sapin}" stroke-width="5" fill="none"/>
    ${Array.from({ length: 8 }, (_, i) => `<circle class="tw" style="--d:${(i * .3).toFixed(1)}s" cx="${8 + i * 15}" cy="${i % 2 ? 22 : 18}" r="2" fill="${i % 3 ? C.gold : C.bord}"/>`).join("")}
    ${line(`
      <path d="M14 122h92l-8 8H22z" fill="${C.gold}"/>
      <path d="M54 130h12v14H54z" fill="${C.gold}"/><path d="M40 144h40" fill="none"/>
      <path d="M20 96c0-14 10-18 40-18s40 4 40 18v24H20z" fill="${C.brown}"/>
      <ellipse cx="96" cy="108" rx="9" ry="13" fill="#8a6247"/>
      <path d="M96 108m-5 0a5 6 0 1 0 10 0a4 4 0 1 0-8 0a2 2 0 1 0 4 0" fill="none"/>
      <path d="M28 92c10 4 18-2 28 2M30 104c12 3 22-2 34 1M26 114c14 2 26-2 40 0M62 88c8 2 14-1 22 2" fill="none" opacity=".7"/>
      <path d="M34 82c-4-6 4-10 8-4zM38 78v-4" fill="${C.cream}"/>
      <path d="M76 80c-4-6 4-10 8-4z" fill="${C.cream}"/>
      <path d="M50 76c-6-6 0-12 6-4 4-6 12-2 6 4z" fill="${C.sapin}"/>
      <rect x="44" y="126" width="32" height="0" fill="none"/>`)}
    <circle cx="54" cy="73" r="2.2" fill="${C.bord}"/><circle cx="58" cy="75" r="2.2" fill="${C.bord}"/>
    <path d="M20 79c20-4 60-4 80 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".9"/>
    <rect x="40" y="46" width="40" height="12" rx="2" fill="${C.ivory}" stroke="${C.gold}" stroke-width="1"/>
    <text x="60" y="54.5" text-anchor="middle" font-family="Bodoni Moda, serif" font-style="italic" font-weight="700" font-size="7" fill="${C.bord}">Joyeux Noël</text>
    ${flakes([[12, 40, 1], [104, 36, 1], [92, 60, .8], [24, 64, .8]])}`),

  // En attendant leur scène : les toits sous la neige
  toits: sv(`${moon(84, 30)}
    ${line(`
      <path d="M-2 92l16-16h40l14 16z" fill="#5d6b85"/>
      <path d="M58 100l14-20h36l14 20z" fill="#56637d"/>
      <rect x="-2" y="92" width="72" height="70" fill="${C.stone}"/>
      <rect x="64" y="100" width="58" height="62" fill="#cbbd9f"/>
      <rect x="24" y="62" width="10" height="16" fill="${C.stone}"/><rect x="88" y="68" width="10" height="14" fill="#cbbd9f"/>
      <path d="M24 62h10M88 68h10" stroke="#fff" stroke-width="2.4" fill="none"/>
      <path d="M12 77h40M72 81h34" stroke="#fff" stroke-width="2.6" fill="none"/>
      <rect x="14" y="108" width="12" height="20" fill="url(#warm)"/><rect x="40" y="108" width="12" height="20" fill="${C.night2}"/>
      <rect x="78" y="114" width="12" height="20" fill="${C.night2}"/><rect x="100" y="114" width="12" height="20" fill="url(#warm)"/>`)}
    ${SNOW}`),
  };

  // Scène de chaque jour
  const DAY = { 1: "bouquiniste", 2: "quais", 3: "terrasse", 4: "marrons", 5: "guimard", 6: "carrousel", 7: "chocolats", 24: "buche" };
  window.SCENE_OF = (d) => S[DAY[d] || "toits"];
})();
