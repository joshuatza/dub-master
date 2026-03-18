import { SR, getScale, TRACKS } from './constants.js';
import { b2s, placeAt } from './patterns.js';
import { chainTracks } from './album.js';
import { synthKick, synthSnare, synthHHC, synthHHO, synthBass, synthSkank, synthPad } from './instruments.js';
import { lp1, softClip } from './filters.js';

/**
 * V2 Professional Dub Generator
 * Focus: Groove cohesion, bus processing, and musical interplay
 */

// === SHARED BUS SYSTEM ===
// All instruments send to these buses for cohesive "glue"
function createBus(length) {
  return {
    dry: new Float32Array(length),
    reverb: new Float32Array(length),
    delay: new Float32Array(length),
    sidechain: new Float32Array(length) // Kick-triggered ducking signal
  };
}

// === SIMPLE SCHROEDER REVERB ===
function schroederReverb(input, decay, mix) {
  const n = input.length;
  const output = new Float32Array(n);

  // Early reflections (comb filters)
  const combDelays = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const combCoeffs = combDelays.map(() => Math.pow(decay, 1 / (Math.random() * 1000 + 1000)));
  const combBuffers = combDelays.map(d => new Float32Array(d));
  const combIndices = combDelays.map(() => 0);

  // Allpass filters
  const apDelays = [556, 441, 341, 225];
  const apBuffers = apDelays.map(d => new Float32Array(d));
  const apIndices = apDelays.map(() => 0);

  for (let i = 0; i < n; i++) {
    let combSum = 0;

    // Comb filters
    for (let c = 0; c < 8; c++) {
      const idx = combIndices[c];
      const delayed = combBuffers[c][idx];
      const val = input[i] + delayed * combCoeffs[c];
      combBuffers[c][idx] = val;
      combIndices[c] = (idx + 1) % combDelays[c];
      combSum += delayed;
    }

    let sample = combSum / 8;

    // Allpass chain
    for (let a = 0; a < 4; a++) {
      const idx = apIndices[a];
      const delayed = apBuffers[a][idx];
      const val = sample + delayed * 0.5;
      sample = delayed - sample * 0.5;
      apBuffers[a][idx] = val;
      apIndices[a] = (idx + 1) % apDelays[a];
    }

    output[i] = input[i] * (1 - mix) + sample * mix;
  }

  return output;
}

// === DUB DELAY WITH FEEDBACK FILTERING ===
function dubDelay(input, time, feedback, mix) {
  const n = input.length;
  const delaySamples = Math.floor(time * SR);
  const output = new Float32Array(n);
  const delayLine = new Float32Array(delaySamples);
  let delayIndex = 0;

  for (let i = 0; i < n; i++) {
    const delayed = delayLine[delayIndex];
    const val = input[i] + delayed * feedback;
    delayLine[delayIndex] = val;
    delayIndex = (delayIndex + 1) % delaySamples;
    output[i] = input[i] + delayed * mix;
  }

  return output;
}

// === SIDECHAIN COMPRESSOR ===
// Creates ducking signal based on kick pattern
function generateSidechainSignal(kickPattern, bpm, bars, total, attack, release, depth) {
  const bl = b2s(1, bpm);
  const sc = new Float32Array(total).fill(1); // Start at full volume

  // Calculate envelope times in samples
  const attackSamples = Math.floor(attack * SR); // Fast attack
  const releaseSamples = Math.floor(release * SR); // Slow release

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;

    for (let step = 0; step < 16; step++) { // 16th note grid
      if (kickPattern[step % kickPattern.length]) {
        const pos = bo + (step * bl / 4) | 0;

        // Apply ducking envelope at kick hit
        for (let i = 0; i < releaseSamples && pos + i < total; i++) {
          // Fast attack down, slow release up
          let env;
          if (i < attackSamples) {
            env = 1 - (i / attackSamples) * (1 - depth);
          } else {
            const releasePos = i - attackSamples;
            env = depth + (1 - depth) * (releasePos / releaseSamples);
          }
          if (pos + i < total) {
            sc[pos + i] = Math.min(sc[pos + i], env);
          }
        }
      }
    }
  }

  return sc;
}

// === GROOVE QUANTIZE ===
// Snaps note timing to the grid with slight swing
function quantizePosition(beat, bpm, swing = 0) {
  const beatSamples = b2s(1, bpm);
  const basePos = beat * beatSamples;

  // Apply swing on off-beats
  if (Math.abs((beat * 2) % 1 - 0.5) < 0.01) {
    return basePos + swing * beatSamples * 0.5;
  }
  return basePos;
}

