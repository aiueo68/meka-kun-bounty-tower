// Meka Kun Bounty Tower — game state, screens, input, FX.
// Climb 12 floors of bounty slips, build a deck, cash out the Final Bounty.
import { Rng, randomSeedText, hashSeed } from './rng.js';
import { STARTER_DECK, makeCard, cardView, draftChoices, cardPrice } from './cards.js';
import { encounterFor, spawnEnemy } from './enemies.js';
import { generateMap, nodeByUid, NODE_KINDS } from './map.js';
import { RELICS, relicById, randomRelic } from './relics.js';
import { newCombat, playCard, endTurn, canPlay, needsTarget, bountyReward } from './combat.js';
import { paintBackdrop, cardElement, enemyElement, mapHTML, relicChip, payoutHTML, statusChips } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { portraitSVG } from './portraits.js';
import { iconSVG, nodeIconSVG, relicIconSVG } from './icons.js';

const screen = document.getElementById('screen');
const fxLayer = document.getElementById('fx-layer');
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');

let run = null;       // persistent run state
let combat = null;    // active combat or null
let selectedCardUid = null;
let busy = false;     // input lock during animations

function newRun(seedText) {
  const rng = new Rng(seedText);
  return {
    seedText, rng,
    hp: 80, maxHp: 80, gold: 99,
    deck: STARTER_DECK.map((id) => makeCard(id)),
    relics: [], floors: generateMap(rng),
    currentUid: null, doneUids: new Set(), floor: 0,
    bountiesCleared: 0, elitesCleared: 0, highestFloor: 0,
    totalEarned: 0, startedAt: Date.now(), elapsedSec: 0,
  };
}

function reachableUids() {
  if (!run.currentUid) return new Set(run.floors[0].map((n) => n.uid));
  return new Set(nodeByUid(run.floors, run.currentUid).next);
}

function updateHud() {
  document.getElementById('hp-text').textContent = run ? `${run.hp}/${run.maxHp}` : '80/80';
  document.getElementById('hp-fill').style.width = run ? `${(run.hp / run.maxHp) * 100}%` : '100%';
  document.getElementById('gold-text').textContent = run ? run.gold : 99;
  document.getElementById('floor-text').textContent =
    run && run.floor ? `Floor ${run.floor}/12` : 'Floor —/12';
  document.getElementById('deck-text').textContent = `Deck ${run ? run.deck.length : 10}`;
  document.getElementById('seed-text').textContent = run ? run.seedText : '—';
  document.getElementById('hud-relics').innerHTML =
    run ? run.relics.map(relicChip).join('') : '';
}

