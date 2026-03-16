import { SR, getScale, TRACKS } from './constants.js';
import { b2s, placeAt } from './patterns.js';
import { genDrums, genBass, genGuitar, genPad, genMelodica } from './patterns.js';
import { chainTracks } from './album.js';
import {
  synthReeseBass, synthAcidLine, synthArpeggio, synthGlitchPerc,
  synthSpectralPad, synthTextureFreeze, synthPsyRiser, synthPsyBassHit,
  synthGranular, synthKick, synthSnare, synthRim, synthHHC, synthMelodica, synthSkank
} from './instruments.js';
import {
  dubDelay, reverb, chorus, haasWiden, sidechain,
  filterSweep, granularDelay, glitch,
  sidechainHeavy, delayThrow, filterSweepAuto, bitCrush, psyReverb
} from './effects.js';
import { lp1, softClip } from './filters.js';

export function generateTrack(cfg, bars, volumes, psyMode = false) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const delayTime = 60 / bpm * 0.75;

  // In psy mode, adjust some parameters
  const effectiveDensity = psyMode ? Math.min(drumDensity * 1.3, 1) : drumDensity;
  const effectiveReverb = psyMode ? Math.min(reverbSize * 1.1, 1) : reverbSize;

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

  // Dub mixing dropouts - deterministic pattern (every 4th bar)
  const barLen = bl * 4;
  const doDropouts = !psyMode && character !== "driving";
  if (doDropouts) {
    for (let bar = 0; bar < bars; bar++) {
      const s = bar * barLen;
      const e = Math.min(s + barLen, total);
      // Dropouts on bars 3, 7, 11... (every 4th bar starting at 3)
      if ((bar + 1) % 4 === 0) {
        for (let i = s; i < e; i++) drums[i] *= 0.1;
      }
      // Guitar dropout on bars 5, 13, 21... (every 8th bar starting at 5)
      if ((bar + 3) % 8 === 0) {
        for (let i = s; i < e; i++) guitar[i] *= 0.05;
      }
    }
  }

  // Psy mode: add subtle shimmer to pad - deterministic phase modulation
  if (psyMode) {
    const shimmer = new Float32Array(pad.length);
    for (let i = 0; i < pad.length; i++) {
      const t = i / SR;
      shimmer[i] = pad[i] * 0.3 * Math.sin(2 * Math.PI * 0.5 * t);
    }
    for (let i = 0; i < pad.length; i++) {
      pad[i] = pad[i] * 0.85 + shimmer[i];
    }
  }

  // Stereo mix with volume controls
  const L = new Float32Array(total);
  const R = new Float32Array(total);
  const vd = volumes.drums;
  const vb = volumes.bass;
  const vg = volumes.guitar;
  const vp = volumes.pad;
  const vm = volumes.melodica;
  const gPanL = 0.7;
  const gPanR = 1.0; // guitar slightly right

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

