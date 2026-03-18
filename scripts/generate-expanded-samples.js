#!/usr/bin/env node
// Expanded Sample Library Generator
// Creates 150+ samples across many categories

import { promises as fs } from 'fs';
import { createWriteStream, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SAMPLES_DIR = join(__dirname, '../samples');

const SR = 44100;

// Categories to generate
const CATEGORIES = {
  kicks: 20,      // Deep, punchy, sub, tight, click, round, acid, rolling, etc.
  snares: 20,     // 909, 808, rim, brush, gated, tight, deep, rolling, etc.
  hihats: 15,     // Closed, open, pedal, tight, loose
  toms: 12,       // High, mid, low, floor
  crashes: 10,    // Bright, dark, long, short
  rides: 8,       // Bell, bow, crash
  percussion: 25, // Shakers, tambourines, congas, bongos, ethnic, industrial
  claps: 8,       // Tight, reverb, layered
  snaps: 6,       // Finger snaps
  bass: 15,       // Sub, reese, acid, rolling, wobble, fm
  stabs: 15,      // Synth stabs, chords
  fx: 20,         // Risers, impacts, sweeps, falls, sub drops
  textures: 15,   // Vinyl, tape, vinyl loops, ambience
  vocals: 10,     // Chops, breaths, chants
};

// Seeded random for deterministic output
let seed = 12345;
function random() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483647;
}

function setSeed(s) {
  seed = s;
}

// White noise
function noise() {
  return random() * 2 - 1;
}

// Pink noise approximation
function pinkNoise() {
  let sum = 0;
  for (let i = 0; i < 4; i++) {
    sum += noise() * 0.25;
  }
  return sum * 0.5;
}

// Write Float32Array to WAV
async function writeWAV(samples, dir, filename) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  const filepath = join(dir, filename);
  const n = samples.length;

  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + n * 2, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SR, 24);
  header.writeUInt32LE(SR * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(n * 2, 40);

  const data = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const val = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(val * 32767, i * 2);
  }

  const fd = await fs.open(filepath, 'w');
  await fd.write(header);
  await fd.write(data);
  await fd.close();
}

// === KICK GENERATORS ===
function generateKick(variant) {
  const duration = 0.6;
  const n = duration * SR;
  const samples = new Float32Array(n);

  let baseFreq = 50;
  let endFreq = 40;
  let decay = 8;
  let click = 0.3;
  let drive = 0;

  switch (variant) {
    case 0: // Deep sub
      baseFreq = 45; endFreq = 35; decay = 6;
      break;
    case 1: // Punchy
      baseFreq = 60; endFreq = 45; decay = 12;
      break;
    case 2: // Tight
      baseFreq = 65; endFreq = 50; decay = 20;
      break;
    case 3: // Clicky
      baseFreq = 55; endFreq = 40; decay = 10; click = 0.5;
      break;
    case 4: // Round
      baseFreq = 50; endFreq = 38; decay = 7;
      break;
    case 5: // Acid
      baseFreq = 52; endFreq = 42; decay = 15; drive = 0.3;
      break;
    case 6: // Rolling
      baseFreq = 48; endFreq = 40; decay = 5;
      break;
    case 7: // 808 style
      baseFreq = 40; endFreq = 30; decay = 4;
      break;
    case 8: // Hard
      baseFreq = 70; endFreq = 45; decay = 18; click = 0.6;
      break;
    case 9: // Soft
      baseFreq = 55; endFreq = 42; decay = 8; click = 0.1;
      break;
    case 10: // Long sub
      baseFreq = 42; endFreq = 35; decay = 3;
      break;
    case 11: // Short punch
      baseFreq = 68; endFreq = 48; decay = 25;
      break;
    case 12: // Bouncy
      baseFreq = 58; endFreq = 43; decay = 9;
      break;
    case 13: // Dark
      baseFreq = 48; endFreq = 38; decay = 6; drive = 0.2;
      break;
    case 14: // Bright
      baseFreq = 62; endFreq = 48; decay = 14; click = 0.4;
      break;
    case 15: // Fat
      baseFreq = 52; endFreq = 40; decay = 7;
      break;
    case 16: // Thin
      baseFreq = 72; endFreq = 55; decay = 22;
      break;
    case 17: // Saturated
      baseFreq = 55; endFreq = 42; decay = 11; drive = 0.5;
      break;
    case 18: // Clean
      baseFreq = 56; endFreq = 44; decay = 12; click = 0.2;
      break;
    case 19: // Vintage
      baseFreq = 50; endFreq = 40; decay = 8; drive = 0.15;
      break;
  }

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = baseFreq + (endFreq - baseFreq) * (1 - Math.exp(-decay * t));
    let amp = Math.exp(-decay * t * 0.5);

    // Add harmonics
    let sample = Math.sin(2 * Math.PI * freq * t);
    sample += Math.sin(2 * Math.PI * freq * 2 * t) * 0.3;
    sample += Math.sin(2 * Math.PI * freq * 3 * t) * 0.1;

    // Add click
    if (t < 0.005) {
      sample += (random() * 2 - 1) * click * (1 - t / 0.005);
    }

    // Apply drive/saturation
    if (drive > 0) {
      sample = Math.tanh(sample * (1 + drive)) / (1 + drive * 0.5);
    }

    samples[i] = sample * amp * 0.9;
  }

  return samples;
}

