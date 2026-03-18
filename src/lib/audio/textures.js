// === PSYBIENT V6 - THE DELAY BETWEEN WORLDS TEXTURES ===
// Noise and ambient texture layers for album production

import { SR } from './constants.js';

// Seeded random for deterministic output
let seed = 12345;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
}

function setSeed(s) {
  seed = s;
}

// Helper: Interpolated noise
function noise(t) {
  const i = Math.floor(t);
  const f = t - i;
  const v1 = rand();
  const v2 = rand();
  return v1 * (1 - f) + v2 * f;
}

// 21. Vinyl Crackle - surface noise with occasional pops/clicks
export function vinylCrackle(dur, intensity = 0.15, seedValue = 12345) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  setSeed(seedValue);

  // Continuous surface noise
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Low level noise texture using harmonics
    const surface = (
      Math.sin(2 * Math.PI * 8000 * t + Math.sin(2 * Math.PI * 200 * t)) * 0.02 +
      Math.sin(2 * Math.PI * 12000 * t + Math.sin(2 * Math.PI * 300 * t)) * 0.015
    );

    // Occasional pops based on probability
    let pop = 0;
    if (rand() < 0.0001 * intensity) {
      // Pop sound - sharp transient
      const popLen = Math.min(50, n - i);
      for (let p = 0; p < popLen; p++) {
        pop += Math.sin(2 * Math.PI * 3000 * p / SR) * Math.exp(-50 * p / SR) * 0.3;
      }
    }

    // Occasional clicks
    let click = 0;
    if (rand() < 0.0003 * intensity) {
      click = (rand() - 0.5) * 0.4;
    }

    out[i] = surface * intensity + pop + click * intensity;
  }

  return out;
}

// 22. Tape Hiss - band-limited noise for analog tape character
export function tapeHiss(dur, intensity = 0.08, seedValue = 23456) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  setSeed(seedValue);

  // Pink noise approximation (1/f rolloff) using harmonics
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sample = 0;

    // Sum of sines with decreasing amplitude for pink noise character
    for (let f = 100; f < 8000; f *= 1.5) {
      const phase = t * f + rand() * Math.PI * 2;
      sample += Math.sin(2 * Math.PI * phase) * (1000 / f);
    }

    out[i] = sample * 0.01 * intensity;
  }

  return out;
}

// 23. Radio Tuning - AM static with tuning sweep artifacts
export function radioTuning(dur, intensity = 0.2, seedValue = 34567) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  setSeed(seedValue);

  for (let i = 0; i < n; i++) {
    const t = i / SR;

    // AM radio frequency range simulation
    const carrier = Math.sin(2 * Math.PI * (800 + Math.sin(t * 0.5) * 400) * t);

    // Intermittent static bursts
    const staticBurst = Math.sin(t * 3) > 0.7 ? (
      Math.sin(2 * Math.PI * 2500 * t) * 0.3 +
      Math.sin(2 * Math.PI * 3500 * t) * 0.2
    ) : 0;

    // Tuning artifacts - periodic dropouts and warbles
    const tuning = Math.sin(t * 0.3) * 0.5 + 0.5;
    const dropout = tuning > 0.3 ? 1 : 0.1;

    // Whistle/interference
    const whistle = Math.sin(t * 5) > 0.8 ?
      Math.sin(2 * Math.PI * 1500 * t) * 0.15 : 0;

    out[i] = (carrier * 0.1 + staticBurst * 0.5 + whistle) * intensity * dropout;
  }

  return out;
}

