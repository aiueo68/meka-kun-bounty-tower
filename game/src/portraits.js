// Chibi character portraits: big heads, tiny bodies, blush cheeks and
// sparkles — matching the cute purple-pink card style. Code-drawn SVG,
// zero external assets. viewBox 220x205; CSS sizes the element.

function sparkle(x, y, r, color = '#ffd9f2', o = 0.9) {
  return `<path d="M${x} ${y - r * 2} L${x + r * 0.55} ${y - r * 0.55} L${x + r * 2} ${y} L${x + r * 0.55} ${y + r * 0.55} L${x} ${y + r * 2} L${x - r * 0.55} ${y + r * 0.55} L${x - r * 2} ${y} L${x - r * 0.55} ${y - r * 0.55}Z" fill="${color}" opacity="${o}"/>`;
}

function base() {
  return `<ellipse cx="110" cy="192" rx="62" ry="10" fill="rgba(24,4,44,.4)"/>
    ${sparkle(26, 42, 5)}${sparkle(196, 58, 4, '#ffe98a')}${sparkle(186, 140, 3.4)}${sparkle(30, 128, 3.2, '#b8f1ff')}`;
}

function face(cx, cy, opts = {}) {
  const { eye = '#33204d', mouth = 'smile', blush = '#ff9fd0', gap = 26 } = opts;
  const eyes = opts.happy
    ? `<path d="M${cx - gap - 9} ${cy} q9 -10 18 0 M${cx + gap - 9} ${cy} q9 -10 18 0" stroke="${eye}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${cx - gap}" cy="${cy}" r="7.5" fill="${eye}"/><circle cx="${cx + gap}" cy="${cy}" r="7.5" fill="${eye}"/>
       <circle cx="${cx - gap - 2.6}" cy="${cy - 2.8}" r="2.6" fill="#fff"/><circle cx="${cx + gap - 2.6}" cy="${cy - 2.8}" r="2.6" fill="#fff"/>`;
  const mouths = {
    smile: `<path d="M${cx - 9} ${cy + 17} q9 9 18 0" stroke="${eye}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`,
    grin: `<path d="M${cx - 13} ${cy + 14} q13 15 26 0 q-3 14 -13 14 q-10 0 -13 -14Z" fill="#7a2d5e"/>
           <path d="M${cx - 8} ${cy + 15} l4 7 l4 -6 M${cx + 2} ${cy + 16} l4 6 l4 -7" fill="#fff"/>`,
    o: `<ellipse cx="${cx}" cy="${cy + 19}" rx="7" ry="9" fill="#7a2d5e"/>`,
    smirk: `<path d="M${cx - 6} ${cy + 18} q12 3 17 -6" stroke="${eye}" stroke-width="4.6" fill="none" stroke-linecap="round"/>`,
    flat: `<path d="M${cx - 9} ${cy + 19} h18" stroke="${eye}" stroke-width="4.6" stroke-linecap="round"/>`,
  };
  return `${eyes}${mouths[mouth] || mouths.smile}
    <ellipse cx="${cx - gap - 17}" cy="${cy + 14}" rx="11" ry="6.6" fill="${blush}" opacity=".85"/>
    <ellipse cx="${cx + gap + 17}" cy="${cy + 14}" rx="11" ry="6.6" fill="${blush}" opacity=".85"/>`;
}