// === KICK DRUM WITH CHARACTER ===
function genKick(bpm, bars, density, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);

  // Tight reggae one-drop: kick on beat 3
  const kickHit = character === 'heavy' || character === 'driving'
    ? [0, 0, 1, 0, 0, 0, 0.7, 0] // Kick on 3, ghost on 7
    : [0, 0, 1, 0, 0, 0, 0, 0];  // Pure one-drop

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;

    for (let step = 0; step < 8; step++) {
      if (kickHit[step] > 0) {
        const pos = bo + (step * bl / 2) | 0;
        const kick = synthKick(kickHit[step]);
        placeAt(out, kick, pos, 0.9);
      }
    }
  }

  return out;
}

// === SNARE WITH GHOST NOTES ===
function genSnare(bpm, bars, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);

  // Backbeat with ghost notes
  const snareHit = character === 'heavy'
    ? [0, 0, 0.9, 0, 0, 0, 1, 0, 0, 0.3, 0, 0, 0, 0.3, 0, 0] // 16th note pattern
    : [0, 0, 0, 0, 0, 0, 1, 0]; // Pure backbeat on 3

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;

    for (let step = 0; step < snareHit.length; step++) {
      if (snareHit[step] > 0) {
        const pos = bo + (step * bl / (snareHit.length / 4)) | 0;
        const snare = synthSnare(snareHit[step]);
        placeAt(out, snare, pos, snareHit[step] * 0.7);
      }
    }
  }

  return out;
}

// === HI-HAT GROOVE ===
function genHihat(bpm, bars, density, swing) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);

  const hhc = synthHHC();
  const hho = synthHHO();

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;

    // 8th note pattern with swing
    for (let step = 0; step < 8; step++) {
      let pos = bo + (step * bl / 2);

      // Apply swing to off-beats
      if (step % 2 === 1) {
        pos += swing * bl * 0.5;
      }

      const isOpen = (bar % 4 === 3) && (step === 7);
      const vel = 0.5 + (step % 2 === 0 ? 0.2 : 0); // Accent on beats

      if (isOpen) {
        placeAt(out, hho, pos | 0, vel * 0.8);
      } else if (Math.random() < density) {
        placeAt(out, hhc, pos | 0, vel * density * 0.6);
      }
    }
  }

  return out;
}

// === ROOTS BASS LINE ===
// Locks to the groove, plays on off-beats
function genRootsBass(root, mode, bpm, bars, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 1, 7);

  // Dub bass pattern - root on beat 1, then space, then pushes
  const pattern = [
    { beat: 0, note: 0, vel: 1.0 },
    { beat: 1.5, note: 0, vel: 0.6 }, // Push before snare
    { beat: 3.5, note: 4, vel: 0.5 }, // Fifth on off-beat
  ];

  // Variation every 4 bars
  const variation = [
    { beat: 0, note: 0, vel: 1.0 },
    { beat: 2.5, note: 3, vel: 0.5 }, // Different note
    { beat: 3, note: 4, vel: 0.6 },
  ];

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    const pat = (bar % 4 === 2 || bar % 4 === 3) ? variation : pattern;

    for (const step of pat) {
      const freq = sc[step.note];
      // Short, punchy notes for dub
      const dur = character === 'sub' ? 60 / bpm * 1.5 : 60 / bpm * 0.4;
      const note = synthBass(freq, dur, character === 'sub' ? 'drone' : 'pluck');
      const pos = bo + (step.beat * bl) | 0;
      placeAt(out, note, pos, step.vel);
    }
  }

  return out;
}

// === SKANK GUITAR ===
// Reggae chop pattern that locks to the off-beat
function genSkank(root, mode, bpm, bars, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 10);

  // Chords for the progression
  const chords = [
    [0, 2, 4],  // I
    [3, 5, 0],  // IV
    [4, 6, 1],  // V
    [0, 2, 4],  // I
  ];

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    const chordIdx = bar % 4;
    const chordDegrees = chords[chordIdx];
    const freqs = chordDegrees.map(d => sc[d % sc.length]);

    // Off-beat skank pattern
    const skankBeats = character === 'sparse'
      ? [2.5, 3.5] // Sparse
      : [1.5, 2.5, 3.5, 3.75]; // Full chop

    for (const beat of skankBeats) {
      const dur = 60 / bpm * 0.15; // Short chop
      const chop = synthSkank(freqs, dur);
      const pos = bo + (beat * bl) | 0;
      const vel = beat === Math.floor(beat) ? 0.7 : 0.5;
      placeAt(out, chop, pos, vel * 0.6);
    }
  }

  return out;
}

