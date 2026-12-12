// Card illustrations: every card gets its own code-drawn SVG scene.
// Zero external assets. Palette: purple-pink gradients + sparkles (Erick's
// reference cards). The ghost mascot lives on the player portrait / cover
// only — card faces are distinct objects/characters per card.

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
  for (let i = 0; i < 14; i++) {
    const x = 6 + rand() * 148, y = 5 + rand() * 100, r = 1.6 + rand() * 3.2;
    out += rand() < 0.45
      ? `<path d="M${x} ${y - r * 2} L${x + r * 0.55} ${y - r * 0.55} L${x + r * 2} ${y} L${x + r * 0.55} ${y + r * 0.55} L${x} ${y + r * 2} L${x - r * 0.55} ${y + r * 0.55} L${x - r * 2} ${y} L${x - r * 0.55} ${y - r * 0.55}Z" fill="${color}" opacity="${0.5 + rand() * 0.45}"/>`
      : `<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#fff" opacity="${0.35 + rand() * 0.5}"/>`;
  }
  return out;
}

function cardCoin(x, y, r, label = 'U') {
  return `<g transform="translate(${x} ${y})">
    <circle r="${r}" fill="#ffd23e" stroke="#b9821e" stroke-width="2.5"/>
    <circle r="${r * 0.72}" fill="none" stroke="#fff3cf" stroke-width="2" stroke-dasharray="3 3"/>
    <text y="${r * 0.36}" text-anchor="middle" font-size="${r * 0.95}" font-weight="900" fill="#8a5a05" font-family="Georgia,serif">${label}</text></g>`;
}

const ground = '<ellipse cx="80" cy="96" rx="46" ry="7" fill="rgba(20,4,40,.35)"/>';
const bolt = (x, y, s, fill = '#ffd23e') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M6 -22 L-14 4 h11 L-6 22 L16 -6 h-12Z" fill="${fill}" stroke="#b9821e" stroke-width="1.6"/>`;
const heart = (x, y, s, fill = '#ff6b9d') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 16 C-20 1 -17 -16 -7 -16 C-3 -16 0 -12 0 -9 C0 -12 3 -16 7 -16 C17 -16 20 1 0 16Z" fill="${fill}"/>`;
const star = (x, y, s, fill = '#ffd23e') =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -16 L4.4 -5 L16 -4.4 L7 2.6 L10 14 L0 7.4 L-10 14 L-7 2.6 L-16 -4.4 L-4.4 -5Z" fill="${fill}"/>`;
const moon = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M12 -20 A23 23 0 1 0 12 20 A17.5 17.5 0 1 1 12 -20Z" fill="#ffe98a" stroke="#d9a441" stroke-width="2"/>`;
const clockFace = (x, y, r, a) => `<g transform="translate(${x} ${y})">
  <circle r="${r}" fill="#fff8ff" stroke="${a}" stroke-width="3.5"/>
  <path d="M0 0 V${-r * 0.58} M0 0 L${r * 0.42} ${r * 0.22}" stroke="#33204d" stroke-width="3.6" stroke-linecap="round"/>
  <circle r="3.2" fill="#ff6b9d"/></g>`;
const slipPaper = (x, y, rot, a, label) => `<g transform="translate(${x} ${y}) rotate(${rot})">
  <rect x="-21" y="-30" width="42" height="60" rx="6" fill="#fff6e0" stroke="${a}" stroke-width="2.5"/>
  <rect x="-14" y="-22" width="28" height="6" rx="3" fill="${a}"/>
  <rect x="-14" y="-11" width="28" height="4.4" rx="2.2" fill="#c9b8e8"/>
  <rect x="-14" y="-2" width="19" height="4.4" rx="2.2" fill="#c9b8e8"/>
  ${label ? `<text y="22" text-anchor="middle" font-size="15" font-weight="900" fill="#8a5a05">${label}</text>` : cardCoin(0, 15, 10)}</g>`;
const gear = (x, y, r, fill) => {
  let teeth = '';
  for (let i = 0; i < 8; i++) teeth += `<rect x="-3" y="${-r - 5}" width="6" height="10" rx="2" fill="${fill}" transform="rotate(${i * 45})"/>`;
  return `<g transform="translate(${x} ${y})">${teeth}<circle r="${r}" fill="${fill}"/><circle r="${r * 0.42}" fill="#2a0a5e"/></g>`;
};