// Dub Nebula - Special Space Dub Reggae Mode
export function generateDubNebuMode(cfg, bars, volumes) {
  const { key: root, mode, bpm } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const beatDur = 60 / bpm;
  const barDur = beatDur * 4;

  const sc = getScale(root, mode, 2, 14);

  // === DUB NEBULA - CAVERNOUS SPACE DUB ===

  // 1. CAVERNOUS BASS - Deep sub with lots of space
  let bass = new Float32Array(total);
  const bassPattern = [
    { note: 0, dur: 2 }, { note: null, dur: 2 },
    { note: 4, dur: 1.5 }, { note: null, dur: 2.5 },
    { note: 0, dur: 3 }, { note: null, dur: 1 },
    { note: 3, dur: 2 }, { note: null, dur: 2 }
  ];

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    let beatPos = 0;

    for (const step of bassPattern) {
      if (step.note !== null) {
        const freq = sc[step.note] * 0.5; // Deep octave
        const note = synthReeseBass(freq, step.dur * beatDur, 15);
        const pos = barStart + (beatPos * beatDur * SR) | 0;
        for (let i = 0; i < note.length && pos + i < total; i++) {
          bass[pos + i] += note[i] * 0.9;
        }
      }
      beatPos += step.dur;
    }
  }

  // 2. CRISP SYNCOPATED DRUMS - Reggae one-drop with space
  let drums = new Float32Array(total);
  const kick = synthKick(0.5);
  const snare = synthSnare(0.3);
  const rim = synthRim();
  const hhc = synthHHC();

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;

    // One-drop pattern: kick on 3, snare on 3 with space
    const kickPos = barStart + (2 * bl); // Beat 3
    const snarePos = barStart + (2 * bl) + (bl / 2); // Slightly after
    const rimPos = barStart + (3 * bl) + (bl / 2); // Off-beat

    placeAt(drums, kick, kickPos, 0.85);
    placeAt(drums, snare, snarePos, 0.6);
    placeAt(drums, rim, rimPos, 0.4);

    // Sparse hihat on off-beats
    for (let beat = 0; beat < 4; beat++) {
      if (beat % 2 === 1) {
        const hhcPos = barStart + (beat * bl) + (bl / 2);
        placeAt(drums, hhc, hhcPos, 0.3);
      }
    }
  }

  // 3. ECHO-LADEN GUITAR CHOPS - Dub skanks with heavy delay
  let guitar = new Float32Array(total);
  const chopPattern = [
    { beat: 1.5, dur: 0.5 }, { beat: 3, dur: 0.5 },
    { beat: 0, dur: 0.25 }, { beat: 2.5, dur: 0.75 },
    { beat: 1, dur: 0.5 }, { beat: 3.5, dur: 0.5 }
  ];

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;

    // Syncopated chops
    for (let i = 0; i < chopPattern.length; i++) {
      const chop = chopPattern[i];
      const chord = [sc[0], sc[4], sc[7]]; // Major triad
      const chopSound = synthSkank(chord, chop.dur * beatDur);
      const pos = barStart + (chop.beat * bl) | 0;

      if (pos < total) {
        for (let j = 0; j < chopSound.length && pos + j < total; j++) {
          guitar[pos + j] += chopSound[j] * 0.5;
        }
      }
    }
  }

  // Heavy dub delay on guitar
  guitar = dubDelay(guitar, beatDur * 0.75, 0.7, 0.6, 1500);
  guitar = reverb(guitar, 0.9, 0.5);

  // 4. ANALOG SYNTHS & PSYCHEDELIC EFFECTS
  let synth = new Float32Array(total);
  let effects = new Float32Array(total);

  // Swirling analog synth pad
  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const note = sc[0] * 2; // One octave up
    const pad = synthSpectralPad([note, note * 1.5], barDur);

    for (let i = 0; i < pad.length && barStart + i < total; i++) {
      synth[barStart + i] += pad[i] * 0.4;
    }
  }

  // Psychedelic risers on transitions
  const riserBars = [3, 7, 11, 15, 19, 23, 27, 31];
  for (const bar of riserBars) {
    if (bar < bars) {
      const riserStart = bar * 4 * bl;
      const riserLen = Math.min(barDur, (total - riserStart) / SR);
      if (riserLen > 0) {
        const riserNote = synthPsyRiser(riserLen, 100, 6000);
        for (let i = 0; i < riserNote.length && riserStart + i < total; i++) {
          effects[riserStart + i] += riserNote[i] * 0.35;
        }
      }
    }
  }

  // Filter sweeps on synth
  synth = filterSweepAuto(synth, 200, 4000, bars * barDur, 0.4);
  synth = psyReverb(synth, 0.95, 0.6, 0.8);

  // 5. SPARSE KEYS - Melodica fading in/out
  let melodica = new Float32Array(total);
  const keyPhrases = [
    { bar: 1, note: 4, dur: 2 },
    { bar: 3, note: 2, dur: 1.5 },
    { bar: 6, note: 0, dur: 3 },
    { bar: 10, note: 5, dur: 2 },
    { bar: 14, note: 3, dur: 1.5 }
  ];

  for (const phrase of keyPhrases) {
    if (phrase.bar < bars) {
      const pos = phrase.bar * 4 * bl;
      const freq = sc[phrase.note];
      const note = synthMelodica(freq, phrase.dur * beatDur);

      // Fade in/out envelope
      const fadeSamples = (0.5 * SR) | 0;
      for (let i = 0; i < note.length && pos + i < total; i++) {
        let env = 1;
        if (i < fadeSamples) env = i / fadeSamples;
        if (i > note.length - fadeSamples) env = (note.length - i) / fadeSamples;
        melodica[pos + i] += note[i] * env * 0.5;
      }
    }
  }

  // Heavy delay on melodica
  melodica = dubDelay(melodica, beatDur * 0.5, 0.65, 0.5, 2000);
  melodica = reverb(melodica, 0.85, 0.5);

  // === EFFECTS CHAIN ===

  // Bass sidechain and processing
  bass = sidechainHeavy(bass, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.6);
  bass = lp1(softClip(bass, 1.2), 200);

  // === MIX ===
  const L = new Float32Array(total);
  const R = new Float32Array(total);

  const vd = volumes.drums;
  const vb = volumes.bass;
  const vg = volumes.guitar;
  const vp = volumes.pad;
  const vm = volumes.melodica;

  for (let i = 0; i < total; i++) {
    const gL = guitar[i] * 0.7;
    const gR = guitar[i];

    L[i] = drums[i] * vd * 0.9 +
           bass[i] * vb * 1.1 +
           gL * vg +
           synth[i] * vp * 0.9 +
           melodica[i] * vm * 0.8 +
           effects[i] * 0.4;

    R[i] = drums[i] * vd * 0.9 +
           bass[i] * vb * 1.1 +
           gR * vg +
           synth[i] * vp * 1.1 +
           melodica[i] * vm * 0.8 +
           effects[i] * 0.4;
  }

  // Fades
  const fadeIn = SR * 3 | 0;
  const fadeOut = SR * 4 | 0;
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

