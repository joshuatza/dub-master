import { SR } from './constants.js';
import { lp1, hp1 } from './filters.js';

export function dubDelay(sig, time = 0.375, fb = 0.6, wet = 0.5, filt = 2000) {
  const ds = (time * SR) | 0;
  const o = new Float32Array(sig.length);
  const buf = new Float32Array(sig.length + ds * 8);

  for (let i = 0; i < sig.length; i++) buf[i] = sig[i];

  for (let r = 1; r <= 6; r++) {
    const off = ds * r;
    const g = fb ** r;
    for (let i = 0; i < sig.length && i + off < buf.length; i++) {
      buf[i + off] += sig[i] * g;
    }
  }

  const w = lp1(buf.slice(0, sig.length), filt);
  for (let i = 0; i < sig.length; i++) {
    o[i] = sig[i] * (1 - wet) + w[i] * wet;
  }
  return o;
}

export function reverb(sig, size = 0.8, wet = 0.3) {
  const delays = [0.029, 0.037, 0.041, 0.053, 0.067, 0.073].map(d => (d * size * SR) | 0);
  const gains = delays.map((_, i) => 0.6 * (size ** (i * 0.3)));
  const o = new Float32Array(sig.length);

  for (let j = 0; j < delays.length; j++) {
    for (let i = 0; i + delays[j] < sig.length; i++) {
      o[i + delays[j]] += sig[i] * gains[j];
    }
  }

  const w = lp1(o, 3000);
  const out = new Float32Array(sig.length);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + w[i] * wet;
  }
  return out;
}

// v5 Additional Effects

export function chorus(sig, rate = 0.5, depth = 0.003, voices = 3, wet = 0.5) {
  const out = new Float32Array(sig.length);
  const mod = new Float32Array(sig.length);

  for (let i = 0; i < sig.length; i++) {
    const t = i / SR;
    mod[i] = depth * Math.sin(2 * Math.PI * rate * t);
  }

  for (let v = 0; v < voices; v++) {
    const delayMs = 15 + v * 8;
    const delaySamples = (delayMs / 1000 * SR) | 0;
    const phaseOffset = (v / voices) * Math.PI * 2;

    for (let i = 0; i < sig.length; i++) {
      const t = i / SR;
      const modVal = depth * Math.sin(2 * Math.PI * rate * t + phaseOffset);
      const delay = delaySamples + (modVal * SR) | 0;
      if (i - delay >= 0 && i - delay < sig.length) {
        out[i] += sig[i - delay] * (0.3 / voices);
      }
    }
  }

  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + (sig[i] + out[i]) * wet;
  }
  return out;
}

export function springReverb(sig, wet = 0.4) {
  // Emulates a spring reverb tank with distinct metallic character
  const out = new Float32Array(sig.length);
  const delays = [0.042, 0.048, 0.054, 0.061, 0.068, 0.075];
  const gains = [0.7, 0.5, 0.4, 0.3, 0.25, 0.2];

  for (let j = 0; j < delays.length; j++) {
    const ds = (delays[j] * SR) | 0;
    for (let i = 0; i + ds < sig.length; i++) {
      out[i + ds] += sig[i] * gains[j];
    }
  }

  // Bandpass filter for spring character
  const filtered = hp1(lp1(out, 4000), 100);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + filtered[i] * wet;
  }
  return out;
}

export function tapeWobble(sig, rate = 0.5, depth = 0.002) {
  // Simulates tape speed fluctuations
  const out = new Float32Array(sig.length);
  let readPos = 0;

  for (let i = 0; i < sig.length; i++) {
    const t = i / SR;
    const wobble = depth * SR * Math.sin(2 * Math.PI * rate * t);
    readPos = i - wobble;

    const idx = readPos | 0;
    const frac = readPos - idx;

    if (idx >= 0 && idx + 1 < sig.length) {
      out[i] = sig[idx] * (1 - frac) + sig[idx + 1] * frac;
    } else if (idx >= 0 && idx < sig.length) {
      out[i] = sig[idx];
    }
  }
  return out;
}

