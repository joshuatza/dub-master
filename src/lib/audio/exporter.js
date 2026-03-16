import { SR } from './constants.js';

export function encodeWAV(left, right, sr = SR) {
  const len = left.length;
  const buf = new ArrayBuffer(44 + len * 4);
  const v = new DataView(buf);

  const writeStr = (o, s) => {
    for (let i = 0; i < s.length; i++) {
      v.setUint8(o + i, s.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  v.setUint32(4, 36 + len * 4, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); // PCM
  v.setUint16(22, 2, true); // Stereo
  v.setUint32(24, sr, true);
  v.setUint32(28, sr * 4, true);
  v.setUint16(32, 4, true);
  v.setUint16(34, 16, true);
  writeStr(36, 'data');
  v.setUint32(40, len * 4, true);

  let o = 44;
  for (let i = 0; i < len; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    v.setInt16(o, l * 32767 | 0, true);
    o += 2;
    v.setInt16(o, r * 32767 | 0, true);
    o += 2;
  }

  return new Blob([buf], { type: 'audio/wav' });
}

export function downloadWAV(audioData, filename) {
  const blob = encodeWAV(audioData.left, audioData.right, SR);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