// === SNARE GENERATORS ===
function generateSnare(variant) {
  const duration = 0.4;
  const n = duration * SR;
  const samples = new Float32Array(n);

  let tone = 180;
  let noiseAmount = 0.5;
  let noiseDecay = 10;
  let toneDecay = 15;
  let reverb = 0;

  switch (variant) {
    case 0: // Classic 909
      tone = 200; noiseAmount = 0.6; noiseDecay = 12;
      break;
    case 1: // 808
      tone = 160; noiseAmount = 0.4; noiseDecay = 8;
      break;
    case 2: // Rim
      tone = 800; noiseAmount = 0.2; noiseDecay = 20;
      break;
    case 3: // Brush
      tone = 200; noiseAmount = 0.9; noiseDecay = 6;
      break;
    case 4: // Gated
      tone = 190; noiseAmount = 0.7; noiseDecay = 25; reverb = 0.3;
      break;
    case 5: // Tight
      tone = 220; noiseAmount = 0.5; noiseDecay = 18;
      break;
    case 6: // Deep
      tone = 150; noiseAmount = 0.55; noiseDecay = 10;
      break;
    case 7: // Bright
      tone = 280; noiseAmount = 0.65; noiseDecay = 15;
      break;
    case 8: // Rolling
      tone = 175; noiseAmount = 0.45; noiseDecay = 7;
      break;
    case 9: // Acid
      tone = 210; noiseAmount = 0.7; noiseDecay = 20;
      break;
    case 10: // Dry
      tone = 200; noiseAmount = 0.3; noiseDecay = 30;
      break;
    case 11: // Wet
      tone = 180; noiseAmount = 0.75; noiseDecay = 8; reverb = 0.4;
      break;
    case 12: // Snap
      tone = 300; noiseAmount = 0.4; noiseDecay = 35;
      break;
    case 13: // Thick
      tone = 170; noiseAmount = 0.6; noiseDecay = 11;
      break;
    case 14: // Thin
      tone = 250; noiseAmount = 0.5; noiseDecay = 22;
      break;
    case 15: // Ringy
      tone = 240; noiseAmount = 0.55; noiseDecay = 14;
      break;
    case 16: // Muffled
      tone = 140; noiseAmount = 0.45; noiseDecay = 9;
      break;
    case 17: // Sharp
      tone = 320; noiseAmount = 0.6; noiseDecay = 28;
      break;
    case 18: // Vintage
      tone = 185; noiseAmount = 0.5; noiseDecay = 12; reverb = 0.1;
      break;
    case 19: // Modern
      tone = 210; noiseAmount = 0.55; noiseDecay = 16;
      break;
  }

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const toneSig = Math.sin(2 * Math.PI * tone * t) * Math.exp(-toneDecay * t);
    const noiseSig = pinkNoise() * Math.exp(-noiseDecay * t) * noiseAmount;

    let sample = toneSig * 0.5 + noiseSig;

    // Add gated reverb simulation
    if (reverb > 0 && t > 0.05) {
      sample += noise() * Math.exp(-8 * t) * reverb * 0.3;
    }

    samples[i] = sample * 0.8;
  }

  return samples;
}