// v5: Full Psybient Mode with proper genre structure
export function generateTrackWithPsyMode(cfg, bars, volumes) {
  const { key: root, mode, bpm, character, delayFb, reverbSize, bassStyle, drumDensity } = cfg;
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const beatDur = 60 / bpm;
  const barDur = beatDur * 4;

  // Get scale for melodic content
  const sc = getScale(root, mode, 2, 14);

  // === PSYBIENT ARRANGEMENT STRUCTURE ===
  // 8 or 16 bar sections with proper psybient flow
  const sectionSize = bars >= 16 ? 16 : 8;
  const numSections = Math.ceil(bars / (sectionSize / 4)); // in bars

  // === BASE LAYERS - DOUBLED FOR PSY MODE ===
  // Double drums for more impact
  let drums = genDrums(bpm, bars, Math.min(drumDensity * 1.4, 1), character);
  let drums2 = genDrums(bpm, bars, Math.min(drumDensity * 1.2, 1), character); // Layer 2

  // Double bass - sub + melodic
  let bass = genBass(root, mode, bpm, bars, bassStyle, character);
  let bass2 = genBass(root, mode, bpm, bars, "melodic", character); // Layer 2

  // Guitar + extra guitar layer
  let guitar = genGuitar(root, mode, bpm, bars, character);
  let guitar2 = genGuitar(root, mode, bpm, bars, character); // Layer 2

  // Pad layers
  let pad = genPad(root, mode, bpm, bars);
  let pad2 = genPad(root, mode, bpm, bars); // Layer 2

  // Double melodica for richness
  let melodica = genMelodica(root, mode, bpm, bars);
  let melodica2 = genMelodica(root, mode, bpm, bars); // Layer 2

  // Ensure same length - ALL layers
  const allBaseLayers = [drums, drums2, bass, bass2, guitar, guitar2, pad, pad2, melodica, melodica2];
  [drums, drums2, bass, bass2, guitar, guitar2, pad, pad2, melodica, melodica2] = allBaseLayers.map(a => {
    if (a.length < total) {
      const b = new Float32Array(total);
      b.set(a);
      return b;
    }
    return a.slice(0, total);
  });

  // === NEW PSYBIENT INSTRUMENT LAYERS ===

  // 1. REESE BASS - Foundation layer (detuned, wide, modulated)
  let reeseBass = new Float32Array(total);
  const reesePattern = [sc[0], sc[0], sc[4], sc[3]]; // Simple progression
  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const freq = reesePattern[bar % reesePattern.length];
    const noteDur = barDur;

    // Intro: bars 0-1 no reese, Build: bars 2-7 partial, Drop: full
    let volume = 0;
    if (bar >= 4) volume = 0.6; // Full from bar 4
    else if (bar >= 2) volume = 0.3; // Partial from bar 2

    if (volume > 0) {
      const note = synthReeseBass(freq, noteDur, 12); // 12 cents detune
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        reeseBass[barStart + i] += note[i] * volume;
      }
    }
  }

  // 2. ACID LINE - 303-style hypnotic lead
  let acidLine = new Float32Array(total);
  const acidPattern = [
    { note: 0, accent: true, slide: false },
    { note: 0, accent: false, slide: false },
    { note: 4, accent: true, slide: false },
    { note: 3, accent: false, slide: true },
    { note: 5, accent: true, slide: false },
    { note: 4, accent: false, slide: false },
    { note: 3, accent: false, slide: true },
    { note: 0, accent: true, slide: false },
  ];

  for (let bar = 0; bar < bars; bar++) {
    const section = Math.floor(bar / 4);
    // Acid enters at bar 4
    if (section >= 1) {
      const barStart = bar * 4 * bl;
      const stepDur = barDur / 8; // 8th notes

      for (let step = 0; step < 8; step++) {
        const patternIdx = step % acidPattern.length;
        const stepData = acidPattern[patternIdx];
        const freq = sc[stepData.note % sc.length] * 2; // One octave up
        const note = synthAcidLine(freq, stepDur * 0.9, stepData.accent, stepData.slide);
        const pos = barStart + (step * stepDur * SR) | 0;

        for (let i = 0; i < note.length && pos + i < total; i++) {
          acidLine[pos + i] += note[i] * 0.5;
        }
      }
    }
  }

  // 3. ARPEGGIATOR - Cyclic hypnotic patterns
  let arpeggio = new Float32Array(total);
  const arpFreqs = [sc[0], sc[2], sc[4], sc[7], sc[4], sc[2]]; // Up/down pattern
  for (let bar = 0; bar < bars; bar++) {
    // Arp enters at bar 2
    if (bar >= 2) {
      const barStart = bar * 4 * bl;
      const barEnd = Math.min(barStart + (barDur * SR) | 0, total);
      const arpDur = (barEnd - barStart) / SR;

      const note = synthArpeggio(arpFreqs, arpDur, "16n");
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        arpeggio[barStart + i] += note[i] * 0.35;
      }
    }
  }

  // 4. SPECTRAL PAD - Dense evolving atmosphere
  let spectralPad = new Float32Array(total);
  const padFreqs = [sc[0], sc[4], sc[7]]; // Root, 5th, major 7th
  const padDur = Math.min(bars * barDur, 60); // Up to 60 seconds
  const spectralNote = synthSpectralPad(padFreqs, padDur);
  for (let i = 0; i < spectralNote.length && i < total; i++) {
    spectralPad[i] = spectralNote[i] * 0.5;
  }
  // Loop if track is longer
  for (let i = spectralNote.length; i < total; i++) {
    spectralPad[i] = spectralPad[i % spectralNote.length];
  }

  // 5. GLITCH PERCUSSION - Rhythmic texture
  let glitchPerc = new Float32Array(total);
  for (let bar = 0; bar < bars; bar++) {
    // Glitch percussion from bar 1
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + (barDur * SR) | 0, total);
    const percDur = (barEnd - barStart) / SR;

    const pattern = bar % 2 === 0 ? "stutter" : "random";
    const note = synthGlitchPerc(percDur, pattern);
    for (let i = 0; i < note.length && barStart + i < total; i++) {
      glitchPerc[barStart + i] += note[i] * 0.25;
    }
  }

  // 6. TEXTURE FREEZE - Time-stretched background wash
  let textureFreeze = new Float32Array(total);
  const freezeFreq = sc[0];
  const freezeDur = bars * barDur;
  const freezeNote = synthTextureFreeze(freezeFreq, freezeDur, 4); // 4x stretch
  for (let i = 0; i < freezeNote.length && i < total; i++) {
    textureFreeze[i] = freezeNote[i] * 0.4;
  }

  // 7. PSY RISERS - Filtered noise sweeps at transitions
  let risers = new Float32Array(total);
  const riserBars = [3, 7, 11, 15, 19, 23, 27, 31]; // Every 4 bars
  for (const bar of riserBars) {
    if (bar < bars) {
      const riserStart = bar * 4 * bl;
      const riserLen = Math.min(barDur, (total - riserStart) / SR);
      if (riserLen > 0) {
        // Rising frequency sweep
        const riserNote = synthPsyRiser(riserLen, 150, 8000);
        for (let i = 0; i < riserNote.length && riserStart + i < total; i++) {
          risers[riserStart + i] += riserNote[i] * 0.4;
        }
      }
    }
  }

  // 8. REESE BASS LAYER 2 - Sub octave for depth
  let reeseBass2 = new Float32Array(total);
  const reesePattern2 = [sc[0] * 0.5, sc[0] * 0.5, sc[4] * 0.5, sc[3] * 0.5]; // One octave down
  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const freq = reesePattern2[bar % reesePattern2.length];
    const noteDur = barDur;

    let volume = 0;
    if (bar >= 4) volume = 0.8; // Full from bar 4 - deeper
    else if (bar >= 2) volume = 0.4;

    if (volume > 0) {
      const note = synthReeseBass(freq, noteDur, 15); // More detune for width
      for (let i = 0; i < note.length && barStart + i < total; i++) {
        reeseBass2[barStart + i] += note[i] * volume;
      }
    }
  }

  // 9. EXTRA PERCUSSION LAYERS - Double the glitch
  let glitchPerc2 = new Float32Array(total);
  let glitchPerc3 = new Float32Array(total);
  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + (barDur * SR) | 0, total);
    const percDur = (barEnd - barStart) / SR;

    // Layer 2 - different pattern
    const note2 = synthGlitchPerc(percDur, bar % 2 === 0 ? "random" : "stutter");
    for (let i = 0; i < note2.length && barStart + i < total; i++) {
      glitchPerc2[barStart + i] += note2[i] * 0.2;
    }

    // Layer 3 - sparse fills on even bars
    if (bar % 2 === 0) {
      const note3 = synthGlitchPerc(percDur * 0.5, "stutter");
      const offset = (barDur * 0.5 * SR) | 0;
      for (let i = 0; i < note3.length && barStart + offset + i < total; i++) {
        glitchPerc3[barStart + offset + i] += note3[i] * 0.15;
      }
    }
  }

  // 10. EXTRA SYNTH PAD - Detuned layer
  let spectralPad2 = new Float32Array(total);
  const padFreqs2 = [sc[0] * 1.002, sc[4] * 1.003, sc[7] * 0.998]; // Slight detune
  const padDur2 = Math.min(bars * barDur, 60);
  const spectralNote2 = synthSpectralPad(padFreqs2, padDur2);
  for (let i = 0; i < spectralNote2.length && i < total; i++) {
    spectralPad2[i] = spectralNote2[i] * 0.4;
  }
  for (let i = spectralNote2.length; i < total; i++) {
    spectralPad2[i] = spectralPad2[i % spectralNote2.length];
  }

  // === EFFECTS CHAIN ===

  // Heavy reverb on atmospheric elements
  spectralPad = psyReverb(spectralPad, 0.95, 0.6, 0.8);
  spectralPad2 = psyReverb(spectralPad2, 0.98, 0.65, 0.85);
  textureFreeze = psyReverb(textureFreeze, 0.98, 0.7, 0.9);

  // Sidechain pumping on bass and pads (heavy psybient style)
  reeseBass = sidechainHeavy(reeseBass, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.75);
  reeseBass2 = sidechainHeavy(reeseBass2, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.8); // Deeper sidechain
  spectralPad = sidechainHeavy(spectralPad, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.4);
  spectralPad2 = sidechainHeavy(spectralPad2, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.35);

  // Dub delay throws on acid line and arpeggio
  acidLine = delayThrow(acidLine, beatDur * 0.75, 0.65, 0.4, 0.15);
  arpeggio = delayThrow(arpeggio, beatDur * 0.375, 0.5, 0.3, 0.1);

  // Bitcrush on all glitch percussion layers
  glitchPerc = bitCrush(glitchPerc, 6, 1);
  glitchPerc2 = bitCrush(glitchPerc2, 5, 1);
  glitchPerc3 = bitCrush(glitchPerc3, 4, 2);

  // Filter automation on textures (gradual opening)
  textureFreeze = filterSweepAuto(textureFreeze, 200, 1500, bars * barDur, 0.4);

  // Soft clip on bass for warmth
  reeseBass = softClip(reeseBass, 1.15);
  reeseBass = lp1(reeseBass, 250);

  // Haas widening on arpeggio
  const arpWide = haasWiden(arpeggio, 20);

  // === SECTION ARRANGEMENT (automated mixing) ===
  // Apply section-based volume automation
  const L = new Float32Array(total);
  const R = new Float32Array(total);

  // Volume levels per section type - DOUBLED UP FOR PSY MODE
  const sectionMix = {
    intro: { reese: 0, reese2: 0, acid: 0, arp: 0, spectral: 0.6, spectral2: 0.5, glitch: 0, glitch2: 0, glitch3: 0, freeze: 0.9, drums: 0.25, drums2: 0.15, bass: 0, bass2: 0, pad: 0.35, pad2: 0.3, melodica: 0.2, melodica2: 0.15 },
    build: { reese: 0.35, reese2: 0.4, acid: 0, arp: 0.55, spectral: 0.75, spectral2: 0.6, glitch: 0.45, glitch2: 0.3, glitch3: 0.2, freeze: 0.7, drums: 0.65, drums2: 0.5, bass: 0.35, bass2: 0.25, pad: 0.55, pad2: 0.45, melodica: 0.35, melodica2: 0.25 },
    drop: { reese: 1.0, reese2: 0.85, acid: 0.75, arp: 0.65, spectral: 0.55, spectral2: 0.5, glitch: 0.85, glitch2: 0.6, glitch3: 0.4, freeze: 0.45, drums: 1.0, drums2: 0.85, bass: 0.85, bass2: 0.7, pad: 0.65, pad2: 0.55, melodica: 0.45, melodica2: 0.35 },
    breakdown: { reese: 0.15, reese2: 0.2, acid: 0.25, arp: 0.35, spectral: 0.85, spectral2: 0.75, glitch: 0.25, glitch2: 0.15, glitch3: 0.1, freeze: 1.0, drums: 0.15, drums2: 0.1, bass: 0.15, bass2: 0.1, pad: 0.75, pad2: 0.65, melodica: 0.5, melodica2: 0.4 },
    build2: { reese: 0.55, reese2: 0.6, acid: 0.45, arp: 0.55, spectral: 0.75, spectral2: 0.65, glitch: 0.55, glitch2: 0.4, glitch3: 0.25, freeze: 0.6, drums: 0.75, drums2: 0.6, bass: 0.55, bass2: 0.45, pad: 0.65, pad2: 0.55, melodica: 0.4, melodica2: 0.3 },
    drop2: { reese: 1.0, reese2: 0.9, acid: 0.85, arp: 0.75, spectral: 0.55, spectral2: 0.5, glitch: 0.9, glitch2: 0.7, glitch3: 0.5, freeze: 0.35, drums: 1.0, drums2: 0.9, bass: 0.9, bass2: 0.75, pad: 0.55, pad2: 0.5, melodica: 0.4, melodica2: 0.35 }
  };

  const vd = volumes.drums;
  const vb = volumes.bass;
  const vg = volumes.guitar;
  const vp = volumes.pad;
  const vm = volumes.melodica;

  // Precompute section mix per bar to avoid lookup in inner loop
  const barMixes = [];
  for (let bar = 0; bar < bars; bar++) {
    const sectionIdx = Math.floor(bar / 4) % 6;
    const sectionNames = ['intro', 'build', 'drop', 'breakdown', 'build2', 'drop2'];
    barMixes.push(sectionMix[sectionNames[sectionIdx]]);
  }

  for (let bar = 0; bar < bars; bar++) {
    const barStart = bar * 4 * bl;
    const barEnd = Math.min(barStart + (4 * bl), total);
    const mix = barMixes[bar];

    for (let i = barStart; i < barEnd; i++) {
      // De-interleave Haas-widened arpeggio
      const arpIdx = (i - barStart) * 2;
      const arpL = arpIdx < arpWide.length ? arpWide[arpIdx] : arpeggio[i] * 0.8;
      const arpR = arpIdx + 1 < arpWide.length ? arpWide[arpIdx + 1] : arpeggio[i];

      // Compute common layer mix once - ALL DOUBLED LAYERS
      const baseMix = drums[i] * vd * mix.drums +
                      drums2[i] * vd * mix.drums2 +
                      bass[i] * vb * mix.bass +
                      bass2[i] * vb * mix.bass2 +
                      guitar[i] * vg * 0.5 +
                      guitar2[i] * vg * 0.4 +
                      pad[i] * vp * mix.pad +
                      pad2[i] * vp * mix.pad2 +
                      melodica[i] * vm * mix.melodica +
                      melodica2[i] * vm * mix.melodica2 +
                      reeseBass[i] * mix.reese +
                      reeseBass2[i] * mix.reese2 +
                      acidLine[i] * mix.acid * 0.6 +
                      spectralPad[i] * mix.spectral +
                      spectralPad2[i] * mix.spectral2 +
                      glitchPerc[i] * mix.glitch +
                      glitchPerc2[i] * mix.glitch2 +
                      glitchPerc3[i] * mix.glitch3 +
                      textureFreeze[i] * mix.freeze +
                      risers[i] * 0.5;

      L[i] = baseMix + arpL * mix.arp;
      R[i] = baseMix + arpR * mix.arp;
    }
  }

  // Apply subtle glitch to final mix
  const mixL = glitch(L, 0.04);
  const mixR = glitch(R, 0.04);

  // Fade in/out with psybient-style long fades
  const fadeIn = SR * 6 | 0;
  const fadeOut = SR * 8 | 0;
  for (let i = 0; i < fadeIn && i < total; i++) {
    const g = Math.pow(i / fadeIn, 2); // Quadratic fade in
    mixL[i] *= g;
    mixR[i] *= g;
  }
  for (let i = 0; i < fadeOut && total - fadeOut + i >= 0; i++) {
    const g = Math.pow(1 - i / fadeOut, 2);
    mixL[total - fadeOut + i] *= g;
    mixR[total - fadeOut + i] *= g;
  }

  // Normalize
  let peak = 0;
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(mixL[i]), Math.abs(mixR[i]));
  }
  if (peak > 0) {
    const g = 0.85 / peak;
    for (let i = 0; i < total; i++) {
      mixL[i] *= g;
      mixR[i] *= g;
    }
  }

  return { left: mixL, right: mixR, sampleRate: SR };
}

// Generate a complete song from multiple tracks
export function generateSong(tracks, defaultVolumes, psyMode = false, onProgress = null) {
  const trackAudios = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const trackCfg = {
      ...TRACKS[track.trackIndex],
      bars: track.bars,
      ...track.volumes
    };

    // Generate this track
    const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
    const audio = generator(trackCfg, track.bars, track.volumes || defaultVolumes, psyMode);
    trackAudios.push(audio);

    // Report progress
    if (onProgress) {
      onProgress({
        currentTrack: i + 1,
        totalTracks: tracks.length,
        trackName: track.name,
        percent: ((i + 1) / tracks.length) * 100
      });
    }
  }

  // Chain all tracks together
  return chainTracks(trackAudios);
}
