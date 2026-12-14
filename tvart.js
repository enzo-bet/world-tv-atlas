/* World TV Atlas: drawings for entries with no free picture, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    tv: h => `<path d="M92 30l18 16 18-16" stroke="hsl(${h} 50% 70%)" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="58" y="46" width="104" height="70" rx="10" fill="#041018" stroke="hsl(${h} 50% 60%)" stroke-width="3"/><rect x="68" y="56" width="84" height="50" rx="5" fill="hsl(${h} 60% 45%)"/><path d="M102 70v22l18-11z" fill="#eef6ff"/>`,
    toy: h => `<circle cx="110" cy="62" r="26" fill="hsl(${h} 70% 60%)" stroke="#041018" stroke-width="3"/><circle cx="100" cy="58" r="4" fill="#041018"/><circle cx="120" cy="58" r="4" fill="#041018"/><path d="M98 72q12 10 24 0" stroke="#041018" stroke-width="3" fill="none"/><rect x="88" y="88" width="44" height="36" rx="10" fill="hsl(${(h + 60) % 360} 60% 50%)" stroke="#041018" stroke-width="3"/>`,
    film: h => `<rect x="60" y="44" width="100" height="64" rx="4" fill="#041018" stroke="hsl(${h} 50% 60%)" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${66 + i * 16}" y="48" width="8" height="6" fill="#eef6ff"/><rect x="${66 + i * 16}" y="98" width="8" height="6" fill="#eef6ff"/>`).join("")}<rect x="70" y="60" width="36" height="32" fill="hsl(${h} 60% 50%)"/><rect x="114" y="60" width="36" height="32" fill="hsl(${(h + 40) % 360} 60% 50%)"/>`,
    mic: h => `<rect x="96" y="30" width="28" height="50" rx="14" fill="hsl(${h} 30% 70%)" stroke="#041018" stroke-width="3"/><path d="M84 66q0 30 26 30t26-30M110 96v20M92 118h36" stroke="hsl(${h} 50% 65%)" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    mask: h => `<path d="M70 50q40-20 80 0q0 40-40 60q-40-20-40-60z" fill="hsl(${h} 60% 50%)" stroke="#041018" stroke-width="3"/><path d="M88 68q6-6 12 0M120 68q6-6 12 0" stroke="#041018" stroke-width="4" fill="none"/><path d="M96 88q14 10 28 0" stroke="#041018" stroke-width="4" fill="none"/>`,
    dish: h => `<path d="M70 50a50 50 0 0 0 60 60z" fill="hsl(${h} 30% 70%)" stroke="#041018" stroke-width="3"/><path d="M100 80l30-30" stroke="hsl(${h} 50% 60%)" stroke-width="4"/><circle cx="132" cy="48" r="6" fill="hsl(${h} 70% 60%)"/><path d="M100 110l-10 14h40l-10-14" fill="hsl(${h} 30% 50%)"/>`,
    trophy: h => `<path d="M84 30h52v24q0 26-26 30q-26-4-26-30z" fill="#ffd166" stroke="#a07a10" stroke-width="3"/><rect x="104" y="84" width="12" height="18" fill="#a07a10"/><rect x="88" y="102" width="44" height="14" rx="3" fill="hsl(${h} 50% 40%)"/>`,
    star: h => `<polygon points="110,26 122,60 158,60 129,81 140,116 110,95 80,116 91,81 62,60 98,60" fill="hsl(${h} 80% 65%)" stroke="#041018" stroke-width="3" stroke-linejoin="round"/>`
  };
  function pick(k) { return ({ show: "tv", animated: "toy", mini: "film", program: "mic", character: "mask", channel: "dish", award: "trophy", actor: "star", presenter: "mic" })[k] || "tv"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#eef6ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.TvArt = { draw, E };
})();