// === HIHAT GENERATORS ===
function generateHihat(variant) {
  const duration = 0.3;
  const n = duration * SR;
  const samples = new Float32Array(n);

  let open = false;
  let metallic = [8000, 10000, 12000];
  let decay = 40;
  let body = 0.3;

  switch (variant) {
    case 0: // Closed tight
      open = false; decay = 60; metallic = [9000, 11000];
      break;
    case 1: // Closed loose
      open = false; decay = 25; metallic = [8000, 10500];
      break;
    case 2: // Closed crisp
      open = false; decay = 80; metallic = [10000, 12000, 14000];
      break;
    case 3: // Closed dark
      open = false; decay = 20; metallic = [6000, 8000];
      break;
    case 4: // Closed bright
      open = false; decay = 50; metallic = [11000, 13000, 15000];
      break;
    case 5: // Open short
      open = true; decay = 10; metallic = [8500, 10500];
      break;
    case 6: // Open long
      open = true; decay = 5; metallic = [8000, 10000];
      break;
    case 7: // Pedal
      open = false; decay = 15; metallic = [7500, 9500]; body = 0.5;
      break;
    case 8: // Shaker-like
      open = false; decay = 12; metallic = [4000, 6000, 8000];
      break;
    case 9: // Splashy
      open = true; decay = 8; metallic = [9000, 11000, 13000];
      break;
    case 10: // Thin
      open = false; decay = 45; metallic = [12000, 14000];
      break;
    case 11: // Thick
      open = false; decay = 18; metallic = [7000, 9000, 11000];
      break;
    case 12: // Buzz
      open = false; decay = 30; metallic = [6000, 8000, 10000, 12000];
      break;
    case 13: // Chip
      open = false; decay = 70; metallic = [15000, 17000];
      break;
    case 14: // Dark open
      open = true; decay = 6; metallic = [6000, 7500];
      break;
  }

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;

    for (const f of metallic) {
      sample += Math.sin(2 * Math.PI * f * t) * (0.4 / metallic.length);
    }

    // Add body
    if (body > 0) {
      sample += Math.sin(2 * Math.PI * 400 * t) * Math.exp(-20 * t) * body;
    }

    samples[i] = sample * Math.exp(-decay * t) * 0.7;
  }

  return samples;
}

// === TOM GENERATORS ===
function generateTom(variant) {
  const duration = 0.5;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const freqs = [200, 150, 100, 70, 55, 45, 120, 85, 65, 130, 95, 75];
  const baseFreq = freqs[variant % freqs.length];
  const decay = 8 + (variant % 5);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const pitchDrop = baseFreq * 0.3 * (1 - Math.exp(-10 * t));
    const freq = baseFreq - pitchDrop;
    const amp = Math.exp(-decay * t);

    let sample = Math.sin(2 * Math.PI * freq * t);
    sample += Math.sin(2 * Math.PI * freq * 2 * t) * 0.3;
    sample += Math.sin(2 * Math.PI * freq * 3 * t) * 0.1;

    samples[i] = sample * amp * 0.7;
  }

  return samples;
}

// === CRASH/RIDE GENERATORS ===
function generateCrash(variant) {
  const duration = 2.0;
  const n = duration * SR;
  const samples = new Float32Array(n);

  let freqs = [300, 400, 500, 600, 800, 1000];
  let decay = variant < 5 ? 3 : 6; // Longer or shorter

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;
    for (const f of freqs) {
      sample += Math.sin(2 * Math.PI * f * t + random() * 0.1) * 0.15;
    }
    samples[i] = sample * Math.exp(-decay * t) * pinkNoise() * 2;
  }

  return samples;
}

function generateRide(variant) {
  const duration = 1.0;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const freqs = variant < 4 ? [800, 1200, 1600] : [300, 400, 500]; // Bell vs bow
  const decay = 15;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;
    for (const f of freqs) {
      sample += Math.sin(2 * Math.PI * f * t) * 0.2;
    }
    samples[i] = sample * Math.exp(-decay * t) * 0.6;
  }

  return samples;
}

