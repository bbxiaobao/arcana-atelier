// Warm procedural parlor foley via Web Audio API + subtle mobile haptics — zero external audio files.

let audioCtx = null;
let masterBus = null;
let unlockBound = false;

function jitter(base, pct = 0.025) {
  return base * (1 + (Math.random() * 2 - 1) * pct);
}

function ensureBus() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.14;

    masterBus = audioCtx.createGain();
    masterBus.gain.value = 0.9;
    masterBus.connect(compressor);
    compressor.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (!unlockBound) {
    unlockBound = true;
    const unlock = () => {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('touchstart', unlock, { passive: true, once: true });
  }
  return { ctx: audioCtx, out: masterBus };
}

export function haptic(pattern = 10) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Gracefully ignore restricted vibration APIs
  }
}

function triggerNoiseBurst(bus, { duration = 0.09, freq = 1850, q = 0.9, peak = 0.075, delay = 0 } = {}) {
  const { ctx, out } = bus;
  const start = ctx.currentTime + delay;
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    const env = Math.sin((i / data.length) * Math.PI);
    data[i] = (Math.random() * 2 - 1) * env * 0.34;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = jitter(freq, 0.08);
  filter.Q.value = q;

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(out);
  noise.start(start);
  noise.stop(start + duration + 0.02);
}

export function playPaperRustle(enabled = true) {
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  triggerNoiseBurst(bus, { duration: 0.09, freq: 1850, q: 0.85, peak: 0.085 });
}

export function playCardSlide(enabled = true) {
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  triggerNoiseBurst(bus, { duration: 0.13, freq: 1250, q: 1.15, peak: 0.07 });
  haptic(8);
}

export function playShuffle(enabled = true) {
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  [0, 0.065, 0.125, 0.19].forEach((delay, idx) => {
    triggerNoiseBurst(bus, {
      duration: 0.075,
      freq: 1550 + idx * 180,
      q: 1.0,
      peak: 0.06,
      delay,
    });
  });
  haptic([10, 28, 10]);
}

export function playFlip(enabled = true, { isMajor = false, isReversed = false } = {}) {
  haptic(isMajor ? [12, 24, 16] : 10);
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  triggerNoiseBurst(bus, { duration: 0.095, freq: isReversed ? 1320 : 1950, q: 0.9, peak: 0.075 });
  if (isMajor) {
    playChime(true, isReversed ? 'majorReversed' : 'major');
  } else if (isReversed) {
    playChime(true, 'reversed');
  }
}

let activeTimbre = 'brass';

export function setChimeTimbre(timbre = 'brass') {
  activeTimbre = timbre;
}

export function playChime(enabled = true, variant = 'soft') {
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  const { ctx, out } = bus;

  const now = ctx.currentTime;
  const noteSets = {
    major: [392.0, 587.33, 783.99],
    majorReversed: [349.23, 440.0, 587.33],
    reversed: [329.63, 392.0],
    match: [440.0, 554.37, 659.25],
    partial: [392.0, 493.88],
    other: [329.63, 392.0],
    complete: [329.63, 440.0, 523.25, 659.25],
    soft: [523.25, 659.25],
  };
  const notes = noteSets[variant] || noteSets.soft;
  const peak = variant === 'complete' ? 0.055 : variant === 'major' ? 0.045 : 0.036;
  const wave = activeTimbre === 'harp' ? 'triangle' : 'sine';
  const pitchMult = activeTimbre === 'crystal' ? 1.5 : 1;
  const tail = activeTimbre === 'harp' ? 0.62 : activeTimbre === 'crystal' ? 1.25 : 0.92;
  const spacing = activeTimbre === 'harp' ? 0.055 : 0.075;

  notes.forEach((freq, idx) => {
    const start = now + idx * spacing;
    const osc = ctx.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(jitter(freq * pitchMult, 0.008), start);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(activeTimbre === 'crystal' ? peak * 0.72 : peak, start + (activeTimbre === 'harp' ? 0.008 : 0.018));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + tail);

    osc.connect(gain);
    gain.connect(out);
    osc.start(start);
    osc.stop(start + tail + 0.06);
  });
}

export function playSealStamp(enabled = true) {
  haptic([18, 22, 12]);
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  const { ctx, out } = bus;
  const now = ctx.currentTime;

  const thump = ctx.createOscillator();
  thump.type = 'sine';
  thump.frequency.setValueAtTime(145, now);
  thump.frequency.exponentialRampToValueAtTime(62, now + 0.13);

  const thumpGain = ctx.createGain();
  thumpGain.gain.setValueAtTime(0.0001, now);
  thumpGain.gain.linearRampToValueAtTime(0.11, now + 0.01);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

  thump.connect(thumpGain);
  thumpGain.connect(out);
  thump.start(now);
  thump.stop(now + 0.18);

  playChime(true, 'complete');
}

export function playQuillTick(enabled = true) {
  if (!enabled) return;
  const bus = ensureBus();
  if (!bus) return;
  const { ctx, out } = bus;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(jitter(740, 0.06), now);
  osc.frequency.exponentialRampToValueAtTime(jitter(410, 0.05), now + 0.045);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.038, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);

  osc.connect(gain);
  gain.connect(out);
  osc.start(now);
  osc.stop(now + 0.06);
}