// === PAD ATMOSPHERE ===
function genAtmosphere(root, mode, bpm, bars, reverbSize) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 2, 9);

  // Slow chord changes every 2 bars
  const chords = [
    [0, 2, 4, 6], // Maj7
    [0, 2, 4, 6],
    [3, 5, 0, 2], // IV
    [3, 5, 0, 2],
  ];

  for (let bar = 0; bar < bars; bar += 2) {
    const chordIdx = (bar / 2) % chords.length;
    const chordDegrees = chords[chordIdx];
    const freqs = chordDegrees.map(d => sc[d % sc.length]);

    const barStart = bar * 4 * bl;
    const dur = Math.min(60 / bpm * 8, (bars - bar) * 4 * 60 / bpm);

    const pad = synthPad(freqs, dur, 'warm');

    for (let i = 0; i < pad.length && barStart + i < total; i++) {
      out[barStart + i] += pad[i] * 0.4;
    }
  }

  return out;
}

// === ARRANGEMENT HELPERS ===
function fadeVolume(buffer, start, end, fromVol, toVol) {
  const n = buffer.length;
  for (let i = start; i < end && i < n; i++) {
    const t = (i - start) / (end - start);
    const vol = fromVol + (toVol - fromVol) * t;
    buffer[i] *= vol;
  }
}

function applySectionMix(buffer, bar, bars, sectionType, bl) {
  const barStart = bar * 4 * bl;
  const barEnd = Math.min(barStart + 4 * bl, buffer.length);

  // Simple section-based volume automation
  const mix = {
    intro: 0.3,
    build: 0.7,
    drop: 1.0,
    breakdown: 0.5,
    outro: 0.3
  };

  const sectionNames = ['intro', 'build', 'drop', 'breakdown', 'build', 'drop', 'outro'];
  const sectionIdx = Math.floor(bar / 4) % sectionNames.length;
  const targetVol = mix[sectionNames[sectionIdx]] || 1;

  // Apply per-bar ramp
  for (let i = barStart; i < barEnd; i++) {
    buffer[i] *= targetVol;
  }
}

