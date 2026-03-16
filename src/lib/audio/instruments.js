import { SR } from './constants.js';
import { sine, saw, sqr, tri, adsr, expDec, mix, scale, mulEnv } from './synthesis.js';
import { lp1, hp1, softClip } from './filters.js';

// === PSYBIENT V5 INSTRUMENTS ===

// Rate constants for arpeggiator
const RATE_EIGHTH = "8n";
const RATE_SIXTEENTH = "16n";

// Pattern constants for glitch percussion
const PATTERN_STUTTER = "stutter";
const PATTERN_RANDOM = "random";

export function synthReeseBass(freq, dur, detuneCents = 12) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Two detuned saw waves
  const detune1 = freq * 2 ** (detuneCents / 1200);
  const detune2 = freq * 2 ** (-detuneCents / 1200);

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Saw wave 1
    const saw1 = 2 * ((t * detune1) % 1) - 1;
    // Saw wave 2
    const saw2 = 2 * ((t * detune2) % 1) - 1;
    // Sub-oscillator (one octave down)
    const sub = Math.sin(2 * Math.PI * freq * 0.5 * t);

    out[i] = saw1 * 0.35 + saw2 * 0.35 + sub * 0.3;
  }

  // 24dB resonant filter simulation with envelope - update coeffs every 64 samples
  const filtered = new Float32Array(n);
  let y1 = 0, y2 = 0, y3 = 0, y4 = 0;
  const blockSize = 64;

  for (let block = 0; block < n; block += blockSize) {
    const t = block / SR;
    // Filter envelope - starts bright, decays
    const env = Math.exp(-3 * t);
    const cutoff = 150 + (2000 - 150) * env;
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = (1 / SR) / (rc + 1 / SR);

    const end = Math.min(block + blockSize, n);
    for (let i = block; i < end; i++) {
      // 4-pole cascade (24dB)
      y1 += a * (out[i] - y1);
      y2 += a * (y1 - y2);
      y3 += a * (y2 - y3);
      y4 += a * (y3 - y4);
      filtered[i] = y4;
    }
  }

  return mulEnv(scale(filtered, 0.8), adsr(n, 0.02, 0.3, 0.7, 0.4));
}

export function synthAcidLine(freq, dur, accent = false, slide = false) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Square wave with resonance
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const phase = (t * freq) % 1;
    // Square with slight tilt
    const sq = phase < 0.5 ? 0.7 : -0.7;
    out[i] = sq;
  }

  // Resonant lowpass filter (TB-303 style)
  const filtered = new Float32Array(n);
  let y = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Envelope decay for filter
    const decay = Math.exp(-8 * t);
    // Accent boost
    const accentBoost = accent ? 1.4 : 1.0;
    const cutoff = 400 + (3000 - 400) * decay * accentBoost;
    const resonance = 0.3 + (accent ? 0.2 : 0);

    const rc = 1 / (2 * Math.PI * cutoff);
    const a = (1 / SR) / (rc + 1 / SR);

    // Resonant filter simulation
    const input = out[i] - y * resonance;
    y += a * (input - y + y * resonance * 0.5);
    filtered[i] = y;
  }

  const env = accent
    ? adsr(n, 0.005, 0.1, 0.6, 0.15)
    : adsr(n, 0.01, 0.08, 0.5, 0.1);

  return mulEnv(scale(filtered, 0.5), env);
}

export function synthArpeggio(freqs, dur, rate = "8n") {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Step duration in samples
  const stepDur = rate === "16n" ? Math.floor(n / 16) : Math.floor(n / 8);
  const numSteps = Math.floor(n / stepDur);

  for (let step = 0; step < numSteps; step++) {
    const freq = freqs[step % freqs.length];
    const stepStart = step * stepDur;

    // Up/down pattern variation
    const noteIdx = step % (freqs.length * 2);
    const actualIdx = noteIdx < freqs.length ? noteIdx : freqs.length * 2 - 1 - noteIdx;
    const actualFreq = freqs[actualIdx % freqs.length];

    // Velocity variation (70-100%)
    const velocity = 0.7 + 0.3 * (step % 3) / 3;

    // Staccato envelope (30-50% of step)
    const envLen = Math.floor(stepDur * 0.4);

    for (let i = 0; i < envLen && stepStart + i < n; i++) {
      const t = i / SR;
      // Plucky FM-style tone
      const fm = Math.sin(2 * Math.PI * actualFreq * t + Math.sin(2 * Math.PI * actualFreq * 2 * t) * 0.5);
      const env = Math.exp(-15 * t) * velocity;
      out[stepStart + i] = fm * env * 0.4;
    }
  }

  return lp1(out, 4000);
}

