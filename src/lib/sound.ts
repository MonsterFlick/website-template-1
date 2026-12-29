"use client";

const MUTED_KEY = "harbor:muted";

let ctx: AudioContext | null = null;
let unlocked = false;
let buffersLoaded = false;
let clickBuffer: AudioBuffer | null = null;
let switchBuffer: AudioBuffer | null = null;
let mutedCache: boolean | null = null;
const lastPlayed = new Map<string, number>();

function isBrowser() {
  return typeof window !== "undefined";
}

function loadMuted(): boolean {
  if (!isBrowser()) return false;
  if (mutedCache !== null) return mutedCache;
  try {
    mutedCache = window.localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    mutedCache = false;
  }
  return mutedCache;
}

function canPlay(channel: string, gapMs = 45): boolean {
  const now = performance.now();
  const prev = lastPlayed.get(channel) ?? -Infinity;
  if (now - prev < gapMs) return false;
  lastPlayed.set(channel, now);
  return true;
}

async function fetchBuffer(ac: AudioContext, url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.arrayBuffer();
    return await ac.decodeAudioData(data);
  } catch {
    return null;
  }
}

function preloadBuffers(ac: AudioContext) {
  if (buffersLoaded) return;
  buffersLoaded = true;
  void fetchBuffer(ac, "/click.mp3").then((buf) => {
    if (buf) clickBuffer = buf;
  });
  void fetchBuffer(ac, "/switch-on.mp3").then((buf) => {
    if (buf) switchBuffer = buf;
  });
}

function ensureContext(fromGesture: boolean): AudioContext | null {
  if (!isBrowser() || loadMuted()) return null;
  if (!fromGesture && !unlocked) return null;
  const AudioCtor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtor();
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") {
    if (!fromGesture) return null;
    void ctx.resume().then(() => {
      unlocked = true;
      if (ctx) preloadBuffers(ctx);
    });
  } else if (ctx.state === "running") {
    unlocked = true;
    preloadBuffers(ctx);
  }
  if (fromGesture && ctx) {
    unlocked = true;
    preloadBuffers(ctx);
  }
  return ctx;
}

function playBuffer(
  ac: AudioContext,
  buffer: AudioBuffer | null,
  gainValue: number,
  rate = 1,
): boolean {
  if (!buffer) return false;
  const src = ac.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = rate;
  const gain = ac.createGain();
  gain.gain.value = gainValue;
  src.connect(gain);
  gain.connect(ac.destination);
  src.start();
  return true;
}

function tone(
  ac: AudioContext,
  {
    type = "sine",
    freq,
    endFreq,
    duration = 0.045,
    gain = 0.05,
    delay = 0,
  }: {
    type?: OscillatorType;
    freq: number;
    endFreq?: number;
    duration?: number;
    gain?: number;
    delay?: number;
  },
) {
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFreq),
      start + duration,
    );
  }
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(
    gain,
    start + Math.min(0.006, duration * 0.2),
  );
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp);
  amp.connect(ac.destination);
  osc.start(start);
  osc.stop(start + duration + 0.01);
}

function noiseBurst(
  ac: AudioContext,
  {
    centerFreq = 1100,
    q = 1.4,
    duration = 0.06,
    gain = 0.05,
    delay = 0,
  }: {
    centerFreq?: number;
    q?: number;
    duration?: number;
    gain?: number;
    delay?: number;
  },
) {
  const length = Math.max(1, Math.floor(ac.sampleRate * duration));
  const buf = ac.createBuffer(1, length, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = centerFreq;
  filter.Q.value = q;
  const amp = ac.createGain();
  const start = ac.currentTime + delay;
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(ac.destination);
  src.start(start);
}

export const sound = {
  isMuted() {
    return loadMuted();
  },

  toggleMute() {
    const next = !loadMuted();
    mutedCache = next;
    if (isBrowser()) {
      try {
        window.localStorage.setItem(MUTED_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
    }
    if (!next) this.click();
    return next;
  },

  click() {
    const ac = ensureContext(true);
    if (!ac || !canPlay("click", 40)) return;
    if (!playBuffer(ac, clickBuffer, 0.14, 1)) {
      tone(ac, {
        type: "triangle",
        freq: 520,
        endFreq: 180,
        duration: 0.03,
        gain: 0.05,
      });
    }
  },

  switchTheme() {
    const ac = ensureContext(true);
    if (!ac || !canPlay("switch", 60)) return;
    if (!playBuffer(ac, switchBuffer, 0.18, 1)) {
      tone(ac, {
        type: "sine",
        freq: 440,
        endFreq: 660,
        duration: 0.045,
        gain: 0.05,
      });
    }
  },

  splash() {
    const ac = ensureContext(true);
    if (!ac || !canPlay("splash", 70)) return;
    const base = 480 + Math.random() * 140;
    tone(ac, {
      type: "sine",
      freq: base,
      endFreq: base * 1.65,
      duration: 0.075,
      gain: 0.05,
    });
    noiseBurst(ac, { centerFreq: 1900, q: 2.2, duration: 0.05, gain: 0.025 });
  },

  cast() {
    const ac = ensureContext(true);
    if (!ac || !canPlay("cast", 180)) return;
    noiseBurst(ac, { centerFreq: 950, q: 1.0, duration: 0.09, gain: 0.045 });
    tone(ac, {
      type: "sine",
      freq: 520,
      endFreq: 860,
      duration: 0.07,
      gain: 0.045,
      delay: 0.14,
    });
  },
};