export function filterSweep(sig, minFreq = 200, maxFreq = 5000, rate = 0.1) {
  // Auto-filter / filter sweep effect
  const out = new Float32Array(sig.length);
  let y = 0;

  for (let i = 0; i < sig.length; i++) {
    const t = i / SR;
    const lfo = 0.5 + 0.5 * Math.sin(2 * Math.PI * rate * t);
    const freq = minFreq + (maxFreq - minFreq) * lfo;
    const rc = 1 / (2 * Math.PI * freq);
    const a = (1 / SR) / (rc + 1 / SR);
    y += a * (sig[i] - y);
    out[i] = y;
  }
  return out;
}

export function granularDelay(sig, time = 0.5, fb = 0.5, wet = 0.4, pitchShift = 0) {
  const ds = (time * SR) | 0;
  const grainSize = 0.05;
  const grainSamples = (grainSize * SR) | 0;
  const out = new Float32Array(sig.length);
  const buf = new Float32Array(sig.length + ds * 2);

  // Fill buffer
  for (let i = 0; i < sig.length; i++) buf[i] = sig[i];

  // Process with grain delay
  const numGrains = Math.floor(sig.length / grainSamples);
  for (let g = 0; g < numGrains; g++) {
    const grainStart = g * grainSamples;
    const readStart = grainStart - ds;

    if (readStart >= 0) {
      const pitchFactor = 2 ** (pitchShift / 12);
      for (let i = 0; i < grainSamples; i++) {
        const readPos = readStart + i * pitchFactor;
        const idx = readPos | 0;
        const frac = readPos - idx;

        if (idx >= 0 && idx + 1 < sig.length) {
          const sample = sig[idx] * (1 - frac) + sig[idx + 1] * frac;
          const grainPos = grainStart + i;
          if (grainPos < sig.length) {
            buf[grainPos] += sample * fb;
            out[grainPos] += sample * 0.5;
          }
        }
      }
    }
  }

  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + (out[i] + buf[i]) * wet;
  }
  return out;
}

export function haasWiden(sig, delayMs = 15) {
  // Haas effect - stereo widening through micro-delay
  const delaySamples = (delayMs / 1000 * SR) | 0;
  const left = new Float32Array(sig.length);
  const right = new Float32Array(sig.length);

  for (let i = 0; i < sig.length; i++) {
    left[i] = sig[i];
    right[i] = (i - delaySamples >= 0) ? sig[i - delaySamples] : 0;
  }

  // Return stereo interleaved (L/R/L/R)
  const stereo = new Float32Array(sig.length * 2);
  for (let i = 0; i < sig.length; i++) {
    stereo[i * 2] = left[i] * 0.7;
    stereo[i * 2 + 1] = right[i] * 0.7;
  }
  return stereo;
}

export function sidechain(sig, kickPattern, bpm, bars) {
  // Sidechain compression ducking
  const beatDur = 60 / bpm;
  const beatSamples = (beatDur * SR) | 0;
  const out = new Float32Array(sig.length);
  let env = 1;
  const attack = 0.01 * SR;
  const release = 0.3 * SR;

  for (let i = 0; i < sig.length; i++) {
    const beatPos = (i / beatSamples) % 4;
    const isKick = kickPattern[Math.floor(beatPos)];

    if (isKick) {
      env = 0.3; // Duck to 30%
    } else {
      // Exponential release
      env += (1 - env) * 0.002;
    }

    out[i] = sig[i] * env;
  }
  return out;
}