export function synthGlitchPerc(dur, pattern = "random") {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Base percussion tones
  const baseFreqs = [200, 400, 600, 800, 1200];

  // Micro-edit segments (50-200ms)
  const segmentMs = 100;
  const segmentSamples = (segmentMs / 1000 * SR) | 0;
  const numSegments = Math.floor(n / segmentSamples);

  for (let seg = 0; seg < numSegments; seg++) {
    const segStart = seg * segmentSamples;

    // Deterministic pattern selection
    const patternIdx = (seg * 7) % 5; // Pseudo-random but deterministic
    const freq = baseFreqs[patternIdx];

    // Pitch shift (+/- 12 semitones deterministic)
    const shift = ((seg % 3) - 1) * 7; // -7, 0, +7 semitones
    const shiftedFreq = freq * 2 ** (shift / 12);

    // Stutter repeats (1-4 repeats)
    const repeats = 1 + (seg % 4);
    const stutterLen = Math.floor(segmentSamples / repeats);

    for (let r = 0; r < repeats; r++) {
      const stutterStart = segStart + r * stutterLen;

      // Micro-delay (10-50ms)
      const microDelay = (10 + (seg % 5) * 10) / 1000 * SR | 0;

      for (let i = 0; i < stutterLen && stutterStart + i < n; i++) {
        const t = i / SR;
        // Sharp attack, fast decay
        const env = Math.exp(-30 * t);
        const sample = Math.sin(2 * Math.PI * shiftedFreq * t) * env * 0.3;

        const outPos = stutterStart + i + microDelay;
        if (outPos < n) {
          out[outPos] += sample;
        }
      }
    }
  }

  return lp1(out, 6000);
}

export function synthSpectralPad(freqs, dur) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Precompute partials to avoid O(n³) complexity
  // Flatten to single accumulation pass
  const allPartials = [];
  freqs.forEach((baseFreq) => {
    for (let p = 0; p < 24; p++) {
      const detune = (p % 7) * 0.5;
      const partialFreq = baseFreq * (1 + p * 0.5) * (1 + detune / 1000);
      const lfoRate = 0.1 + (p * 0.017) % 0.4;
      const lfoPhase = p * 0.3;
      const baseAmp = (1 / (p + 1)) * 0.15;
      allPartials.push({ freq: partialFreq, rate: lfoRate, phase: lfoPhase, amp: baseAmp });
    }
  });

  // Single pass: accumulate all partials
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let sum = 0;
    for (const p of allPartials) {
      const lfo = 0.5 + 0.5 * Math.sin(2 * Math.PI * p.rate * t + p.phase);
      sum += Math.sin(2 * Math.PI * p.freq * t) * p.amp * lfo;
    }
    out[i] = sum;
  }

  return mulEnv(lp1(out, 3000), adsr(n, 2.0, 1.0, 0.8, 3.0));
}

export function synthTextureFreeze(freq, dur, stretchFactor = 4) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // Generate base harmonic content
  const baseLen = Math.floor(n / stretchFactor);
  const base = new Float32Array(baseLen);

  // Rich harmonic content
  const harmonics = [1, 1.5, 2, 2.5, 3, 4, 5.5];
  const harmonicGains = [0.4, 0.25, 0.2, 0.15, 0.1, 0.08, 0.05];

  for (let i = 0; i < baseLen; i++) {
    const t = i / SR;
    for (let h = 0; h < harmonics.length; h++) {
      base[i] += Math.sin(2 * Math.PI * freq * harmonics[h] * t) * harmonicGains[h];
    }
  }

  // Time-stretch via granular synthesis
  const grainSize = 0.1; // 100ms grains
  const grainSamples = (grainSize * SR) | 0;
  const overlap = 0.5; // 50% overlap
  const hopSize = Math.floor(grainSamples * (1 - overlap));
  const numGrains = Math.floor((baseLen - grainSamples) / hopSize);

  for (let g = 0; g < numGrains; g++) {
    const readPos = g * hopSize;
    const writePos = Math.floor(g * hopSize * stretchFactor);

    // Hann window for smooth grains
    for (let i = 0; i < grainSamples && writePos + i < n; i++) {
      const window = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / grainSamples);
      if (readPos + i < baseLen) {
        out[writePos + i] += base[readPos + i] * window * 0.3;
      }
    }
  }

  // Pitch smearing (chorus-like diffusion)
  const smear = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    for (let v = 0; v < 5; v++) {
      const pitchShift = 1 + (v - 2) * 0.02; // +/- 4% pitch variation
      const modFreq = 0.1 + v * 0.05;
      const phase = Math.sin(2 * Math.PI * modFreq * t) * 0.01;
      const delay = (v * 5 + phase * 1000) / 1000 * SR | 0;

      if (i - delay >= 0 && i - delay < n) {
        smear[i] += out[i - delay] * 0.2;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    out[i] = out[i] * 0.6 + smear[i] * 0.4;
  }

  return lp1(out, 2500);
}

