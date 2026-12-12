// Code-drawn SVG icons (purple-pink chibi style, zero external assets).
// Replaces emoji glyphs for map nodes, HUD, status chips, relics and events.

const P = {
  pink: '#ff7ac8', deep: '#93316e', purple: '#6d28a8', dark: '#2a0a5e',
  gold: '#ffd23e', goldD: '#c98f1f', cream: '#fff3f9', mint: '#5ee8b5',
  red: '#ff5d7a', blue: '#7ad7ff', ink: '#3b1470',
};

const spark = (x, y, r, c = '#ffe98a') =>
  `<path d="M${x} ${y - r} L${x + r * .28} ${y - r * .28} L${x + r} ${y} L${x + r * .28} ${y + r * .28} L${x} ${y + r} L${x - r * .28} ${y + r * .28} L${x - r} ${y} L${x - r * .28} ${y - r * .28}Z" fill="${c}"/>`;

const ICONS = {
  // ---- map nodes ----
  bounty: `
    <rect x="13" y="7" width="22" height="34" rx="4" fill="${P.cream}" stroke="${P.pink}" stroke-width="2.5" transform="rotate(-5 24 24)"/>
    <path d="M18 16h12M18 22h12M18 28h7" stroke="${P.purple}" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="31" cy="34" r="7" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2"/>
    <text x="31" y="38.5" text-anchor="middle" font-size="10" font-weight="900" fill="#7a4d00">U</text>
    ${spark(10, 10, 5)}`,
  elite: `
    <path d="M15 13l4-7 5 6 5-6 4 7-2 5H17Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="24" cy="29" rx="13" ry="12" fill="${P.cream}" stroke="${P.pink}" stroke-width="2.5"/>
    <circle cx="18.5" cy="28" r="3.6" fill="${P.dark}"/><circle cx="29.5" cy="28" r="3.6" fill="${P.dark}"/>
    <circle cx="19.5" cy="26.8" r="1.2" fill="${P.pink}"/><circle cx="30.5" cy="26.8" r="1.2" fill="${P.pink}"/>
    <path d="M24 31l-2 4h4Z" fill="${P.deep}"/>
    <path d="M18 40v-4M24 41v-5M30 40v-4" stroke="${P.purple}" stroke-width="2.4" stroke-linecap="round"/>`,
  shop: `
    <path d="M12 18h24l-2.5 22a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5Z" fill="${P.pink}" stroke="${P.deep}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M18 18v-3a6 6 0 0 1 12 0v3" fill="none" stroke="${P.gold}" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="24" cy="30" r="7.5" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2"/>
    <text x="24" y="34.5" text-anchor="middle" font-size="11" font-weight="900" fill="#7a4d00">U</text>
    ${spark(39, 12, 5)}${spark(8, 26, 4, '#ffb3e2')}`,
  rest: `
    <path d="M24 5c3 7 10 10 10 19a10 10 0 0 1-20 0c0-5 3-8 5-12 1 3 2.5 4.5 4 5C22 13 22.5 9 24 5Z"
      fill="#ff9a3e" stroke="#e05e1f" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 17c1.8 3.6 5 5.4 5 9.4a5.4 5.4 0 0 1-10.8 0C18.2 22.6 21 20.4 24 17Z" fill="${P.gold}"/>
    <path d="M11 41l26-5M37 41L11 36" stroke="#8a4b2a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="12" cy="41" r="3" fill="#c98a5a"/><circle cx="36" cy="41" r="3" fill="#c98a5a"/>
    ${spark(38, 10, 4.5)}${spark(9, 14, 3.6, '#ffb3e2')}`,
  event: `
    <circle cx="24" cy="25" r="16" fill="${P.purple}" stroke="${P.pink}" stroke-width="2.6"/>
    <ellipse cx="17.5" cy="17.5" rx="6" ry="4" fill="rgba(255,255,255,.45)" transform="rotate(-28 17.5 17.5)"/>
    <text x="24" y="34" text-anchor="middle" font-size="24" font-weight="900" fill="${P.cream}">?</text>
    <path d="M15 43h18l-3 3.5H18Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="1.8" stroke-linejoin="round"/>
    ${spark(41, 13, 5)}${spark(7, 30, 4, '#ffb3e2')}`,
  boss: `
    <path d="M8 34L6 15l11 8 7-13 7 13 11-8-2 19Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="8" y="34" width="32" height="7" rx="3" fill="#f5c542" stroke="${P.goldD}" stroke-width="2.2"/>
    <circle cx="6" cy="13" r="3.4" fill="${P.pink}"/><circle cx="24" cy="8" r="3.8" fill="${P.red}"/>
    <circle cx="42" cy="13" r="3.4" fill="${P.blue}"/>
    <circle cx="17" cy="28" r="3" fill="${P.red}"/><circle cx="24" cy="25" r="3.6" fill="${P.purple}"/>
    <circle cx="31" cy="28" r="3" fill="${P.mint}"/>
    ${spark(41, 34, 4.5)}`,

  // ---- HUD / status / combat ----
  heart: `<path d="M24 41C10 30 6 22 6 15.5A9.5 9.5 0 0 1 24 10a9.5 9.5 0 0 1 18 5.5C42 22 38 30 24 41Z"
      fill="${P.red}" stroke="#c22e4e" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="16" cy="16" rx="4.6" ry="3" fill="rgba(255,255,255,.55)" transform="rotate(-25 16 16)"/>`,
  tower: `
    <path d="M17 44l2.5-26h9L31 44Z" fill="${P.purple}" stroke="${P.pink}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M13 19l11-9 11 9-4 3H17Z" fill="${P.dark}" stroke="${P.pink}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 10V4M24 4l8 2.6L24 9.4" stroke="${P.gold}" stroke-width="2.2" fill="${P.mint}" stroke-linejoin="round"/>
    <rect x="21" y="26" width="6" height="8" rx="3" fill="${P.gold}"/>
    <rect x="21.5" y="37" width="5" height="7" rx="2.4" fill="#ffb3e2"/>`,
  deck: `
    <rect x="9" y="12" width="22" height="31" rx="4" fill="${P.purple}" stroke="${P.pink}" stroke-width="2.4" transform="rotate(-9 20 27)"/>
    <rect x="18" y="8" width="22" height="31" rx="4" fill="${P.deep}" stroke="#ffb3e2" stroke-width="2.4" transform="rotate(7 29 23)"/>
    ${spark(29, 21, 6.5)}<circle cx="29" cy="31" r="3" fill="${P.gold}"/>`,
  coin: `<circle cx="24" cy="24" r="16" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.6"/>
    <circle cx="24" cy="24" r="11.5" fill="none" stroke="#fff0be" stroke-width="2"/>
    <text x="24" y="31" text-anchor="middle" font-size="17" font-weight="900" fill="#7a4d00">U</text>`,
  shield: `<path d="M24 5l15 5v12c0 10-6.5 17-15 21C15.5 39 9 32 9 22V10Z"
      fill="${P.blue}" stroke="#2e7ac2" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M24 11l9 3v8c0 6.4-3.8 11-9 13.6C18.8 33 15 28.4 15 22v-8Z" fill="rgba(255,255,255,.35)"/>`,
  sword: `<path d="M36 5l3 3-19 21-6-6Z" fill="#dfe9ff" stroke="#8fa8d8" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M14 27l7 7M11 34l5 5-4 4-5-5Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2" stroke-linejoin="round"/>`,
  bolt: `<path d="M27 4L11 28h10l-3 16L35 19H24Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.4" stroke-linejoin="round"/>`,
  anxiety: `
    <path d="M13 36a9 9 0 0 1-1-17.9A12 12 0 0 1 35 15a9.5 9.5 0 0 1 2 18.6Z" fill="#8f7bd8" stroke="${P.purple}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M17 27c2-2.4 4.6-2.4 6.4 0M27 27c1.8-2.4 4.4-2.4 6.4 0" stroke="${P.dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M20 34c2.4-1.8 5.6-1.8 8 0" stroke="${P.dark}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  star: spark(24, 24, 17, P.gold) + `<circle cx="24" cy="24" r="4.6" fill="#fff3cf"/>`,
  target: `<circle cx="24" cy="24" r="17" fill="${P.cream}" stroke="${P.pink}" stroke-width="2.6"/>
    <circle cx="24" cy="24" r="11" fill="${P.pink}"/><circle cx="24" cy="24" r="5" fill="${P.cream}"/>
    <path d="M24 24L40 8M40 8h-8M40 8v8" stroke="${P.goldD}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  weak: `<path d="M24 6v22M14 19l10 10 10-10" stroke="${P.red}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10 40h28" stroke="${P.purple}" stroke-width="4" stroke-linecap="round"/>`,
  buff: `<path d="M24 42V20M14 29l10-10 10 10" stroke="${P.mint}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${spark(38, 10, 5)}${spark(10, 14, 4, '#ffb3e2')}`,
  trophy: `
    <path d="M14 7h20v9a10 10 0 0 1-20 0Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M14 10H7a7 7 0 0 0 8 8M34 10h7a7 7 0 0 1-8 8" fill="none" stroke="${P.goldD}" stroke-width="3"/>
    <path d="M24 26v6M15 41h18M19 32h10l2 9H17Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.2" stroke-linejoin="round"/>
    ${spark(24, 15, 5.5, '#fff3cf')}`,

  // ---- relics ----
  pin: `<circle cx="24" cy="17" r="11" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.4"/>
    ${spark(24, 17, 6, '#fff3cf')}<path d="M24 28v15" stroke="#b8c4e8" stroke-width="3.4" stroke-linecap="round"/>`,
  thermos: `<rect x="16" y="13" width="16" height="29" rx="5" fill="${P.mint}" stroke="#1f9d74" stroke-width="2.4"/>
    <rect x="19" y="6" width="10" height="8" rx="2.6" fill="${P.pink}" stroke="${P.deep}" stroke-width="2"/>
    <path d="M16 25h16" stroke="#1f9d74" stroke-width="2.6"/>${spark(24, 33, 4.6, '#eafff5')}`,
  badge: `<path d="M17 26l-5 16 8-4 4 6 4-6 8 4-5-16" fill="${P.pink}" stroke="${P.deep}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="24" cy="18" r="12" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.4"/>${spark(24, 18, 6.5, '#fff3cf')}`,
  skin: `<path d="M24 5l15 5v12c0 10-6.5 17-15 21C15.5 39 9 32 9 22V10Z" fill="#c9a7eb" stroke="${P.purple}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M17 24c2.4-3 5-3 7 0s4.6 3 7 0" stroke="${P.dark}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  charm: `<circle cx="24" cy="24" r="16" fill="${P.blue}" stroke="#2e7ac2" stroke-width="2.6"/>
    <circle cx="24" cy="24" r="9" fill="${P.cream}"/><circle cx="24" cy="24" r="4.6" fill="${P.dark}"/>
    <circle cx="25.8" cy="22.2" r="1.5" fill="#fff"/>`,
  pencil: `<path d="M34 6l8 8L19 37l-10 3 3-10Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M30 10l8 8M12 34l2.5 2.5" stroke="${P.deep}" stroke-width="2.6"/>`,
  key: `<circle cx="17" cy="17" r="10" fill="none" stroke="${P.gold}" stroke-width="5"/>
    <path d="M24 24L42 42M34 34l7-7M28.5 39.5l6-6" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>`,

  // ---- events / services ----
  gift: `<rect x="9" y="19" width="30" height="23" rx="3" fill="${P.pink}" stroke="${P.deep}" stroke-width="2.4"/>
    <rect x="7" y="12" width="34" height="9" rx="3" fill="${P.purple}" stroke="${P.dark}" stroke-width="2.2"/>
    <path d="M24 12v30" stroke="${P.gold}" stroke-width="4.4"/>
    <path d="M24 12c-8 1-11-8-5-10 5-1.6 6 5 5 10Zm0 0c8 1 11-8 5-10-5-1.6-6 5-5 10Z" fill="${P.gold}" stroke="${P.goldD}" stroke-width="2"/>`,
  wizard: `<path d="M24 4l13 26H11Z" fill="${P.purple}" stroke="${P.dark}" stroke-width="2.4" stroke-linejoin="round"/>
    <ellipse cx="24" cy="33" rx="18" ry="5" fill="${P.deep}" stroke="${P.dark}" stroke-width="2.2"/>
    ${spark(24, 20, 5)}${spark(18, 27, 3.6, '#ffb3e2')}
    <path d="M17 38c2 4 12 4 14 0l-2 7h-10Z" fill="${P.cream}"/>`,
  dice: `<rect x="9" y="9" width="30" height="30" rx="8" fill="${P.cream}" stroke="${P.pink}" stroke-width="2.6"/>
    <circle cx="18" cy="18" r="3.6" fill="${P.deep}"/><circle cx="30" cy="18" r="3.6" fill="${P.deep}"/>
    <circle cx="24" cy="24" r="3.6" fill="${P.red}"/>
    <circle cx="18" cy="30" r="3.6" fill="${P.deep}"/><circle cx="30" cy="30" r="3.6" fill="${P.deep}"/>`,
  book: `<path d="M12 8h22a4 4 0 0 1 4 4v28H16a4 4 0 0 1-4-4Z" fill="${P.purple}" stroke="${P.dark}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M12 36a4 4 0 0 1 4-4h22" fill="none" stroke="#ffb3e2" stroke-width="2.6"/>
    ${spark(25, 20, 6)}<path d="M32 8v12l-3.4-3L25 20V8" fill="${P.gold}"/>`,
  trash: `<path d="M13 16h22l-2 25a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3Z" fill="#8f7bd8" stroke="${P.purple}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M9 16h30M19 16v-4a5 5 0 0 1 10 0v4M20 23v13M28 23v13" stroke="${P.dark}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  hammer: `<path d="M29 6a9 9 0 0 0-9 12L7 31a4.6 4.6 0 1 0 6.5 6.5L26 25a9 9 0 0 0 12-9l-7 7-6-2-2-6Z"
      fill="#b8c4e8" stroke="#5a6ea8" stroke-width="2.4" stroke-linejoin="round"/>`,
  sofa: `<path d="M13 27V17a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6v10" fill="${P.mint}" stroke="#1f9d74" stroke-width="2.4"/>
    <rect x="7" y="25" width="34" height="12" rx="6" fill="#3ecf9b" stroke="#1f9d74" stroke-width="2.4"/>
    <path d="M13 40v3M35 40v3" stroke="#1f9d74" stroke-width="3.4" stroke-linecap="round"/>
    <text x="24" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#0d5c40">Z z</text>`,
};

const RELIC_ICON = {
  'golden-pin': 'pin', 'lucky-coin': 'coin', thermos: 'thermos',
  'badge-of-haste': 'badge', 'thick-skin': 'skin', 'deadline-charm': 'charm',
  'sharp-pencil': 'pencil', 'vault-key': 'key',
};

export function iconSVG(name, cls = 'ico') {
  const body = ICONS[name] ?? ICONS.star;
  return `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function nodeIconSVG(kind) {
  return iconSVG(kind, 'node-ico');
}

export function relicIconSVG(relicId, cls = 'ico') {
  return iconSVG(RELIC_ICON[relicId] ?? 'star', cls);
}