function coin(x, y, r, label = 'U') {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#ffd23e" stroke="#b9821e" stroke-width="3"/>
    <circle r="${r * 0.7}" fill="none" stroke="#fff3cf" stroke-width="2.4" stroke-dasharray="4 4"/>
    <text y="${r * 0.37}" text-anchor="middle" font-size="${r}" font-weight="900" fill="#8a5a05" font-family="Georgia,serif">${label}</text></g>`;
}

function player() {
  return `${base()}
  <path d="M58 188 L58 96 Q58 30 110 30 Q162 30 162 96 L162 188 L146 172 L130 188 L114 172 L98 188 L82 172 L68 188Z"
    fill="#fff8ff" stroke="#ff7ac8" stroke-width="4"/>
  <path d="M58 96 Q58 30 110 30 Q142 30 156 62 Q128 44 96 50 Q66 56 58 96Z" fill="#ffe3f4"/>
  <path d="M72 44 q38 -22 76 0 l-7 17 q-31 -13 -62 0Z" fill="#7b2d8b"/>
  ${sparkle(110, 30, 6, '#ffd23e')}
  ${face(110, 96, { happy: true })}
  <path d="M76 138 q34 14 68 0 l-5 16 q-29 10 -58 0Z" fill="#ffd23e" stroke="#b9821e" stroke-width="3"/>
  <g transform="translate(160 138) rotate(12)"><rect x="-17" y="-24" width="34" height="48" rx="6" fill="#93316e" stroke="#fff" stroke-width="3"/>
    <text y="7" text-anchor="middle" font-size="19" fill="#ffd23e">★</text></g>
  <g transform="translate(56 140) rotate(-10)"><rect x="-16" y="-22" width="32" height="44" rx="5" fill="#fff6e0" stroke="#ff7ac8" stroke-width="3"/>
    <rect x="-9" y="-14" width="18" height="5" rx="2.5" fill="#ff7ac8"/>${coin(0, 10, 9)}</g>
  ${coin(150, 182, 13)}`;
}

function imp() {
  return `${base()}
  <path d="M52 96 q-34 -26 -40 8 q20 4 26 16 q-14 0 -18 12 q22 8 36 -12Z" fill="#5b2ea6"/>
  <path d="M168 96 q34 -26 40 8 q-20 4 -26 16 q14 0 18 12 q-22 8 -36 -12Z" fill="#5b2ea6"/>
  <ellipse cx="110" cy="158" rx="42" ry="34" fill="#e83e6e"/>
  <circle cx="110" cy="88" r="58" fill="#ff6b7a" stroke="#c22e4e" stroke-width="4"/>
  <path d="M66 52 q-12 -26 6 -34 q4 18 16 26Z M154 52 q12 -26 -6 -34 q-4 18 -16 26Z" fill="#ffe98a" stroke="#b9821e" stroke-width="3"/>
  ${face(110, 86, { mouth: 'grin' })}
  <circle cx="110" cy="158" r="24" fill="#fff8ff" stroke="#7b2d8b" stroke-width="4"/>
  <path d="M110 158 V142 M110 158 L121 164" stroke="#33204d" stroke-width="4.4" stroke-linecap="round"/>
  <circle cx="110" cy="158" r="3.6" fill="#ff6b9d"/>
  <path d="M62 140 q-16 8 -12 22 M158 140 q16 8 12 22" stroke="#c22e4e" stroke-width="11" fill="none" stroke-linecap="round"/>`;
}

function bug() {
  const baby = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse rx="26" ry="23" fill="#7ad97a" stroke="#2e7a3d" stroke-width="3.4"/>
    <circle cx="-8" cy="-4" r="4" fill="#33204d"/><circle cx="8" cy="-4" r="4" fill="#33204d"/>
    <ellipse cx="-15" cy="4" rx="6" ry="3.6" fill="#ff9fd0"/><ellipse cx="15" cy="4" rx="6" ry="3.6" fill="#ff9fd0"/>
    <path d="M-6 -20 q-6 -12 -14 -14 M6 -20 q6 -12 14 -14" stroke="#2e7a3d" stroke-width="3.6" fill="none" stroke-linecap="round"/></g>`;
  return `${base()}${baby(38, 158, 0.9)}${baby(184, 162, 0.75)}
  <ellipse cx="110" cy="112" rx="60" ry="66" fill="#4ecb71" stroke="#2e7a3d" stroke-width="4"/>
  <path d="M110 48 v128" stroke="#2e7a3d" stroke-width="4"/>
  <ellipse cx="82" cy="128" rx="13" ry="17" fill="#2e7a3d" opacity=".45"/>
  <ellipse cx="140" cy="104" rx="11" ry="14" fill="#2e7a3d" opacity=".45"/>
  <path d="M84 52 q-10 -26 -30 -32 M136 52 q10 -26 30 -32" stroke="#2e7a3d" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="50" cy="18" r="8" fill="#ffd23e"/><circle cx="170" cy="18" r="8" fill="#ffd23e"/>
  ${face(110, 88, { mouth: 'o' })}
  <path d="M54 128 q-20 6 -24 22 M166 128 q20 6 24 22" stroke="#2e7a3d" stroke-width="10" fill="none" stroke-linecap="round"/>`;
}

