// === SAMPLE-BASED AUDIO LAYER ===
// Hybrid synthesis + samples for fuller sound

import { SR } from './constants.js';
import { mix, scale } from './synthesis.js';
import { lp1, hp1 } from './filters.js';
import { SAMPLE_URLS, SAMPLE_CATEGORIES, getSampleRoundRobin, resetRoundRobin } from './sample-config.js';

// Sample cache to avoid repeated fetches
const sampleCache = new Map();

// Fallback: Generate sample-like sounds procedurally when samples unavailable
export async function loadSample(name, useProceduralFallback = true) {
  // Check cache first
  if (sampleCache.has(name)) {
    return sampleCache.get(name);
  }

  const url = SAMPLE_URLS[name];
  if (!url) {
    if (useProceduralFallback) {
      return generateProceduralSample(name);
    }
    return null;
  }

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to load ${name}`);

    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await decodeAudioData(arrayBuffer);

    sampleCache.set(name, audioBuffer);
    return audioBuffer;
  } catch (e) {
    console.warn(`Sample ${name} not available, using procedural fallback`);
    if (useProceduralFallback) {
      return generateProceduralSample(name);
    }
    return null;
  }
}

// Decode WAV audio data
async function decodeAudioData(arrayBuffer) {
  const dataView = new DataView(arrayBuffer);

  // Check WAV header
  if (dataView.getUint32(0, false) !== 0x52494646) { // "RIFF"
    throw new Error('Not a valid WAV file');
  }

  const format = dataView.getUint32(8, false);
  if (format !== 0x57415645) { // "WAVE"
    throw new Error('Not a valid WAV file');
  }

  // Find fmt chunk
  let offset = 12;
  let fmtChunk = null;
  let dataChunk = null;

  while (offset < arrayBuffer.byteLength) {
    const chunkId = dataView.getUint32(offset, false);
    const chunkSize = dataView.getUint32(offset + 4, true);

    if (chunkId === 0x666d7420) { // "fmt "
      fmtChunk = { offset: offset + 8, size: chunkSize };
    } else if (chunkId === 0x64617461) { // "data"
      dataChunk = { offset: offset + 8, size: chunkSize };
      break;
    }

    offset += 8 + chunkSize;
  }

  if (!fmtChunk || !dataChunk) {
    throw new Error('Invalid WAV structure');
  }

  // Read format
  const numChannels = dataView.getUint16(fmtChunk.offset + 2, true);
  const sampleRate = dataView.getUint32(fmtChunk.offset + 4, true);
  const bitsPerSample = dataView.getUint16(fmtChunk.offset + 14, true);

  // Read samples
  const samples = new Float32Array(dataChunk.size / (bitsPerSample / 8) / numChannels);

  if (bitsPerSample === 16) {
    for (let i = 0; i < samples.length; i++) {
      const sampleOffset = dataChunk.offset + i * numChannels * 2;
      let sum = 0;
      for (let ch = 0; ch < numChannels; ch++) {
        sum += dataView.getInt16(sampleOffset + ch * 2, true) / 32768;
      }
      samples[i] = sum / numChannels;
    }
  } else if (bitsPerSample === 24) {
    for (let i = 0; i < samples.length; i++) {
      const sampleOffset = dataChunk.offset + i * numChannels * 3;
      let sum = 0;
      for (let ch = 0; ch < numChannels; ch++) {
        const b1 = dataView.getUint8(sampleOffset + ch * 3);
        const b2 = dataView.getUint8(sampleOffset + ch * 3 + 1);
        const b3 = dataView.getUint8(sampleOffset + ch * 3 + 2);
        const val = (b1 | (b2 << 8) | (b3 << 16)) >> 8;
        sum += val / 8388608;
      }
      samples[i] = sum / numChannels;
    }
  } else if (bitsPerSample === 32) {
    for (let i = 0; i < samples.length; i++) {
      const sampleOffset = dataChunk.offset + i * numChannels * 4;
      let sum = 0;
      for (let ch = 0; ch < numChannels; ch++) {
        sum += dataView.getFloat32(sampleOffset + ch * 4, true);
      }
      samples[i] = sum / numChannels;
    }
  }

  return { samples, sampleRate };
}

// Procedural fallback samples
function generateProceduralSample(name) {
  const n = SR * 2; // 2 second max
  const samples = new Float32Array(n);

  if (name.includes('kick')) {
    // Deep psy kick
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const f = 45 + 100 * Math.exp(-20 * t);
      samples[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-5 * t) * 0.9;
    }
  } else if (name.includes('snare') || name.includes('rim')) {
    // Snare with noise character
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const tone = Math.sin(2 * Math.PI * 200 * t) * Math.exp(-15 * t);
      const noise = Math.sin(2 * Math.PI * 3000 * t) * Math.sin(2 * Math.PI * 500 * t) * Math.exp(-10 * t) * 0.5;
      samples[i] = (tone + noise) * 0.7;
    }
  } else if (name.includes('hihat') || name.includes('shaker')) {
    // High frequency percussion
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      samples[i] = (
        Math.sin(2 * Math.PI * 8000 * t) * 0.3 +
        Math.sin(2 * Math.PI * 12000 * t) * 0.2
      ) * Math.exp(-40 * t);
    }
  } else if (name.includes('texture')) {
    // Noise textures
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      samples[i] = Math.sin(2 * Math.PI * 1000 * t + Math.sin(2 * Math.PI * 100 * t)) * 0.1;
    }
  } else if (name.includes('bass')) {
    // Sub bass
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      samples[i] = Math.sin(2 * Math.PI * 55 * t) * Math.exp(-2 * t) * 0.8;
    }
  }

  return { samples, sampleRate: SR };
}

// Play a sample at a specific time
export function playSample(output, sample, position, volume = 1.0, pitch = 1.0) {
  if (!sample || !sample.samples) return;

  const src = sample.samples;
  const len = output.length;
  const srcLen = src.length;

  // Resample if pitch differs from 1.0
  if (pitch === 1.0) {
    for (let i = 0; i < srcLen && position + i < len; i++) {
      if (position + i >= 0) {
        output[position + i] += src[i] * volume;
      }
    }
  } else {
    // Pitch shift via resampling
    const resampleFactor = 1 / pitch;
    for (let i = 0; i < srcLen && Math.floor(i * resampleFactor) + position < len; i++) {
      const outIdx = Math.floor(i * resampleFactor) + position;
      if (outIdx >= 0 && outIdx < len) {
        output[outIdx] += src[i] * volume;
      }
    }
  }
}

// Layer multiple samples for fullness
export function layerSamples(samples, volumes, duration) {
  const n = duration * SR;
  const output = new Float32Array(n);

  samples.forEach((sample, idx) => {
    if (sample && sample.samples) {
      const vol = volumes[idx] || 1.0;
      playSample(output, sample, 0, vol);
    }
  });

  return output;
}

// Create a drum hit by layering synthesized + sample
export async function createHybridDrum(type, duration) {
  const n = duration * SR;
  const output = new Float32Array(n);

  // Load appropriate sample
  let sampleName = null;
  let synthFunc = null;

  switch (type) {
    case 'kick':
      sampleName = 'kick_deep';
      synthFunc = () => {
        const s = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const t = i / SR;
          const f = 50 + 80 * Math.exp(-25 * t);
          s[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-8 * t);
        }
        return s;
      };
      break;
    case 'snare':
      sampleName = 'snare_909';
      synthFunc = () => {
        const s = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const t = i / SR;
          s[i] = Math.sin(2 * Math.PI * 180 * t) * Math.exp(-18 * t) * 0.5;
        }
        return s;
      };
      break;
    case 'hihat':
      sampleName = 'hihat_closed';
      synthFunc = () => {
        const s = new Float32Array(n);
        for (let i = 0; i < n; i++) {
          const t = i / SR;
          s[i] = (
            Math.sin(2 * Math.PI * 8000 * t) * 0.5 +
            Math.sin(2 * Math.PI * 10000 * t) * 0.3
          ) * Math.exp(-50 * t);
        }
        return s;
      };
      break;
  }

  // Try to load sample
  if (sampleName) {
    try {
      const sample = await loadSample(sampleName);
      if (sample) {
        playSample(output, sample, 0, 0.7);
      }
    } catch (e) {
      console.warn(`Could not load sample ${sampleName}`);
    }
  }

  // Layer synthesis
  if (synthFunc) {
    const synth = synthFunc();
    for (let i = 0; i < n; i++) {
      output[i] = output[i] * 0.6 + synth[i] * 0.4;
    }
  }

  return output;
}

// Create a fuller texture layer
export async function createHybridTexture(type, duration) {
  const n = duration * SR;
  const output = new Float32Array(n);

  // Load texture sample if available
  const sampleNames = {
    ethnic: 'texture_ethnic',
    industrial: 'texture_industrial',
    wind: 'texture_wind',
    vinyl: 'texture_vinyl'
  };

  const sampleName = sampleNames[type];
  if (sampleName) {
    try {
      const sample = await loadSample(sampleName);
      if (sample) {
        // Loop the sample to fill duration
        const src = sample.samples;
        for (let i = 0; i < n; i++) {
          output[i] = src[i % src.length] * 0.5;
        }
      }
    } catch (e) {
      // Fall through to procedural
    }
  }

  // Layer procedural texture
  const procTexture = generateProceduralSample(`texture_${type}`).samples;
  for (let i = 0; i < n; i++) {
    output[i] = output[i] * 0.7 + procTexture[i % procTexture.length] * 0.3;
  }

  return output;
}

// Preload common samples for instant playback
export async function preloadSamples() {
  const essential = ['kick_deep', 'snare_909', 'hihat_closed', 'texture_vinyl'];
  const promises = essential.map(name => loadSample(name));
  await Promise.all(promises);
  console.log('Essential samples preloaded');
}

// Clear sample cache
export function clearSampleCache() {
  sampleCache.clear();
}
