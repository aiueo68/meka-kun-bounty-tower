// Rendering: painted backdrop (tower, moon, coin stars), card elements,
// and HTML builders for every screen. State lives in main.js.
import { cardView } from './cards.js';
import { NODE_KINDS, nodePosition } from './map.js';
import { intentOf } from './enemies.js';
import { relicById } from './relics.js';
import { portraitSVG } from './portraits.js';
import { cardArtSVG } from './cardart.js';
import { iconSVG, nodeIconSVG, relicIconSVG } from './icons.js';

export function paintBackdrop(canvas, seedNum = 7) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const sky = ctx.createLinearGradient(0, 0, W, H);
  sky.addColorStop(0, '#2a0a5e'); sky.addColorStop(0.45, '#5b1e7a');
  sky.addColorStop(0.78, '#93316e'); sky.addColorStop(1, '#c94f8e');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  // soft pink nebula blobs
  for (const [bx, by, br, col] of [[220, 130, 300, 'rgba(255,122,200,.20)'],
    [1060, 560, 340, 'rgba(183,140,255,.20)'], [640, 90, 260, 'rgba(255,179,226,.14)']]) {
    const g = ctx.createRadialGradient(bx, by, 10, bx, by, br);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(bx - br, by - br, br * 2, br * 2);
  }

  // sparkles + coin stars
  let s = seedNum * 2654435761 >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 170; i++) {
    const x = rand() * W, y = rand() * H * 0.8, r = rand() * 2 + 0.6;
    if (rand() < 0.4) {
      const R = r * 3.2;
      ctx.beginPath();
      ctx.moveTo(x, y - R); ctx.lineTo(x + r * 0.8, y - r * 0.8); ctx.lineTo(x + R, y);
      ctx.lineTo(x + r * 0.8, y + r * 0.8); ctx.lineTo(x, y + R); ctx.lineTo(x - r * 0.8, y + r * 0.8);
      ctx.lineTo(x - R, y); ctx.lineTo(x - r * 0.8, y - r * 0.8); ctx.closePath();
      ctx.fillStyle = rand() < 0.5 ? 'rgba(255,217,242,.9)' : 'rgba(255,233,138,.9)';
      ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
      ctx.fillStyle = rand() < 0.3 ? 'rgba(245,197,66,.9)' : 'rgba(255,244,255,.7)';
      ctx.fill();
    }
  }
  // moon coin
  const mx = 1095, my = 118;
  const glow = ctx.createRadialGradient(mx, my, 10, mx, my, 150);
  glow.addColorStop(0, 'rgba(245,197,66,.5)'); glow.addColorStop(1, 'rgba(245,197,66,0)');
  ctx.fillStyle = glow; ctx.fillRect(mx - 160, my - 160, 320, 320);
  ctx.beginPath(); ctx.arc(mx, my, 52, 0, 7);
  const moonGrad = ctx.createRadialGradient(mx - 16, my - 16, 8, mx, my, 56);
  moonGrad.addColorStop(0, '#fff3cf'); moonGrad.addColorStop(0.7, '#f5c542'); moonGrad.addColorStop(1, '#c98f1f');
  ctx.fillStyle = moonGrad; ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,190,.9)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(90,60,5,.85)'; ctx.font = '900 52px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('U', mx, my + 3);

  // distant rooftops
  ctx.fillStyle = 'rgba(42,10,74,.72)';
  for (let x = -20; x < W; x += 90) {
    const h = 90 + rand() * 130;
    ctx.fillRect(x, H - h, 78, h);
    ctx.beginPath(); ctx.moveTo(x - 6, H - h); ctx.lineTo(x + 39, H - h - 34); ctx.lineTo(x + 84, H - h); ctx.fill();
  }
  // lit windows
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = rand() < 0.75 ? 'rgba(255,209,102,.85)' : 'rgba(94,232,181,.8)';
    ctx.fillRect(rand() * W, H - 30 - rand() * 210, 5, 7);
  }

  // the Bounty Tower, center-left silhouette with glowing bounty windows
  const tx = 640, baseY = H + 6;
  const tiers = 7;
  for (let i = 0; i < tiers; i++) {
    const w = 330 - i * 36, h = 74, y = baseY - (i + 1) * h;
    const grad = ctx.createLinearGradient(tx - w / 2, y, tx + w / 2, y);
    grad.addColorStop(0, '#3b1470'); grad.addColorStop(0.5, '#6d28a8'); grad.addColorStop(1, '#3b1470');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(tx - w / 2, baseY - i * h); ctx.lineTo(tx - w / 2 + 14, y);
    ctx.lineTo(tx + w / 2 - 14, y); ctx.lineTo(tx + w / 2, baseY - i * h); ctx.fill();
    // roof lip
    ctx.fillStyle = '#2a0a5e';
    ctx.beginPath();
    ctx.moveTo(tx - w / 2 - 16, y + 4); ctx.lineTo(tx, y - 20); ctx.lineTo(tx + w / 2 + 16, y + 4);
    ctx.lineTo(tx + w / 2 + 4, y + 12); ctx.lineTo(tx - w / 2 - 4, y + 12); ctx.fill();
    // windows on this tier
    const cols = Math.max(2, 6 - i);
    for (let cIdx = 0; cIdx < cols; cIdx++) {
      const wx = tx - w / 2 + 34 + (cIdx * (w - 68)) / Math.max(1, cols - 1);
      const lit = rand() < 0.72;
      ctx.fillStyle = lit ? 'rgba(255,217,242,.95)' : 'rgba(122,60,160,.85)';
      ctx.beginPath();
      ctx.moveTo(wx - 8, y + 52); ctx.lineTo(wx - 8, y + 30);
      ctx.quadraticCurveTo(wx, y + 18, wx + 8, y + 30); ctx.lineTo(wx + 8, y + 52); ctx.fill();
    }
  }
  // spire + flag
  const topY = baseY - tiers * 74;
  ctx.fillStyle = '#2a0a5e';
  ctx.beginPath(); ctx.moveTo(tx - 30, topY); ctx.lineTo(tx, topY - 86); ctx.lineTo(tx + 30, topY); ctx.fill();
  ctx.strokeStyle = '#f5c542'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(tx, topY - 86); ctx.lineTo(tx, topY - 122); ctx.stroke();
  ctx.fillStyle = '#5ee8b5';
  ctx.beginPath(); ctx.moveTo(tx, topY - 122); ctx.lineTo(tx + 46, topY - 110); ctx.lineTo(tx, topY - 98); ctx.fill();
  ctx.fillStyle = '#0d3b28'; ctx.font = '900 15px sans-serif';
  ctx.fillText('U', tx + 17, topY - 109);
  // ground mist
  const mist = ctx.createLinearGradient(0, H - 130, 0, H);
  mist.addColorStop(0, 'rgba(255,122,200,0)'); mist.addColorStop(1, 'rgba(255,122,200,.18)');
  ctx.fillStyle = mist; ctx.fillRect(0, H - 130, W, 130);
}