export function synthPsyBassHit(freq, dur) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  // FM-style punchy bass
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const modIndex = Math.exp(-20 * t) * 4;
    const fm = Math.sin(2 * Math.PI * freq * t + Math.sin(2 * Math.PI * freq * 0.5 * t) * modIndex);
    out[i] = fm * 0.5;
  }

  // Filter with slight envelope
  const filtered = new Float32Array(n);
  let y = 0;

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.exp(-5 * t);
    const cutoff = 800 + (3000 - 800) * env;
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = (1 / SR) / (rc + 1 / SR);
    y += a * (out[i] - y);
    filtered[i] = y;
  }

  return mulEnv(filtered, adsr(n, 0.005, 0.1, 0.3, 0.1));
}

// Pure synthesis drums - NO NOISE

export function synthKick(dur = 0.4) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 45 + 105 * Math.exp(-25 * t);
    o[i] = Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-6 * t);
  }
  // Clean click using short sine burst instead of noise
  const click = new Float32Array(n);
  for (let i = 0; i < Math.min(n, 200); i++) {
    click[i] = Math.sin(2 * Math.PI * 4000 * i / SR) * (1 - i / 200);
  }
  return softClip(mix(scale(o, 0.9), scale(click, 0.4), 0.3));
}

export function synthSnare(dur = 0.25) {
  const n = (dur * SR) | 0;
  const tone = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Fundamental tone
    tone[i] = Math.sin(2 * Math.PI * 200 * t) * Math.exp(-20 * t) * 0.4;
  }
  // Replace noise with harmonic texture
  const texture = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // High harmonics instead of noise
    texture[i] = (
      Math.sin(2 * Math.PI * 800 * t) * 0.3 +
      Math.sin(2 * Math.PI * 1200 * t) * 0.2 +
      Math.sin(2 * Math.PI * 1600 * t) * 0.1
    ) * Math.exp(-15 * t);
  }
  const env = expDec(n, 12);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = (tone[i] + texture[i] * env[i]) * 0.5;
  }
  return out;
}

export function synthRim(dur = 0.08) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Pure tone + harmonics instead of noise
    o[i] = (
      Math.sin(2 * Math.PI * 800 * t) * 0.7 +
      Math.sin(2 * Math.PI * 1600 * t) * 0.2 +
      Math.sin(2 * Math.PI * 2400 * t) * 0.1
    ) * Math.exp(-50 * t) * 0.5;
  }
  return o;
}

export function synthHHC(dur = 0.06) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // High frequency sines instead of noise
    o[i] = (
      Math.sin(2 * Math.PI * 6000 * t) * 0.4 +
      Math.sin(2 * Math.PI * 8000 * t) * 0.3 +
      Math.sin(2 * Math.PI * 10000 * t) * 0.2
    ) * Math.exp(-40 * t);
  }
  return scale(o, 0.3);
}

export function synthHHO(dur = 0.3) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Sustained high harmonics
    o[i] = (
      Math.sin(2 * Math.PI * 5000 * t) * 0.4 +
      Math.sin(2 * Math.PI * 6500 * t) * 0.3 +
      Math.sin(2 * Math.PI * 8000 * t) * 0.2
    ) * Math.exp(-6 * t);
  }
  return scale(o, 0.25);
}