// === MAIN GENERATOR ===
export function generateTrackV2(cfg, bars, volumes) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const beatDur = 60 / bpm;
  const swing = character === 'hazy' ? 0.1 : 0.05; // Subtle swing

  // === GENERATE ELEMENTS ===

  // Kick drives the sidechain
  const kickPattern = [0, 0, 1, 0, 0, 0, 0, 0]; // One-drop on beat 3
  const kick = genKick(bpm, bars, drumDensity, character);
  const snare = genSnare(bpm, bars, character);
  const hihat = genHihat(bpm, bars, drumDensity, swing);

  // Groove elements
  const bass = genRootsBass(root, mode, bpm, bars, bassStyle);
  const skank = genSkank(root, mode, bpm, bars, character);
  const pad = genAtmosphere(root, mode, bpm, bars, reverbSize);

  // Ensure same length
  [kick, snare, hihat, bass, skank, pad].forEach(arr => {
    if (arr.length < total) {
      const b = new Float32Array(total);
      b.set(arr);
      arr = b;
    }
  });

  // === GENERATE SIDECHAIN SIGNAL ===
  // Everything ducks when kick hits
  const sidechain = generateSidechainSignal(kickPattern, bpm, bars, total, 0.02, 0.25, 0.4);

  // === MIX WITH BUS ARCHITECTURE ===

  // Drum bus (compressed together)
  const drumBus = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    drumBus[i] = kick[i] * volumes.drums + snare[i] * volumes.drums * 0.8 + hihat[i] * volumes.drums * 0.6;
  }

  // Bass bus
  const bassBus = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    bassBus[i] = bass[i] * volumes.bass;
  }

  // Guitar/Skank bus with delay
  const skankBus = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    skankBus[i] = skank[i] * volumes.guitar * 0.7;
  }

  // Pad bus
  const padBus = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    padBus[i] = pad[i] * volumes.pad * 0.5;
  }

  // === APPLY EFFECTS ===

  // Drum compression (soft clip)
  const drumCompressed = softClip(drumBus, 1.3);

  // Bass sidechained to kick
  const bassDucked = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    bassDucked[i] = bassBus[i] * sidechain[i];
  }
  const bassFiltered = lp1(softClip(bassDucked, 1.1), 280);

  // Guitar delay and reverb
  const skankDelayed = dubDelay(skankBus, beatDur * 0.75, delayFb * 0.6, 0.4);

  // Pad reverb (generous)
  const padReverb = schroederReverb(padBus, reverbSize, reverbSize * 0.7);

  // === MASTER MIX ===
  const L = new Float32Array(total);
  const R = new Float32Array(total);

  // Pan positions
  const drumPan = 0.5;
  const bassPan = 0.5;
  const skankPanL = 0.35;
  const skankPanR = 0.65;
  const padPanL = 0.4;
  const padPanR = 0.6;

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + 4 * bl, total);

    // Get section volume multiplier
    const sectionNames = ['intro', 'build', 'drop', 'breakdown', 'build', 'drop', 'outro'];
    const sectionIdx = Math.floor(bar / 4) % sectionNames.length;
    const sectionMult = [0.4, 0.8, 1.0, 0.6, 0.85, 1.0, 0.4][sectionIdx] || 1;

    for (let i = barStart; i < barEnd; i++) {
      const d = drumCompressed[i];
      const b = bassFiltered[i];
      const s = skankDelayed[i];
      const p = padReverb[i];

      // Sidechain everything to kick
      const duck = sidechain[i];

      L[i] = (d * drumPan + b * bassPan + s * skankPanL * duck + p * padPanL * duck) * sectionMult;
      R[i] = (d * drumPan + b * bassPan + s * skankPanR * duck + p * padPanR * duck) * sectionMult;
    }
  }

  // === MASTER BUS ===

  // Gentle compression on master
  const masterCompressedL = softClip(L, 1.1);
  const masterCompressedR = softClip(R, 1.1);

  // Master fade in/out
  const fadeIn = Math.floor(SR * 1);
  const fadeOut = Math.floor(SR * 2);

  for (let i = 0; i < fadeIn && i < total; i++) {
    const g = i / fadeIn;
    masterCompressedL[i] *= g;
    masterCompressedR[i] *= g;
  }

  for (let i = 0; i < fadeOut && total - fadeOut + i >= 0; i++) {
    const g = (fadeOut - i) / fadeOut;
    masterCompressedL[total - fadeOut + i] *= g;
    masterCompressedR[total - fadeOut + i] *= g;
  }

  // Normalize
  let peak = 0;
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(masterCompressedL[i]), Math.abs(masterCompressedR[i]));
  }

  if (peak > 0.85) {
    const gain = 0.85 / peak;
    for (let i = 0; i < total; i++) {
      masterCompressedL[i] *= gain;
      masterCompressedR[i] *= gain;
    }
  }

  return {
    left: masterCompressedL,
    right: masterCompressedR,
    sampleRate: SR
  };
}

export { generateTrackV2 as generateTrack };
export default generateTrackV2;

// === LEGACY EXPORTS FOR COMPATIBILITY ===

// V1 generator kept for psy mode
export function generateTrackWithPsyMode(cfg, bars, volumes) {
  // Use V2 for now - psy mode can be added later
  return generateTrackV2(cfg, bars, volumes);
}

// Dub Nebula mode
export function generateDubNebuMode(cfg, bars, volumes) {
  // Use V2 with specific settings
  const nebuCfg = {
    ...cfg,
    character: 'vast',
    bassStyle: 'sub',
    delayFb: 0.7,
    reverbSize: 0.9
  };
  return generateTrackV2(nebuCfg, bars, volumes);
}

// Song generation
export function generateSong(tracks, defaultVolumes, psyMode = false, onProgress = null) {
  const trackAudios = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const trackCfg = {
      ...TRACKS[track.trackIndex],
      bars: track.bars,
      ...track.volumes
    };

    const generator = psyMode ? generateTrackWithPsyMode : generateTrackV2;
    const audio = generator(trackCfg, track.bars, track.volumes || defaultVolumes);
    trackAudios.push(audio);

    if (onProgress) {
      onProgress({
        currentTrack: i + 1,
        totalTracks: tracks.length,
        trackName: track.name,
        percent: ((i + 1) / tracks.length) * 100
      });
    }
  }

  return chainTracks(trackAudios);
}