export function cardElement(card, { price = null, cantAfford = false } = {}) {
  const v = cardView(card);
  const el = document.createElement('div');
  el.className = `card rarity-${v.rarity}${v.upgraded ? ' upgraded' : ''}`;
  el.dataset.uid = card.uid;
  const stars = v.rarity === 'rare' ? '★★★★★' : v.rarity === 'uncommon' ? '★★★' : '★★';
  el.innerHTML = `
    <div class="card-cost${v.cost === 0 ? ' zero' : ''}">${v.cost}</div>
    <div class="card-name">${v.name}</div>
    <div class="card-art">${cardArtSVG(v)}</div>
    <div class="card-type ${v.type}">${v.type} · ${v.rarity}</div>
    <div class="card-text">${v.text}</div>
    <div class="card-stars">${stars}</div>
    ${price !== null ? `<div class="card-price${cantAfford ? ' cant' : ''}"><span class="coin-ico">U</span>${price}</div>` : ''}`;
  return el;
}

export function statusChips({ anxiety = 0, inspiration = 0, focus = 0, weak = 0, block = 0 }) {
  const chips = [];
  if (block > 0) chips.push(`<span class="status-chip block-chip">${iconSVG('shield','ico ico-sm')} ${block}</span>`);
  if (anxiety > 0) chips.push(`<span class="status-chip anxiety">${iconSVG('anxiety','ico ico-sm')} Anxiety ${anxiety}</span>`);
  if (inspiration > 0) chips.push(`<span class="status-chip inspiration">${iconSVG('star','ico ico-sm')} +${inspiration}</span>`);
  if (focus > 0) chips.push(`<span class="status-chip focus">${iconSVG('target','ico ico-sm')} Focus ${focus}</span>`);
  if (weak > 0) chips.push(`<span class="status-chip weak">${iconSVG('weak','ico ico-sm')} Weak ${weak}</span>`);
  return chips.join('');
}

