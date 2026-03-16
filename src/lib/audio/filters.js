import { SR } from './constants.js';

export function lp1(sig, freq) {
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

export function hp1(sig, freq) {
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

export function softClip(sig, drive = 1.5) {
  const o = new Float32Array(sig.length);
  const td = Math.tanh(drive);
  for (let i = 0; i < sig.length; i++) {
    o[i] = Math.tanh(sig[i] * drive) / td;
  }
  return o;
}