function bot() {
  return `${base()}
  <rect x="72" y="138" width="76" height="48" rx="16" fill="#93316e" stroke="#ff7ac8" stroke-width="3.6"/>
  <g transform="translate(110 162)"><rect x="-24" y="-14" width="48" height="29" rx="5" fill="#fff6ff"/>
    <path d="M-24 -11 L0 6 L24 -11" stroke="#93316e" stroke-width="3.4" fill="none"/></g>
  <rect x="46" y="34" width="128" height="108" rx="34" fill="#cfe8ff" stroke="#5b2ea6" stroke-width="4"/>
  <path d="M110 34 V14" stroke="#5b2ea6" stroke-width="6" stroke-linecap="round"/>
  <circle cx="110" cy="12" r="9" fill="#ff6b9d" stroke="#fff" stroke-width="3"/>
  <rect x="34" y="76" width="15" height="34" rx="7" fill="#7ad9ff" stroke="#5b2ea6" stroke-width="3"/>
  <rect x="171" y="76" width="15" height="34" rx="7" fill="#7ad9ff" stroke="#5b2ea6" stroke-width="3"/>
  ${face(110, 82, {})}
  <rect x="92" y="112" width="36" height="10" rx="5" fill="#7ad9ff"/>
  <circle cx="168" cy="40" r="21" fill="#ff4757" stroke="#fff" stroke-width="3.6"/>
  <text x="168" y="47" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">99+</text>`;
}

function octopus() {
  return `${base()}
  <path d="M48 150 q-4 -96 62 -96 q66 0 62 96 q-11 -13 -21 0 q-10 -13 -20 0 q-11 -13 -21 0 q-10 -13 -20 0 q-10 -13 -21 0 q-10 -13 -21 0Z"
    fill="#b78cff" stroke="#6d28a8" stroke-width="4"/>
  <circle cx="78" cy="76" r="9" fill="#d9c2ff" opacity=".8"/><circle cx="140" cy="64" r="7" fill="#d9c2ff" opacity=".8"/>
  ${face(110, 98, { mouth: 'o' })}
  <g transform="translate(176 118) rotate(10)"><rect x="-20" y="-30" width="40" height="60" rx="6" fill="#fff6e0" stroke="#6d28a8" stroke-width="3"/>
    <rect x="-12" y="-20" width="24" height="5" rx="2.5" fill="#ff6b9d"/>
    <rect x="-12" y="-10" width="24" height="4" rx="2" fill="#c9b8e8"/>
    <rect x="-12" y="-2" width="18" height="4" rx="2" fill="#c9b8e8"/>
    <rect x="-12" y="6" width="24" height="4" rx="2" fill="#c9b8e8"/>
    <rect x="-12" y="14" width="14" height="4" rx="2" fill="#ff6b9d"/></g>
  <path d="M48 132 q-22 4 -26 22" stroke="#6d28a8" stroke-width="12" fill="none" stroke-linecap="round"/>`;
}

function limiter() {
  return `${base()}
  <rect x="66" y="140" width="88" height="46" rx="14" fill="#43308f"/>
  <g transform="translate(110 168)"><rect x="-58" y="-11" width="116" height="22" rx="11" fill="#fff" stroke="#c22e4e" stroke-width="3"/>
    <path d="M-44 -11 l14 22 M-16 -11 l14 22 M12 -11 l14 22 M40 -11 l14 22" stroke="#ff4757" stroke-width="9"/></g>
  <rect x="58" y="26" width="104" height="122" rx="30" fill="#3b1470" stroke="#ff7ac8" stroke-width="4"/>
  <circle cx="110" cy="56" r="17" fill="#ff4757" stroke="#fff" stroke-width="3.4"/>
  <circle cx="110" cy="94" r="17" fill="#ffd23e" stroke="#fff" stroke-width="3.4"/>
  <circle cx="110" cy="130" r="17" fill="#2ed573" stroke="#fff" stroke-width="3.4"/>
  <circle cx="104" cy="50" r="5" fill="#fff" opacity=".75"/><circle cx="104" cy="88" r="5" fill="#fff" opacity=".75"/>
  <ellipse cx="76" cy="112" rx="10" ry="6" fill="#ff9fd0" opacity=".8"/>
  <ellipse cx="144" cy="112" rx="10" ry="6" fill="#ff9fd0" opacity=".8"/>
  <g transform="translate(182 92) rotate(8)"><circle r="24" fill="#ff4757" stroke="#fff" stroke-width="3.6"/>
    <text y="6" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">STOP</text></g>`;
}