// Instruments

export function synthBass(freq, dur, style = "sub") {
  const n = (dur * SR) | 0;
  let o;
  if (style === "sub") {
    o = lp1(mix(scale(sine(freq, dur), 0.7), sine(freq * 0.5, dur), 0.3), 200);
  } else if (style === "round") {
    o = lp1(mix(mix(scale(sine(freq, dur), 0.5), tri(freq, dur), 0.3), sine(freq * 2, dur), 0.1), 600);
  } else if (style === "tight") {
    o = softClip(lp1(mix(scale(saw(freq, dur), 0.4), sqr(freq, dur, 0.3), 0.2), 400), 1.3);
  } else if (style === "drone") {
    o = lp1(mix(scale(sine(freq, dur), 0.6), sine(freq * 1.002, dur), 0.4), 300);
  } else if (style === "melodic") {
    o = lp1(mix(mix(scale(tri(freq, dur), 0.5), sine(freq, dur), 0.3), saw(freq, dur), 0.1), 800);
  } else {
    o = sine(freq, dur);
  }
  return mulEnv(scale(o, 0.8), adsr(n, 0.005, 0.15, 0.6, Math.min(0.3, dur * 0.3)));
}

export function synthSkank(freqs, dur = 0.08) {
  const n = (dur * SR) | 0;
  let chord = new Float32Array(n);
  freqs.forEach(f => {
    mix(chord, saw(f, dur), 0.15);
    mix(chord, sqr(f, dur, 0.3), 0.1);
  });
  chord = lp1(hp1(chord, 400), 3000);
  return mulEnv(scale(chord, 0.4), expDec(n, 15));
}

export function synthPad(freqs, dur) {
  const n = (dur * SR) | 0;
  let pad = new Float32Array(n);
  freqs.forEach(f => {
    mix(pad, sine(f, dur), 0.25);
    mix(pad, sine(f * 1.003, dur), 0.2);
    mix(pad, sine(f * 0.997, dur), 0.2);
  });
  pad = lp1(pad, 2000);
  return mulEnv(scale(pad, 0.5), adsr(n, 0.5, 0.3, 0.7, 0.8));
}

export function synthMelodica(freq, dur) {
  const n = (dur * SR) | 0;
  let o = mix(scale(sqr(freq, dur, 0.4), 0.3), sine(freq, dur), 0.4);
  // Clean harmonics instead of breath noise
  const texture = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    texture[i] = Math.sin(2 * Math.PI * freq * 0.5 * t) * 0.02 * Math.exp(-5 * t);
  }
  o = mix(o, texture, 1);
  o = lp1(o, 3000);
  return mulEnv(scale(o, 0.4), adsr(n, 0.08, 0.1, 0.7, 0.15));
}

export function synthOrgan(freqs, dur) {
  const n = (dur * SR) | 0;
  let o = new Float32Array(n);
  freqs.forEach(f => {
    mix(o, sine(f, dur), 0.3);
    mix(o, sine(f * 2, dur), 0.15);
    mix(o, sine(f * 3, dur), 0.08);
  });
  o = lp1(o, 4000);
  return mulEnv(scale(o, 0.4), adsr(n, 0.1, 0.05, 0.8, 0.3));
}

// v5 Additional Drum Voices - NO NOISE

export function synthPerc(dur = 0.15) {
  const n = (dur * SR) | 0;
  const tone = new Float32Array(n);
  // Pitched percussion using pure tones
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 200 + 400 * Math.exp(-30 * t);
    tone[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-15 * t) * 0.5;
  }
  // High harmonics instead of noise
  const texture = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    texture[i] = (
      Math.sin(2 * Math.PI * 1000 * t) * 0.2 +
      Math.sin(2 * Math.PI * 1500 * t) * 0.1
    ) * Math.exp(-20 * t);
  }
  const env = expDec(n, 20);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = (tone[i] + texture[i] * env[i]) * 0.5;
  }
  return out;
}

export function synthTabla(dur = 0.2) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 120 * Math.exp(-8 * t);
    const harm = 240 * Math.exp(-10 * t);
    o[i] = (Math.sin(2 * Math.PI * f * t) * 0.6 +
            Math.sin(2 * Math.PI * harm * t) * 0.3) *
            Math.exp(-5 * t);
  }
  const body = lp1(mulEnv(sine(80, dur), expDec(n, 3)), 400);
  return scale(mix(o, body, 0.3), 0.6);
}

