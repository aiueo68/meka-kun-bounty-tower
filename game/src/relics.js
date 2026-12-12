// Relics: badges and gear pinned to your hunter card. Passive, stackable by id once.
export const RELICS = [
  { id: 'golden-pin', name: 'Golden Pin', glyph: '📌', price: 160,
    text: 'Start each bounty with 1 extra Energy on turn 1.' },
  { id: 'lucky-coin', name: 'Lucky U Coin', glyph: '🪙', price: 140,
    text: 'Bounties pay 30% more U coins.' },
  { id: 'thermos', name: 'Endless Thermos', glyph: '🍵', price: 150,
    text: 'Heal 3 HP after every bounty you clear.' },
  { id: 'badge-of-haste', name: 'Badge of Haste', glyph: '🏅', price: 170,
    text: 'Draw 1 extra card on the first turn of each bounty.' },
  { id: 'thick-skin', name: 'Thick Skin', glyph: '🦏', price: 145,
    text: 'Start each bounty with 8 Block.' },
  { id: 'deadline-charm', name: 'Deadline Charm', glyph: '🧿', price: 155,
    text: 'Anxiety deals 1 less damage to you each turn (min 0).' },
  { id: 'sharp-pencil', name: 'Sharp Pencil', glyph: '✏️', price: 165,
    text: 'Your first attack each bounty deals +6 damage.' },
  { id: 'vault-key', name: 'Vault Key', glyph: '🗝️', price: 180,
    text: 'Gain 60 U right now. Shops give 15% off.' },
];

export function relicById(id) { return RELICS.find((r) => r.id === id); }

export function randomRelic(rng, ownedIds) {
  const pool = RELICS.filter((r) => !ownedIds.includes(r.id));
  return pool.length ? rng.pick(pool) : null;
}