export function enemyElement(enemy, targetable) {
  const intent = intentOf(enemy);
  const el = document.createElement('div');
  el.className = `enemy${enemy.boss ? ' boss' : ''}${enemy.dead ? ' dead' : ''}${targetable ? ' targetable' : ''}`;
  el.dataset.uid = enemy.uid;
  const pct = Math.max(0, (enemy.hp / enemy.maxHp) * 100);
  el.innerHTML = `
    <div class="intent ${intent.kind}">${iconSVG(intent.kind === 'attack' ? 'sword' : intent.kind === 'block' ? 'shield' : intent.kind === 'buff' ? 'buff' : 'anxiety', 'ico ico-sm')} ${intent.label}</div>
    <span class="enemy-body">${portraitSVG(enemy.defId, enemy.uid)}</span>
    <div class="enemy-name">${enemy.name}</div>
    <div class="enemy-hpbar"><div class="enemy-hpfill" style="width:${pct}%"></div>
      <div class="enemy-hptext">${enemy.hp} / ${enemy.maxHp}</div></div>
    <div class="status-row">${statusChips(enemy)}</div>`;
  return el;
}

export function mapHTML(floors, currentUid, reachableUids, doneUids) {
  let lines = '';
  const pos = new Map();
  for (const row of floors) for (const n of row) pos.set(n.uid, nodePosition(n, row.length));
  for (const row of floors) for (const n of row) {
    for (const nextUid of n.next) {
      const a = pos.get(n.uid), b = pos.get(nextUid);
      const active = doneUids.has(n.uid) && (doneUids.has(nextUid) || nextUid === currentUid);
      const open = n.uid === currentUid && reachableUids.has(nextUid);
      lines += `<line x1="${a.x}%" y1="${a.y}%" x2="${b.x}%" y2="${b.y}%"
        stroke="${open ? '#5ee8b5' : active ? '#f5c542' : 'rgba(183,140,255,.4)'}"
        stroke-width="${open || active ? 4 : 2.5}" stroke-dasharray="${open ? 'none' : '7 7'}"
        stroke-linecap="round"/>`;
    }
  }
  let nodes = '';
  for (const row of floors) for (const n of row) {
    const p = pos.get(n.uid);
    const kind = NODE_KINDS[n.kind];
    const cls = ['map-node', n.kind === 'boss' ? 'boss' : '',
      doneUids.has(n.uid) ? 'done' : '', n.uid === currentUid ? 'current' : '',
      reachableUids.has(n.uid) ? 'reachable' : ''].join(' ');
    nodes += `<div class="${cls}" data-uid="${n.uid}" style="left:${p.x}%;top:${p.y}%"
      title="Floor ${n.floor} — ${kind.label}">${nodeIconSVG(n.kind)}
      <span class="node-label">${n.kind === 'boss' ? 'BOSS BOUNTY · 300 U' : kind.label}</span></div>`;
  }
  return `<svg id="map-svg">${lines}</svg>${nodes}`;
}

export function relicChip(relicId) {
  const r = relicById(relicId);
  return `<div class="relic-chip" title="${r.name} — ${r.text}">${relicIconSVG(r.id)}</div>`;
}

export function payoutHTML(run, won) {
  const mins = Math.floor(run.elapsedSec / 60), secs = run.elapsedSec % 60;
  const rows = [
    ['Bounties cleared', run.bountiesCleared],
    ['Elite bounties', run.elitesCleared],
    ['Highest floor', `${run.highestFloor} / 12`],
    ['Cards in deck', run.deck.length],
    ['Relics collected', run.relics.length],
    ['Time on the tower', `${mins}:${String(secs).padStart(2, '0')}`],
    ['Seed', run.seedText],
  ].map(([k, v]) => `<div class="payout-row"><span>${k}</span><b>${v}</b></div>`).join('');
  return `
  <div id="payout-wrap">
    <div>
      <div class="payout-slip">
        <div class="payout-stamp${won ? '' : ' dead'}">${won ? 'PAID OUT' : 'RUN ENDED'}</div>
        <div class="payout-head">
          <div class="payout-brand">MEKA.KUN · BOUNTY TOWER</div>
          <h2>${iconSVG(won ? 'trophy' : 'elite', 'ico ico-title')} ${won ? 'Jackpot Claimed!' : 'The Tower Keeps It'}</h2>
          <div class="payout-sub">${won
            ? 'The Final Bounty is yours. Every U, earned one slip at a time.'
            : 'Your deck scattered on the stairs. The bounties remain for the next hunter.'}</div>
        </div>
        <div class="payout-rows">${rows}</div>
        <div class="payout-total"><span>Total earned</span>
          <span class="total-u">${run.totalEarned} U</span></div>
        <div class="barcode"></div>
      </div>
      <div class="payout-actions">
        <button class="big-btn" id="btn-again">Climb Again</button>
        <button class="ghost-btn" id="btn-title">Title Screen</button>
      </div>
    </div>
  </div>`;
}