function reviewer() {
  return `${base()}
  <path d="M72 188 L78 136 h64 l6 52Z" fill="#2a1848"/>
  <path d="M96 136 h28 l-14 30Z" fill="#fff6ff"/>
  <path d="M110 142 l-6 10 l6 22 l6 -22Z" fill="#ff4757"/>
  <ellipse cx="110" cy="84" rx="60" ry="58" fill="#a8845c" stroke="#6e4f2a" stroke-width="4"/>
  <path d="M58 48 q-8 -22 8 -30 q2 16 14 22 M162 48 q8 -22 -8 -30 q-2 16 -14 22" fill="#8a6a42"/>
  <ellipse cx="110" cy="100" rx="40" ry="36" fill="#f2e3c2"/>
  ${face(110, 80, { mouth: 'flat', gap: 24 })}
  <circle cx="134" cy="80" r="19" fill="rgba(183,240,255,.28)" stroke="#ffd23e" stroke-width="4"/>
  <path d="M146 95 q10 22 2 40" stroke="#ffd23e" stroke-width="3" fill="none"/>
  <g transform="translate(172 146) rotate(24)"><rect x="-5" y="-34" width="10" height="52" rx="5" fill="#ff4757"/>
    <path d="M-5 18 h10 l-5 14Z" fill="#ffd9a0"/></g>
  <g transform="translate(44 150) rotate(-9)"><rect x="-19" y="-26" width="38" height="52" rx="5" fill="#fff6e0" stroke="#6e4f2a" stroke-width="3"/>
    <path d="M-11 -14 h22 M-11 -5 h16" stroke="#c9b8a8" stroke-width="3.4"/>
    <path d="M-11 6 q8 -8 14 0 q6 7 12 -2" stroke="#ff4757" stroke-width="3.4" fill="none"/></g>`;
}

function wraith() {
  return `${base()}
  <path d="M56 186 L56 94 Q56 28 110 28 Q164 28 164 94 L164 186 L147 168 L131 186 L114 168 L97 186 L81 168 L65 186Z"
    fill="#d9d2f2" stroke="#8f86c9" stroke-width="4"/>
  <path d="M56 94 Q56 28 110 28 Q144 28 158 62 Q128 42 94 50 Q64 58 56 94Z" fill="#efeaff"/>
  <path d="M76 92 q9 8 18 0 M126 92 q9 8 18 0" stroke="#4a3d75" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="110" cy="116" rx="8" ry="11" fill="#4a3d75"/>
  <ellipse cx="72" cy="110" rx="11" ry="6.6" fill="#b8a8e8" opacity=".9"/>
  <ellipse cx="148" cy="110" rx="11" ry="6.6" fill="#b8a8e8" opacity=".9"/>
  <text x="168" y="52" font-size="30" font-weight="900" fill="#b78cff">Z</text>
  <text x="188" y="32" font-size="21" font-weight="900" fill="#b78cff">z</text>
  <g transform="translate(164 150) rotate(14)"><path d="M-15 -14 h30 l-4 36 h-22Z" fill="#fff" stroke="#8f86c9" stroke-width="3"/>
    <rect x="-17" y="-21" width="34" height="9" rx="4" fill="#8f86c9"/>
    <text y="10" text-anchor="middle" font-size="14" fill="#8f86c9" font-weight="900">0%</text></g>`;
}

function rival() {
  return `${base()}
  <path d="M66 190 q6 -52 44 -52 q38 0 44 52Z" fill="#5b2ea6"/>
  <path d="M60 66 L46 12 L96 40 M160 66 L174 12 L124 40" fill="#f28c3c" stroke="#b35a14" stroke-width="4"/>
  <path d="M62 54 L55 28 L82 42 M158 54 L165 28 L138 42" fill="#ffd9ea"/>
  <circle cx="110" cy="92" r="57" fill="#f5a742" stroke="#b35a14" stroke-width="4"/>
  <ellipse cx="110" cy="116" rx="34" ry="27" fill="#fff3e0"/>
  ${face(110, 84, { mouth: 'smirk' })}
  <ellipse cx="110" cy="104" rx="7" ry="5.4" fill="#33204d"/>
  <g transform="translate(172 142) rotate(28)"><path d="M0 -34 L7 -6 L0 22 L-7 -6Z" fill="#dfe9f5" stroke="#8fa3b8" stroke-width="2.6"/>
    <rect x="-11" y="20" width="22" height="7" rx="3.5" fill="#ffd23e"/><rect x="-4" y="27" width="8" height="16" rx="4" fill="#7a4a21"/></g>
  ${coin(48, 168, 15)}`;
}