// === PERCUSSION GENERATORS ===
function generatePercussion(variant) {
  const duration = 0.4;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const types = [
    { f: 300, d: 15 }, // Conga high
    { f: 220, d: 12 }, // Conga mid
    { f: 150, d: 10 }, // Conga low
    { f: 800, d: 25 }, // Bongo
    { f: 600, d: 20 }, // Bongo low
    { f: 200, d: 8 },  // Tabla
    { f: 4000, d: 50 }, // Shaker
    { f: 3500, d: 40 }, // Tambourine
    { f: 2500, d: 30 }, // Cowbell-ish
    { f: 500, d: 18 },  // Woodblock
    { f: 180, d: 14 },  // Djembe
    { f: 120, d: 11 },  // Bass drum ethnic
    { f: 1000, d: 60 }, // Triangle
    { f: 450, d: 16 },  // Clave
    { f: 350, d: 13 },  // Guiro-ish
    { f: 700, d: 22 },  // Agogo
    { f: 550, d: 19 },  // Block
    { f: 280, d: 14 },  // Log drum
    { f: 160, d: 9 },   // Frame drum
    { f: 900, d: 45 },  // Sleigh bells
    { f: 2000, d: 55 }, // Finger cymbal
    { f: 380, d: 17 },  // Udu
    { f: 150, d: 8 },   // Surdo
    { f: 320, d: 15 },  // Timbales
    { f: 1800, d: 35 }, // Vibraslap-ish
  ];

  const type = types[variant % types.length];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = type.f * (1 - 0.1 * t);
    const amp = Math.exp(-type.d * t);

    let sample = Math.sin(2 * Math.PI * freq * t);
    if (variant >= 6 && variant <= 9) {
      sample += pinkNoise() * 0.3; // Add noise for shakers/tambourine
    }

    samples[i] = sample * amp * 0.7;
  }

  return samples;
}

// === CLAP/SNAP GENERATORS ===
function generateClap(variant) {
  const duration = 0.3;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const reverb = variant < 4 ? 0.2 : 0;
  const tightness = variant < 4 ? 0.8 : 0.4;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = noise() * Math.exp(-25 * t) * tightness;

    // Add reverb tail
    if (reverb > 0 && t > 0.02) {
      sample += noise() * Math.exp(-10 * t) * reverb;
    }

    samples[i] = sample * 0.7;
  }

  return samples;
}

function generateSnap(variant) {
  const duration = 0.15;
  const n = duration * SR;
  const samples = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const click = Math.sin(2 * Math.PI * 2000 * t) * Math.exp(-50 * t) * 0.5;
    const noise = (Math.random() - 0.5) * Math.exp(-30 * t) * 0.3;
    samples[i] = (click + noise) * 0.8;
  }

  return samples;
}

// === BASS GENERATORS ===
function generateBass(variant) {
  const duration = 0.8;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const freqs = [55, 65, 45, 75, 50, 60, 40, 70, 48, 58, 42, 52, 68, 38, 72];
  const baseFreq = freqs[variant % freqs.length];

  let fm = 0;
  let reese = false;
  let wobble = 0;

  if (variant === 1 || variant === 9) reese = true;
  if (variant === 2 || variant === 10) fm = 3;
  if (variant === 3 || variant === 11) wobble = 5;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let freq = baseFreq;

    if (reese) {
      freq += Math.sin(2 * Math.PI * 0.5 * t) * 2;
    }
    if (wobble > 0) {
      freq += Math.sin(2 * Math.PI * wobble * t) * 5;
    }

    let phase = 2 * Math.PI * freq * t;
    let sample = Math.sin(phase);

    if (fm > 0) {
      sample = Math.sin(phase + Math.sin(phase * 2) * fm);
    }

    // Add harmonics
    sample += Math.sin(phase * 2) * 0.3;
    sample += Math.sin(phase * 3) * 0.15;

    const amp = Math.exp(-4 * t) * 0.8;
    samples[i] = sample * amp;
  }

  return samples;
}