// 24. Field Recordings - procedurally generated ambience
export function fieldRecording(type, dur, intensity = 0.5, seedValue = 45678) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  setSeed(seedValue);

  switch (type) {
    case 'wind':
      // Wind - filtered noise with slow modulation
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        const gust = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.1 * t);
        const turbulence = Math.sin(2 * Math.PI * 0.7 * t) * 0.3;

        // Simulate filtered wind using multiple sines
        let wind = 0;
        for (let f = 100; f < 2000; f *= 2) {
          wind += Math.sin(2 * Math.PI * f * t + Math.sin(2 * Math.PI * f * 0.1 * t)) *
                  (100 / f) * gust;
        }

        out[i] = wind * 0.02 * intensity * (0.6 + turbulence);
      }
      break;

    case 'ocean':
      // Ocean waves - periodic swells
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        // Wave cycle (every 6-8 seconds)
        const waveCycle = (t % 7) / 7;
        const swell = Math.sin(waveCycle * Math.PI * 2) * 0.5 + 0.5;

        // Rushing water sound
        let water = 0;
        for (let f = 200; f < 4000; f *= 1.8) {
          water += Math.sin(2 * Math.PI * f * t) * (200 / f);
        }

        out[i] = water * 0.015 * intensity * swell * swell;
      }
      break;

    case 'rain':
      // Rain - dense high-frequency texture
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        let rain = 0;

        // Many closely-spaced frequencies for rain texture
        for (let f = 800; f < 12000; f += 400) {
          rain += Math.sin(2 * Math.PI * f * t + rand() * 0.1) * (800 / f);
        }

        // Intensity modulation
        const intensityMod = 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.05 * t);
        out[i] = rain * 0.008 * intensity * intensityMod;
      }
      break;

    case 'harbor':
      // Harbor ambience - distant industrial/seaside sounds
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        let harbor = 0;

        // Distant low rumble
        harbor += Math.sin(2 * Math.PI * 60 * t) * 0.3;
        harbor += Math.sin(2 * Math.PI * 80 * t) * 0.2;

        // Occasional distant sounds (bells, fog horns)
        const fogHorn = (t % 30) < 3 ? Math.sin(2 * Math.PI * 75 * t) * 0.1 : 0;

        // Water lapping
        const water = Math.sin(2 * Math.PI * 400 * t) * 0.05 *
                      (0.5 + 0.5 * Math.sin(2 * Math.PI * 2 * t));

        // Distant mechanical rumble
        const mechanical = Math.sin(2 * Math.PI * 150 * t) * 0.03 *
                          Math.max(0, Math.sin(2 * Math.PI * 0.02 * t));

        out[i] = (harbor + fogHorn + water + mechanical) * intensity * 0.3;
      }
      break;

    default:
      // Generic ambient noise
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        out[i] = Math.sin(2 * Math.PI * 1000 * t + Math.sin(2 * Math.PI * 0.5 * t)) *
                 0.02 * intensity;
      }
  }

  return out;
}

// 25. Industrial Texture - mechanical rhythmic noise
export function industrialTexture(dur, intensity = 0.4, seedValue = 56789) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  setSeed(seedValue);

  const beatSamples = SR * 0.5; // 120 BPM equivalent

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const beat = (i / beatSamples) | 0;
    const beatPos = (i % beatSamples) / beatSamples;

    // Rhythmic mechanical grinding
    const rhythm = beat % 4 < 2 ? 1 : 0.3;

    // Metallic resonance
    const metal = (
      Math.sin(2 * Math.PI * 200 * t) * 0.3 +
      Math.sin(2 * Math.PI * 450 * t) * 0.2 +
      Math.sin(2 * Math.PI * 800 * t) * 0.1
    ) * Math.exp(-beatPos * 3);

    // Gear/cog sounds
    const gear = (beatPos < 0.1) ? (
      Math.sin(2 * Math.PI * 1200 * t) * 0.4 * Math.exp(-beatPos * 20)
    ) : 0;

    // Low rumble
    const rumble = Math.sin(2 * Math.PI * 50 * t) * 0.2 * rhythm;

    out[i] = (metal + gear + rumble) * intensity * 0.4;
  }

  return out;
}

// Master texture mixer - combine multiple textures
export function mixTextures(dur, config, seedValue = 99999) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  if (config.vinyl) {
    const vinyl = vinylCrackle(dur, config.vinyl, seedValue);
    for (let i = 0; i < n; i++) out[i] += vinyl[i];
  }

  if (config.tape) {
    const tape = tapeHiss(dur, config.tape, seedValue + 1);
    for (let i = 0; i < n; i++) out[i] += tape[i];
  }

  if (config.radio) {
    const radio = radioTuning(dur, config.radio, seedValue + 2);
    for (let i = 0; i < n; i++) out[i] += radio[i];
  }

  if (config.field) {
    const field = fieldRecording(config.fieldType || 'wind', dur, config.field, seedValue + 3);
    for (let i = 0; i < n; i++) out[i] += field[i];
  }

  if (config.industrial) {
    const industrial = industrialTexture(dur, config.industrial, seedValue + 4);
    for (let i = 0; i < n; i++) out[i] += industrial[i];
  }

  return out;
}
