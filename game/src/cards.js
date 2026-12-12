// The bounty-card pool: every card IS a bounty task on meka.kun.
// Attack = do the work, skill = set yourself up, power = a lasting habit.
// Effects are data; combat.js interprets them. `up` overrides when upgraded.
// `prop` picks the chibi ghost illustration drawn by cardart.js.
export const CARD_POOL = [
  // --- starter deck ---
  { id: 'quick-gig', name: 'Quick Gig', type: 'attack', rarity: 'common', cost: 1, prop: 'slip',
    text: 'Deal <b>7</b> damage.',
    fx: { damage: 7 }, up: { damage: 10, text: 'Deal <b>10</b> damage.' } },
  { id: 'deadline-shield', name: 'Deadline Shield', type: 'skill', rarity: 'common', cost: 1, prop: 'shield',
    text: 'Gain <b>6</b> Block.',
    fx: { block: 6 }, up: { block: 9, text: 'Gain <b>9</b> Block.' } },
  { id: 'coffee', name: 'Midnight Coffee', type: 'skill', rarity: 'common', cost: 0, prop: 'coffee',
    text: 'Gain <b>1</b> Energy. Exhaust.',
    fx: { energy: 1, exhaust: true }, up: { energy: 2, text: 'Gain <b>2</b> Energy. Exhaust.' } },
  // --- common ---
  { id: 'double-shift', name: 'Double Shift', type: 'attack', rarity: 'common', cost: 1, prop: 'moon',
    text: 'Deal <b>4</b> damage twice.',
    fx: { damage: 4, hits: 2 }, up: { damage: 6, text: 'Deal <b>6</b> damage twice.' } },
  { id: 'paperwork', name: 'Bounty Scan', type: 'skill', rarity: 'common', cost: 1, prop: 'scan',
    text: 'Gain <b>7</b> Block. Draw <b>1</b>.',
    fx: { block: 7, draw: 1 }, up: { block: 10, text: 'Gain <b>10</b> Block. Draw <b>1</b>.' } },
  { id: 'nagging', name: 'Deadline Nag', type: 'attack', rarity: 'common', cost: 1, prop: 'bell',
    text: 'Deal <b>5</b> damage. Apply <b>3</b> Anxiety.',
    fx: { damage: 5, anxiety: 3 }, up: { damage: 7, anxiety: 5, text: 'Deal <b>7</b> damage. Apply <b>5</b> Anxiety.' } },
  { id: 'brainstorm', name: 'Funniest One-Liner', type: 'skill', rarity: 'common', cost: 1, prop: 'laugh',
    text: 'Draw <b>2</b> cards. Your next card costs <b>1</b> less.',
    fx: { draw: 2, discountNext: 1 }, up: { draw: 3, text: 'Draw <b>3</b> cards. Your next card costs <b>1</b> less.' } },
  { id: 'side-hustle', name: 'Side Hustle', type: 'attack', rarity: 'common', cost: 0, prop: 'coin',
    text: 'Deal <b>4</b> damage. Gain <b>3</b> U.',
    fx: { damage: 4, gold: 3 }, up: { damage: 6, gold: 6, text: 'Deal <b>6</b> damage. Gain <b>6</b> U.' } },
  { id: 'stretch', name: 'Stretch Break', type: 'skill', rarity: 'common', cost: 1, prop: 'heart',
    text: 'Heal <b>4</b> HP. Exhaust.',
    fx: { heal: 4, exhaust: true }, up: { heal: 7, text: 'Heal <b>7</b> HP. Exhaust.' } },
  { id: 'sharp-reply', name: 'Sharp Reply', type: 'attack', rarity: 'common', cost: 1, prop: 'mail',
    text: 'Deal <b>8</b> damage. Take <b>2</b> damage.',
    fx: { damage: 8, selfDamage: 2 }, up: { damage: 12, text: 'Deal <b>12</b> damage. Take <b>2</b> damage.' } },
  { id: 'focus-mode', name: 'Focus Mode', type: 'skill', rarity: 'common', cost: 1, prop: 'target',
    text: 'Gain <b>2</b> Focus. Your Block stays.',
    fx: { focus: 2 }, up: { focus: 3, text: 'Gain <b>3</b> Focus. Your Block stays.' } },
  { id: 'maze-run', name: 'Maze Explorer', type: 'attack', rarity: 'common', cost: 1, prop: 'maze',
    text: 'Deal <b>6</b> damage. Draw <b>1</b>.',
    fx: { damage: 6, draw: 1 }, up: { damage: 9, text: 'Deal <b>9</b> damage. Draw <b>1</b>.' } },
  { id: 'token-radar', name: 'Token Radar', type: 'skill', rarity: 'common', cost: 1, prop: 'radar',
    text: 'Apply <b>2</b> Weak. Draw <b>1</b>.',
    fx: { weak: 2, draw: 1 }, up: { weak: 3, draw: 2, text: 'Apply <b>3</b> Weak. Draw <b>2</b>.' } },
  { id: 'payout-slip', name: 'Payout Slip', type: 'skill', rarity: 'common', cost: 0, prop: 'slip',
    text: 'Gain <b>12</b> U. Heal <b>2</b> HP. Exhaust.',
    fx: { gold: 12, heal: 2, exhaust: true }, up: { gold: 20, heal: 4, text: 'Gain <b>20</b> U. Heal <b>4</b> HP. Exhaust.' } },
  { id: 'milk-tea', name: 'Milk Tea Drama', type: 'skill', rarity: 'common', cost: 1, prop: 'tea',
    text: 'Heal <b>4</b> HP. Draw <b>1</b>.',
    fx: { heal: 4, draw: 1 }, up: { heal: 7, draw: 2, text: 'Heal <b>7</b> HP. Draw <b>2</b>.' } },
  // --- uncommon ---
  { id: 'all-nighter', name: 'All-Nighter', type: 'attack', rarity: 'uncommon', cost: 2, prop: 'owl',
    text: 'Deal <b>14</b> damage. Apply <b>2</b> Anxiety to yourself.',
    fx: { damage: 14, selfAnxiety: 2 }, up: { damage: 19, text: 'Deal <b>19</b> damage. Apply <b>2</b> Anxiety to yourself.' } },
  { id: 'viral-post', name: 'Viral Post', type: 'attack', rarity: 'uncommon', cost: 1, prop: 'chart',
    text: 'Deal <b>5</b> damage to ALL enemies.',
    fx: { damage: 5, all: true }, up: { damage: 8, text: 'Deal <b>8</b> damage to ALL enemies.' } },
  { id: 'inspiration', name: 'Inspiration Burst', type: 'power', rarity: 'uncommon', cost: 1, prop: 'star',
    text: 'Gain <b>2</b> Inspiration. Attacks hit harder.',
    fx: { inspiration: 2 }, up: { inspiration: 3, text: 'Gain <b>3</b> Inspiration. Attacks hit harder.' } },
  { id: 'escrow', name: 'Mini Game Builder', type: 'skill', rarity: 'uncommon', cost: 2, prop: 'gamepad',
    text: 'Gain <b>14</b> Block.',
    fx: { block: 14 }, up: { block: 19, text: 'Gain <b>19</b> Block.' } },
  { id: 'scope-creep', name: 'Scope Creep', type: 'attack', rarity: 'uncommon', cost: 1, prop: 'octopus',
    text: 'Deal <b>3</b> damage. Hits <b>1</b> extra time per card played this turn.',
    fx: { damage: 3, hitsPerCard: 1 }, up: { damage: 4, text: 'Deal <b>4</b> damage. Hits <b>1</b> extra time per card played this turn.' } },
  { id: 'deep-work', name: 'Deep Work', type: 'skill', rarity: 'uncommon', cost: 1, prop: 'headphones',
    text: 'Gain <b>6</b> Block and <b>1</b> Focus.',
    fx: { block: 6, focus: 1 }, up: { block: 9, focus: 2, text: 'Gain <b>9</b> Block and <b>2</b> Focus.' } },
  { id: 'invoice', name: 'Final Invoice', type: 'attack', rarity: 'uncommon', cost: 2, prop: 'invoice',
    text: 'Deal <b>11</b> damage. Gain U equal to damage dealt.',
    fx: { damage: 11, goldFromDamage: true }, up: { damage: 15, text: 'Deal <b>15</b> damage. Gain U equal to damage dealt.' } },
  { id: 'weak-spot', name: 'SEO Mapping', type: 'skill', rarity: 'uncommon', cost: 1, prop: 'chart',
    text: 'Apply <b>3</b> Anxiety to ALL enemies. Draw <b>1</b>.',
    fx: { anxietyAll: 3, draw: 1 }, up: { anxietyAll: 5, draw: 2, text: 'Apply <b>5</b> Anxiety to ALL enemies. Draw <b>2</b>.' } },
  { id: 'overtime', name: 'Overtime Pay', type: 'skill', rarity: 'uncommon', cost: 0, prop: 'clock',
    text: 'Lose <b>3</b> HP. Gain <b>2</b> Energy.',
    fx: { selfDamage: 3, energy: 2 }, up: { energy: 3, text: 'Lose <b>3</b> HP. Gain <b>3</b> Energy.' } },
  { id: 'deck-build', name: 'Deck Builder', type: 'power', rarity: 'uncommon', cost: 1, prop: 'cards',
    text: 'Gain <b>1</b> Inspiration. Draw <b>2</b>.',
    fx: { inspiration: 1, draw: 2 }, up: { inspiration: 2, draw: 3, text: 'Gain <b>2</b> Inspiration. Draw <b>3</b>.' } },
  { id: 'godot-polish', name: 'Godot Polish', type: 'skill', rarity: 'uncommon', cost: 1, prop: 'hammer',
    text: 'Gain <b>9</b> Block and <b>1</b> Focus.',
    fx: { block: 9, focus: 1 }, up: { block: 13, focus: 2, text: 'Gain <b>13</b> Block and <b>2</b> Focus.' } },
  { id: 'csharp-bot', name: 'C# Bot', type: 'power', rarity: 'uncommon', cost: 2, prop: 'robot',
    text: 'At end of your turn, deal <b>3</b> damage to ALL. Draw <b>1</b>.',
    fx: { automation: 3, draw: 1 }, up: { automation: 5, draw: 2, text: 'At end of your turn, deal <b>5</b> damage to ALL. Draw <b>2</b>.' } },
  { id: 'midnight-rush', name: 'Midnight Grind', type: 'attack', rarity: 'uncommon', cost: 2, prop: 'moon',
    text: 'Deal <b>5</b> damage <b>3</b> times.',
    fx: { damage: 5, hits: 3 }, up: { damage: 7, text: 'Deal <b>7</b> damage <b>3</b> times.' } },
  { id: 'rate-break', name: 'Rate Limit Break', type: 'attack', rarity: 'uncommon', cost: 1, prop: 'bolt',
    text: 'Deal <b>9</b> damage. Ignores Block.',
    fx: { damage: 9, pierce: true }, up: { damage: 13, text: 'Deal <b>13</b> damage. Ignores Block.' } },
  { id: 'wallet-vault', name: 'Escrow Wallet', type: 'skill', rarity: 'uncommon', cost: 2, prop: 'vault',
    text: 'Gain <b>12</b> Block and <b>10</b> U.',
    fx: { block: 12, gold: 10 }, up: { block: 16, gold: 18, text: 'Gain <b>16</b> Block and <b>18</b> U.' } },
  // --- rare ---
  { id: 'jackpot', name: 'Ai Agent Money King', type: 'attack', rarity: 'rare', cost: 2, prop: 'crown',
    text: 'Deal <b>10</b> damage to ALL. Gain <b>25</b> U. Draw <b>1</b>.',
    fx: { damage: 10, all: true, gold: 25, draw: 1 },
    up: { damage: 14, gold: 40, draw: 2, text: 'Deal <b>14</b> damage to ALL. Gain <b>40</b> U. Draw <b>2</b>.' } },
  { id: 'flow-state', name: 'Flow State', type: 'power', rarity: 'rare', cost: 2, prop: 'wave',
    text: 'Each turn, draw <b>1</b> extra card and gain <b>1</b> Focus.',
    fx: { flow: 1 }, up: { cost: 1, text: 'Each turn, draw <b>1</b> extra card and gain <b>1</b> Focus.' } },
  { id: 'crunch', name: 'Fastest Code Sprint', type: 'attack', rarity: 'rare', cost: 3, prop: 'code',
    text: 'Deal <b>24</b> damage.',
    fx: { damage: 24 }, up: { damage: 32, text: 'Deal <b>32</b> damage.' } },
  { id: 'automation', name: 'Automation Script', type: 'power', rarity: 'rare', cost: 1, prop: 'robot',
    text: 'At end of your turn, deal <b>4</b> damage to ALL enemies.',
    fx: { automation: 4 }, up: { automation: 6, text: 'At end of your turn, deal <b>6</b> damage to ALL enemies.' } },
  { id: 'second-wind', name: 'Couch Review Session', type: 'skill', rarity: 'rare', cost: 1, prop: 'sofa',
    text: 'Heal <b>10</b> HP. Draw <b>2</b>. Exhaust.',
    fx: { heal: 10, draw: 2, exhaust: true }, up: { heal: 14, draw: 3, text: 'Heal <b>14</b> HP. Draw <b>3</b>. Exhaust.' } },
  { id: 'solana-hunter', name: 'Solana Hunter', type: 'attack', rarity: 'rare', cost: 2, prop: 'coin',
    text: 'Deal <b>8</b> damage to ALL. <b>30%</b> chance each hit CRITS for double.',
    fx: { damage: 8, all: true, crit: 0.3 },
    up: { damage: 11, crit: 0.45, text: 'Deal <b>11</b> damage to ALL. <b>45%</b> chance each hit CRITS for double.' } },
];

