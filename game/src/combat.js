// Combat engine: turns, energy, block, statuses. Pure logic, no DOM —
// render.js draws state, main.js wires input. Events are returned for FX.
import { cardView } from './cards.js';

export function newCombat(run, enemies) {
  const c = {
    enemies,
    drawPile: run.rng.shuffle(run.deck),
    hand: [], discardPile: [], exhaustPile: [],
    energy: 0, maxEnergy: 3, turn: 0, cardsPlayedThisTurn: 0,
    playerBlock: 0, playerAnxiety: 0, inspiration: 0, focus: 0, discount: 0,
    flow: 0, automation: 0, firstAttackBonus: run.relics.includes('sharp-pencil') ? 6 : 0,
    over: false, won: false, log: [],
  };
  if (run.relics.includes('thick-skin')) c.playerBlock = 8;
  startTurn(run, c);
  return c;
}

export function drawCards(run, c, n) {
  for (let i = 0; i < n; i++) {
    if (c.hand.length >= 10) return;
    if (!c.drawPile.length) {
      if (!c.discardPile.length) return;
      c.drawPile = run.rng.shuffle(c.discardPile);
      c.discardPile = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}

export function startTurn(run, c) {
  c.turn++;
  c.cardsPlayedThisTurn = 0;
  c.energy = c.maxEnergy;
  if (c.turn === 1 && run.relics.includes('golden-pin')) c.energy += 1;
  if (c.focus > 0) c.focus--;
  else if (c.turn > 1) c.playerBlock = 0;
  let draws = 5 + c.flow;
  if (c.turn === 1 && run.relics.includes('badge-of-haste')) draws += 1;
  if (c.flow > 0) c.focus += 1;
  drawCards(run, c, draws);
}

function damageEnemy(run, c, enemy, raw, events, pierce = false) {
  let dmg = raw;
  if (c.inspiration) dmg += c.inspiration;
  if (c.firstAttackBonus) { dmg += c.firstAttackBonus; c.firstAttackBonus = 0; }
  const blocked = pierce ? 0 : Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  events.push({ type: 'enemyDamage', uid: enemy.uid, amount: dealt, blocked });
  if (enemy.hp <= 0 && !enemy.dead) {
    enemy.dead = true; enemy.hp = 0;
    events.push({ type: 'enemyDeath', uid: enemy.uid });
  }
  return dealt;
}

export function damagePlayer(run, c, raw, events) {
  const blocked = Math.min(c.playerBlock, raw);
  c.playerBlock -= blocked;
  const dealt = raw - blocked;
  run.hp -= dealt;
  events.push({ type: 'playerDamage', amount: dealt, blocked });
  if (run.hp <= 0) { run.hp = 0; c.over = true; c.won = false; }
  return dealt;
}

export function effectiveCost(c, card) {
  return Math.max(0, cardView(card).cost - (c.discount || 0));
}

export function canPlay(c, card) {
  return !c.over && effectiveCost(c, card) <= c.energy;
}

export function needsTarget(card) {
  const v = cardView(card);
  return v.type === 'attack' && !v.fx.all;
}

// Play a hand card. targetUid required for single-target attacks.
export function playCard(run, c, cardUid, targetUid) {
  const events = [];
  const idx = c.hand.findIndex((x) => x.uid === cardUid);
  if (idx < 0 || c.over) return events;
  const card = c.hand[idx];
  const v = cardView(card);
  const cost = effectiveCost(c, card);
  if (cost > c.energy) return events;
  const alive = c.enemies.filter((e) => !e.dead);
  let target = alive.find((e) => e.uid === targetUid) || alive[0];
  if (needsTarget(card) && !target) return events;

  c.energy -= cost;
  c.discount = 0;
  c.hand.splice(idx, 1);
  c.cardsPlayedThisTurn++;
  events.push({ type: 'cardPlayed', cardUid, name: v.name });
  const fx = v.fx;

  if (fx.damage) {
    let hits = fx.hits || 1;
    if (fx.hitsPerCard) hits += (c.cardsPlayedThisTurn - 1) * fx.hitsPerCard;
    const targets = fx.all ? alive : [target];
    let totalDealt = 0;
    for (const t of targets) {
      for (let h = 0; h < hits && !t.dead; h++) {
        const crit = fx.crit && run.rng.chance(fx.crit);
        totalDealt += damageEnemy(run, c, t, fx.damage * (crit ? 2 : 1), events, fx.pierce);
        if (crit) events.push({ type: 'crit', uid: t.uid });
      }
    }
    if (fx.goldFromDamage && totalDealt > 0) {
      run.gold += totalDealt;
      events.push({ type: 'gold', amount: totalDealt });
    }
  }
  if (fx.anxiety && target && !target.dead) {
    target.anxiety += fx.anxiety;
    events.push({ type: 'status', uid: target.uid, status: 'anxiety', amount: fx.anxiety });
  }
  if (fx.anxietyAll) {
    for (const t of alive) {
      if (t.dead) continue;
      t.anxiety += fx.anxietyAll;
      events.push({ type: 'status', uid: t.uid, status: 'anxiety', amount: fx.anxietyAll });
    }
  }
  if (fx.discountNext) c.discount = Math.max(c.discount, fx.discountNext);
  if (fx.weak && target && !target.dead) {
    target.weak += fx.weak;
    events.push({ type: 'status', uid: target.uid, status: 'weak', amount: fx.weak });
  }
  if (fx.block) { c.playerBlock += fx.block; events.push({ type: 'playerBlock', amount: fx.block }); }
  if (fx.energy) c.energy += fx.energy;
  if (fx.draw) drawCards(run, c, fx.draw);
  if (fx.heal) {
    const healed = Math.min(run.maxHp - run.hp, fx.heal);
    run.hp += healed;
    events.push({ type: 'heal', amount: healed });
  }
  if (fx.gold) { run.gold += fx.gold; events.push({ type: 'gold', amount: fx.gold }); }
  if (fx.inspiration) c.inspiration += fx.inspiration;
  if (fx.focus) c.focus += fx.focus;
  if (fx.flow) c.flow += fx.flow;
  if (fx.automation) c.automation += fx.automation;
  if (fx.selfAnxiety) c.playerAnxiety += fx.selfAnxiety;
  if (fx.selfDamage) damagePlayer(run, c, fx.selfDamage, events);

  if (v.type === 'power' || fx.exhaust) c.exhaustPile.push(card);
  else c.discardPile.push(card);

  if (c.enemies.every((e) => e.dead)) { c.over = true; c.won = true; }
  return events;
}

// End player turn: automation, anxiety ticks, then enemies act on intent.
export function endTurn(run, c) {
  const events = [];
  if (c.over) return events;
  c.discount = 0;
  c.discardPile.push(...c.hand);
  c.hand = [];

  if (c.automation) {
    for (const e of c.enemies.filter((x) => !x.dead)) {
      damageEnemy(run, c, e, c.automation, events);
    }
    if (c.enemies.every((e) => e.dead)) { c.over = true; c.won = true; return events; }
  }
  if (c.playerAnxiety > 0) {
    let tick = c.playerAnxiety;
    if (run.relics.includes('deadline-charm')) tick = Math.max(0, tick - 1);
    if (tick > 0) {
      run.hp -= tick;
      events.push({ type: 'playerAnxietyTick', amount: tick });
      if (run.hp <= 0) { run.hp = 0; c.over = true; c.won = false; return events; }
    }
    c.playerAnxiety = Math.max(0, c.playerAnxiety - 1);
  }

  for (const e of c.enemies) {
    if (e.dead) continue;
    if (e.anxiety > 0) {
      e.hp -= e.anxiety;
      events.push({ type: 'enemyAnxietyTick', uid: e.uid, amount: e.anxiety });
      e.anxiety = Math.max(0, e.anxiety - 1);
      if (e.hp <= 0) {
        e.dead = true; e.hp = 0;
        events.push({ type: 'enemyDeath', uid: e.uid });
        continue;
      }
    }
    e.block = 0;
    const intent = e.pattern[e.step % e.pattern.length];
    e.step++;
    events.push({ type: 'enemyAct', uid: e.uid, kind: intent.kind });
    if (intent.kind === 'attack') {
      const hits = intent.hits || 1;
      for (let h = 0; h < hits; h++) {
        let dmg = intent.dmg + e.inspiration;
        if (e.weak > 0) dmg = Math.floor(dmg * 0.75);
        damagePlayer(run, c, dmg, events);
        if (c.over) return events;
      }
    } else if (intent.kind === 'block') {
      e.block += intent.block;
    } else if (intent.kind === 'buff') {
      e.inspiration += intent.inspiration || 0;
    } else if (intent.kind === 'debuff') {
      if (intent.anxiety) c.playerAnxiety += intent.anxiety;
      if (intent.weak) events.push({ type: 'playerWeak', amount: intent.weak });
    }
    if (e.weak > 0) e.weak--;
  }

  if (c.enemies.every((e) => e.dead)) { c.over = true; c.won = true; return events; }
  startTurn(run, c);
  return events;
}

export function bountyReward(run, floor, kind) {
  let base = kind === 'boss' ? 300 : kind === 'elite' ? 90 + floor * 6 : 28 + floor * 5;
  base += run.rng.int(0, 14);
  if (run.relics.includes('lucky-coin')) base = Math.round(base * 1.3);
  return base;
}
