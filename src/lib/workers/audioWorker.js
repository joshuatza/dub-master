// Web Worker for audio generation
// Runs synthesis off the main thread to prevent UI blocking

// Import audio modules inline (worker can't easily import ES modules)
const SR = 44100;

// Note frequencies
const NOTE_FREQS = {
  C: 32.7, "C#": 34.65, Db: 34.65, D: 36.71, "D#": 38.89,
  Eb: 38.89, E: 41.2, F: 43.65, "F#": 46.25, Gb: 46.25,
  G: 49.0, "G#": 51.91, Ab: 51.91, A: 55.0, "A#": 58.27,
  Bb: 58.27, B: 61.74,
};

const MODES = {
  ionian: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  aeolian: [0, 2, 3, 5, 7, 8, 10],
  harmonic_minor: [0, 2, 3, 5, 7, 8, 11],
  locrian: [0, 1, 3, 5, 6, 8, 10],
};

function getScale(root, mode, octave = 2, count = 14) {
  const base = NOTE_FREQS[root];
  const iv = MODES[mode];
  const f = [];
  for (let i = 0; i < count; i++) {
    const o = Math.floor(i / iv.length);
    const d = i % iv.length;
    f.push(base * 2 ** (octave + o) * 2 ** (iv[d] / 12));
  }
  return f;
}

// Synthesis helpers
function sine(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = Math.sin(2 * Math.PI * f * i / SR);
  }
  return b;
}

function saw(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    b[i] = 2 * (t * f - Math.floor(0.5 + t * f));
  }
  return b;
}

function sqr(f, dur, duty = 0.5) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i / SR * f) % 1;
    b[i] = p < duty ? 1 : -1;
  }
  return b;
}

function tri(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i / SR * f) % 1;
    b[i] = 4 * Math.abs(p - 0.5) - 1;
  }
  return b;
}

function nz(dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = (Math.random() - 0.5) * 2;
  }
  return b;
}

function adsr(len, a = 0.01, d = 0.1, s = 0.7, r = 0.2) {
  const e = new Float32Array(len);
  const A = (a * SR) | 0;
  const D = (d * SR) | 0;
  const R = (r * SR) | 0;
  const S = Math.max(len - A - D - R, 0);

  for (let i = 0; i < A && i < len; i++) e[i] = i / A;
  for (let i = 0; i < D && A + i < len; i++) e[A + i] = 1 - (1 - s) * (i / D);
  for (let i = 0; i < S && A + D + i < len; i++) e[A + D + i] = s;
  for (let i = 0; i < R && A + D + S + i < len; i++) e[A + D + S + i] = s * (1 - i / R);
  return e;
}

function expDec(len, rate = 5) {
  const e = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    e[i] = Math.exp(-rate * i / SR);
  }
  return e;
}

function mix(a, b, g = 1) {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) a[i] += b[i] * g;
  return a;
}

function scale(a, g) {
  const o = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) o[i] = a[i] * g;
  return o;
}

function mulEnv(a, e) {
  const n = Math.min(a.length, e.length);
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = a[i] * e[i];
  return o;
}

function lp1(sig, freq) {
  const rc = 1 / (2 * Math.PI * freq);
  const dt = 1 / SR;
  const a = dt / (rc + dt);
  const o = new Float32Array(sig.length);
  o[0] = sig[0] * a;
  for (let i = 1; i < sig.length; i++) {
    o[i] = o[i - 1] + a * (sig[i] - o[i - 1]);
  }
  return o;
}

function hp1(sig, freq) {
  const rc = 1 / (2 * Math.PI * freq);
  const dt = 1 / SR;
  const a = rc / (rc + dt);
  const o = new Float32Array(sig.length);
  o[0] = sig[0];
  for (let i = 1; i < sig.length; i++) {
    o[i] = a * (o[i - 1] + sig[i] - sig[i - 1]);
  }
  return o;
}

function softClip(sig, drive = 1.5) {
  const o = new Float32Array(sig.length);
  const td = Math.tanh(drive);
  for (let i = 0; i < sig.length; i++) {
    o[i] = Math.tanh(sig[i] * drive) / td;
  }
  return o;
}

// Instruments
function synthKick(dur = 0.4) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = 45 + 105 * Math.exp(-25 * t);
    o[i] = Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-6 * t);
  }
  const click = mulEnv(nz(dur), expDec(n, 200));
  return softClip(mix(scale(o, 0.9), click, 0.3));
}