function golem() {
  return `${base()}
  <path d="M52 190 L58 120 h104 l6 70Z" fill="#8f9bb3" stroke="#55617a" stroke-width="4"/>
  <rect x="50" y="34" width="120" height="96" rx="26" fill="#aeb9cc" stroke="#55617a" stroke-width="4"/>
  <path d="M50 62 h120 M78 34 v30 M142 34 v30" stroke="#7c8aa5" stroke-width="4"/>
  <path d="M70 34 q40 -34 80 0 l-8 14 q-32 -24 -64 0Z" fill="#ffd23e" stroke="#b9821e" stroke-width="3"/>
  <circle cx="84" cy="86" r="8" fill="#5ee8b5"/><circle cx="136" cy="86" r="8" fill="#5ee8b5"/>
  <circle cx="81.4" cy="83" r="2.8" fill="#fff"/><circle cx="133.4" cy="83" r="2.8" fill="#fff"/>
  <path d="M94 112 h32" stroke="#44506a" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="66" cy="104" rx="10" ry="6" fill="#ff9fd0" opacity=".7"/>
  <ellipse cx="154" cy="104" rx="10" ry="6" fill="#ff9fd0" opacity=".7"/>
  <circle cx="110" cy="156" r="17" fill="#5ee8b5" stroke="#fff" stroke-width="3.6"/>
  <path d="M110 146 v20 M100 156 h20" stroke="#0d6e47" stroke-width="4"/>
  <rect x="24" y="118" width="30" height="52" rx="14" fill="#8f9bb3" stroke="#55617a" stroke-width="3.6"/>
  <rect x="166" y="118" width="30" height="52" rx="14" fill="#8f9bb3" stroke="#55617a" stroke-width="3.6"/>`;
}

function algorithm() {
  return `${base()}
  <ellipse cx="110" cy="104" rx="88" ry="30" fill="none" stroke="#b78cff" stroke-width="5" opacity=".75" transform="rotate(-14 110 104)"/>
  <ellipse cx="110" cy="104" rx="80" ry="26" fill="none" stroke="#ff7ac8" stroke-width="4" opacity=".6" transform="rotate(16 110 104)"/>
  <circle cx="110" cy="100" r="62" fill="#2a0a5e" stroke="#7b2d8b" stroke-width="4"/>
  <path d="M110 52 a48 48 0 1 1 -34 82 a36 36 0 1 0 25 -61 a24 24 0 1 1 -17 41" fill="none" stroke="#b78cff" stroke-width="9" stroke-linecap="round"/>
  <circle cx="110" cy="100" r="17" fill="#fff"/>
  <circle cx="110" cy="100" r="9" fill="#33204d"/>
  <circle cx="106.6" cy="96.4" r="3.2" fill="#fff"/>
  <ellipse cx="66" cy="126" rx="11" ry="6.6" fill="#ff9fd0" opacity=".85"/>
  <ellipse cx="154" cy="126" rx="11" ry="6.6" fill="#ff9fd0" opacity=".85"/>
  ${coin(186, 62, 12)}${coin(34, 150, 10)}`;
}

function boss() {
  return `${base()}
  <path d="M52 196 q-16 -84 22 -118 l72 0 q38 34 22 118 q-58 -18 -116 0Z" fill="#c22e4e"/>
  <ellipse cx="110" cy="152" rx="50" ry="42" fill="#f5a742" stroke="#b9821e" stroke-width="4"/>
  ${coin(110, 152, 27)}
  <circle cx="110" cy="82" r="56" fill="#ffd9a0" stroke="#b9821e" stroke-width="4"/>
  <path d="M58 52 L50 8 L84 34 L110 2 L136 34 L170 8 L162 52Z" fill="#ffd23e" stroke="#b9821e" stroke-width="3.6"/>
  <circle cx="110" cy="34" r="8" fill="#ff6b9d"/><circle cx="76" cy="42" r="6" fill="#7ad9ff"/><circle cx="144" cy="42" r="6" fill="#5ee8b5"/>
  ${face(110, 80, { mouth: 'grin' })}
  <path d="M76 118 q34 18 68 0 l-4 14 q-30 12 -60 0Z" fill="#fff8ff"/>
  <g transform="translate(178 120)"><rect x="-4" y="-6" width="8" height="66" rx="4" fill="#b9821e"/>${coin(0, -22, 17)}</g>
  <g transform="translate(40 150)"><path d="M-18 -8 q18 -16 36 0 l-5 34 q-13 10 -26 0Z" fill="#7a4a21" stroke="#4a2c14" stroke-width="3"/>
    <rect x="-13" y="-16" width="26" height="10" rx="5" fill="#ffd23e"/></g>`;
}

const ART = {
  player,
  'deadline-imp': imp,
  'bug-swarm': bug,
  'spam-bot': bot,
  'scope-octopus': octopus,
  'rate-limiter': limiter,
  reviewer,
  burnout: wraith,
  rival,
  gatekeeper: golem,
  algorithm,
  'final-bounty': boss,
};

export function portraitSVG(id, uid = 0) {
  const draw = ART[id] || imp;
  return `<svg class="portrait" viewBox="0 0 220 205" role="img" aria-label="${id}">${draw()}</svg>`;
}