export function glitch(sig, intensity = 0.1) {
  // Deterministic digital artifacts using sine modulation
  const out = new Float32Array(sig.length);

  for (let i = 0; i < sig.length; i++) {
    const t = i / sig.length;
    // Use sine to create periodic glitches instead of random
    const glitchTrigger = Math.sin(2 * Math.PI * 3.7 * t) * 0.5 + 0.5; // 0-1 range

    if (glitchTrigger < intensity * 0.02) {
      // Repeat sample (stutter) - deterministic length based on position
      const repeatLen = (Math.sin(2 * Math.PI * 17 * t) * 20 + 30) | 0;
      const repeat = sig[i];
      for (let j = 0; j < repeatLen && i + j < sig.length; j++) {
        out[i + j] = repeat * (1 - j / repeatLen);
      }
      i += repeatLen;
    } else if (glitchTrigger < intensity * 0.01) {
      // Bit crush - deterministic bits
      const bits = 5 + (Math.sin(2 * Math.PI * 23 * t) * 2 + 2) | 0;
      const steps = 2 ** bits;
      out[i] = Math.round(sig[i] * steps) / steps;
    } else {
      out[i] = sig[i];
    }
  }
  return out;
}

// === PSYBIENT V5 ENHANCED EFFECTS ===

export function sidechainHeavy(sig, kickPattern, bpm, bars, amount = 0.7) {
  // Heavy sidechain compression for psybient pumping
  const beatDur = 60 / bpm;
  const beatSamples = (beatDur * SR) | 0;
  const out = new Float32Array(sig.length);
  let env = 1;
  const releaseSamples = 0.4 * SR; // Longer release for psybient

  for (let i = 0; i < sig.length; i++) {
    const beatPos = (i / beatSamples) % 4;
    const beatIdx = Math.floor(beatPos);
    const isKick = kickPattern[beatIdx % kickPattern.length];

    if (isKick) {
      // Sharp attack duck
      env = 1 - amount;
    } else {
      // Slower recovery for heavy pumping
      const releaseRate = 1 / releaseSamples;
      env += (1 - env) * releaseRate * 10;
    }

    out[i] = sig[i] * Math.max(0.2, env);
  }
  return out;
}

export function delayThrow(sig, delayTime, feedback, wet, modRate = 0.2) {
  // Dub delay with filter modulation for delay throws
  const delaySamples = (delayTime * SR) | 0;
  const out = new Float32Array(sig.length);
  const buf = new Float32Array(sig.length + delaySamples * 6);

  // Fill buffer with original
  for (let i = 0; i < sig.length; i++) buf[i] = sig[i];

  // Generate delay taps with modulated filtering
  for (let tap = 1; tap <= 6; tap++) {
    const off = delaySamples * tap;
    const g = feedback ** tap;

    // Modulated filter cutoff for each tap
    for (let i = 0; i < sig.length && i + off < buf.length; i++) {
      const t = i / SR;
      const mod = Math.sin(2 * Math.PI * modRate * t + tap) * 0.3 + 0.7;
      buf[i + off] += sig[i] * g * mod;
    }
  }

  // Lowpass filter the delayed signal
  const delayed = lp1(buf.slice(0, sig.length), 2000);

  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + delayed[i] * wet;
  }
  return out;
}

export function filterSweepAuto(sig, startFreq, endFreq, duration, resonance = 0.3) {
  // Automated filter sweep with resonance
  const out = new Float32Array(sig.length);
  let y = 0;

  // Precompute exponential frequency sweep LUT
  const lutSize = 256;
  const freqLUT = new Float32Array(lutSize);
  const coeffLUT = new Float32Array(lutSize);
  for (let i = 0; i < lutSize; i++) {
    const t = i / (lutSize - 1);
    freqLUT[i] = startFreq * Math.exp(Math.log(endFreq / startFreq) * t);
    const rc = 1 / (2 * Math.PI * freqLUT[i]);
    coeffLUT[i] = (1 / SR) / (rc + 1 / SR);
  }

  for (let i = 0; i < sig.length; i++) {
    const t = i / sig.length;
    // Linear interpolate from LUT
    const lutIdx = t * (lutSize - 1);
    const idx = Math.floor(lutIdx);
    const frac = lutIdx - idx;
    const a = idx < lutSize - 1
      ? coeffLUT[idx] * (1 - frac) + coeffLUT[idx + 1] * frac
      : coeffLUT[lutSize - 1];

    // Resonance simulation
    const input = sig[i] + y * resonance * 0.5;
    y += a * (input - y);
    out[i] = y * (1 + resonance * 0.3);
  }
  return out;
}