function synthSnare(dur = 0.25) {
  const n = (dur * SR) | 0;
  const tone = new Float32Array(n);
  const ns = hp1(nz(dur), 1000);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    tone[i] = Math.sin(2 * Math.PI * 200 * t) * Math.exp(-20 * t);
  }
  const env = expDec(n, 12);
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = (tone[i] * 0.4 + ns[i] * env[i] * 0.6) * 0.45;
  }
  return out;
}

function synthRim(dur = 0.08) {
  const n = (dur * SR) | 0;
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    o[i] = (Math.sin(2 * Math.PI * 800 * t) * Math.exp(-50 * t) + (Math.random() - 0.5) * Math.exp(-80 * t) * 0.5) * 0.5;
  }
  return o;
}

function synthHHC(dur = 0.06) {
  const n = (dur * SR) | 0;
  return mulEnv(scale(hp1(nz(dur), 6000), 0.3), expDec(n, 40));
}

function synthHHO(dur = 0.3) {
  const n = (dur * SR) | 0;
  return mulEnv(scale(hp1(nz(dur), 5000), 0.25), expDec(n, 6));
}

function synthBass(freq, dur, style = "sub") {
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
  } else {
    o = sine(freq, dur);
  }
  return mulEnv(scale(o, 0.8), adsr(n, 0.005, 0.15, 0.6, Math.min(0.3, dur * 0.3)));
}

function synthSkank(freqs, dur = 0.08) {
  const n = (dur * SR) | 0;
  let chord = new Float32Array(n);
  freqs.forEach(f => {
    mix(chord, saw(f, dur), 0.15);
    mix(chord, sqr(f, dur, 0.3), 0.1);
  });
  chord = lp1(hp1(chord, 400), 3000);
  return mulEnv(scale(chord, 0.4), expDec(n, 15));
}

function synthPad(freqs, dur) {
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

function synthMelodica(freq, dur) {
  const n = (dur * SR) | 0;
  let o = mix(scale(sqr(freq, dur, 0.4), 0.3), sine(freq, dur), 0.4);
  mix(o, lp1(nz(dur), 2000), 0.05);
  o = lp1(o, 3000);
  return mulEnv(scale(o, 0.4), adsr(n, 0.08, 0.1, 0.7, 0.15));
}

// Effects
function dubDelay(sig, time = 0.375, fb = 0.6, wet = 0.5, filt = 2000) {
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

function reverb(sig, size = 0.8, wet = 0.3) {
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

// Pattern generation
function b2s(beats, bpm) {
  return (60 / bpm * beats * SR) | 0;
}

function placeAt(buf, sound, pos, gain = 1) {
  const end = Math.min(pos + sound.length, buf.length);
  for (let i = pos; i < end; i++) {
    buf[i] += sound[i - pos] * gain;
  }
}

function genDrums(bpm, bars, density, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const kick = synthKick();
  const snare = synthSnare();
  const rim = synthRim();
  const hhc = synthHHC();
  const hho = synthHHO();

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    if (character === "vast" || character === "ambient") {
      if (Math.random() < 0.7) placeAt(out, kick, bo + 2 * bl);
      if (Math.random() < density) placeAt(out, rim, bo + 2 * bl, 0.5);
    } else if (character === "driving") {
      for (let b = 0; b < 4; b++) {
        placeAt(out, kick, bo + b * bl, b === 2 ? 1 : 0.5);
      }
      placeAt(out, snare, bo + 2 * bl, 0.7);
    } else {
      placeAt(out, kick, bo + 2 * bl);
      if (Math.random() < density * 0.3) placeAt(out, kick, bo, 0.3);
      placeAt(out, snare, bo + 2 * bl, 0.55);
      for (const e of [1, 5, 7]) {
        if (Math.random() < density * 0.4) {
          placeAt(out, rim, bo + (e * bl / 2) | 0, 0.25);
        }
      }
    }
    for (let e = 0; e < 8; e++) {
      if (Math.random() < density) {
        const h = e % 4 === 0 && Math.random() < 0.2 ? hho : hhc;
        placeAt(out, h, bo + (e * bl / 2) | 0, 0.4 + Math.random() * 0.5);
      }
    }
  }
  return out;
}

function genBass(root, mode, bpm, bars, style, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 1, 7);

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    if (character === "vast" || character === "ambient") {
      const f = bar % 2 === 0 ? sc[0] : sc[[3, 4][Math.random() * 2 | 0]];
      placeAt(out, synthBass(f, Math.min(4 * 60 / bpm, 4), style), bo);
    } else if (character === "hypnotic") {
      const pat = bar % 2 === 0 ? [0, 0, 3, 0] : [0, 4, 3, 0];
      pat.forEach((d, i) => placeAt(out, synthBass(sc[d % sc.length], 60 / bpm * 0.8, style), bo + i * bl));
    } else if (character === "driving") {
      for (let e = 0; e < 8; e++) {
        const d = [0, 0, 2, 3, 4, 4, 3, 2][e];
        placeAt(out, synthBass(sc[d % sc.length], 60 / bpm * 0.4, style), bo + (e * bl / 2) | 0, e % 2 === 0 ? 1 : 0.6);
      }
    } else {
      const pats = [[0, null, 4, null], [0, null, 3, 4], [0, 2, 4, null], [0, null, 4, 3]];
      const p = pats[Math.random() * pats.length | 0];
      p.forEach((d, i) => {
        if (d !== null) {
          placeAt(out, synthBass(sc[d % sc.length], 60 / bpm * (0.6 + Math.random() * 0.6), style), bo + i * bl);
        }
      });
    }
  }
  return out;
}

