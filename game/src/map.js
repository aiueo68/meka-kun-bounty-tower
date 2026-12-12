// The tower map: 12 floors of bounty slips with branching paths.
// Floors 1..11 hold 2-3 nodes each; floor 12 is the single Boss Bounty.
export const NODE_KINDS = {
  bounty: { glyph: '📜', label: 'Bounty' },
  elite: { glyph: '💀', label: 'Elite Bounty' },
  shop: { glyph: '🛒', label: 'Shop' },
  rest: { glyph: '🛋️', label: 'Rest' },
  event: { glyph: '❓', label: 'Mystery' },
  boss: { glyph: '👑', label: 'BOSS BOUNTY' },
};

export function generateMap(rng) {
  const floors = [];
  let uid = 1;
  for (let floor = 1; floor <= 11; floor++) {
    const count = floor === 1 ? 2 : rng.int(2, 3);
    const nodes = [];
    for (let i = 0; i < count; i++) {
      nodes.push({ uid: uid++, floor, slot: i, kind: kindFor(rng, floor), next: [] });
    }
    floors.push(nodes);
  }
  floors.push([{ uid: uid++, floor: 12, slot: 0, kind: 'boss', next: [] }]);

  // Guarantee at least one shop and one rest in the back half.
  ensureKind(rng, floors, 'shop', 5, 9);
  ensureKind(rng, floors, 'rest', 8, 11);
  ensureKind(rng, floors, 'elite', 4, 10);

  // Connect each node to 1-2 nodes on the floor above (nearby slots),
  // then make sure every upper node has at least one path in.
  for (let f = 0; f < floors.length - 1; f++) {
    const cur = floors[f], up = floors[f + 1];
    for (const node of cur) {
      const near = up.filter((u) => Math.abs(u.slot - node.slot) <= 1);
      const targets = rng.shuffle(near.length ? near : up).slice(0, rng.chance(0.55) ? 2 : 1);
      node.next = [...new Set(targets.map((t) => t.uid))];
    }
    for (const u of up) {
      if (!cur.some((n) => n.next.includes(u.uid))) {
        const from = cur.reduce((a, b) =>
          Math.abs(b.slot - u.slot) < Math.abs(a.slot - u.slot) ? b : a);
        from.next.push(u.uid);
      }
    }
  }
  return floors;
}

function kindFor(rng, floor) {
  if (floor === 1) return 'bounty';
  const roll = rng.next();
  if (floor >= 4 && roll < 0.13) return 'elite';
  if (roll < 0.24) return 'shop';
  if (roll < 0.38) return 'rest';
  if (roll < 0.52) return 'event';
  return 'bounty';
}

function ensureKind(rng, floors, kind, fromFloor, toFloor) {
  const inRange = floors.slice(fromFloor - 1, toFloor).flat();
  if (inRange.some((n) => n.kind === kind)) return;
  const candidates = inRange.filter((n) => n.kind === 'bounty');
  if (candidates.length) rng.pick(candidates).kind = kind;
}

export function nodeByUid(floors, uid) {
  for (const row of floors) for (const n of row) if (n.uid === uid) return n;
  return null;
}

// Layout coordinates (percent) inside the map board; floor 1 at the bottom.
export function nodePosition(node, rowCount) {
  const x = 50 + (node.slot - (rowCount - 1) / 2) * 21;
  const y = 95 - ((node.floor - 1) / 11) * 90;
  return { x, y };
}
