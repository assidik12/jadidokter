import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "..", "public", "audio");

const SAMPLE_RATE = 22050;

/**
 * Encodes a mono Float32Array (-1.0 to 1.0) into a 16-bit PCM RIFF/WAVE Buffer.
 */
function encodeWavMono16(samples, sampleRate = SAMPLE_RATE) {
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0, "ascii");
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8, "ascii");

  buffer.write("fmt ", 12, "ascii");
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); // Byte rate
  buffer.writeUInt16LE(2, 32); // Block align
  buffer.writeUInt16LE(16, 34); // Bits per sample

  buffer.write("data", 36, "ascii");
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
    buffer.writeInt16LE(int16, 44 + i * 2);
  }

  return buffer;
}

function createBuffer(durationSec) {
  return new Float32Array(Math.floor(durationSec * SAMPLE_RATE));
}

function envAttackDecay(t, start, attack, decay) {
  if (t < start) return 0;
  const local = t - start;
  const att = attack > 0 ? Math.min(1, local / attack) : 1;
  const dec = Math.exp(-local / decay);
  return att * dec;
}

/**
 * 1. Soft warm harmonic UI pluck/click (660 Hz -> 880 Hz), ~0.14s.
 */
function synthUiSelectSoft() {
  const duration = 0.14;
  const buf = createBuffer(duration);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 660 + 220 * Math.min(1, t / 0.05);
    const env = envAttackDecay(t, 0, 0.006, 0.036);
    const tailFade = t > duration - 0.02 ? (duration - t) / 0.02 : 1;
    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.2;
    buf[i] = tone * env * tailFade * 0.55;
  }

  return buf;
}

/**
 * 2. Encouraging ascending bell arpeggio (C5 -> E5 -> G5), ~0.45s.
 */
function synthQuizCorrect() {
  const duration = 0.45;
  const buf = createBuffer(duration);
  const notes = [
    { freq: 523.25, start: 0.0 }, // C5
    { freq: 659.25, start: 0.09 }, // E5
    { freq: 783.99, start: 0.18 }, // G5
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (const n of notes) {
      if (t >= n.start) {
        const lt = t - n.start;
        const env = envAttackDecay(t, n.start, 0.008, 0.11);
        const wave =
          Math.sin(2 * Math.PI * n.freq * lt) * 0.75 +
          Math.sin(2 * Math.PI * n.freq * 2 * lt) * 0.18 +
          Math.sin(2 * Math.PI * n.freq * 3 * lt) * 0.07;
        sum += wave * env;
      }
    }
    const tailFade = t > duration - 0.04 ? (duration - t) / 0.04 : 1;
    buf[i] = sum * tailFade * 0.45;
  }

  return buf;
}

/**
 * 3. Gentle low descending two-tone cue (E3 -> C3) with sine/triangle blend, ~0.38s.
 */
function synthQuizWrong() {
  const duration = 0.38;
  const buf = createBuffer(duration);
  const notes = [
    { freq: 164.81, start: 0.0, decay: 0.09 }, // E3
    { freq: 130.81, start: 0.13, decay: 0.12 }, // C3
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (const n of notes) {
      if (t >= n.start) {
        const lt = t - n.start;
        const env = envAttackDecay(t, n.start, 0.01, n.decay);
        const phase = (n.freq * lt) % 1;
        const tri = 4 * Math.abs(phase - 0.5) - 1;
        const sine = Math.sin(2 * Math.PI * n.freq * lt);
        sum += (sine * 0.7 + tri * 0.3) * env;
      }
    }
    const tailFade = t > duration - 0.03 ? (duration - t) / 0.03 : 1;
    buf[i] = sum * tailFade * 0.5;
  }

  return buf;
}

/**
 * 4. Celebratory ascending major arpeggio (C5 -> E5 -> G5 -> C6) with shimmer, ~0.95s.
 */
function synthLevelUpChime() {
  const duration = 0.95;
  const buf = createBuffer(duration);
  const notes = [
    { freq: 523.25, start: 0.0, decay: 0.24 }, // C5
    { freq: 659.25, start: 0.1, decay: 0.25 }, // E5
    { freq: 783.99, start: 0.2, decay: 0.28 }, // G5
    { freq: 1046.5, start: 0.31, decay: 0.35 }, // C6
  ];

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;
    let sum = 0;
    for (const n of notes) {
      if (t >= n.start) {
        const lt = t - n.start;
        const env = envAttackDecay(t, n.start, 0.01, n.decay);
        const shimmer = 1 + 0.08 * Math.sin(2 * Math.PI * 6 * lt);
        const wave =
          Math.sin(2 * Math.PI * n.freq * lt) * 0.7 +
          Math.sin(2 * Math.PI * n.freq * 2 * lt) * 0.22 * shimmer +
          Math.sin(2 * Math.PI * n.freq * 3 * lt) * 0.08;
        sum += wave * env;
      }
    }
    const tailFade = t > duration - 0.08 ? (duration - t) / 0.08 : 1;
    buf[i] = sum * tailFade * 0.42;
  }

  return buf;
}