let toastTimer = null;
function toast(text) {
  const el = document.getElementById('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

// ---------- FX ----------
function stagePos(el) {
  const stage = document.getElementById('stage').getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { x: r.left - stage.left + r.width / 2, y: r.top - stage.top + r.height / 2 };
}
function floatNum(x, y, text, cls) {
  const el = document.createElement('div');
  el.className = `float-num ${cls}`;
  el.textContent = text;
  el.style.left = `${x}px`; el.style.top = `${y}px`;
  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}
function enemyEl(uid) { return screen.querySelector(`.enemy[data-uid="${uid}"]`); }
function playerPos() {
  const el = document.getElementById('player-zone');
  return el ? stagePos(el) : { x: 150, y: 420 };
}
function coinBurst(fromX, fromY, n = 7) {
  const target = stagePos(document.getElementById('hud-hp').nextElementSibling);
  for (let i = 0; i < n; i++) {
    const coin = document.createElement('div');
    coin.className = 'coin-pop';
    coin.textContent = 'U';
    const jx = (Math.random() - 0.5) * 90, jy = (Math.random() - 0.5) * 60;
    coin.style.left = `${fromX + jx}px`; coin.style.top = `${fromY + jy}px`;
    coin.style.setProperty('--dx', `${target.x - fromX - jx}px`);
    coin.style.setProperty('--dy', `${target.y - fromY - jy}px`);
    coin.style.animationDelay = `${i * 0.06}s`;
    fxLayer.appendChild(coin);
    setTimeout(() => coin.remove(), 1300);
  }
}
function shake() {
  const stage = document.getElementById('stage');
  stage.classList.remove('screen-shake');
  void stage.offsetWidth;
  stage.classList.add('screen-shake');
}

function playEvents(events) {
  for (const ev of events) {
    if (ev.type === 'enemyDamage') {
      const el = enemyEl(ev.uid);
      if (el) {
        const p = stagePos(el);
        floatNum(p.x, p.y - 70, ev.amount > 0 ? `-${ev.amount}` : 'BLOCKED', 'dmg');
        const slash = document.createElement('div');
        slash.className = 'slash';
        slash.style.left = `${p.x}px`; slash.style.top = `${p.y - 30}px`;
        fxLayer.appendChild(slash);
        setTimeout(() => slash.remove(), 340);
        el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit');
      }
      sfx.slash(); setTimeout(() => sfx.hit(), 60);
    } else if (ev.type === 'playerDamage') {
      const p = playerPos();
      if (ev.amount > 0) { floatNum(p.x, p.y - 80, `-${ev.amount}`, 'hurt'); sfx.hurt(); shake(); }
      else floatNum(p.x, p.y - 80, 'BLOCKED', 'block');
    } else if (ev.type === 'playerBlock') {
      const p = playerPos();
      const shield = document.createElement('div');
      shield.className = 'shield-pop';
      shield.innerHTML = iconSVG('shield', 'ico ico-fx');
      shield.style.left = `${p.x}px`; shield.style.top = `${p.y - 40}px`;
      fxLayer.appendChild(shield);
      setTimeout(() => shield.remove(), 720);
      floatNum(p.x, p.y - 105, `+${ev.amount} `, 'block');
      sfx.block();
    } else if (ev.type === 'heal' && ev.amount > 0) {
      const p = playerPos();
      floatNum(p.x, p.y - 90, `+${ev.amount} `, 'heal');
      sfx.heal();
    } else if (ev.type === 'gold') {
      const p = playerPos();
      floatNum(p.x + 70, p.y - 60, `+${ev.amount} U`, 'gold');
      coinBurst(p.x + 40, p.y - 40, 5);
      sfx.coin();
    } else if (ev.type === 'enemyAnxietyTick') {
      const el = enemyEl(ev.uid);
      if (el) { const p = stagePos(el); floatNum(p.x, p.y - 95, `-${ev.amount}`, 'dmg'); }
    } else if (ev.type === 'playerAnxietyTick') {
      const p = playerPos();
      floatNum(p.x, p.y - 95, `-${ev.amount}`, 'hurt');
      sfx.hurt();
    }
  }
}

// ---------- title ----------
function showTitle() {
  combat = null; run = null; updateHud();
  const showcase = ['crunch', 'jackpot', 'solana-hunter'].map((id) => makeCard(id));
  screen.innerHTML = `
  <div id="title-wrap">
    <div id="title-logo">
      <div class="over">MEKA.KUN PRESENTS</div>
      <h1>BOUNTY TOWER</h1>
      <div class="cn">MEKA KUN</div>
    </div>
    <div id="title-tag">A roguelike deckbuilder. Climb <b>12 floors</b> of bounty slips,
      build your deck, and cash out the <b>Final Bounty</b> — if the Deadline Imps let you.</div>
    <div id="title-actions">
      <button class="big-btn" id="btn-start">${iconSVG('tower','ico ico-btn')} Start Climbing</button>
      <button class="ghost-btn" id="btn-how">How to Play</button>
    </div>
    <div id="title-cards"></div>
    <div id="title-foot">deck · hand · energy · enemy intents · branching map — a complete run in ~15 minutes</div>
  </div>`;
  const row = document.getElementById('title-cards');
  showcase.forEach((card, i) => {
    const el = cardElement(card);
    el.style.setProperty('--tilt', `${(i - 1) * 7}deg`);
    el.style.setProperty('--lift', `${Math.abs(i - 1) * 14}px`);
    row.appendChild(el);
  });
  document.getElementById('btn-start').onclick = () => {
    sfx.click();
    startRun(params.get('seed') || randomSeedText());
  };
  document.getElementById('btn-how').onclick = () => {
    document.getElementById('help-modal').classList.remove('hidden');
  };
}

function startRun(seedText) {
  run = newRun(seedText);
  paintBackdrop(document.getElementById('backdrop'), hashSeed(seedText) % 997);
  updateHud();
  showMap();
}

// ---------- map ----------
function showMap() {
  combat = null; selectedCardUid = null;
  updateHud();
  const reach = reachableUids();
  const nextFloor = run.currentUid ? run.floor + 1 : 1;
  screen.innerHTML = `
  <div id="map-wrap">
    <div class="screen-title">${iconSVG('tower','ico ico-title')} The Bounty Tower</div>
    <div class="screen-sub">${run.currentUid
      ? `Floor ${run.floor} cleared. Choose your next bounty slip on floor ${nextFloor}.`
      : 'Pick your first bounty slip. Every path leads to the Final Bounty on floor 12.'}</div>
    <div id="map-board">${mapHTML(run.floors, run.currentUid, reach, run.doneUids)}</div>
    <div id="map-legend">
      ${Object.entries(NODE_KINDS).map(([kind, k]) => `<span class="legend-item">${nodeIconSVG(kind)} ${k.label}</span>`).join('')}
    </div>
  </div>`;
  screen.querySelectorAll('.map-node.reachable').forEach((el) => {
    el.onclick = () => enterNode(Number(el.dataset.uid));
  });
}

function enterNode(uid) {
  const node = nodeByUid(run.floors, uid);
  run.currentUid = uid;
  run.floor = node.floor;
  run.highestFloor = Math.max(run.highestFloor, node.floor);
  sfx.click();
  updateHud();
  if (node.kind === 'bounty' || node.kind === 'elite' || node.kind === 'boss') {
    startCombat(node.kind);
  } else if (node.kind === 'shop') showShop();
  else if (node.kind === 'rest') showRest();
  else showEvent();
}

function finishNode() {
  run.doneUids.add(run.currentUid);
  if (run.floor >= 12) return showPayout(true);
  showMap();
}

// ---------- combat ----------
function startCombat(kind) {
  const defs = encounterFor(run.rng, run.floor, kind);
  const enemies = defs.map((d) => spawnEnemy(d, run.rng, run.floor));
  combat = newCombat(run, enemies);
  combat.kind = kind;
  selectedCardUid = null;
  if (kind === 'boss') { sfx.boss(); toast('FINAL BOUNTY — 300 U on its head!'); }
  else if (kind === 'elite') toast('Elite Bounty — bigger payout, bigger teeth.');
  renderCombat();
}

function renderCombat() {
  updateHud();
  const c = combat;
  const selCard = c.hand.find((x) => x.uid === selectedCardUid);
  const targeting = selCard && needsTarget(selCard);
  screen.innerHTML = `
  <div id="combat-wrap">
    <div id="enemy-row"></div>
    <div id="combat-banner">${targeting ? 'Choose a target…' :
      c.kind === 'boss' ? iconSVG('boss', 'ico ico-btn') + ' FINAL BOUNTY' : `Turn ${c.turn}`}</div>
    <div id="player-zone">
      ${c.playerBlock > 0 ? `<div id="player-block">${iconSVG('shield','ico ico-sm')} ${c.playerBlock}</div>` : ''}
      <span id="player-body">${portraitSVG('player')}</span>
      <div id="player-name">Bounty Hunter</div>
      <div class="status-row">${statusChips({
        anxiety: c.playerAnxiety, inspiration: c.inspiration, focus: c.focus })}</div>
    </div>
    <div id="hand-zone">
      <div id="energy-orb"><div><div class="energy-num">${iconSVG('bolt','ico ico-energy')}${c.energy}</div>
        <div class="energy-label">ENERGY</div></div></div>
      <div class="pile" id="draw-pile"><div><div class="pile-num">${c.drawPile.length}</div>
        <div class="pile-label">DRAW</div></div></div>
      <div id="hand"></div>
      <div class="pile" id="discard-pile"><div><div class="pile-num">${c.discardPile.length}</div>
        <div class="pile-label">DISCARD</div></div></div>
      <button class="big-btn" id="btn-end-turn" ${busy ? 'disabled' : ''}>End Turn</button>
    </div>
  </div>`;

  const row = document.getElementById('enemy-row');
  for (const enemy of c.enemies) {
    const el = enemyElement(enemy, targeting && !enemy.dead);
    if (!enemy.dead) el.onclick = () => onEnemyClick(enemy.uid);
    row.appendChild(el);
  }

  const hand = document.getElementById('hand');
  const n = c.hand.length;
  c.hand.forEach((card, i) => {
    const el = cardElement(card);
    const mid = (n - 1) / 2;
    el.style.setProperty('--rot', `${(i - mid) * 4.2}deg`);
    el.style.setProperty('--dip', `${Math.abs(i - mid) ** 1.6 * 7}px`);
    el.style.zIndex = i + 1;
    if (!canPlay(c, card)) el.classList.add('unplayable');
    if (card.uid === selectedCardUid) el.classList.add('selected');
    el.onclick = () => onCardClick(card.uid, el);
    hand.appendChild(el);
  });

  document.getElementById('btn-end-turn').onclick = onEndTurn;
  document.getElementById('draw-pile').onclick = () =>
    toast(`Draw pile: ${c.drawPile.length} cards`);
  document.getElementById('discard-pile').onclick = () =>
    toast(`Discard: ${c.discardPile.length} · Exhausted: ${c.exhaustPile.length}`);
}

function onCardClick(uid, el) {
  if (busy || !combat || combat.over) return;
  const card = combat.hand.find((x) => x.uid === uid);
  if (!card) return;
  if (!canPlay(combat, card)) { toast('Not enough energy!'); return; }
  if (needsTarget(card) && combat.enemies.filter((e) => !e.dead).length > 1) {
    selectedCardUid = selectedCardUid === uid ? null : uid;
    sfx.click();
    renderCombat();
    return;
  }
  const target = combat.enemies.find((e) => !e.dead);
  doPlayCard(uid, target ? target.uid : null, el);
}

function onEnemyClick(uid) {
  if (busy || !combat || selectedCardUid === null) return;
  const el = screen.querySelector(`#hand .card[data-uid="${selectedCardUid}"]`);
  doPlayCard(selectedCardUid, uid, el);
}

function doPlayCard(uid, targetUid, cardEl) {
  busy = true;
  sfx.cardPlay();
  const finish = () => {
    const events = playCard(run, combat, uid, targetUid);
    selectedCardUid = null;
    renderCombat();
    playEvents(events);
    busy = false;
    if (combat.over) setTimeout(onCombatEnd, 750);
  };
  if (cardEl) {
    // fly the slip toward its target, then resolve
    const from = stagePos(cardEl);
    const clone = cardEl.cloneNode(true);
    clone.className = 'card flying-card';
    clone.style.left = `${from.x - 84}px`; clone.style.top = `${from.y - 119}px`;
    clone.style.width = '168px'; clone.style.height = '238px';
    fxLayer.appendChild(clone);
    cardEl.style.visibility = 'hidden';
    const targetEl = targetUid ? enemyEl(targetUid) : null;
    const dest = targetEl ? stagePos(targetEl) : { x: 640, y: 330 };
    requestAnimationFrame(() => {
      clone.style.left = `${dest.x - 60}px`;
      clone.style.top = `${dest.y - 150}px`;
      clone.style.transform = 'scale(.62) rotate(6deg)';
      clone.style.opacity = '0.25';
    });
    setTimeout(() => { clone.remove(); finish(); }, 400);
  } else finish();
}

function onEndTurn() {
  if (busy || !combat || combat.over) return;
  busy = true;
  selectedCardUid = null;
  sfx.click();
  const events = endTurn(run, combat);
  renderCombat();
  playEvents(events);
  busy = false;
  if (combat.over) setTimeout(onCombatEnd, 800);
}

function onCombatEnd() {
  if (!combat.won) {
    sfx.defeat();
    run.elapsedSec = Math.floor((Date.now() - run.startedAt) / 1000);
    return showPayout(false);
  }
  const reward = bountyReward(run, run.floor, combat.kind);
  run.gold += reward;
  run.totalEarned += reward;
  run.bountiesCleared++;
  if (combat.kind === 'elite') run.elitesCleared++;
  if (run.relics.includes('thermos')) run.hp = Math.min(run.maxHp, run.hp + 3);
  sfx.victory();
  setTimeout(() => sfx.coin(), 350);
  coinBurst(640, 300, 10);
  const relic = combat.kind === 'elite' ? randomRelic(run.rng, run.relics) : null;
  if (relic) {
    run.relics.push(relic.id);
    if (relic.id === 'vault-key') { run.gold += 60; run.totalEarned += 60; }
    toast(`Relic claimed: ${relic.name}!`);
  }
  if (combat.kind === 'boss') {
    run.elapsedSec = Math.floor((Date.now() - run.startedAt) / 1000);
    updateHud();
    return showPayout(true);
  }
  showDraft(reward, relic);
}

// ---------- draft ----------
function showDraft(reward, relic) {
  updateHud();
  const choices = draftChoices(run.rng, 3);
  screen.innerHTML = `
  <div id="choice-wrap">
    <div class="screen-title">${iconSVG('trophy','ico ico-title')} Bounty Cleared!</div>
    <div class="reward-line"><span class="coin-ico">U</span> +${reward} U paid into escrow
      ${relic ? ` · ${relic.name}` : ''}</div>
    <div class="screen-sub">Learn a new skill — pick 1 card for your deck.</div>
    <div id="choice-row"></div>
    <div id="choice-actions">
      <button class="ghost-btn" id="btn-skip">Skip (+10 U)</button>
    </div>
  </div>`;
  const row = document.getElementById('choice-row');
  for (const card of choices) {
    const el = cardElement(card);
    el.onclick = () => {
      run.deck.push(card);
      sfx.power();
      toast(`${cardView(card).name} added to your deck!`);
      finishNode();
    };
    row.appendChild(el);
  }
  document.getElementById('btn-skip').onclick = () => {
    run.gold += 10; run.totalEarned += 10;
    sfx.coin();
    finishNode();
  };
}

// ---------- shop / rest / event ----------
function shopDiscount() { return run.relics.includes('vault-key') ? 0.85 : 1; }

function showShop() {
  updateHud();
  const cards = draftChoices(run.rng, 3).map((card) => ({
    card, price: Math.round(cardPrice(card) * shopDiscount()), sold: false,
  }));
  const relic = randomRelic(run.rng, run.relics);
  const relicOffer = relic
    ? { relic, price: Math.round(relic.price * shopDiscount()), sold: false } : null;
  let removePrice = Math.round(75 * shopDiscount());

  function render() {
    updateHud();
    screen.innerHTML = `
    <div id="choice-wrap">
      <div class="screen-title">${iconSVG('shop','ico ico-title')} Bounty Shop</div>
      <div class="screen-sub">Spend your U. The shopkeeper accepts escrow, tips and gossip.</div>
      <div id="shop-shelf"></div>
      <div id="choice-actions">
        <button class="service-btn" id="btn-remove">
          <span class="svc-title">${iconSVG('trash','ico ico-btn')} Remove a Card</span>
          <span class="svc-sub">Thin your deck · <span class="svc-price">${removePrice} U</span></span>
        </button>
        <button class="big-btn" id="btn-leave">Leave Shop</button>
      </div>
    </div>`;
    const shelf = document.getElementById('shop-shelf');
    for (const offer of cards) {
      const el = cardElement(offer.card, {
        price: offer.price, cantAfford: run.gold < offer.price,
      });
      if (offer.sold) el.classList.add('sold');
      el.onclick = () => {
        if (offer.sold) return;
        if (run.gold < offer.price) { toast('Not enough U!'); return; }
        run.gold -= offer.price;
        offer.sold = true;
        run.deck.push(offer.card);
        sfx.coin();
        toast(`Bought ${cardView(offer.card).name}!`);
        render();
      };
      shelf.appendChild(el);
    }
    if (relicOffer) {
      const el = document.createElement('div');
      el.className = 'relic-offer';
      el.innerHTML = `
        <span class="relic-glyph">${relicIconSVG(relicOffer.relic.id, 'ico ico-big')}</span>
        <div class="relic-name">${relicOffer.relic.name}</div>
        <div class="relic-text">${relicOffer.relic.text}</div>
        <div class="card-price${run.gold < relicOffer.price ? ' cant' : ''}">
          <span class="coin-ico">U</span>${relicOffer.price}</div>`;
      if (relicOffer.sold) el.style.opacity = '0.35';
      el.onclick = () => {
        if (relicOffer.sold) return;
        if (run.gold < relicOffer.price) { toast('Not enough U!'); return; }
        run.gold -= relicOffer.price;
        relicOffer.sold = true;
        run.relics.push(relicOffer.relic.id);
        if (relicOffer.relic.id === 'vault-key') { run.gold += 60; run.totalEarned += 60; }
        sfx.power();
        toast(`${relicOffer.relic.name} equipped!`);
        render();
      };
      shelf.appendChild(el);
    }
    document.getElementById('btn-remove').onclick = () => {
      if (run.gold < removePrice) { toast('Not enough U!'); return; }
      showDeckPicker('Remove which card?', (card) => {
        run.gold -= removePrice;
        run.deck = run.deck.filter((x) => x.uid !== card.uid);
        removePrice += 25;
        sfx.click();
        toast(`${cardView(card).name} removed from your deck.`);
        render();
      }, render);
    };
    document.getElementById('btn-leave').onclick = () => { sfx.click(); finishNode(); };
  }
  render();
}

function showDeckPicker(title, onPick, onBack) {
  screen.innerHTML = `
  <div id="choice-wrap">
    <div class="screen-title">${title}</div>
    <div class="screen-sub">Your deck: ${run.deck.length} cards. Click one.</div>
    <div id="deck-grid"></div>
    <div id="choice-actions"><button class="ghost-btn" id="btn-back">Back</button></div>
  </div>`;
  const grid = document.getElementById('deck-grid');
  const sorted = [...run.deck].sort((a, b) => cardView(a).name.localeCompare(cardView(b).name));
  for (const card of sorted) {
    const el = cardElement(card);
    el.onclick = () => onPick(card);
    grid.appendChild(el);
  }
  document.getElementById('btn-back').onclick = onBack;
}

function showRest() {
  updateHud();
  const heal = Math.round(run.maxHp * 0.3);
  screen.innerHTML = `
  <div id="choice-wrap">
    <div class="screen-title">${iconSVG('rest','ico ico-title')} Rest Stop</div>
    <div class="screen-sub">A couch, a kettle, and nobody asking for revisions. Choose one.</div>
    <div id="choice-actions" style="margin-top:60px">
      <button class="service-btn" id="btn-heal">
        <span class="svc-title">${iconSVG('sofa','ico ico-btn')} Nap</span>
        <span class="svc-sub">Heal ${heal} HP</span>
      </button>
      <button class="service-btn" id="btn-upgrade">
        <span class="svc-title">${iconSVG('hammer','ico ico-btn')} Sharpen a Skill</span>
        <span class="svc-sub">Upgrade a card in your deck</span>
      </button>
    </div>
  </div>`;
  document.getElementById('btn-heal').onclick = () => {
    run.hp = Math.min(run.maxHp, run.hp + heal);
    sfx.heal();
    toast(`Rested. +${heal} HP.`);
    finishNode();
  };
  document.getElementById('btn-upgrade').onclick = () => {
    const upgradable = run.deck.filter((c) => !c.upgraded);
    if (!upgradable.length) { toast('Every card is already upgraded!'); return; }
    showDeckPicker('Upgrade which card?', (card) => {
      card.upgraded = true;
      sfx.power();
      toast(`${cardView(card).name} upgraded!`);
      finishNode();
    }, showRest);
  };
}

const EVENTS = [
  { icon: 'gift', title: 'Mystery Package', text: 'A courier left a parcel addressed to "whoever climbs highest". It rattles like coins. Or teeth.',
    options: [
      { label: 'Open it', apply: () => { const g = run.rng.int(40, 90); run.gold += g; run.totalEarned += g; return `Jackpot-ish: +${g} U inside!`; } },
      { label: 'Leave it', apply: () => 'You walk on. Somewhere, a courier shrugs.' },
    ] },
  { icon: 'wizard', title: 'The Old Hunter', text: 'A retired bounty hunter offers to teach you a trick — for a small fee, or a small favour.',
    options: [
      { label: 'Pay 50 U: learn a rare skill', apply: () => {
          if (run.gold < 50) return 'You cannot afford the lesson.';
          run.gold -= 50;
          const rare = draftChoices(run.rng, 6).find((c) => cardView(c).rarity === 'rare') || makeCard('jackpot');
          run.deck.push(rare);
          return `Learned ${cardView(rare).name}!`;
        } },
      { label: 'Share your lunch: heal 12', apply: () => { run.hp = Math.min(run.maxHp, run.hp + 12); return 'He shares stories. +12 HP.'; } },
    ] },
  { icon: 'dice', title: 'Coin-Flip Shrine', text: 'A shrine to the patron saint of side hustles. Offer U, flip the great coin.',
    options: [
      { label: 'Offer 40 U: double or nothing', apply: () => {
          if (run.gold < 40) return 'The shrine ignores empty pockets.';
          run.gold -= 40;
          if (run.rng.chance(0.55)) { run.gold += 80; run.totalEarned += 40; return 'Heads! +80 U rains down.'; }
          return 'Tails. The saint keeps your offering.';
        } },
      { label: 'Pray quietly: +1 max HP… +6 max HP', apply: () => { run.maxHp += 6; run.hp += 6; return 'You feel sturdier. +6 max HP.'; } },
    ] },
  { icon: 'book', title: 'Forgotten Library', text: 'Dusty ledgers of bounties past. One page is bookmarked with a golden pin.',
    options: [
      { label: 'Study: upgrade a random card', apply: () => {
          const pool = run.deck.filter((c) => !c.upgraded);
          if (!pool.length) return 'Nothing left to learn.';
          const card = run.rng.pick(pool);
          card.upgraded = true;
          return `${cardView(card).name} upgraded by candlelight.`;
        } },
      { label: 'Sell the ledgers: +55 U', apply: () => { run.gold += 55; run.totalEarned += 55; return 'A collector pays +55 U.'; } },
    ] },
];

function showEvent() {
  updateHud();
  const ev = run.rng.pick(EVENTS);
  screen.innerHTML = `
  <div id="choice-wrap">
    <div class="screen-title">${iconSVG('event','ico ico-title')} Mystery Slip</div>
    <div class="event-card">
      <span class="event-glyph">${iconSVG(ev.icon, 'ico ico-big')}</span>
      <h3>${ev.title}</h3>
      <p>${ev.text}</p>
      <div class="event-options"></div>
    </div>
  </div>`;
  const box = screen.querySelector('.event-options');
  for (const opt of ev.options) {
    const btn = document.createElement('button');
    btn.className = 'ghost-btn';
    btn.style.color = '#33261a';
    btn.style.background = 'rgba(255,255,255,.55)';
    btn.style.borderColor = '#b39b6d';
    btn.textContent = opt.label;
    btn.onclick = () => {
      const result = opt.apply();
      sfx.coin();
      updateHud();
      toast(result);
      setTimeout(finishNode, 650);
    };
    box.appendChild(btn);
  }
}

// ---------- payout ----------
function showPayout(won) {
  combat = null;
  updateHud();
  screen.innerHTML = payoutHTML(run, won);
  document.getElementById('btn-again').onclick = () => startRun(randomSeedText());
  document.getElementById('btn-title').onclick = showTitle;
}

// ---------- chrome: help, sound, keys ----------
document.getElementById('btn-help').onclick = () =>
  document.getElementById('help-modal').classList.remove('hidden');
document.getElementById('btn-help-close').onclick = () =>
  document.getElementById('help-modal').classList.add('hidden');
document.getElementById('btn-sound').onclick = (e) => {
  setMuted(!isMuted());
  e.currentTarget.classList.toggle('off', isMuted());
  if (!isMuted()) sfx.click();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'm' || e.key === 'M') document.getElementById('btn-sound').click();
  if (!combat || busy) return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onEndTurn(); }
  const n = Number(e.key);
  if (n >= 1 && n <= combat.hand.length) {
    const card = combat.hand[n - 1];
    const el = screen.querySelector(`#hand .card[data-uid="${card.uid}"]`);
    onCardClick(card.uid, el);
  }
});