// === STAB GENERATORS ===
function generateStab(variant) {
  const duration = 0.5;
  const n = duration * SR;
  const samples = new Float32Array(n);

  const chords = [
    [261.63, 329.63, 392.00], // C major
    [220.00, 261.63, 329.63], // A minor
    [246.94, 311.13, 369.99], // B minor
    [196.00, 246.94, 293.66], // G minor
    [174.61, 220.00, 261.63], // F major
    [233.08, 293.66, 349.23], // Bb major
    [185.00, 220.00, 277.18], // F# dim
    [207.65, 261.63, 311.13], // Db major
    [246.94, 293.66, 369.99], // B major
    [130.81, 196.00, 261.63], // C root + 5
    [110.00, 164.81, 220.00], // A root + 5
    [146.83, 220.00, 293.66], // D sus
    [174.61, 233.08, 311.13], // F sus
    [196.00, 261.63, 329.63], // G add 9
    [233.08, 311.13, 392.00], // Bb maj7
  ];

  const freqs = chords[variant % chords.length];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;
    for (const f of freqs) {
      sample += Math.sin(2 * Math.PI * f * t) * 0.3;
    }
    samples[i] = sample * Math.exp(-8 * t) * 0.7;
  }

  return samples;
}

// === FX GENERATORS ===
function generateFX(variant) {
  const duration = variant < 10 ? 3.0 : 2.0; // Risers longer
  const n = duration * SR;
  const samples = new Float32Array(n);

  if (variant < 5) {
    // Risers
    const startFreq = 100 + variant * 50;
    const endFreq = 2000 + variant * 500;

    for (let i = 0; i < n; i++) {
      const t = i / n;
      const freq = startFreq + (endFreq - startFreq) * t * t;
      const amp = t * 0.7;
      samples[i] = Math.sin(2 * Math.PI * freq * i / SR) * amp;
    }
  } else if (variant < 10) {
    // Impacts
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const sub = Math.sin(2 * Math.PI * 60 * t) * Math.exp(-5 * t);
      const noise = pinkNoise() * Math.exp(-8 * t) * 0.5;
      samples[i] = (sub + noise) * 0.8;
    }
  } else if (variant < 15) {
    // Sweeps
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const freq = 200 + 2000 * Math.sin(t * Math.PI);
      samples[i] = Math.sin(2 * Math.PI * freq * t) * 0.3 * Math.exp(-2 * t);
    }
  } else {
    // Sub drops
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const freq = 100 * Math.exp(-3 * t);
      samples[i] = Math.sin(2 * Math.PI * freq * t) * Math.exp(-4 * t) * 0.9;
    }
  }

  return samples;
}

