// WebAudio synth SFX: no audio files, everything is oscillators and noise.
let ctx = null;
let muted = false;

function ensureCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, dur, { type = 'sine', gain = 0.16, slide = 0, delay = 0 } = {}) {
  if (muted || !ensureCtx()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}

function noise(dur, { gain = 0.12, delay = 0, freq = 1800 } = {}) {
  if (muted || !ensureCtx()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start(t0);
}

export const sfx = {
  click() { tone(660, 0.07, { type: 'triangle', gain: 0.1 }); },
  cardPlay() { noise(0.14, { freq: 2600, gain: 0.1 }); tone(880, 0.1, { type: 'triangle', gain: 0.07, slide: 240 }); },
  slash() { noise(0.16, { freq: 3400, gain: 0.16 }); },
  hit() { tone(160, 0.16, { type: 'square', gain: 0.12, slide: -80 }); noise(0.1, { freq: 700, gain: 0.1 }); },
  block() { tone(420, 0.14, { type: 'triangle', gain: 0.14 }); tone(630, 0.18, { type: 'triangle', gain: 0.1, delay: 0.05 }); },
  hurt() { tone(220, 0.22, { type: 'sawtooth', gain: 0.11, slide: -110 }); },
  coin() { tone(1320, 0.09, { type: 'square', gain: 0.06 }); tone(1760, 0.16, { type: 'square', gain: 0.06, delay: 0.07 }); },
  heal() { [523, 659, 784].forEach((f, i) => tone(f, 0.22, { type: 'sine', gain: 0.1, delay: i * 0.09 })); },
  power() { tone(392, 0.3, { type: 'triangle', gain: 0.12, slide: 392 }); },
  draw() { noise(0.09, { freq: 2000, gain: 0.06 }); },
  victory() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, { type: 'triangle', gain: 0.13, delay: i * 0.13 })); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, { type: 'triangle', gain: 0.12, delay: i * 0.18 })); },
  boss() { tone(98, 0.7, { type: 'sawtooth', gain: 0.14 }); tone(147, 0.7, { type: 'sawtooth', gain: 0.1, delay: 0.12 }); },
};