/**
 * 5. Physiological S1 ("lub", 60-82 Hz) + S2 ("dub", 80-105 Hz at +0.24s) ~0.88s seamless loop (~68 BPM).
 * Includes 2x/3x low-mid harmonics (~120-260 Hz) so laptop/phone speakers project clearly,
 * with soft-clipping normalization to ~0.95 peak.
 */
function synthHeartbeatLubDub() {
  const duration = 0.88;
  const buf = createBuffer(duration);

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;

    // S1 ("lub"): deeper, punchy thump with audible low-mid overtones
    let s1 = 0;
    if (t >= 0.03) {
      const lt = t - 0.03;
      const env1 = envAttackDecay(t, 0.03, 0.012, 0.056);
      const f1 = 82 - 22 * Math.min(1, lt / 0.12);
      s1 =
        (Math.sin(2 * Math.PI * f1 * lt) * 0.55 +
          Math.sin(2 * Math.PI * (f1 * 2) * lt) * 0.35 +
          Math.sin(2 * Math.PI * (f1 * 3) * lt) * 0.18) *
        env1;
    }

    // S2 ("dub"): slightly higher and crisper at +0.24s from S1
    let s2 = 0;
    const s2Start = 0.27;
    if (t >= s2Start) {
      const lt = t - s2Start;
      const env2 = envAttackDecay(t, s2Start, 0.009, 0.044);
      const f2 = 105 - 22 * Math.min(1, lt / 0.09);
      s2 =
        (Math.sin(2 * Math.PI * f2 * lt) * 0.5 +
          Math.sin(2 * Math.PI * (f2 * 2) * lt) * 0.36 +
          Math.sin(2 * Math.PI * (f2 * 2.6) * lt) * 0.2) *
        env2;
    }

    // Clean boundary fade to guarantee zero-crossing seamless loop
    let edge = 1;
    if (t < 0.015) edge = t / 0.015;
    else if (t > duration - 0.025) edge = (duration - t) / 0.025;

    // Soft-clip saturation & boost so peak sits cleanly near ~0.95
    const driven = (s1 * 1.45 + s2 * 1.25) * edge * 1.65;
    buf[i] = Math.tanh(driven) * 0.96;
  }

  return buf;
}

/**
 * 6. Gentle physiological breathing loop (inhale 0.0-1.6s, exhale 1.6-3.6s, quiet pause 3.6-4.0s).
 */
function synthLungBreathing() {
  const duration = 4.0;
  const buf = createBuffer(duration);

  // Deterministic PRNG for reproducible soft air noise
  let seed = 133742;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  // Multi-stage one-pole low-pass filter for warm bronchial airflow sound
  let lp1 = 0;
  let lp2 = 0;
  let lp3 = 0;

  for (let i = 0; i < buf.length; i++) {
    const t = i / SAMPLE_RATE;

    let envelope = 0;
    let cutoff = 0.04;
    if (t < 1.6) {
      // Smooth inhale swell
      const u = t / 1.6;
      envelope = Math.sin(u * Math.PI * 0.5) * Math.sin(u * Math.PI);
      cutoff = 0.03 + 0.045 * envelope;
    } else if (t < 3.6) {
      // Slightly deeper/warmer exhale release
      const u = (t - 1.6) / 2.0;
      envelope = Math.sin(u * Math.PI) * 0.85;
      cutoff = 0.022 + 0.03 * envelope;
    }

    const noise = nextRand();
    lp1 += cutoff * (noise - lp1);
    lp2 += cutoff * (lp1 - lp2);
    lp3 += (cutoff * 0.85) * (lp2 - lp3);

    // Subtle soft airy resonance
    const airTone = Math.sin(2 * Math.PI * 210 * t) * 0.015;

    let edge = 1;
    if (t < 0.05) edge = t / 0.05;
    else if (t > duration - 0.05) edge = (duration - t) / 0.05;

    buf[i] = (lp3 * 3.8 + airTone) * envelope * edge * 0.65;
  }

  return buf;
}

const TARGETS = [
  ["ui_select_soft.wav", synthUiSelectSoft],
  ["quiz_correct.wav", synthQuizCorrect],
  ["quiz_wrong.wav", synthQuizWrong],
  ["level_up_chime.wav", synthLevelUpChime],
  ["heartbeat_lub_dub.wav", synthHeartbeatLubDub],
  ["lung_breathing.wav", synthLungBreathing],
];

fs.mkdirSync(outDir, { recursive: true });

for (const [filename, synth] of TARGETS) {
  const samples = synth();
  const wav = encodeWavMono16(samples, SAMPLE_RATE);
  const outPath = path.join(outDir, filename);
  fs.writeFileSync(outPath, wav);
  console.log(`Generated ${filename} (${(wav.length / 1024).toFixed(1)} KB)`);
}
