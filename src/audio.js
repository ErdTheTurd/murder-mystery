let ctx;
let muted = false;
let last = '';

function context() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function unlockAudio() {
  try {
    context();
  } catch {
    /* ignore until a gesture exists */
  }
}

export function setMuted(value) {
  muted = value;
}

function envGain(at, attack, hold, release, peak) {
  const audio = context();
  const gain = audio.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
  gain.connect(audio.destination);
  return gain;
}

function tone(freq, dur, type, peak) {
  if (muted || !ctx) return;
  const audio = ctx;
  const at = audio.currentTime;
  const osc = audio.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  const gain = envGain(at, 0.01, dur * 0.35, dur * 0.65, peak);
  osc.connect(gain);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

function noise(dur, peak, from, to) {
  if (muted || !ctx) return;
  const audio = ctx;
  const at = audio.currentTime;
  const length = Math.floor(audio.sampleRate * dur);
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  const src = audio.createBufferSource();
  src.buffer = buffer;
  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(to, at + dur);
  filter.Q.value = 0.7;
  const gain = envGain(at, 0.005, dur * 0.2, dur * 0.7, peak);
  src.connect(filter);
  filter.connect(gain);
  src.start(at);
}

export const audio = {
  tap() {
    tone(520, 0.05, 'triangle', 0.04);
  },
  page() {
    noise(0.18, 0.05, 900, 400);
  },
  pocket() {
    tone(180, 0.09, 'sine', 0.06);
    noise(0.08, 0.04, 300, 180);
  },
  reveal() {
    noise(0.22, 0.07, 500, 140);
    tone(140, 0.18, 'sine', 0.07);
  },
  stamp() {
    tone(90, 0.14, 'square', 0.05);
    noise(0.06, 0.06, 200, 120);
  },
  hit() {
    tone(110, 0.2, 'sine', 0.08);
    noise(0.16, 0.06, 240, 90);
  },
  foot() {
    noise(0.07, 0.04, 180, 90);
  },
  static() {
    noise(0.35, 0.05, 1800, 700);
  },
  metal() {
    tone(220, 0.08, 'square', 0.03);
    tone(140, 0.12, 'triangle', 0.04);
  },
  win() {
    const notes = [220, 262, 330, 220];
    notes.forEach((freq, i) => {
      setTimeout(() => tone(freq, 0.22, 'triangle', 0.05), i * 160);
    });
  },
  lose() {
    [196, 174, 146, 130].forEach((freq, i) => {
      setTimeout(() => tone(freq, 0.28, 'sine', 0.05), i * 180);
    });
  },
  scratch() {
    noise(0.12, 0.04, 1400, 600);
  },
};

export function playOnce(name) {
  if (last === name) return;
  last = name;
  audio[name]?.();
  setTimeout(() => {
    if (last === name) last = '';
  }, 80);
}
