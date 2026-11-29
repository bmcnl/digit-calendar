// Les décorations de Noël de la façade, dessinées au trait fin comme dans les livres illustrés d'autrefois :
// guirlandes de sapin, guirlandes lumineuses, couronnes, jardinières, grand sapin, Père Noël et lutins.
(() => {
  const K = { ink: "#7a4352", red: "#b3262e", bord: "#7b2232", sapin: "#2f5a47", sapin2: "#3d6e56", gold: "#c9a35a", gold2: "#e7c98a", skin: "#f1c9a5", snow: "#fff", rose: "#e3b5b8", brown: "#8a6a45" };
  const BULBS = ["#ffd27a", "#ff7b6b", "#ffe9b0", "#9fe0b0", "#ffd27a", "#ffb3c1"];
  const ink = (s) => `<g stroke="${K.ink}" stroke-width="1" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;

  // Une guirlande lumineuse en festons, à la largeur réelle (en px)
  function lights(w, sag = 12, seg = 70, h = sag + 12) {
    const n = Math.max(1, Math.round(w / seg)), sw = w / n;
    let wire = "", bulbs = "", k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * sw, x1 = x0 + sw / 2, x2 = x0 + sw;
      wire += `M${x0.toFixed(1)} 3Q${x1.toFixed(1)} ${3 + sag * 2} ${x2.toFixed(1)} 3`;
      for (let t = 0.12; t < 0.95; t += 0.19) {
        const u = 1 - t, x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = 3 + 2 * u * t * sag * 2;
        bulbs += `<circle class="bulb" style="--d:${((k * .41) % 2.2).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="2.6" fill="${BULBS[k % BULBS.length]}"/>`;
        k++;
      }
    }
    return `<svg class="lights" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${wire}" fill="none" stroke="#1b1726" stroke-width="1.1"/>${bulbs}</svg>`;
  }

  // Une guirlande de sapin en festons, avec nœuds bordeaux, boules et lumières
  function garland(w, sag = 10, seg = 90, h = sag * 2 + 22) {
    const n = Math.max(1, Math.round(w / seg)), sw = w / n;
    let path = "", deco = "", k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * sw, x1 = x0 + sw / 2, x2 = x0 + sw;
      path += `M${x0.toFixed(1)} 8Q${x1.toFixed(1)} ${8 + sag * 2} ${x2.toFixed(1)} 8`;
      [0.25, 0.5, 0.75].forEach((t, j) => {
        const u = 1 - t, x = u * u * x0 + 2 * u * t * x1 + t * t * x2, y = 8 + 2 * u * t * sag * 2;
        deco += j === 1 ? `<circle cx="${x.toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="3.4" fill="${[K.gold, K.red, K.rose][k % 3]}" stroke="${K.ink}" stroke-width=".8"/>`
          : `<circle class="bulb" style="--d:${((k * .53) % 2).toFixed(2)}s" cx="${x.toFixed(1)}" cy="${(y - 1).toFixed(1)}" r="2.2" fill="${BULBS[k % BULBS.length]}"/>`;
        k++;
      });
    }
    let bows = "";
    for (let i = 0; i <= n; i++) {
      const x = Math.min(w - 6, Math.max(6, i * sw));
      bows += `<g transform="translate(${x.toFixed(1)} 8)">${ink(`<path d="M0 0c-6-6-11-2-7 3zM0 0c6-6 11-2 7 3z" fill="${K.bord}"/><path d="M0 0l-4 9M0 0l4 9" stroke="${K.bord}" stroke-width="2.2" fill="none"/>`)}<circle r="2" fill="${K.bord}" stroke="${K.ink}" stroke-width=".8"/></g>`;
    }
    return `<svg class="garland" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
      <path d="${path}" fill="none" stroke="${K.sapin}" stroke-width="7"/>
      <path d="${path}" fill="none" stroke="${K.sapin2}" stroke-width="4" stroke-dasharray="1.5 3"/>
      <path d="${path}" fill="none" stroke="#1d3d30" stroke-width="7" stroke-dasharray=".8 4" opacity=".7"/>${deco}${bows}</svg>`;
  }

  const WREATH = `<svg class="wreath-svg" viewBox="0 0 40 46" aria-hidden="true">
    <circle cx="20" cy="20" r="13" fill="none" stroke="${K.sapin}" stroke-width="8"/>
    <circle cx="20" cy="20" r="13" fill="none" stroke="${K.sapin2}" stroke-width="4" stroke-dasharray="2 3"/>
    <circle cx="20" cy="20" r="17" fill="none" stroke="${K.ink}" stroke-width=".8"/><circle cx="20" cy="20" r="9" fill="none" stroke="${K.ink}" stroke-width=".8"/>
    ${[[9, 12], [30, 14], [12, 30], [28, 29], [20, 7]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.2" fill="${i % 2 ? K.gold : K.red}" stroke="${K.ink}" stroke-width=".6"/>`).join("")}
    ${ink(`<path d="M20 33c-7-6-12-1-7 4zM20 33c7-6 12-1 7 4z" fill="${K.bord}"/><path d="M20 33l-4 12M20 33l4 12" stroke="${K.bord}" stroke-width="2.6" fill="none"/>`)}
    <circle cx="20" cy="33" r="2.2" fill="${K.bord}" stroke="${K.ink}" stroke-width=".7"/></svg>`;

  const box = (flowers) => `<svg class="box-svg" viewBox="0 0 70 26" preserveAspectRatio="none" aria-hidden="true">
    ${flowers ? [10, 24, 38, 52, 62].map((x, i) => `<g transform="translate(${x} 9)">${ink(`<path d="M0-6l2 4 4-1-3 3 3 3-4-1-2 4-2-4-4 1 3-3-3-3 4 1z" fill="${i % 2 ? K.red : "#c9303a"}"/>`)}<circle r="1.2" fill="${K.gold2}"/></g>`).join("")
      : [12, 30, 48, 62].map((x, i) => `<g transform="translate(${x} 0)">${ink(`<path d="M0 0l6 13H-6z" fill="${i % 2 ? K.sapin2 : K.sapin}"/>`)}<circle class="bulb" style="--d:${i * .5}s" cx="-2" cy="8" r="1.3" fill="#ffd27a"/><circle class="bulb" style="--d:${i * .5 + .7}s" cx="2.5" cy="11" r="1.3" fill="#ff7b6b"/></g>`).join("")}
    ${ink(`<rect x="2" y="13" width="66" height="12" rx="2" fill="${K.bord}"/><path d="M4 17h62" stroke="${K.gold}" fill="none"/>`)}</svg>`;

  const SANTA = `<svg class="santa-svg" viewBox="0 0 52 76" aria-hidden="true">${ink(`
    <path d="M7 26c-7 5-7 21 1 25 8 4 17-2 17-10 0-9-6-15-18-15z" fill="${K.brown}"/>
    <path d="M9 30c3-2 8-3 12 0" fill="none"/>
    <path d="M15 27q10-7 21 0l4 34q-15 5-29 0z" fill="${K.red}"/>
    <path d="M11 59q15 5 29 0v5q-15 6-29 0z" fill="${K.snow}"/>
    <path d="M25.5 27v32" stroke="${K.snow}" stroke-width="3.4" fill="none"/>
    <rect x="12" y="41" width="28" height="4" fill="${K.ink}"/><rect x="22.5" y="40.3" width="6" height="5.4" fill="none" stroke="${K.gold2}" stroke-width="1.5"/>
    <path d="M14 64h9v7H12zM28 64h9l2 7H28z" fill="${K.ink}"/>
    <path d="M16 29l-8-3" stroke="${K.red}" stroke-width="5" fill="none"/><circle cx="8" cy="26" r="2.8" fill="${K.sapin}"/>
    <circle cx="25.5" cy="17" r="6.4" fill="${K.skin}"/>
    <path d="M18 17q0 15 7.5 17 7.5-2 7.5-17-3.5 5-7.5 5t-7.5-5z" fill="${K.snow}"/>
    <path d="M21 21.5q4.5-2 4.5 0 0-2 4.5 0-2 2.5-4.5 1-2.5 1.5-4.5-1z" fill="${K.snow}"/>
    <path d="M18 14q3-12 13-10 6 2 8 8h-5q-3-4-5-3l2 4z" fill="${K.red}"/>
    <rect x="17.4" y="11.6" width="16.4" height="4.4" rx="2.2" fill="${K.snow}"/><circle cx="39.5" cy="12.5" r="2.6" fill="${K.snow}"/>`)}
    <circle cx="23.2" cy="17.4" r=".9" fill="${K.ink}"/><circle cx="27.8" cy="17.4" r=".9" fill="${K.ink}"/>
    <circle cx="21.4" cy="19.4" r="1.6" fill="#e88a8a" opacity=".6"/><circle cx="29.6" cy="19.4" r="1.6" fill="#e88a8a" opacity=".6"/>
    <g class="wave">${ink(`<path d="M35 29l9-8" stroke="${K.red}" stroke-width="5" fill="none"/><circle cx="45" cy="20" r="2.8" fill="${K.sapin}"/>`)}</g></svg>`;

  // Un lutin : bonnet pointu à grelot, tunique rouge, collants rayés
  const elf = (pose) => `<svg class="elf-svg elf-${pose}" viewBox="0 0 30 44" aria-hidden="true">${ink(`
    ${pose === "sit" ? `<g class="legs"><path d="M11 31l-2 9M18 31l2 9" stroke="${K.sapin}" stroke-width="3.2" fill="none"/><path d="M11 31l-2 9M18 31l2 9" stroke="#fff" stroke-width="3.2" stroke-dasharray="1.6 2.2" fill="none" opacity=".75"/><path d="M6 40h4l1-1M19 40h4l1-1" fill="none"/></g>`
      : `<path d="M11 31v8M18 31v8" stroke="${K.sapin}" stroke-width="3.2" fill="none"/><path d="M11 31v8M18 31v8" stroke="#fff" stroke-width="3.2" stroke-dasharray="1.6 2.2" fill="none" opacity=".75"/><path d="M8 40h4l1-1M16 40h4l1-1" fill="none"/>`}
    <path d="M8 21q6.5-3 13 0l2 11q-8.5 3-17 0z" fill="${K.red}"/>
    <path d="M8 21l2 2.4 2.2-2.4 2.3 2.4 2.3-2.4 2.2 2.4 2-2.4" stroke="${K.sapin}" stroke-width="2" fill="none"/>
    <rect x="7" y="27" width="15" height="2.4" fill="${K.ink}"/>
    <circle cx="14.5" cy="16" r="4.8" fill="${K.skin}"/><path d="M9.8 15.4l-3.6-2.2 2.4 4.4z" fill="${K.skin}"/><path d="M19.2 15.4l3.6-2.2-2.4 4.4z" fill="${K.skin}"/>
    <path d="M9 13q3-12 15-11-6 2-5 11z" fill="${K.sapin}"/><rect x="8.4" y="11" width="12.4" height="3" rx="1.5" fill="${K.red}"/>
    ${pose === "gift" ? `<rect x="15" y="22" width="11" height="9" fill="${K.gold}"/><path d="M20.5 22v9M15 26.5h11" stroke="${K.bord}" stroke-width="1.6" fill="none"/><path d="M20.5 22c-3-3-5-1-3 1zM20.5 22c3-3 5-1 3 1z" fill="${K.bord}"/>` : ""}
    ${pose === "hang" ? `<path d="M21 22l5-9" stroke="${K.red}" stroke-width="3.2" fill="none"/><circle cx="26.5" cy="12" r="1.8" fill="${K.skin}"/>` : ""}
    ${pose === "sit" ? `<path d="M9 23l-4 6M20 23l4 6" stroke="${K.red}" stroke-width="3" fill="none"/>` : ""}`)}
    <circle cx="24.5" cy="2.6" r="1.8" fill="${K.gold2}" stroke="${K.ink}" stroke-width=".6"/>
    <circle cx="13" cy="16.4" r=".7" fill="${K.ink}"/><circle cx="16.2" cy="16.4" r=".7" fill="${K.ink}"/><circle cx="12" cy="18" r="1.2" fill="#e88a8a" opacity=".55"/><circle cx="17" cy="18" r="1.2" fill="#e88a8a" opacity=".55"/></svg>`;

  const TREE = `<svg class="tree-svg" viewBox="0 0 90 150" aria-hidden="true">${ink(`
    <path d="M38 132h14v12H38z" fill="${K.brown}"/><path d="M30 138h30l-3 10H33z" fill="${K.bord}"/><path d="M30 142h30" stroke="${K.gold}" fill="none"/>
    <path d="M45 14 70 50H58l22 34H64l24 40H2l24-40H10l22-34H20z" fill="#5f8fa6"/>
    <path d="M45 14 58 50h-8l14 34h-10l16 40H45z" fill="#d9ecf5" opacity=".55"/>
    <path d="M24 50q21 10 42-2M16 84q29 14 58-2M10 118q35 14 70-2" fill="none" stroke="${K.gold2}" stroke-width="1.4"/>`)}
    <path d="M45 3l3 7 7 .6-5.4 4.6 1.7 7L45 18.4 38.7 22.2l1.7-7L35 10.6l7-.6z" fill="${K.gold2}" stroke="${K.ink}" stroke-width=".8"/>
    ${[[34, 44, K.red], [56, 40, K.gold], [28, 72, K.gold], [62, 76, K.red], [44, 66, K.rose], [20, 108, K.red], [42, 102, K.gold], [70, 108, K.rose], [56, 96, K.red], [32, 92, K.rose]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${c}" stroke="${K.ink}" stroke-width=".7"/><circle cx="${x - 1.2}" cy="${y - 1.2}" r="1" fill="#fff" opacity=".7"/>`).join("")}
    ${[[38, 30], [52, 56], [24, 60], [66, 64], [36, 84], [58, 86], [16, 96], [74, 98], [28, 120], [50, 116], [66, 122], [40, 54]].map(([x, y], i) => `<circle class="bulb" style="--d:${(i * .37 % 2).toFixed(2)}s" cx="${x}" cy="${y}" r="2" fill="${BULBS[i % BULBS.length]}"/>`).join("")}</svg>`;

  const ROBIN = `<svg class="robin-svg" viewBox="0 0 34 30" aria-hidden="true">${ink(`
    <path d="M26 20q9 2 8 8-7 0-12-4z" fill="#7a5a44"/>
    <path d="M6 12c0-7 6-10 12-9 6 1 9 6 9 12 0 7-5 11-11 11S6 20 6 12z" fill="#8b6a52"/>
    <path d="M7 14c2-3 6-3 8 0 2 4 0 11-5 11-3-1-5-5-3-11z" fill="#e0623f"/>
    <path d="M10 13q6 8 14 2" fill="none" stroke="#e8ccae" stroke-width="1.2"/>
    <path d="M3 13l5-2-1 4z" fill="#3a2a22"/>
    <path d="M12 23v6M17 23v6" stroke="#3a2a22" stroke-width="1.2" fill="none"/>`)}
    <circle cx="10.5" cy="9.6" r="1.1" fill="#2b1d17"/><circle cx="10.9" cy="9.3" r=".35" fill="#fff"/></svg>`;

  window.DECOR = { ROBIN, lights, garland, WREATH, box, SANTA, elf, TREE };
})();