function genGuitar(root, mode, bpm, bars, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);

  const progs = {
    subaquatic: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [0, 2, 4]],
    hazy: [[0, 2, 4], [4, 6, 1], [3, 5, 0], [4, 6, 1]],
    ambient: [[0, 2, 4], [0, 2, 4], [0, 2, 4], [0, 2, 4]],
    heavy: [[0, 2, 4], [1, 3, 5], [0, 2, 4], [1, 3, 5]],
    bright: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [3, 5, 0]],
    sacred: [[0, 2, 4], [3, 5, 0], [4, 6, 1], [0, 2, 4]],
    hypnotic: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [3, 5, 0]],
    psychedelic: [[0, 2, 4], [1, 3, 5], [5, 0, 2], [4, 6, 1]],
    driving: [[0, 2, 4], [3, 5, 0], [0, 2, 4], [4, 6, 1]],
    vast: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [0, 2, 4]]
  };
  const prog = progs[character] || [[0, 2, 4], [0, 2, 4], [0, 2, 4], [0, 2, 4]];

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    const cd = prog[bar % prog.length];
    const cf = cd.map(d => sc[d % sc.length]);
    if (character === "vast" || character === "ambient") {
      if (Math.random() < 0.3) placeAt(out, synthSkank(cf, 0.06), bo + [1, 3][Math.random() * 2 | 0] * bl, 0.3);
    } else {
      for (let b = 0; b < 4; b++) {
        if (Math.random() < 0.85) {
          placeAt(out, synthSkank(cf, 0.04 + Math.random() * 0.06), bo + b * bl + (bl / 2) | 0, 0.6 + Math.random() * 0.4);
        }
      }
    }
  }
  return out;
}

function genPad(root, mode, bpm, bars) {
  const bl = b2s(1, bpm);
  const barLen = bl * 4;
  const total = barLen * bars;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);
  const changes = Math.max(bars / 4 | 0, 1);

  for (let i = 0; i < changes; i++) {
    const start = i * 4 * barLen / changes | 0;
    const dur = Math.min(4 * barLen / changes | 0, total - start);
    const ds = dur / SR;
    const d = [0, 3, 4, 5][Math.random() * 4 | 0];
    const f = [sc[d % sc.length], sc[(d + 2) % sc.length], sc[(d + 4) % sc.length]];
    const p = synthPad(f, ds);
    placeAt(out, p, start);
  }
  return out;
}

function genMelodica(root, mode, bpm, bars) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);

  for (let bar = 0; bar < bars; bar++) {
    if (Math.random() < 0.3) {
      const bo = bar * 4 * bl;
      const nn = 1 + Math.random() * 2 | 0;
      for (let j = 0; j < nn; j++) {
        const pos = bo + (Math.random() * 3.5 * bl) | 0;
        const f = sc[Math.random() * 7 | 0];
        const d = 0.3 + Math.random() * 1.2;
        const n = synthMelodica(f, d);
        if (pos + n.length < total) placeAt(out, n, pos);
      }
    }
  }
  return out;
}

