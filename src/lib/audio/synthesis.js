import { SR } from './constants.js';

// Basic oscillators
export function sine(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = Math.sin(2 * Math.PI * f * i / SR);
  }
  return b;
}

export function saw(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    b[i] = 2 * (t * f - Math.floor(0.5 + t * f));
  }
  return b;
}

export function sqr(f, dur, duty = 0.5) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i / SR * f) % 1;
    b[i] = p < duty ? 1 : -1;
  }
  return b;
}

export function tri(f, dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = (i / SR * f) % 1;
    b[i] = 4 * Math.abs(p - 0.5) - 1;
  }
  return b;
}

export function nz(dur) {
  const n = (dur * SR) | 0;
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    b[i] = (Math.random() - 0.5) * 2;
  }
  return b;
}

// Envelopes
export function adsr(len, a = 0.01, d = 0.1, s = 0.7, r = 0.2) {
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

export function expDec(len, rate = 5) {
  const e = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    e[i] = Math.exp(-rate * i / SR);
  }
  return e;
}

// Utility functions
export function mix(a, b, g = 1) {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) a[i] += b[i] * g;
  return a;
}

export function scale(a, g) {
  const o = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) o[i] = a[i] * g;
  return o;
}

export function mulEnv(a, e) {
  const n = Math.min(a.length, e.length);
  const o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = a[i] * e[i];
  return o;
}
