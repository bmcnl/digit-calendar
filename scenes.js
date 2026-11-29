// Petites scènes qui apparaissent derrière les fenêtres, et le style de chacune des 24 fenêtres.
(() => {
  const sv = (inner) => `<svg class="scene" viewBox="0 0 40 64" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inner}</svg>`;
  const tw = (x, y, c, d) => `<circle class="tw" style="--d:${d}s" cx="${x}" cy="${y}" r="1.7" fill="${c}"/>`;
  const sparkle = (x, y, d) => `<path class="tw" style="--d:${d}s" transform="translate(${x} ${y})" d="M0-3.4l.9 2.5 2.5.9-2.5.9L0 3.4l-.9-2.5-2.5-.9 2.5-.9z" fill="#fff"/>`;

  window.SCENES = {
    tree: sv(`
      <rect x="18" y="55" width="4" height="8" fill="#6b4226"/>
      <polygon points="20,10 29,28 11,28" fill="#2f8f5b"/>
      <polygon points="20,20 32,42 8,42" fill="#27794c"/>
      <polygon points="20,32 35,56 5,56" fill="#1f6b3a"/>
      <polygon class="tw" points="20,3 21.6,7.2 26,7.4 22.5,10 23.8,14.4 20,11.8 16.2,14.4 17.5,10 14,7.4 18.4,7.2" fill="#ffd45a"/>
      ${tw(16, 28, "#ff5a5f", 0)}${tw(24, 33, "#ffd45a", .4)}${tw(13, 40, "#7fd6ff", .8)}${tw(22, 44, "#ff5a5f", 1.2)}${tw(28, 50, "#ffd45a", .2)}${tw(12, 51, "#fff", .6)}${tw(19, 37, "#fff", 1)}`),
    gifts: sv(`
      <rect x="3" y="44" width="19" height="17" fill="#c4262e"/><rect x="11" y="44" width="3" height="17" fill="#f0c35a"/><rect x="3" y="51" width="19" height="3" fill="#f0c35a"/>
      <path d="M12.5 44c-5-7-9-3-6 0zM12.5 44c5-7 9-3 6 0z" fill="#f0c35a"/>
      <rect x="21" y="36" width="15" height="25" fill="#2f8f5b"/><rect x="27" y="36" width="3" height="25" fill="#c4262e"/><rect x="21" y="45" width="15" height="3" fill="#c4262e"/>
      <path d="M28.5 36c-4-6-8-2-5 0zM28.5 36c4-6 8-2 5 0z" fill="#c4262e"/>
      <rect x="6" y="36" width="10" height="8" fill="#f0c35a"/><rect x="10" y="36" width="2" height="8" fill="#c4262e"/>
      ${sparkle(9, 22, 0)}${sparkle(31, 24, .7)}${sparkle(20, 12, 1.3)}`),
    candles: sv(`
      <circle class="tw" cx="20" cy="40" r="17" fill="#ffb347" opacity=".2"/>
      <rect x="8" y="42" width="6" height="20" fill="#f4ead6"/><rect x="17" y="34" width="6" height="28" fill="#f4ead6"/><rect x="27" y="46" width="6" height="16" fill="#f4ead6"/>
      <ellipse class="fl" cx="11" cy="38" rx="2.4" ry="4.2" fill="#ffb347"/><ellipse class="fl" style="--d:.2s" cx="20" cy="30" rx="2.4" ry="4.2" fill="#ffb347"/><ellipse class="fl" style="--d:.1s" cx="30" cy="42" rx="2.4" ry="4.2" fill="#ffb347"/>
      <ellipse class="fl" cx="11" cy="39" rx="1.1" ry="2.2" fill="#fff3b0"/><ellipse class="fl" style="--d:.2s" cx="20" cy="31" rx="1.1" ry="2.2" fill="#fff3b0"/><ellipse class="fl" style="--d:.1s" cx="30" cy="43" rx="1.1" ry="2.2" fill="#fff3b0"/>
      <rect x="5" y="60" width="30" height="3" rx="1.5" fill="#8a5a3a"/>`),
    couple: sv(`
      <g class="dn">
        <path d="M6 63l4.5-28q3.2-5 7.5 0l4.5 28z" fill="#c4262e"/>
        <circle cx="15" cy="27" r="5.5" fill="#f1c7a0"/>
        <path d="M9 27q0-9 7-7q6 1 5 8q-3-6-12-1z" fill="#6b3a1f"/>
        <path d="M21 63l2-29q3-5 8-1l5 30z" fill="#2f5f46"/>
        <circle cx="26" cy="25" r="5.5" fill="#8d5a3b"/>
        <path d="M20.5 24q0-7 6-6.5q5 .5 5 6q-3-4-11 .5z" fill="#1d1420"/>
      </g>
      <path class="hrt" d="M20 20l-4.5-4.5c-2.6-2.6 1.2-6.2 4.5-2.6c3.3-3.6 7.1 0 4.5 2.6z" fill="#ff5a7a"/>`),
    santa: sv(`
      <rect x="9" y="32" width="22" height="30" rx="8" fill="#c4262e"/>
      <rect x="9" y="46" width="22" height="4" fill="#1d1420"/><rect x="18" y="45" width="4" height="6" fill="#f0c35a"/>
      <rect x="9" y="58" width="22" height="4" fill="#fff"/>
      <circle cx="20" cy="26" r="6.5" fill="#f1c7a0"/>
      <path d="M13.5 27q0 11 6.5 11t6.5-11q-6.5 5-13 0z" fill="#fff"/>
      <path d="M13 22q1-13 14-11-2 4-1 11z" fill="#c4262e"/>
      <rect x="12.5" y="20.5" width="15" height="4" rx="2" fill="#fff"/>
      <circle cx="27.5" cy="11" r="2.6" fill="#fff"/>
      <circle cx="17.6" cy="26" r=".9" fill="#1d1420"/><circle cx="22.4" cy="26" r=".9" fill="#1d1420"/>
      <g class="wv"><rect x="30" y="34" width="9" height="4.5" rx="2.2" fill="#c4262e"/><circle cx="39" cy="36.2" r="2.4" fill="#f1c7a0"/></g>`),
    cat: sv(`
      <circle class="tw" cx="30" cy="14" r="7" fill="#fff6cf"/>
      <path class="tl" d="M29 58q9-1 8-11q-1-4-4-3" stroke="#1e1a2b" stroke-width="3.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="19" cy="53" rx="11" ry="9.5" fill="#1e1a2b"/>
      <circle cx="19" cy="38" r="7.5" fill="#1e1a2b"/>
      <polygon points="12.5,33 13.5,25 19,31" fill="#1e1a2b"/><polygon points="25.5,33 24.5,25 19,31" fill="#1e1a2b"/>
      <ellipse class="bl" cx="16" cy="38" rx="1.5" ry="2.1" fill="#ffd45a"/><ellipse class="bl" cx="22" cy="38" rx="1.5" ry="2.1" fill="#ffd45a"/>
      ${sparkle(7, 20, .3)}${sparkle(14, 8, 1)}`),
    stockings: sv(`
      <rect x="2" y="12" width="36" height="3.6" rx="1.8" fill="#8a5a3a"/>
      <g transform="translate(5 15)"><g class="sw"><path d="M0 0h8v15l6 5a4.5 4.5 0 0 1-2.4 8H5a5 5 0 0 1-5-5z" fill="#c4262e"/><rect width="8" height="4" fill="#fff"/></g></g>
      <g transform="translate(17 15)"><g class="sw" style="--d:.5s"><path d="M0 0h8v15l6 5a4.5 4.5 0 0 1-2.4 8H5a5 5 0 0 1-5-5z" fill="#2f8f5b"/><rect width="8" height="4" fill="#fff"/></g></g>
      <g transform="translate(29 15)"><g class="sw" style="--d:1s"><path d="M0 0h8v15l6 5a4.5 4.5 0 0 1-2.4 8H5a5 5 0 0 1-5-5z" fill="#c4262e" transform="scale(.85)"/><rect width="7" height="3.5" fill="#fff"/></g></g>
      <rect x="7" y="46" width="26" height="16" rx="3" fill="#2a1d33"/>
      <path class="fl" d="M14 62q-3-8 2-12q1 5 4 5q2-7 5-9q-1 9 4 12z" fill="#ff8a3d"/><path class="fl" style="--d:.15s" d="M17 62q-1-5 2-7q1 3 2 3q1-4 3-5q0 5 1 9z" fill="#ffd45a"/>`),
    cocoa: sv(`
      <rect x="12" y="46" width="15" height="13" rx="3" fill="#f4ead6"/><path d="M27 49h3a3.5 3.5 0 0 1 0 7h-3" fill="none" stroke="#f4ead6" stroke-width="2.4"/>
      <rect x="12" y="46" width="15" height="3" fill="#7a3b1c"/><rect x="12" y="53" width="15" height="2.5" fill="#c4262e"/>
      <path class="st" d="M16 43q-3-4 0-8t0-8" fill="none" stroke="#fff6cf" stroke-width="1.6" stroke-linecap="round"/>
      <path class="st" style="--d:.6s" d="M21 43q-3-4 0-8t0-8" fill="none" stroke="#fff6cf" stroke-width="1.6" stroke-linecap="round"/>
      <path class="st" style="--d:1.2s" d="M26 43q-3-4 0-8t0-8" fill="none" stroke="#fff6cf" stroke-width="1.6" stroke-linecap="round"/>
      ${sparkle(6, 24, .2)}${sparkle(34, 30, .9)}`),
  };

  // Forme, décor, rideau et scène de chaque fenêtre
  const cur = { cream: "#e9d7b4", red: "#b3262e", green: "#2f7a4b", rose: "#d98aa0", gold: "#d9a441", teal: "#2a7f8e" };
  const W = (shape, deco, c, scene) => ({ shape, deco, cur: cur[c], scene });
  window.WINDOWS = {
    1: W("ped", "garland", "red", "gifts"), 2: W("arch", "wreath", "cream", "couple"), 3: W("flat", "bow", "green", "santa"),
    4: W("arch", "lights", "rose", "cocoa"), 5: W("ped", "tree", "gold", "candles"), 6: W("flat", "wreath", "teal", "cat"),
    7: W("arch", "garland", "red", "tree"), 8: W("flat", "lights", "cream", "stockings"), 9: W("ped", "bow", "green", "cocoa"),
    10: W("arch", "tree", "rose", "santa"), 11: W("flat", "wreath", "gold", "gifts"), 12: W("ped", "lights", "teal", "couple"),
    13: W("arch", "bow", "red", "cat"), 14: W("flat", "garland", "cream", "candles"), 15: W("ped", "wreath", "green", "stockings"),
    16: W("arch", "lights", "gold", "gifts"), 17: W("flat", "tree", "rose", "couple"), 18: W("ped", "bow", "teal", "tree"),
    19: W("arch", "garland", "red", "santa"), 20: W("flat", "wreath", "cream", "cocoa"), 21: W("ped", "lights", "green", "cat"),
    22: W("arch", "candle", "gold", "stockings"), 23: W("flat", "garland", "rose", "candles"), 24: W("ped", "wreath", "red", "couple"),
  };
})();