const CARD_ART = {
  // Lightning fist punching through a bounty slip.
  'quick-gig': (a) => `${ground}${slipPaper(98, 56, 10, a)}
    <g transform="translate(52 58)"><path d="M-26 28 q-10 -34 12 -42 q22 -8 30 10 q6 16 -6 28 q-16 16 -36 4Z" fill="#ffb3e2" stroke="${a}" stroke-width="3"/>
    <path d="M-16 -12 q4 10 2 20 M-4 -15 q5 10 3 21 M9 -12 q5 9 3 19" stroke="${a}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M-24 8 q14 -7 30 -1" stroke="${a}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="-32" y="20" width="28" height="16" rx="6" fill="#5b2ea6" stroke="#fff" stroke-width="2"/></g>${bolt(66, 24, 1.1)}`,
  // Shield with a clock face and ticking bells.
  'deadline-shield': (a) => `${ground}<g transform="translate(80 55)">
    <path d="M0 -40 L34 -29 L34 6 Q34 32 0 43 Q-34 32 -34 6 L-34 -29Z" fill="#7ad9ff" stroke="${a}" stroke-width="3.5"/>
    <path d="M0 -31 L25 -23 L25 5 Q25 24 0 33 Q-25 24 -25 5 L-25 -23Z" fill="#c9f1ff"/></g>
    ${clockFace(80, 53, 21, a)}<path d="M40 22 l-9 -10 M120 22 l9 -10" stroke="#ffd23e" stroke-width="5" stroke-linecap="round"/>`,
  // Steaming midnight coffee mug under a crescent.
  coffee: (a) => `${ground}${moon(122, 30, 0.95)}<g transform="translate(74 62)">
    <path d="M-27 -22 h54 l-6 50 h-42Z" fill="#fff" stroke="${a}" stroke-width="3"/>
    <rect x="-30" y="-31" width="60" height="12" rx="6" fill="${a}"/>
    <path d="M-22 0 h44 l-3 20 h-38Z" fill="#ff9fd0"/>
    <circle cx="-8" cy="9" r="3" fill="#33204d"/><circle cx="9" cy="9" r="3" fill="#33204d"/>
    <path d="M-4 15 q4.5 4 9 0" stroke="#33204d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M-12 -44 q5 -8 0 -14 M4 -44 q5 -8 0 -14" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".95"/></g>${star(34, 30, 0.8)}`,
  // Sun and moon trading shifts over two arrows.
  'double-shift': (a) => `${ground}<g transform="translate(52 44)">
    <circle r="19" fill="#ffd23e" stroke="#d9a441" stroke-width="3"/>
    <path d="M0 -30 v-8 M21 -21 l6 -6 M30 0 h8 M-21 -21 l-6 -6 M-30 0 h-8" stroke="#ffd23e" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="-6" cy="-2" r="2.8" fill="#8a5a05"/><circle cx="7" cy="-2" r="2.8" fill="#8a5a05"/>
    <path d="M-5 6 q5.5 4.5 11 0" stroke="#8a5a05" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
    ${moon(112, 44, 1.15)}<path d="M44 84 q36 14 72 0 M116 84 l-4 -9 M116 84 l-10 2" stroke="#5ee8b5" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M116 20 q-36 -12 -72 0 M44 20 l4 9 M44 20 l10 -2" stroke="${a}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  // Magnifier scanning a bounty board.
  paperwork: (a) => `${ground}<g transform="translate(66 55)">
    <rect x="-34" y="-38" width="68" height="76" rx="9" fill="#2a0a5e" stroke="${a}" stroke-width="3.5"/>
    <rect x="-25" y="-28" width="50" height="10" rx="5" fill="#5ee8b5"/>
    <rect x="-25" y="-11" width="38" height="8" rx="4" fill="#b78cff"/>
    <rect x="-25" y="4" width="44" height="8" rx="4" fill="#ff7ac8"/>
    <rect x="-25" y="19" width="30" height="8" rx="4" fill="#7ad9ff"/></g>
    <g transform="translate(108 62)"><circle r="24" fill="rgba(201,241,255,.35)" stroke="#ffd23e" stroke-width="5"/>
    <path d="M17 17 L36 38" stroke="#8a5a05" stroke-width="9" stroke-linecap="round"/>
    <path d="M-10 -4 l7 8 l13 -15" stroke="#5ee8b5" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
  // Alarm bell shaking next to a deadline clock.
  nagging: (a) => `${ground}${clockFace(112, 66, 22, a)}
    <g transform="translate(56 54) rotate(-8)"><path d="M0 -34 q25 5 25 33 l6 14 h-62 l6 -14 q0 -28 25 -33Z" fill="#ffd23e" stroke="${a}" stroke-width="3"/>
    <circle cx="0" cy="22" r="8.5" fill="${a}"/><circle cx="-9" cy="-8" r="3.2" fill="#33204d"/><circle cx="9" cy="-8" r="3.2" fill="#33204d"/>
    <path d="M-6 4 q6 -5 12 0" stroke="#33204d" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>
    <path d="M14 30 q-8 16 0 32 M98 22 q8 -12 20 -14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  // Laughing speech bubble with a one-liner.
  brainstorm: (a) => `${ground}<g transform="translate(80 52)">
    <path d="M-46 -32 h92 a14 14 0 0 1 14 14 v34 a14 14 0 0 1 -14 14 h-52 l-20 18 v-18 h-20 a14 14 0 0 1 -14 -14 v-34 a14 14 0 0 1 14 -14Z" fill="#fff8ff" stroke="${a}" stroke-width="3.5"/>
    <path d="M-28 -12 q7 -8 14 0 M12 -12 q7 -8 14 0" stroke="#33204d" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M-19 2 q19 20 38 0 q-4 18 -19 18 q-15 0 -19 -18Z" fill="#7a2d5e"/>
    <ellipse cx="-32" cy="0" rx="8" ry="5" fill="#ff9fd0"/><ellipse cx="32" cy="0" rx="8" ry="5" fill="#ff9fd0"/></g>
    <text x="126" y="26" font-size="19" font-weight="900" fill="#fff" font-family="monospace">xD</text>${star(28, 24, 0.75, '#ff7ac8')}`,
  // Money bag spilling coins.
  'side-hustle': (a) => `${ground}<g transform="translate(76 60)">
    <path d="M-14 -34 h28 l-6 12 q26 10 24 34 q-2 24 -32 24 q-30 0 -32 -24 q-2 -24 24 -34Z" fill="#35b56a" stroke="${a}" stroke-width="3"/>
    <rect x="-17" y="-42" width="34" height="11" rx="5" fill="#ffd23e" stroke="#b9821e" stroke-width="2.5"/>
    <text y="18" text-anchor="middle" font-size="30" font-weight="900" fill="#eafff2" font-family="Georgia,serif">U</text></g>
    ${cardCoin(122, 82, 15)}${cardCoin(34, 86, 12)}${cardCoin(128, 40, 10)}`,
  // Stretching cat on a yoga mat.
  stretch: (a) => `${ground}<rect x="26" y="82" width="108" height="12" rx="6" fill="#ff7ac8" stroke="${a}" stroke-width="2.5"/>
    <g transform="translate(80 62)"><ellipse cx="0" cy="8" rx="34" ry="17" fill="#ffb3e2" stroke="${a}" stroke-width="3"/>
    <circle cx="-34" cy="-8" r="17" fill="#ffd9ea" stroke="${a}" stroke-width="3"/>
    <path d="M-46 -20 l-4 -13 l13 7 M-24 -22 l3 -13 l9 11" fill="#ffd9ea" stroke="${a}" stroke-width="2.6"/>
    <path d="M-41 -9 q4 -4 8 0 M-30 -9 q4 -4 8 0" stroke="#33204d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M30 2 q24 -14 20 -32" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-24 20 l-14 8 M22 20 l16 6" stroke="${a}" stroke-width="6" stroke-linecap="round"/></g>${heart(126, 30, 0.9)}`,
  // Sharp reply: envelope with a paper-plane arrow.
  'sharp-reply': (a) => `${ground}<g transform="translate(62 62) rotate(-6)">
    <rect x="-38" y="-26" width="76" height="52" rx="8" fill="#fff6ff" stroke="${a}" stroke-width="3"/>
    <path d="M-38 -20 L0 10 L38 -20" stroke="${a}" stroke-width="4" fill="none"/>
    <circle cx="34" cy="-30" r="13" fill="#ff6b5e"/><text x="34" y="-24" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">!</text></g>
    <g transform="translate(116 34) rotate(18)"><path d="M-24 10 L26 -14 L6 20 L0 4Z" fill="#7ad9ff" stroke="${a}" stroke-width="2.6"/>
    <path d="M0 4 L26 -14" stroke="${a}" stroke-width="2.4"/></g>
    <path d="M84 66 q14 4 24 -6" stroke="#ffd23e" stroke-width="3.5" stroke-dasharray="5 5" fill="none" stroke-linecap="round"/>`,
  // Focus: eye inside a target reticle.
  'focus-mode': (a) => `${ground}<g transform="translate(80 55)">
    <circle r="38" fill="#fff" stroke="${a}" stroke-width="3"/><circle r="28" fill="#ff7ac8"/>
    <circle r="18" fill="#fff"/><circle r="9" fill="#33204d"/><circle cx="-3" cy="-3" r="3" fill="#fff"/>
    <path d="M0 -48 v14 M0 34 v14 M-48 0 h14 M34 0 h14" stroke="#ffd23e" stroke-width="5" stroke-linecap="round"/></g>`,
  // Maze gate with a footprint path.
  'maze-run': (a) => `${ground}<g transform="translate(80 54)">
    <rect x="-42" y="-40" width="84" height="80" rx="11" fill="#2a0a5e" stroke="${a}" stroke-width="3.5"/>
    <path d="M-30 -28 h44 v18 h-28 v18 h44 M-30 28 v-18 M10 28 h20 M-30 -10 h-0" stroke="#5ee8b5" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M-30 28 q14 -4 16 -18" stroke="#ffd23e" stroke-width="3.5" stroke-dasharray="4 5" fill="none"/></g>${cardCoin(122, 24, 11)}`,
  // Radar dish sweeping for tokens.
  'token-radar': (a) => `${ground}<g transform="translate(80 52)">
    <circle r="40" fill="#1d0b4d" stroke="${a}" stroke-width="3.5"/>
    <circle r="28" fill="none" stroke="#5ee8b5" stroke-width="2.4" opacity=".7"/>
    <circle r="16" fill="none" stroke="#5ee8b5" stroke-width="2.4" opacity=".7"/>
    <path d="M0 0 L29 -29 A40 40 0 0 1 39 -9Z" fill="#5ee8b5" opacity=".5"/>
    <path d="M0 0 L29 -29" stroke="#a5f3d0" stroke-width="3.5"/></g>
    ${cardCoin(56, 66, 10)}${cardCoin(104, 72, 8)}<circle cx="98" cy="34" r="5" fill="#ff7ac8"/>`,
  // Payout slip with coins and a PAID stamp.
  'payout-slip': (a) => `${ground}${slipPaper(66, 54, -7, a, '+300U')}
    <g transform="translate(112 76) rotate(-14)"><rect x="-30" y="-13" width="60" height="26" rx="6" fill="none" stroke="#5ee8b5" stroke-width="3.5"/>
    <text y="6" text-anchor="middle" font-size="16" font-weight="900" fill="#5ee8b5">PAID</text></g>
    ${cardCoin(124, 34, 13)}${cardCoin(36, 88, 10)}`,
  // Milk tea cup with pearls and a drama heart.
  'milk-tea': (a) => `${ground}<g transform="translate(74 58)">
    <path d="M-25 -30 h50 l-5 66 h-40Z" fill="#ffe3f4" stroke="${a}" stroke-width="3"/>
    <path d="M-23 -8 h46 l-3 44 h-40Z" fill="#f2a65a"/>
    <rect x="-28" y="-39" width="56" height="12" rx="6" fill="#fff" stroke="${a}" stroke-width="2.6"/>
    <path d="M10 -39 L24 -66" stroke="#ff6b9d" stroke-width="8" stroke-linecap="round"/>
    <circle cx="-11" cy="24" r="6" fill="#4a2c14"/><circle cx="5" cy="28" r="6" fill="#4a2c14"/><circle cx="14" cy="15" r="5.4" fill="#4a2c14"/>
    <circle cx="-7" cy="4" r="3" fill="#33204d"/><circle cx="10" cy="4" r="3" fill="#33204d"/>
    <ellipse cx="-16" cy="11" rx="6" ry="3.6" fill="#ff9fd0"/><ellipse cx="18" cy="11" rx="6" ry="3.6" fill="#ff9fd0"/></g>${heart(124, 38, 1.05)}`,
  // Wide-awake owl under the moon.
  'all-nighter': (a) => `${ground}${moon(124, 28, 0.9)}<g transform="translate(74 58)">
    <ellipse rx="33" ry="38" fill="#8f6fd8" stroke="${a}" stroke-width="3"/>
    <path d="M-28 -26 l-8 -14 l17 6 M28 -26 l8 -14 l-17 6" fill="#8f6fd8" stroke="${a}" stroke-width="2.6"/>
    <circle cx="-13" cy="-12" r="12.5" fill="#fff"/><circle cx="13" cy="-12" r="12.5" fill="#fff"/>
    <circle cx="-13" cy="-12" r="5.4" fill="#33204d"/><circle cx="13" cy="-12" r="5.4" fill="#33204d"/>
    <path d="M-5 2 h10 l-5 7Z" fill="#ffd23e"/>
    <ellipse cx="0" cy="22" rx="17" ry="13" fill="#e6dcff"/>
    <path d="M-33 4 q-14 8 -10 24 M33 4 q14 8 10 24" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round"/></g>${star(30, 30, 0.8, '#7ad9ff')}`,
  // Viral chart rocketing up with hearts.
  'viral-post': (a) => `${ground}<g transform="translate(72 56)">
    <rect x="-40" y="-40" width="80" height="80" rx="11" fill="#2a0a5e" stroke="${a}" stroke-width="3.5"/>
    <path d="M-28 22 L-10 4 L4 12 L26 -22" stroke="#5ee8b5" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M26 -22 l-15 0 M26 -22 l0 15" stroke="#5ee8b5" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="-28" y="24" width="10" height="10" fill="#ff7ac8"/><rect x="-10" y="16" width="10" height="18" fill="#b78cff"/><rect x="8" y="6" width="10" height="28" fill="#ffd23e"/></g>
    ${heart(124, 34, 1)}${heart(132, 64, 0.7, '#ffb3e2')}${heart(112, 18, 0.6, '#ff9fd0')}`,
  // Lightbulb bursting with stars.
  inspiration: (a) => `${ground}<g transform="translate(80 50)">
    <circle r="30" fill="#ffe98a" stroke="${a}" stroke-width="3.5"/>
    <path d="M-11 24 h22 l-3 12 h-16Z" fill="#b8c4d8" stroke="${a}" stroke-width="2.6"/>
    <path d="M-9 12 q9 -16 18 0 q-9 6 -18 0Z" fill="#fff3cf" stroke="#d9a441" stroke-width="2.6"/>
    <circle cx="-8" cy="-8" r="3.2" fill="#33204d"/><circle cx="9" cy="-8" r="3.2" fill="#33204d"/>
    <path d="M-4 0 q4.5 4 9 0" stroke="#33204d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-42 -26 l-8 -8 M42 -26 l8 -8 M0 -46 v-11" stroke="#ffd23e" stroke-width="5" stroke-linecap="round"/></g>
    ${star(34, 78, 0.85)}${star(128, 80, 0.7, '#ff7ac8')}`,
  // Gamepad with building blocks.
  escrow: (a) => `${ground}<rect x="30" y="66" width="24" height="24" rx="5" fill="#ff7ac8" stroke="${a}" stroke-width="2.6"/>
    <rect x="106" y="66" width="24" height="24" rx="5" fill="#5ee8b5" stroke="${a}" stroke-width="2.6"/>
    <rect x="68" y="12" width="24" height="24" rx="5" fill="#ffd23e" stroke="${a}" stroke-width="2.6"/>
    <g transform="translate(80 62)"><rect x="-44" y="-24" width="88" height="50" rx="24" fill="#3b1470" stroke="${a}" stroke-width="3.5"/>
    <path d="M-28 -6 v17 M-36.5 2.5 h17" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="20" cy="-7" r="6.4" fill="#ff6b9d"/><circle cx="33" cy="4" r="6.4" fill="#ffd23e"/>
    <circle cx="7" cy="5" r="6.4" fill="#5ee8b5"/><circle cx="-4" cy="-12" r="3" fill="#7ad9ff"/></g>`,
  // Octopus juggling an ever-growing task list.
  'scope-creep': (a) => `${ground}<g transform="translate(70 56)">
    <path d="M-31 20 q-4 -48 31 -48 q35 0 31 48 q-8 -10 -15.5 0 q-7.5 -10 -15.5 0 q-8 -10 -15.5 0 q-7.5 -10 -15.5 0Z" fill="#b78cff" stroke="${a}" stroke-width="3"/>
    <circle cx="-11" cy="-9" r="4.8" fill="#33204d"/><circle cx="11" cy="-9" r="4.8" fill="#33204d"/>
    <path d="M-6 3 q6 5 12 0" stroke="#33204d" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="-21" cy="2" rx="7" ry="4.4" fill="#ff9fd0"/><ellipse cx="21" cy="2" rx="7" ry="4.4" fill="#ff9fd0"/>
    <circle cx="-23" cy="14" r="2.6" fill="#e6dcff"/><circle cx="-8" cy="15" r="2.6" fill="#e6dcff"/>
    <circle cx="8" cy="15" r="2.6" fill="#e6dcff"/><circle cx="23" cy="14" r="2.6" fill="#e6dcff"/>
    <path d="M-31 20 q-16 2 -18 16 M31 20 q14 4 12 18" stroke="#b78cff" stroke-width="8" fill="none" stroke-linecap="round"/></g>
    ${slipPaper(120, 44, 12, a)}<path d="M96 66 q14 2 18 -8" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  // Headphones over a deep-work desk lamp.
  'deep-work': (a) => `${ground}<g transform="translate(80 52)">
    <path d="M-34 18 v-12 a34 34 0 0 1 68 0 v12" stroke="${a}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <rect x="-44" y="8" width="21" height="34" rx="10" fill="#ff7ac8" stroke="${a}" stroke-width="3"/>
    <rect x="23" y="8" width="21" height="34" rx="10" fill="#ff7ac8" stroke="${a}" stroke-width="3"/>
    <circle r="17" fill="#2a0a5e" stroke="#ffd23e" stroke-width="3"/>
    <text y="8" text-anchor="middle" font-size="24" fill="#ffd23e">♪</text></g>
    <path d="M34 94 h92" stroke="#5ee8b5" stroke-width="5" stroke-linecap="round"/>`,
  // Final invoice with a big check stamp.
  invoice: (a) => `${ground}${slipPaper(70, 54, -6, a, '$$$')}
    <g transform="translate(118 40)"><circle r="21" fill="#5ee8b5" stroke="${a}" stroke-width="3"/>
    <path d="M-10 0 l7 8 l14 -16" stroke="#0d4d33" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
    ${cardCoin(122, 84, 12)}`,
  // SEO: magnifier over a keyword map.
  'weak-spot': (a) => `${ground}<g transform="translate(64 56)">
    <rect x="-38" y="-38" width="76" height="76" rx="11" fill="#2a0a5e" stroke="${a}" stroke-width="3.5"/>
    <path d="M-26 18 L-8 0 L4 8 L24 -18" stroke="#5ee8b5" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <circle cx="-26" cy="-20" r="5" fill="#ff7ac8"/><circle cx="0" cy="-26" r="5" fill="#ffd23e"/><circle cx="24" cy="22" r="5" fill="#7ad9ff"/>
    <path d="M-26 -20 L0 -26 L24 -18 M0 -26 L4 8" stroke="#b78cff" stroke-width="2.6" stroke-dasharray="4 4"/></g>
    <g transform="translate(112 64)"><circle r="23" fill="rgba(201,241,255,.35)" stroke="#ffd23e" stroke-width="5"/>
    <path d="M16 16 L34 36" stroke="#8a5a05" stroke-width="9" stroke-linecap="round"/>
    <text y="7" text-anchor="middle" font-size="17" font-weight="900" fill="#fff">SEO</text></g>`,
  // Overtime clock raining coins.
  overtime: (a) => `${ground}${clockFace(64, 50, 30, a)}
    <path d="M34 22 l-9 -10 M94 22 l9 -10" stroke="#ffd23e" stroke-width="5" stroke-linecap="round"/>
    ${cardCoin(118, 36, 14)}${cardCoin(128, 70, 11)}${cardCoin(104, 88, 9)}${cardCoin(44, 90, 10)}`,
  // Fanned deck of bounty cards.
  'deck-build': (a) => `${ground}<g transform="translate(80 58)">
    <rect x="-44" y="-30" width="46" height="64" rx="8" fill="#5b2ea6" stroke="#fff" stroke-width="3" transform="rotate(-16)"/>
    <rect x="-23" y="-36" width="46" height="64" rx="8" fill="#93316e" stroke="#fff" stroke-width="3"/>
    <rect x="-2" y="-30" width="46" height="64" rx="8" fill="#43308f" stroke="#fff" stroke-width="3" transform="rotate(16)"/>
    <text y="8" text-anchor="middle" font-size="30" fill="#ffd23e">★</text>
    <circle cx="-32" cy="-8" r="7" fill="#ff7ac8"/><circle cx="32" cy="-8" r="7" fill="#5ee8b5"/></g>`,
  // Godot-style robot head with a polishing wrench.
  'godot-polish': (a) => `${ground}<g transform="translate(72 56)">
    <rect x="-34" y="-28" width="68" height="58" rx="17" fill="#9fb4cc" stroke="${a}" stroke-width="3.5"/>
    <rect x="-25" y="-18" width="50" height="34" rx="12" fill="#2a0a5e"/>
    <circle cx="-12" cy="-3" r="6" fill="#7ad9ff"/><circle cx="12" cy="-3" r="6" fill="#7ad9ff"/>
    <path d="M-8 9 q8 6 16 0" stroke="#7ad9ff" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M-34 -8 h-9 M34 -8 h9" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
    <path d="M0 -28 v-13" stroke="${a}" stroke-width="4.5"/><circle cx="0" cy="-45" r="6.5" fill="#ff6b9d"/></g>
    <g transform="translate(122 72) rotate(32)"><path d="M-6 -24 a11 11 0 1 0 9 15 l4 26 a6 6 0 0 0 12 0 l-4 -26 a11 11 0 0 0 -12 -13 l6 9 l-9 3Z" fill="#ffd23e" stroke="#b9821e" stroke-width="2.4"/></g>${star(128, 30, 0.8)}`,
  // C# bot with gears.
  'csharp-bot': (a) => `${ground}${gear(38, 34, 13, '#b78cff')}${gear(126, 82, 11, '#5ee8b5')}
    <g transform="translate(80 58)"><rect x="-33" y="-26" width="66" height="54" rx="16" fill="#cfe8ff" stroke="${a}" stroke-width="3.5"/>
    <path d="M0 -26 v-15" stroke="${a}" stroke-width="5"/><circle cx="0" cy="-45" r="7.5" fill="#ff6b9d"/>
    <circle cx="-14" cy="-6" r="6.4" fill="#33204d"/><circle cx="14" cy="-6" r="6.4" fill="#33204d"/>
    <circle cx="-16" cy="-8.5" r="2.1" fill="#fff"/><circle cx="12" cy="-8.5" r="2.1" fill="#fff"/>
    <rect x="-13" y="8" width="26" height="13" rx="6.5" fill="#5b2ea6"/>
    <text y="18.5" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">C#</text>
    <ellipse cx="-24" cy="5" rx="6.5" ry="4" fill="#ff9fd0"/><ellipse cx="24" cy="5" rx="6.5" ry="4" fill="#ff9fd0"/></g>`,
  // Midnight grind: moon, coffee and gears.
  'midnight-rush': (a) => `${ground}${moon(48, 38, 1.25)}${gear(122, 34, 12, '#b78cff')}
    <g transform="translate(96 70)"><path d="M-22 -18 h44 l-5 40 h-34Z" fill="#fff" stroke="${a}" stroke-width="3"/>
    <rect x="-24" y="-26" width="48" height="10" rx="5" fill="${a}"/>
    <path d="M-17 2 h34 l-2 15 h-30Z" fill="#8f6fd8"/>
    <path d="M-8 -36 q4 -7 0 -12 M7 -36 q4 -7 0 -12" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>${bolt(44, 80, 0.85)}`,
  // Rate-limit barrier smashed by lightning.
  'rate-break': (a) => `${ground}<g transform="translate(80 62)">
    <rect x="-52" y="-12" width="104" height="20" rx="7" fill="#fff" stroke="${a}" stroke-width="3"/>
    <path d="M-52 -12 h17 l-9 20 h-8 M-18 -12 h17 l-9 20 h-17 M16 -12 h17 l-9 20 h-17 M50 -12 h2 v20 h-11" fill="#ff6b5e"/>
    <rect x="-46" y="8" width="10" height="26" fill="#8f6fd8"/><rect x="36" y="8" width="10" height="26" fill="#8f6fd8"/>
    <circle cx="0" cy="-2" r="15" fill="#ff6b5e" stroke="#fff" stroke-width="3"/>
    <path d="M-8 -2 h16" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>${bolt(80, 26, 1.25)}
    <path d="M38 34 l-8 -8 M122 34 l8 -8" stroke="#ffd23e" stroke-width="4" stroke-linecap="round"/>`,
  // Escrow vault with a shield.
  'wallet-vault': (a) => `${ground}<g transform="translate(72 55)">
    <rect x="-38" y="-38" width="76" height="76" rx="13" fill="#43308f" stroke="${a}" stroke-width="3.5"/>
    <circle r="23" fill="#2a0a5e" stroke="#ffd23e" stroke-width="4.5"/>
    <path d="M0 -23 v46 M-23 0 h46 M-16 -16 l32 32 M16 -16 l-32 32" stroke="#ffd23e" stroke-width="3.6"/>
    <circle r="6" fill="#ffd23e"/></g>
    <g transform="translate(120 76)"><path d="M0 -21 L18 -14 L18 3 Q18 17 0 24 Q-18 17 -18 3 L-18 -14Z" fill="#5ee8b5" stroke="${a}" stroke-width="2.8"/>
    <path d="M-7 0 l5.5 6 l10 -12" stroke="#0d4d33" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
  // Money king: crown over a throne of coins.
  jackpot: (a) => `${ground}${cardCoin(40, 84, 14)}${cardCoin(120, 84, 14)}${cardCoin(80, 92, 12)}
    <g transform="translate(80 62)"><path d="M-30 -6 q-4 34 30 34 q34 0 30 -34 q-16 -8 -30 -8 q-14 0 -30 8Z" fill="#35b56a" stroke="${a}" stroke-width="3"/>
    <text y="18" text-anchor="middle" font-size="27" font-weight="900" fill="#eafff2" font-family="Georgia,serif">U</text></g>
    <g transform="translate(80 34)"><path d="M-36 14 L-41 -20 L-17 -4 L0 -30 L17 -4 L41 -20 L36 14Z" fill="#ffd23e" stroke="${a}" stroke-width="3"/>
    <rect x="-36" y="14" width="72" height="12" rx="5" fill="#f5a742" stroke="${a}" stroke-width="2.4"/>
    <circle cx="0" cy="-2" r="7.5" fill="#ff6b9d"/><circle cx="-22" cy="5" r="5.4" fill="#7ad9ff"/><circle cx="22" cy="5" r="5.4" fill="#5ee8b5"/></g>`,
  // Flow state wave with a star surfer.
  'flow-state': (a) => `${ground}<path d="M8 74 q18 -34 42 -20 q20 12 38 -6 q18 -16 36 -8 q16 7 28 -4 v58 H8Z" fill="#2f7fd4" stroke="${a}" stroke-width="3"/>
    <path d="M8 86 q20 -16 40 -6 q20 10 40 -2 q22 -12 42 -4 q12 4 22 -2" stroke="#c9f1ff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M20 58 q14 -22 34 -16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${star(88, 36, 1.25)}<path d="M64 52 q24 10 48 0 l-6 9 h-36Z" fill="#ff7ac8" stroke="${a}" stroke-width="2.6"/>`,
  // Fastest code sprint: keyboard + lightning + speed lines.
  crunch: (a) => `${ground}<path d="M10 34 h34 M6 52 h40 M12 70 h30" stroke="#5ee8b5" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(92 60)"><rect x="-46" y="-26" width="92" height="52" rx="11" fill="#1d0b4d" stroke="${a}" stroke-width="3.5"/>
    ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) =>
      `<rect x="${-38 + c * 16}" y="${-18 + r * 14}" width="12" height="10" rx="3" fill="${['#ff7ac8', '#b78cff', '#7ad9ff', '#5ee8b5', '#ffd23e'][(r + c) % 5]}"/>`).join('')).join('')}
    <rect x="-24" y="16" width="48" height="7" rx="3.5" fill="#fff"/></g>${bolt(128, 26, 1.15)}
    <text x="58" y="24" font-size="17" font-weight="900" fill="#5ee8b5" font-family="monospace">&lt;/&gt;</text>`,
  // Automation: gears on a conveyor belt.
  automation: (a) => `${ground}${gear(52, 42, 19, '#b78cff')}${gear(96, 30, 13, '#ff7ac8')}${gear(122, 58, 15, '#5ee8b5')}
    <g transform="translate(80 86)"><rect x="-58" y="-9" width="116" height="17" rx="8.5" fill="#43308f" stroke="${a}" stroke-width="3"/>
    <circle cx="-40" cy="0" r="4.6" fill="#c9f1ff"/><circle cx="-14" cy="0" r="4.6" fill="#c9f1ff"/>
    <circle cx="14" cy="0" r="4.6" fill="#c9f1ff"/><circle cx="40" cy="0" r="4.6" fill="#c9f1ff"/></g>
    ${slipPaper(52, 66, -8, a)}`,
  // Couch review: sofa, five stars, popcorn.
  'second-wind': (a) => `${ground}<text x="80" y="26" text-anchor="middle" font-size="21" fill="#ffd23e">★★★★★</text>
    <g transform="translate(72 64)"><rect x="-42" y="-26" width="84" height="38" rx="16" fill="#5ee8b5" stroke="${a}" stroke-width="3"/>
    <rect x="-48" y="-6" width="24" height="34" rx="11" fill="#35b56a" stroke="${a}" stroke-width="3"/>
    <rect x="24" y="-6" width="24" height="34" rx="11" fill="#35b56a" stroke="${a}" stroke-width="3"/>
    <rect x="-30" y="8" width="60" height="21" rx="10" fill="#a5f3d0" stroke="${a}" stroke-width="2.6"/>
    <circle cx="-13" cy="-9" r="3.4" fill="#0d4d33"/><circle cx="13" cy="-9" r="3.4" fill="#0d4d33"/>
    <path d="M-5 0 q5 4.5 10 0" stroke="#0d4d33" stroke-width="2.8" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(128 72)"><path d="M-13 -12 h26 l-4 30 h-18Z" fill="#fff" stroke="${a}" stroke-width="2.6"/>
    <path d="M-13 -12 h9 l2 30 h-8 M4 -12 h9 l-4 30 h-7" fill="#ff6b9d"/>
    <circle cx="-8" cy="-16" r="7" fill="#ffe98a"/><circle cx="3" cy="-19" r="7.5" fill="#fff3cf"/><circle cx="12" cy="-15" r="6.5" fill="#ffe98a"/></g>`,
  // Solana hunter: hat, target, coin trail.
  'solana-hunter': (a) => `${ground}<g transform="translate(66 46)">
    <ellipse cx="0" cy="16" rx="42" ry="12" fill="#c98a4a" stroke="${a}" stroke-width="3"/>
    <path d="M-24 14 q2 -34 24 -34 q22 0 24 34Z" fill="#e0aa63" stroke="${a}" stroke-width="3"/>
    <rect x="-25" y="2" width="50" height="11" fill="#5b2ea6"/>
    <circle cx="-9" cy="-6" r="3.4" fill="#33204d"/><circle cx="10" cy="-6" r="3.4" fill="#33204d"/>
    <path d="M-4 4 q5 4 10 0" stroke="#33204d" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(122 62)"><circle r="24" fill="#fff" stroke="${a}" stroke-width="2.8"/>
    <circle r="16.5" fill="#9945ff"/><circle r="9.5" fill="#14f195"/><circle r="4.4" fill="#fff"/>
    <path d="M7 -7 L27 -27 M27 -27 l-10 1 M27 -27 l-1 10" stroke="#ffd23e" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    ${cardCoin(38, 88, 11)}${cardCoin(72, 94, 9)}`,
};

export function cardArtSVG(view) {
  const seed = hash(view.id);
  const [deep, mid, accent] = PALETTES[seed % PALETTES.length];
  const art = CARD_ART[view.id] || CARD_ART['quick-gig'];
  const gid = `ca${seed % 100000}`;
  return `<svg class="card-art-svg" viewBox="0 0 160 110" aria-hidden="true">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/>
    </linearGradient></defs>
    <rect width="160" height="110" fill="url(#${gid})"/>
    <circle cx="134" cy="12" r="26" fill="${accent}" opacity=".2"/>
    <circle cx="14" cy="100" r="30" fill="${accent}" opacity=".14"/>
    ${sparkles(seed, accent)}
    ${art(accent)}
  </svg>`;
}