// === TEXTURE GENERATORS ===
function generateTexture(variant) {
  const duration = 4.0;
  const n = duration * SR;
  const samples = new Float32Array(n);

  switch (variant) {
    case 0: // Vinyl crackle
    case 1:
    case 2:
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        samples[i] = (
          Math.sin(2 * Math.PI * 8000 * t) * 0.02 +
          Math.sin(2 * Math.PI * 12000 * t) * 0.01
        ) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 50 * t));
      }
      break;
    case 3: // Tape hiss
    case 4:
      for (let i = 0; i < n; i++) {
        let sum = 0;
        for (let f = 100; f < 8000; f *= 1.5) {
          sum += Math.sin(2 * Math.PI * f * i / SR) * (1000 / f) * 0.01;
        }
        samples[i] = sum;
      }
      break;
    case 5: // Wind
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const gust = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.1 * t);
        let sum = 0;
        for (let f = 100; f < 3000; f *= 2) {
          sum += Math.sin(2 * Math.PI * f * t + Math.sin(2 * Math.PI * f * 0.1 * t)) * (100 / f);
        }
        samples[i] = sum * 0.02 * gust;
      }
      break;
    case 6: // Ocean
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const swell = Math.sin(t * Math.PI / 7) * 0.5 + 0.5;
        let sum = 0;
        for (let f = 200; f < 4000; f *= 1.8) {
          sum += Math.sin(2 * Math.PI * f * t) * (200 / f);
        }
        samples[i] = sum * 0.015 * swell * swell;
      }
      break;
    case 7: // Rain
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        let sum = 0;
        for (let f = 800; f < 12000; f += 400) {
          sum += Math.sin(2 * Math.PI * f * t) * (800 / f);
        }
        const intensityMod = 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.05 * t);
        samples[i] = sum * 0.008 * intensityMod;
      }
      break;
    case 8: // Industrial
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const beat = (i / (SR * 0.5)) | 0;
        const rhythm = beat % 4 < 2 ? 1 : 0.3;
        const metal = (
          Math.sin(2 * Math.PI * 200 * t) * 0.3 +
          Math.sin(2 * Math.PI * 450 * t) * 0.2
        ) * Math.exp(-t % 0.5 * 3);
        samples[i] = metal * rhythm * 0.4;
      }
      break;
    case 9: // Space drone
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        samples[i] = Math.sin(2 * Math.PI * 100 * t + Math.sin(2 * Math.PI * 0.5 * t)) * 0.1;
      }
      break;
    case 10: // Machine hum
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        samples[i] = (
          Math.sin(2 * Math.PI * 60 * t) * 0.5 +
          Math.sin(2 * Math.PI * 120 * t) * 0.25
        ) * 0.2;
      }
      break;
    case 11: // Radio static
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const dropout = Math.sin(t * 3) > 0.3 ? 1 : 0.1;
        samples[i] = noise() * 0.15 * dropout;
      }
      break;
    case 12: // Heartbeat
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const beat = (t % 1.2) < 0.3;
        samples[i] = beat ? Math.sin(2 * Math.PI * 40 * t) * Math.exp(-10 * (t % 1.2)) * 0.5 : 0;
      }
      break;
    case 13: // Sub rumble
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        samples[i] = Math.sin(2 * Math.PI * 30 * t + Math.sin(2 * Math.PI * 2 * t) * 10) * 0.3;
      }
      break;
    case 14: // Digital glitch
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const glitch = Math.random() < 0.001 ? random() * 0.5 : 0;
        samples[i] = glitch * Math.exp(-20 * (t % 0.1));
      }
      break;
  }

  return samples;
}

// === VOCAL CHOPS ===
function generateVocal(variant) {
  const duration = 0.5;
  const n = duration * SR;
  const samples = new Float32Array(n);

  // Simulate vocal formants
  const formants = [
    [800, 1200, 2500],
    [600, 1000, 2400],
    [400, 900, 2200],
    [500, 1400, 2600],
    [700, 1100, 2300],
  ];

  const f = formants[variant % formants.length];

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;
    for (const freq of f) {
      sample += Math.sin(2 * Math.PI * freq * t + random() * 0.1) * 0.2;
    }
    samples[i] = sample * Math.exp(-6 * t) * 0.5;
  }

  return samples;
}

