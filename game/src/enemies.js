// Things guarding the bounty slips. Each enemy cycles a pattern of intents;
// the next intent is always telegraphed above its head.
export const ENEMIES = [
  { id: 'deadline-imp', name: 'Deadline Imp', glyph: '👹', hp: [21, 26], tier: 1,
    pattern: [
      { kind: 'attack', dmg: 6, label: '⚔️ 6' },
      { kind: 'attack', dmg: 8, label: '⚔️ 8' },
      { kind: 'debuff', anxiety: 2, label: '😰 Anxiety 2' },
    ] },
  { id: 'bug-swarm', name: 'Bug Swarm', glyph: '🐛', hp: [18, 23], tier: 1,
    pattern: [
      { kind: 'attack', dmg: 4, hits: 2, label: '⚔️ 4×2' },
      { kind: 'buff', inspiration: 2, label: '⬆️ Growing' },
      { kind: 'attack', dmg: 5, hits: 2, label: '⚔️ 5×2' },
    ] },
  { id: 'spam-bot', name: 'Spam Bot', glyph: '🤖', hp: [24, 30], tier: 1,
    pattern: [
      { kind: 'debuff', anxiety: 3, label: '📧 Spam!' },
      { kind: 'attack', dmg: 9, label: '⚔️ 9' },
      { kind: 'block', block: 10, label: '🛡️ Guard' },
    ] },
  { id: 'scope-octopus', name: 'Scope Octopus', glyph: '🐙', hp: [30, 37], tier: 2,
    pattern: [
      { kind: 'attack', dmg: 7, hits: 2, label: '⚔️ 7×2' },
      { kind: 'debuff', weak: 1, label: '💪 Weak' },
      { kind: 'attack', dmg: 11, label: '⚔️ 11' },
    ] },
  { id: 'rate-limiter', name: 'Rate Limiter', glyph: '🚧', hp: [35, 43], tier: 2,
    pattern: [
      { kind: 'block', block: 14, label: '🛡️ Throttle' },
      { kind: 'attack', dmg: 10, label: '⚔️ 10' },
      { kind: 'attack', dmg: 6, hits: 3, label: '⚔️ 6×3' },
    ] },
  { id: 'reviewer', name: 'The Reviewer', glyph: '🧐', hp: [32, 39], tier: 2,
    pattern: [
      { kind: 'debuff', anxiety: 4, label: '📝 Changes!' },
      { kind: 'attack', dmg: 11, label: '⚔️ 11' },
      { kind: 'buff', inspiration: 3, label: '⬆️ Stricter' },
    ] },
  { id: 'burnout', name: 'Burnout Wraith', glyph: '👻', hp: [38, 47], tier: 3,
    pattern: [
      { kind: 'attack', dmg: 10, label: '⚔️ 10' },
      { kind: 'debuff', anxiety: 5, label: '😰 Dread 5' },
      { kind: 'attack', dmg: 9, hits: 2, label: '⚔️ 9×2' },
      { kind: 'block', block: 16, label: '🛡️ Fade' },
    ] },
  { id: 'rival', name: 'Rival Hunter', glyph: '🦊', hp: [42, 50], tier: 3,
    pattern: [
      { kind: 'attack', dmg: 8, hits: 2, label: '⚔️ 8×2' },
      { kind: 'buff', inspiration: 2, label: '⬆️ Focused' },
      { kind: 'attack', dmg: 15, label: '⚔️ 15' },
    ] },
];

export const ELITES = [
  { id: 'gatekeeper', name: 'Gatekeeper Golem', glyph: '🗿', hp: [68, 78], tier: 2, elite: true,
    pattern: [
      { kind: 'attack', dmg: 13, label: '⚔️ 13' },
      { kind: 'block', block: 20, label: '🛡️ Stonewall' },
      { kind: 'attack', dmg: 10, hits: 2, label: '⚔️ 10×2' },
      { kind: 'buff', inspiration: 2, label: '⬆️ Enrage' },
    ] },
  { id: 'algorithm', name: 'The Algorithm', glyph: '🌀', hp: [74, 84], tier: 3, elite: true,
    pattern: [
      { kind: 'debuff', anxiety: 6, label: '😰 Shadowban' },
      { kind: 'attack', dmg: 11, hits: 2, label: '⚔️ 11×2' },
      { kind: 'attack', dmg: 18, label: '⚔️ 18' },
    ] },
];

export const BOSS = { id: 'final-bounty', name: 'FINAL BOUNTY', glyph: '👑', hp: [116, 116],
  tier: 3, boss: true,
  pattern: [
    { kind: 'attack', dmg: 12, hits: 2, label: '⚔️ 12×2' },
    { kind: 'debuff', anxiety: 6, weak: 1, label: '😰 Pressure' },
    { kind: 'block', block: 24, label: '🛡️ Escrow Shield' },
    { kind: 'attack', dmg: 23, label: '⚔️ 23' },
    { kind: 'buff', inspiration: 3, label: '⬆️ Jackpot Rage' },
  ] };

let enemyUid = 1;
export function spawnEnemy(def, rng, floor) {
  const scale = def.boss || def.elite ? 1 : 1 + Math.max(0, floor - 5) * 0.03;
  const hp = Math.round(rng.int(def.hp[0], def.hp[1]) * scale);
  return {
    uid: enemyUid++, defId: def.id, name: def.name, glyph: def.glyph,
    boss: !!def.boss, elite: !!def.elite,
    hp, maxHp: hp, block: 0, anxiety: 0, inspiration: 0, weak: 0,
    pattern: def.pattern, step: rng.int(0, def.pattern.length - 1),
  };
}

export function intentOf(enemy) {
  return enemy.pattern[enemy.step % enemy.pattern.length];
}

// Encounter table by floor band. Returns array of enemy definitions.
export function encounterFor(rng, floor, kind) {
  if (kind === 'boss') return [BOSS];
  if (kind === 'elite') return [rng.pick(ELITES)];
  const tier = floor <= 4 ? 1 : floor <= 8 ? 2 : 3;
  const pool = ENEMIES.filter((e) => e.tier <= tier);
  const count = floor <= 2 ? 1 : rng.chance(0.42) ? 2 : 1;
  const picked = [];
  for (let i = 0; i < count; i++) picked.push(rng.pick(pool));
  if (count === 2 && picked[0].id === picked[1].id && rng.chance(0.7)) {
    picked[1] = rng.pick(pool.filter((e) => e.id !== picked[0].id)) || picked[1];
  }
  return picked;
}