export function bitCrush(sig, bits = 8, sampleRateReduction = 1) {
  // Bitcrusher for lo-fi psybient textures
  const out = new Float32Array(sig.length);
  const steps = 2 ** (bits - 1);
  const reductionFactor = Math.max(1, sampleRateReduction | 0);

  for (let i = 0; i < sig.length; i++) {
    // Sample rate reduction (hold samples)
    const sampleIdx = Math.floor(i / reductionFactor) * reductionFactor;
    const sample = sig[Math.min(sampleIdx, sig.length - 1)];

    // Bit depth reduction
    const crushed = Math.round(sample * steps) / steps;
    out[i] = crushed;
  }
  return out;
}

export function spectralDelay(sig, times, feedbacks) {
  // Different delay times for different frequency bands
  const out = new Float32Array(sig.length);
  const bands = [
    { freq: 200, type: 'low' },
    { freq: 1000, type: 'mid' },
    { freq: 4000, type: 'high' }
  ];

  bands.forEach((band, idx) => {
    const delayTime = times[idx % times.length] || 0.375;
    const feedback = feedbacks[idx % feedbacks.length] || 0.5;
    const delaySamples = (delayTime * SR) | 0;

    // Simple bandpass using LP-HP cascade
    let low = 0, high = 0;
    const rcLow = 1 / (2 * Math.PI * band.freq);
    const rcHigh = 1 / (2 * Math.PI * (band.freq * 0.5));
    const aLow = (1 / SR) / (rcLow + 1 / SR);
    const aHigh = rcHigh / (rcHigh + 1 / SR);

    const bandSig = new Float32Array(sig.length);

    for (let i = 0; i < sig.length; i++) {
      // Lowpass
      low += aLow * (sig[i] - low);
      // Highpass
      high = aHigh * (high + low - (i > 0 ? low : 0));
      bandSig[i] = band.type === 'low' ? low : band.type === 'high' ? high : low - high;
    }

    // Apply delay to band
    const buf = new Float32Array(sig.length + delaySamples * 4);
    for (let i = 0; i < sig.length; i++) buf[i] = bandSig[i];

    for (let r = 1; r <= 4; r++) {
      const off = delaySamples * r;
      const g = feedback ** r;
      for (let i = 0; i < sig.length && i + off < buf.length; i++) {
        buf[i + off] += bandSig[i] * g;
      }
    }

    // Mix band back
    const bandOut = buf.slice(0, sig.length);
    for (let i = 0; i < sig.length; i++) {
      out[i] += bandOut[i] * 0.33;
    }
  });

  return out;
}

export function psyReverb(sig, size = 0.9, wet = 0.5, diffusion = 0.7) {
  // Long, diffuse reverb for psybient atmospheres
  const baseDelays = [0.043, 0.053, 0.067, 0.073, 0.089, 0.097];
  const out = new Float32Array(sig.length);

  baseDelays.forEach((delay, idx) => {
    const delaySamples = (delay * size * SR) | 0;
    const gain = 0.7 * (diffusion ** idx);
    const modRate = 0.1 + idx * 0.05;

    for (let i = 0; i < sig.length; i++) {
      const t = i / SR;
      // Modulated delay for diffusion
      const mod = Math.sin(2 * Math.PI * modRate * t) * 0.002 * SR;
      const actualDelay = Math.max(0, (delaySamples + mod) | 0);

      if (i + actualDelay < sig.length) {
        out[i + actualDelay] += sig[i] * gain;
      }
    }
  });

  const filtered = lp1(out, 3500);
  for (let i = 0; i < sig.length; i++) {
    out[i] = sig[i] * (1 - wet) + filtered[i] * wet;
  }
  return out;
}