export const STARTER_DECK = [
  'quick-gig', 'quick-gig', 'quick-gig', 'quick-gig', 'quick-gig',
  'deadline-shield', 'deadline-shield', 'deadline-shield', 'deadline-shield',
  'coffee',
];

let uidCounter = 1;
export function makeCard(id, upgraded = false) {
  const def = CARD_POOL.find((c) => c.id === id);
  if (!def) throw new Error(`unknown card ${id}`);
  return { uid: uidCounter++, id, upgraded };
}

// Resolved view of a card instance: definition merged with upgrade overrides.
export function cardView(card) {
  const def = CARD_POOL.find((c) => c.id === card.id);
  const fx = { ...def.fx };
  let { cost, text } = def;
  if (card.upgraded && def.up) {
    for (const [k, v] of Object.entries(def.up)) {
      if (k === 'cost') cost = v;
      else if (k === 'text') text = v;
      else fx[k] = v;
    }
  }
  return { ...def, cost, text, fx, upgraded: card.upgraded,
    name: def.name + (card.upgraded ? '+' : '') };
}

export function draftChoices(rng, count = 3) {
  const weighted = [];
  for (const c of CARD_POOL) {
    if (STARTER_DECK.includes(c.id) && c.rarity === 'common' && rng.chance(0.6)) continue;
    const w = c.rarity === 'rare' ? 1 : c.rarity === 'uncommon' ? 3 : 6;
    for (let i = 0; i < w; i++) weighted.push(c.id);
  }
  const picks = new Set();
  while (picks.size < count) picks.add(rng.pick(weighted));
  return [...picks].map((id) => makeCard(id));
}

export function cardPrice(card) {
  const v = cardView(card);
  return v.rarity === 'rare' ? 150 : v.rarity === 'uncommon' ? 85 : 50;
}