// === MAIN ===
async function main() {
  console.log('🎛️  Expanded Sample Library Generator\n');
  console.log('Generating 150+ professional samples...\n');

  let total = 0;

  // Kicks (20)
  console.log('Generating kicks (20 variations)...');
  for (let i = 0; i < CATEGORIES.kicks; i++) {
    const samples = generateKick(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'kicks'), `kick_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Snares (20)
  console.log('Generating snares (20 variations)...');
  for (let i = 0; i < CATEGORIES.snares; i++) {
    const samples = generateSnare(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'snares'), `snare_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Hihats (15)
  console.log('Generating hihats (15 variations)...');
  for (let i = 0; i < CATEGORIES.hihats; i++) {
    const samples = generateHihat(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'hihats'), `hihat_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Toms (12)
  console.log('Generating toms (12 variations)...');
  for (let i = 0; i < CATEGORIES.toms; i++) {
    const samples = generateTom(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'toms'), `tom_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Crashes (10)
  console.log('Generating crashes (10 variations)...');
  for (let i = 0; i < CATEGORIES.crashes; i++) {
    const samples = generateCrash(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'crashes'), `crash_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Rides (8)
  console.log('Generating rides (8 variations)...');
  for (let i = 0; i < CATEGORIES.rides; i++) {
    const samples = generateRide(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'rides'), `ride_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Percussion (25)
  console.log('Generating percussion (25 variations)...');
  for (let i = 0; i < CATEGORIES.percussion; i++) {
    const samples = generatePercussion(i);
    const names = ['conga_high', 'conga_mid', 'conga_low', 'bongo_high', 'bongo_low',
                   'tabla', 'shaker', 'tambourine', 'cowbell', 'woodblock',
                   'djembe', 'bass_ethnic', 'triangle', 'clave', 'guiro',
                   'agogo', 'block', 'log_drum', 'frame_drum', 'sleigh_bells',
                   'finger_cymbal', 'udu', 'surdo', 'timbales', 'vibraslap'];
    await writeWAV(samples, join(SAMPLES_DIR, 'percussion'), `perc_${names[i] || String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Claps (8)
  console.log('Generating claps (8 variations)...');
  for (let i = 0; i < CATEGORIES.claps; i++) {
    const samples = generateClap(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'claps'), `clap_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Snaps (6)
  console.log('Generating snaps (6 variations)...');
  for (let i = 0; i < CATEGORIES.snaps; i++) {
    const samples = generateSnap(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'snaps'), `snap_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  // Bass (15)
  console.log('Generating bass hits (15 variations)...');
  for (let i = 0; i < CATEGORIES.bass; i++) {
    const samples = generateBass(i);
    const names = ['sub', 'reese', 'fm', 'wobble', 'acid', 'rolling', 'deep', 'tight',
                   'smooth', 'gritty', 'warm', 'cold', 'fat', 'thin', 'vintage'];
    await writeWAV(samples, join(SAMPLES_DIR, 'bass'), `bass_${names[i]}.wav`);
    total++;
  }

  // Stabs (15)
  console.log('Generating stabs (15 variations)...');
  for (let i = 0; i < CATEGORIES.stabs; i++) {
    const samples = generateStab(i);
    const names = ['c_major', 'a_minor', 'b_minor', 'g_minor', 'f_major', 'bb_major',
                   'f_sharp_dim', 'db_major', 'b_major', 'c_power', 'a_power', 'd_sus',
                   'f_sus', 'g_add9', 'bb_maj7'];
    await writeWAV(samples, join(SAMPLES_DIR, 'stabs'), `stab_${names[i]}.wav`);
    total++;
  }

  // FX (20)
  console.log('Generating FX (20 variations)...');
  for (let i = 0; i < CATEGORIES.fx; i++) {
    const samples = generateFX(i);
    let name;
    if (i < 5) name = `riser_${i + 1}`;
    else if (i < 10) name = `impact_${i - 4}`;
    else if (i < 15) name = `sweep_${i - 9}`;
    else name = `sub_drop_${i - 14}`;
    await writeWAV(samples, join(SAMPLES_DIR, 'fx'), `${name}.wav`);
    total++;
  }

  // Textures (15)
  console.log('Generating textures (15 variations)...');
  const textureNames = ['vinyl_1', 'vinyl_2', 'vinyl_3', 'tape_1', 'tape_2',
                        'wind', 'ocean', 'rain', 'industrial', 'space_drone',
                        'machine_hum', 'radio_static', 'heartbeat', 'sub_rumble', 'digital_glitch'];
  for (let i = 0; i < CATEGORIES.textures; i++) {
    const samples = generateTexture(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'textures'), `texture_${textureNames[i]}.wav`);
    total++;
  }

  // Vocals (10)
  console.log('Generating vocal chops (10 variations)...');
  for (let i = 0; i < CATEGORIES.vocals; i++) {
    const samples = generateVocal(i);
    await writeWAV(samples, join(SAMPLES_DIR, 'vocals'), `vocal_${String(i + 1).padStart(2, '0')}.wav`);
    total++;
  }

  console.log('\n' + '='.repeat(50));
  console.log(`✅ Generated ${total} samples successfully!`);
  console.log('='.repeat(50));
  console.log('\nCategories:');
  for (const [cat, count] of Object.entries(CATEGORIES)) {
    console.log(`  ${cat}: ${count} samples`);
  }
  console.log('\nNext steps:');
  console.log('  1. Copy to static/: cp -r samples/* static/samples/');
  console.log('  2. Update sample-config.js with new categories');
  console.log('  3. Deploy: wrangler deploy');
  console.log('');
}

main().catch(console.error);