export function synthShaker(dur = 0.1) {
  const n = (dur * SR) | 0;
  // High frequency sines instead of noise
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    out[i] = (
      Math.sin(2 * Math.PI * 8000 * t) * 0.3 +
      Math.sin(2 * Math.PI * 10000 * t) * 0.2 +
      Math.sin(2 * Math.PI * 6000 * t) * 0.2
    ) * Math.exp(-50 * t) * 0.4;
  }
  return out;
}

export function synthFrame(dur = 0.3) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const fund = 80 * Math.exp(-3 * t);
    const ring = 150 * Math.exp(-8 * t);
    o[i] = (Math.sin(2 * Math.PI * fund * t) * 0.7 +
            Math.sin(2 * Math.PI * ring * t) * 0.3) *
            Math.exp(-4 * t);
  }
  // Low harmonic thud instead of noise
  const thud = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    thud[i] = Math.sin(2 * Math.PI * 60 * t) * Math.exp(-10 * t) * 0.2;
  }
  return scale(mix(o, lp1(thud, 400), 0.2), 0.5);
}

// v5 Additional Melodic Instruments - NO NOISE

export function synthKeys(freqs, dur, style = "rhodes") {
  const n = (dur * SR) | 0;
  let o = new Float32Array(n);

  freqs.forEach(f => {
    if (style === "rhodes") {
      const tone = mix(scale(sine(f, dur), 0.5), scale(sine(f * 2, dur), 0.25), 1);
      const bell = scale(tri(f * 6, dur), 0.1);
      mix(o, mix(tone, bell, 1), 0.4);
    } else if (style === "wurlitzer") {
      const detune = 1.003;
      const tone = mix(scale(sqr(f, dur, 0.4), 0.3), scale(sqr(f * detune, dur, 0.4), 0.3), 1);
      mix(o, tone, 0.35);
    } else if (style === "clav") {
      const tone = mix(scale(saw(f, dur), 0.4), scale(sqr(f * 2, dur, 0.3), 0.2), 1);
      mix(o, tone, 0.3);
    }
  });

  const att = style === "clav" ? 0.005 : 0.01;
  return mulEnv(lp1(o, 3500), adsr(n, att, 0.15, 0.5, 0.3));
}

export function synthGranular(freqs, dur) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);
  const grainSize = 0.05;
  const grainSamples = (grainSize * SR) | 0;
  const numGrains = Math.floor(dur / grainSize) * 2;

  for (let g = 0; g < numGrains; g++) {
    const startPos = (g / numGrains) * n;
    const freq = freqs[g % freqs.length];
    const grain = new Float32Array(grainSamples);

    for (let i = 0; i < grainSamples; i++) {
      const t = i / SR;
      grain[i] = Math.sin(2 * Math.PI * freq * t) * (1 - i / grainSamples);
    }

    // Deterministic offset using sine instead of random
    const offset = (Math.sin(2 * Math.PI * g / numGrains) * grainSamples * 0.25 + grainSamples * 0.25) | 0;
    for (let i = 0; i < grainSamples; i++) {
      const pos = (startPos + i + offset) | 0;
      if (pos < n) {
        out[pos] += grain[i] * 0.3;
      }
    }
  }

  return mulEnv(lp1(out, 2000), adsr(n, 0.5, 0.5, 0.8, 1.0));
}

export function synthPsyRiser(dur, startFreq = 200, endFreq = 8000) {
  const n = (dur * SR) | 0;
  const out = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / n;
    const env = t * t;
    const freq = startFreq * (endFreq / startFreq) ** t;
    const phase = (freq * i / SR) % (2 * Math.PI);
    out[i] = (Math.sin(phase) * 0.5 +
              Math.sin(phase * 2) * 0.25 +
              Math.sin(phase * 3) * 0.125) * env;
  }

  const filtered = new Float32Array(n);
  let y = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const cutoff = 500 + (8000 - 500) * t * t;
    const rc = 1 / (2 * Math.PI * cutoff);
    const a = (1 / SR) / (rc + 1 / SR);
    y += a * (out[i] - y);
    filtered[i] = y;
  }

  return scale(filtered, 0.4);
}
