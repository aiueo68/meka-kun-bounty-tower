// Card illustrations: a chibi ghost mascot + a bounty prop, drawn as SVG.
// Zero external assets. Palette follows the reference cards Erick sent:
// purple-pink gradients, sparkles, rounded frames, big-head Q characters.

const PALETTES = [
  ['#3b1470', '#7b2d8b', '#ff7ac8'], ['#2a0a5e', '#5b2ea6', '#b78cff'],
  ['#4a0e4e', '#93316e', '#ffb3e2'], ['#1d0b4d', '#43308f', '#7ad9ff'],
  ['#3d1054', '#7a2d6e', '#ffd23e'], ['#26095c', '#6d28a8', '#5ee8b5'],
];

function hash(str) {
  let h = 2166136261;
  for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function sparkles(seed, color) {
  let s = seed || 7;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  let out = '';
  for (let i = 0; i < 16; i++) {
    const x = 6 + rand() * 148, y = 5 + rand() * 100, r = 1.6 + rand() * 3.4;
    out += rand() < 0.45
      ? `<path d="M${x} ${y - r * 2} L${x + r * 0.55} ${y - r * 0.55} L${x + r * 2} ${y} L${x + r * 0.55} ${y + r * 0.55} L${x} ${y + r * 2} L${x - r * 0.55} ${y + r * 0.55} L${x - r * 2} ${y} L${x - r * 0.55} ${y - r * 0.55}Z" fill="${color}" opacity="${0.55 + rand() * 0.45}"/>`
      : `<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#fff" opacity="${0.4 + rand() * 0.5}"/>`;
  }
  return out;
}

// The mascot: round white ghost, blush cheeks, tiny arms, wavy hem.
function ghost(x, y, scale, accent, mood = 0) {
  const eyes = mood === 1
    ? '<path d="M-13 -6 q4 -5 8 0 M5 -6 q4 -5 8 0" stroke="#33204d" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    : '<circle cx="-9" cy="-5" r="3.4" fill="#33204d"/><circle cx="9" cy="-5" r="3.4" fill="#33204d"/>' +
      '<circle cx="-10.2" cy="-6.4" r="1.2" fill="#fff"/><circle cx="7.8" cy="-6.4" r="1.2" fill="#fff"/>';
  const mouth = mood === 2
    ? '<ellipse cx="0" cy="4" rx="4" ry="5" fill="#7a2d5e"/>'
    : '<path d="M-4 3 q4 4 8 0" stroke="#33204d" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="34" rx="24" ry="5" fill="rgba(20,4,40,.35)"/>
    <path d="M-25 30 L-25 -8 Q-25 -34 0 -34 Q25 -34 25 -8 L25 30 L16 22 L8 30 L0 22 L-8 30 L-16 22Z"
      fill="#fff8ff" stroke="${accent}" stroke-width="2.5"/>
    <path d="M-25 -8 Q-25 -34 0 -34 Q14 -34 20 -22 Q6 -28 -8 -24 Q-20 -20 -25 -8Z" fill="#ffe3f4" opacity=".8"/>
    <ellipse cx="-26" cy="8" rx="6" ry="9" fill="#fff8ff" stroke="${accent}" stroke-width="2.2" transform="rotate(24 -26 8)"/>
    <ellipse cx="26" cy="8" rx="6" ry="9" fill="#fff8ff" stroke="${accent}" stroke-width="2.2" transform="rotate(-24 26 8)"/>
    ${eyes}${mouth}
    <ellipse cx="-16" cy="3" rx="5.5" ry="3.4" fill="#ff9fd0" opacity=".85"/>
    <ellipse cx="16" cy="3" rx="5.5" ry="3.4" fill="#ff9fd0" opacity=".85"/>
    <path d="M-12 -30 q12 -8 24 0 l-3 7 q-9 -5 -18 0Z" fill="${accent}"/>
  </g>`;
}

function coin(x, y, r, label = 'U') {
  return `<g transform="translate(${x} ${y})">
    <circle r="${r}" fill="#ffd23e" stroke="#b9821e" stroke-width="2.5"/>
    <circle r="${r * 0.72}" fill="none" stroke="#fff3cf" stroke-width="2" stroke-dasharray="3 3"/>
    <text y="${r * 0.36}" text-anchor="middle" font-size="${r * 0.95}" font-weight="900" fill="#8a5a05" font-family="Georgia,serif">${label}</text></g>`;
}

const PROPS = {
  slip: (a) => `<g transform="translate(112 58) rotate(8)"><rect x="-19" y="-26" width="38" height="52" rx="5" fill="#fff6e0" stroke="${a}" stroke-width="2.5"/><rect x="-12" y="-18" width="24" height="5" rx="2.5" fill="${a}"/><rect x="-12" y="-8" width="24" height="4" rx="2" fill="#c9b8e8"/><rect x="-12" y="0" width="17" height="4" rx="2" fill="#c9b8e8"/>${coin(0, 15, 10)}</g>`,
  shield: (a) => `<g transform="translate(112 56)"><path d="M0 -30 L24 -21 L24 4 Q24 24 0 32 Q-24 24 -24 4 L-24 -21Z" fill="#7ad9ff" stroke="${a}" stroke-width="3"/><path d="M0 -21 L16 -15 L16 3 Q16 17 0 23 Q-16 17 -16 3 L-16 -15Z" fill="#c9f1ff"/><path d="M-8 0 l6 7 l11 -13" stroke="#1663a3" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>`,
  coffee: (a) => `<g transform="translate(112 58)"><path d="M-17 -16 h34 l-4 40 h-26Z" fill="#fff" stroke="${a}" stroke-width="2.5"/><rect x="-19" y="-23" width="38" height="9" rx="4" fill="${a}"/><path d="M-13 2 h26 l-2 14 h-22Z" fill="#ff9fd0"/><path d="M-6 -32 q4 -6 0 -11 M6 -32 q4 -6 0 -11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/></g>`,
  moon: (a) => `<g transform="translate(112 52)"><path d="M16 -26 A30 30 0 1 0 16 26 A23 23 0 1 1 16 -26Z" fill="#ffe98a" stroke="${a}" stroke-width="2.5"/>${coin(14, 22, 11)}</g>`,
  scan: (a) => `<g transform="translate(112 56)"><rect x="-24" y="-28" width="48" height="56" rx="7" fill="#2a0a5e" stroke="${a}" stroke-width="3"/><rect x="-17" y="-20" width="34" height="7" rx="3.5" fill="#5ee8b5"/><rect x="-17" y="-7" width="26" height="6" rx="3" fill="#b78cff"/><rect x="-17" y="5" width="30" height="6" rx="3" fill="#ff7ac8"/><circle cx="12" cy="19" r="6" fill="#ffd23e"/><path d="M9 19 l2.4 2.4 L16 16" stroke="#8a5a05" stroke-width="2.4" fill="none"/></g>`,
  bell: (a) => `<g transform="translate(112 54)"><path d="M0 -28 q20 4 20 26 l5 12 h-50 l5 -12 q0 -22 20 -26Z" fill="#ffd23e" stroke="${a}" stroke-width="2.5"/><circle cx="0" cy="19" r="7" fill="${a}"/><path d="M-30 -18 q-7 12 0 24 M30 -18 q7 12 0 24" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`,
  laugh: (a) => `<g transform="translate(112 56)"><circle r="27" fill="#ffe98a" stroke="${a}" stroke-width="3"/><path d="M-15 -8 q5 -6 10 0 M5 -8 q5 -6 10 0" stroke="#33204d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-13 4 q13 14 26 0 q-3 13 -13 13 q-10 0 -13 -13Z" fill="#7a2d5e"/><ellipse cx="-19" cy="3" rx="6" ry="4" fill="#ff9fd0"/><ellipse cx="19" cy="3" rx="6" ry="4" fill="#ff9fd0"/><text x="0" y="-36" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="monospace">xD</text></g>`,
  coin: (a) => `${coin(104, 66, 17)}${coin(128, 42, 13)}${coin(122, 78, 10)}`,
  heart: (a) => `<g transform="translate(112 56)"><path d="M0 24 C-30 2 -26 -24 -11 -24 C-4 -24 0 -18 0 -13 C0 -18 4 -24 11 -24 C26 -24 30 2 0 24Z" fill="#ff6b9d" stroke="${a}" stroke-width="2.5"/><path d="M-15 -13 q3 -6 9 -6" stroke="#ffd9ea" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  mail: (a) => `<g transform="translate(112 56) rotate(-6)"><rect x="-27" y="-18" width="54" height="37" rx="6" fill="#fff6ff" stroke="${a}" stroke-width="2.5"/><path d="M-27 -14 L0 6 L27 -14" stroke="${a}" stroke-width="3" fill="none"/><circle cx="22" cy="-20" r="11" fill="#ff6b5e"/><text x="22" y="-15" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">!</text></g>`,
  target: (a) => `<g transform="translate(112 56)"><circle r="27" fill="#fff" stroke="${a}" stroke-width="2.5"/><circle r="19" fill="#ff7ac8"/><circle r="11" fill="#fff"/><circle r="5" fill="#e83e6e"/><path d="M8 -8 L30 -30 M30 -30 l-11 1 M30 -30 l-1 11" stroke="#ffd23e" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  maze: (a) => `<g transform="translate(112 56)"><rect x="-27" y="-27" width="54" height="54" rx="8" fill="#2a0a5e" stroke="${a}" stroke-width="3"/><path d="M-18 -18 h24 v12 h-14 v12 h24 M-18 18 v-12 M6 18 h12" stroke="#5ee8b5" stroke-width="4.5" fill="none" stroke-linecap="round"/>${coin(17, -17, 8)}</g>`,
  radar: (a) => `<g transform="translate(112 56)"><circle r="28" fill="#1d0b4d" stroke="${a}" stroke-width="3"/><circle r="19" fill="none" stroke="#5ee8b5" stroke-width="2" opacity=".7"/><circle r="10" fill="none" stroke="#5ee8b5" stroke-width="2" opacity=".7"/><path d="M0 0 L20 -20 A28 28 0 0 1 27 -6Z" fill="#5ee8b5" opacity=".55"/><circle cx="-12" cy="9" r="4" fill="#ffd23e"/><circle cx="13" cy="13" r="3.4" fill="#ff7ac8"/></g>`,
  tea: (a) => `<g transform="translate(112 58)"><path d="M-16 -20 h32 l-3 44 h-26Z" fill="#ffe3f4" stroke="${a}" stroke-width="2.5"/><path d="M-15 -6 h30 l-2 30 h-26Z" fill="#f2a65a"/><circle cx="-7" cy="15" r="4.4" fill="#4a2c14"/><circle cx="4" cy="18" r="4.4" fill="#4a2c14"/><circle cx="9" cy="8" r="4" fill="#4a2c14"/><path d="M6 -20 L16 -38" stroke="#ff6b9d" stroke-width="6" stroke-linecap="round"/></g>`,
  owl: (a) => `<g transform="translate(112 56)"><ellipse rx="24" ry="28" fill="#8f6fd8" stroke="${a}" stroke-width="2.5"/><circle cx="-9" cy="-8" r="9" fill="#fff"/><circle cx="9" cy="-8" r="9" fill="#fff"/><circle cx="-9" cy="-8" r="4" fill="#33204d"/><circle cx="9" cy="-8" r="4" fill="#33204d"/><path d="M-4 2 h8 l-4 6Z" fill="#ffd23e"/><ellipse cx="0" cy="16" rx="12" ry="10" fill="#e6dcff"/></g>`,
  chart: (a) => `<g transform="translate(112 56)"><rect x="-27" y="-27" width="54" height="54" rx="8" fill="#2a0a5e" stroke="${a}" stroke-width="3"/><path d="M-19 15 L-7 2 L3 8 L18 -15" stroke="#5ee8b5" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M18 -15 l-11 0 M18 -15 l0 11" stroke="#5ee8b5" stroke-width="4.5" fill="none" stroke-linecap="round"/><rect x="-19" y="16" width="7" height="7" fill="#ff7ac8"/><rect x="-6" y="10" width="7" height="13" fill="#b78cff"/><rect x="7" y="3" width="7" height="20" fill="#ffd23e"/></g>`,
  star: (a) => `<g transform="translate(112 54)"><path d="M0 -30 L8 -9 L30 -8 L13 5 L19 27 L0 14 L-19 27 L-13 5 L-30 -8 L-8 -9Z" fill="#ffd23e" stroke="${a}" stroke-width="2.5"/><circle cx="-6" cy="0" r="2.8" fill="#33204d"/><circle cx="7" cy="0" r="2.8" fill="#33204d"/><path d="M-4 7 q4.5 4 9 0" stroke="#33204d" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`,
  gamepad: (a) => `<g transform="translate(112 58)"><rect x="-30" y="-17" width="60" height="36" rx="17" fill="#3b1470" stroke="${a}" stroke-width="3"/><path d="M-19 -4 v12 M-25 2 h12" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="14" cy="-4" r="4.6" fill="#ff6b9d"/><circle cx="23" cy="4" r="4.6" fill="#ffd23e"/><circle cx="5" cy="5" r="4.6" fill="#5ee8b5"/><rect x="-12" y="-27" width="24" height="16" rx="3" fill="#7ad9ff" stroke="${a}" stroke-width="2.5"/></g>`,
  octopus: (a) => `<g transform="translate(112 54)"><path d="M-22 14 q-3 -34 22 -34 q25 0 22 34 q-6 -7 -11 0 q-5 -7 -11 0 q-6 -7 -11 0 q-5 -7 -11 0Z" fill="#b78cff" stroke="${a}" stroke-width="2.5"/><circle cx="-8" cy="-6" r="3.6" fill="#33204d"/><circle cx="8" cy="-6" r="3.6" fill="#33204d"/><ellipse cx="-15" cy="2" rx="5" ry="3.2" fill="#ff9fd0"/><ellipse cx="15" cy="2" rx="5" ry="3.2" fill="#ff9fd0"/><rect x="14" y="-32" width="20" height="26" rx="3" fill="#fff6e0" stroke="${a}" stroke-width="2" transform="rotate(10 24 -19)"/></g>`,
  headphones: (a) => `<g transform="translate(112 56)"><path d="M-24 12 v-8 a24 24 0 0 1 48 0 v8" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-31" y="6" width="15" height="24" rx="7" fill="#ff7ac8" stroke="${a}" stroke-width="2.5"/><rect x="16" y="6" width="15" height="24" rx="7" fill="#ff7ac8" stroke="${a}" stroke-width="2.5"/><text x="0" y="16" text-anchor="middle" font-size="21" fill="#fff">♪</text></g>`,
  invoice: (a) => `<g transform="translate(112 56) rotate(-5)"><rect x="-20" y="-28" width="40" height="56" rx="5" fill="#fff6e0" stroke="${a}" stroke-width="2.5"/><rect x="-13" y="-20" width="26" height="5" rx="2.5" fill="${a}"/><rect x="-13" y="-10" width="26" height="4" rx="2" fill="#c9b8e8"/><rect x="-13" y="-2" width="18" height="4" rx="2" fill="#c9b8e8"/>${coin(0, 16, 11)}<circle cx="15" cy="-24" r="10" fill="#5ee8b5"/><path d="M10.5 -24 l3.4 3.4 L20 -27" stroke="#0d4d33" stroke-width="2.6" fill="none"/></g>`,
  clock: (a) => `<g transform="translate(112 56)"><circle r="27" fill="#fff8ff" stroke="${a}" stroke-width="3.5"/><path d="M0 0 V-16 M0 0 L11 6" stroke="#33204d" stroke-width="4" stroke-linecap="round"/><circle r="3.4" fill="#ff6b9d"/><path d="M-20 -24 l-7 -8 M20 -24 l7 -8" stroke="#ffd23e" stroke-width="5" stroke-linecap="round"/></g>`,
  cards: (a) => `<g transform="translate(112 56)"><rect x="-26" y="-20" width="34" height="46" rx="6" fill="#5b2ea6" stroke="#fff" stroke-width="2.5" transform="rotate(-13)"/><rect x="-8" y="-24" width="34" height="46" rx="6" fill="#93316e" stroke="#fff" stroke-width="2.5" transform="rotate(9)"/><text x="9" y="6" text-anchor="middle" font-size="19" fill="#ffd23e">★</text></g>`,
  hammer: (a) => `<g transform="translate(112 56)"><rect x="-5" y="-6" width="11" height="36" rx="5" fill="#c98a4a" stroke="${a}" stroke-width="2" transform="rotate(18)"/><path d="M-26 -24 q26 -12 44 2 l-6 15 q-18 -9 -34 -2Z" fill="#b8c4d8" stroke="${a}" stroke-width="2.5"/><path d="M14 -34 l3 8 M24 -28 l7 5" stroke="#ffd23e" stroke-width="3.5" stroke-linecap="round"/></g>`,
  robot: (a) => `<g transform="translate(112 56)"><rect x="-23" y="-18" width="46" height="38" rx="11" fill="#cfe8ff" stroke="${a}" stroke-width="3"/><path d="M0 -18 v-12" stroke="${a}" stroke-width="4"/><circle cx="0" cy="-34" r="6" fill="#ff6b9d"/><circle cx="-10" cy="-4" r="4.6" fill="#33204d"/><circle cx="10" cy="-4" r="4.6" fill="#33204d"/><rect x="-9" y="7" width="18" height="5" rx="2.5" fill="#7ad9ff"/><ellipse cx="-17" cy="4" rx="5" ry="3.2" fill="#ff9fd0"/><ellipse cx="17" cy="4" rx="5" ry="3.2" fill="#ff9fd0"/></g>`,
  bolt: (a) => `<g transform="translate(112 54)"><path d="M8 -32 L-18 6 h15 L-8 32 L20 -8 h-16Z" fill="#ffd23e" stroke="${a}" stroke-width="2.5"/></g>`,
  vault: (a) => `<g transform="translate(112 56)"><rect x="-27" y="-27" width="54" height="54" rx="9" fill="#43308f" stroke="${a}" stroke-width="3"/><circle r="16" fill="#2a0a5e" stroke="#ffd23e" stroke-width="3.5"/><path d="M0 -16 v32 M-16 0 h32" stroke="#ffd23e" stroke-width="3.5"/>${coin(19, 20, 10)}</g>`,
  crown: (a) => `<g transform="translate(112 58)"><path d="M-27 16 L-31 -16 L-13 -2 L0 -24 L13 -2 L31 -16 L27 16Z" fill="#ffd23e" stroke="${a}" stroke-width="2.5"/><rect x="-27" y="16" width="54" height="10" rx="4" fill="#f5a742" stroke="${a}" stroke-width="2"/><circle cx="0" cy="2" r="6" fill="#ff6b9d"/><circle cx="-17" cy="8" r="4.4" fill="#7ad9ff"/><circle cx="17" cy="8" r="4.4" fill="#5ee8b5"/></g>`,
  wave: (a) => `<g transform="translate(112 58)"><path d="M-30 12 q10 -20 22 -8 q10 10 20 -2 q8 -10 18 -4 v24 h-60Z" fill="#7ad9ff" stroke="${a}" stroke-width="2.5"/><path d="M-30 22 q10 -12 20 -4 q10 8 20 -2 q10 -8 20 -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  code: (a) => `<g transform="translate(112 56)"><rect x="-29" y="-24" width="58" height="48" rx="8" fill="#1d0b4d" stroke="${a}" stroke-width="3"/><circle cx="-20" cy="-15" r="3.4" fill="#ff6b5e"/><circle cx="-10" cy="-15" r="3.4" fill="#ffd23e"/><circle cx="0" cy="-15" r="3.4" fill="#5ee8b5"/><text x="0" y="13" text-anchor="middle" font-size="21" font-weight="900" fill="#5ee8b5" font-family="monospace">&lt;/&gt;</text></g>`,
  sofa: (a) => `<g transform="translate(112 60)"><rect x="-29" y="-18" width="58" height="26" rx="11" fill="#5ee8b5" stroke="${a}" stroke-width="2.5"/><rect x="-33" y="-4" width="17" height="24" rx="8" fill="#35b56a" stroke="${a}" stroke-width="2.5"/><rect x="16" y="-4" width="17" height="24" rx="8" fill="#35b56a" stroke="${a}" stroke-width="2.5"/><rect x="-22" y="6" width="44" height="15" rx="7" fill="#a5f3d0" stroke="${a}" stroke-width="2"/><text x="0" y="-26" text-anchor="middle" font-size="16" fill="#ffd23e">★★★★★</text></g>`,
};

export function cardArtSVG(view) {
  const seed = hash(view.id);
  const [deep, mid, accent] = PALETTES[seed % PALETTES.length];
  const prop = PROPS[view.prop] || PROPS.slip;
  const mood = seed % 3;
  const gid = `ca${seed % 100000}`;
  return `<svg class="card-art-svg" viewBox="0 0 160 110" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/>
    </linearGradient></defs>
    <rect width="160" height="110" fill="url(#${gid})"/>
    <circle cx="132" cy="14" r="26" fill="${accent}" opacity=".22"/>
    <circle cx="16" cy="98" r="30" fill="${accent}" opacity=".16"/>
    ${sparkles(seed, accent)}
    ${ghost(46, 56, 1.02, accent, mood)}
    ${prop(accent)}
  </svg>`;
}