// ---------- screenshot staging (?shot=cover|map|combat|shop|boss|payout) ----------
function stageShot(kind) {
  const seed = params.get('seed') || 'meka-kun-20261213';
  if (kind === 'cover') { showTitle(); return; }
  run = newRun(seed);
  paintBackdrop(document.getElementById('backdrop'), hashSeed(seed) % 997);
  // a mid-run hunter: some relics, a grown deck, earned U
  run.relics = ['golden-pin', 'lucky-coin', 'thermos'];
  run.deck.push(makeCard('brainstorm'), makeCard('escrow'), makeCard('maze-run'),
    makeCard('jackpot'), makeCard('midnight-rush', true), makeCard('second-wind'));
  run.deck.push(makeCard('crunch'), makeCard('solana-hunter'));
  run.gold = 236; run.totalEarned = 412; run.hp = 58;
  run.bountiesCleared = 6; run.elitesCleared = 1;

  if (kind === 'map') {
    // walk a plausible path to floor 6 for the shot
    let node = run.floors[0][0];
    run.doneUids.add(node.uid);
    for (let f = 1; f < 5; f++) {
      node = nodeByUid(run.floors, node.next[0]);
      run.doneUids.add(node.uid);
    }
    run.currentUid = node.uid;
    run.floor = node.floor; run.highestFloor = node.floor;
    showMap();
  } else if (kind === 'combat' || kind === 'boss') {
    run.floor = kind === 'boss' ? 12 : 6;
    run.highestFloor = run.floor;
    startCombat(kind === 'boss' ? 'boss' : 'bounty');
    // stage a lively mid-fight: statuses on, block up, a card selected
    combat.playerBlock = 9;
    combat.inspiration = 2;
    combat.focus = 1;
    combat.enemies[0].anxiety = 4;
    if (combat.enemies[1]) combat.enemies[1].weak = 1;
    combat.energy = 2;
    renderCombat();
  } else if (kind === 'shop') {
    run.floor = 7; run.highestFloor = 7;
    showShop();
  } else if (kind === 'payout') {
    run.floor = 12; run.highestFloor = 12;
    run.bountiesCleared = 11; run.elitesCleared = 2;
    run.totalEarned = 1086; run.elapsedSec = 847;
    showPayout(true);
  }
}

paintBackdrop(document.getElementById('backdrop'), 42);
if (shotMode) stageShot(shotMode);
else showTitle();