// Main generation function
function generateTrack(cfg, bars, volumes, psyMode = false) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const delayTime = 60 / bpm * 0.75;

  let drums = genDrums(bpm, bars, drumDensity, character);
  let bass = genBass(root, mode, bpm, bars, bassStyle, character);
  let guitar = genGuitar(root, mode, bpm, bars, character);
  let pad = genPad(root, mode, bpm, bars);
  let melodica = genMelodica(root, mode, bpm, bars);

  // Ensure same length
  [drums, bass, guitar, pad, melodica] = [drums, bass, guitar, pad, melodica].map(a => {
    if (a.length < total) {
      const b = new Float32Array(total);
      b.set(a);
      return b;
    }
    return a.slice(0, total);
  });

  // Effects
  drums = reverb(drums, reverbSize * 0.6, 0.2);
  bass = lp1(softClip(bass, 1.2), 250);
  guitar = reverb(dubDelay(guitar, delayTime, delayFb, 0.6, 1500), reverbSize, 0.4);
  pad = reverb(pad, reverbSize, 0.6);
  melodica = reverb(dubDelay(melodica, delayTime * 0.5, delayFb * 0.7, 0.5, 2500), reverbSize * 0.8, 0.35);

  // Dub mixing dropouts
  const barLen = bl * 4;
  const dropoutChance = psyMode ? 0.03 : 0.08;
  for (let bar = 0; bar < bars; bar++) {
    const s = bar * barLen;
    const e = Math.min(s + barLen, total);
    if (Math.random() < dropoutChance && character !== "driving") {
      for (let i = s; i < e; i++) drums[i] *= 0.1;
    }
    if (Math.random() < dropoutChance * 0.75) {
      for (let i = s; i < e; i++) guitar[i] *= 0.05;
    }
    if (Math.random() < dropoutChance * 0.5) {
      for (let i = s; i < e; i++) {
        drums[i] *= 0.15;
        guitar[i] *= 0.1;
        pad[i] *= 0.1;
      }
    }
  }

  // Psy mode: add subtle shimmer
  if (psyMode) {
    const shimmer = new Float32Array(pad.length);
    for (let i = 0; i < pad.length; i++) {
      shimmer[i] = pad[i] * 0.3 * Math.sin(2 * Math.PI * 0.5 * i / SR);
    }
    for (let i = 0; i < pad.length; i++) {
      pad[i] = pad[i] * 0.85 + shimmer[i];
    }
  }

  // Stereo mix
  const L = new Float32Array(total);
  const R = new Float32Array(total);
  const vd = volumes.drums;
  const vb = volumes.bass;
  const vg = volumes.guitar;
  const vp = volumes.pad;
  const vm = volumes.melodica;
  const gPanL = 0.7;
  const gPanR = 1.0;

  for (let i = 0; i < total; i++) {
    L[i] = drums[i] * vd + bass[i] * vb + guitar[i] * vg * gPanL + pad[i] * vp * 1.1 + melodica[i] * vm * 0.9;
    R[i] = drums[i] * vd + bass[i] * vb + guitar[i] * vg * gPanR + pad[i] * vp * 0.9 + melodica[i] * vm * 1.1;
  }

  // Fade in/out
  const fadeIn = SR * 2 | 0;
  const fadeOut = SR * 3 | 0;
  for (let i = 0; i < fadeIn && i < total; i++) {
    const g = i / fadeIn;
    L[i] *= g;
    R[i] *= g;
  }
  for (let i = 0; i < fadeOut && total - fadeOut + i >= 0; i++) {
    const g = 1 - i / fadeOut;
    L[total - fadeOut + i] *= g;
    R[total - fadeOut + i] *= g;
  }

  // Normalize
  let peak = 0;
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  }
  if (peak > 0) {
    const g = 0.85 / peak;
    for (let i = 0; i < total; i++) {
      L[i] *= g;
      R[i] *= g;
    }
  }

  return { left: L, right: R, sampleRate: SR };
}

// Worker message handler
self.onmessage = function(e) {
  const { type, id, payload } = e.data;

  if (type === 'generate') {
    const { cfg, bars, volumes, psyMode } = payload;

    try {
      // Report progress start
      self.postMessage({
        type: 'progress',
        id,
        payload: { percent: 10, status: 'Generating...' }
      });

      const result = generateTrack(cfg, bars, volumes, psyMode);

      // Report completion
      self.postMessage({
        type: 'complete',
        id,
        payload: result
      }, [result.left.buffer, result.right.buffer]);
    } catch (error) {
      self.postMessage({
        type: 'error',
        id,
        payload: { message: error.message }
      });
    }
  } else if (type === 'ping') {
    self.postMessage({ type: 'pong', id });
  }
};
