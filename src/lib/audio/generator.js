import { SR, getScale } from './constants.js';
import { b2s } from './patterns.js';
import { genDrums, genBass, genGuitar, genPad, genMelodica } from './patterns.js';
import {
  synthReeseBass, synthAcidLine, synthArpeggio, synthGlitchPerc,
  synthSpectralPad, synthTextureFreeze, synthPsyRiser, synthPsyBassHit,
  synthGranular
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

  // === BASE LAYERS ===
  let drums = genDrums(bpm, bars, Math.min(drumDensity * 1.2, 1), character);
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

  // === EFFECTS CHAIN ===

  // Heavy reverb on atmospheric elements
  spectralPad = psyReverb(spectralPad, 0.95, 0.6, 0.8);
  textureFreeze = psyReverb(textureFreeze, 0.98, 0.7, 0.9);

  // Sidechain pumping on bass and pads (heavy psybient style)
  reeseBass = sidechainHeavy(reeseBass, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.7);
  spectralPad = sidechainHeavy(spectralPad, [1, 0, 0, 0, 1, 0, 0, 0], bpm, bars, 0.4);

  // Dub delay throws on acid line
  acidLine = delayThrow(acidLine, beatDur * 0.75, 0.65, 0.4, 0.15);

  // Bitcrush on glitch percussion
  glitchPerc = bitCrush(glitchPerc, 6, 1);

  // Filter automation on texture (gradual opening)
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

  // Volume levels per section type
  const sectionMix = {
    intro: { reese: 0, acid: 0, arp: 0, spectral: 0.6, glitch: 0, freeze: 0.8, drums: 0.2, bass: 0, pad: 0.3 },
    build: { reese: 0.3, acid: 0, arp: 0.5, spectral: 0.7, glitch: 0.4, freeze: 0.6, drums: 0.6, bass: 0.3, pad: 0.5 },
    drop: { reese: 0.9, acid: 0.7, arp: 0.6, spectral: 0.5, glitch: 0.8, freeze: 0.4, drums: 1.0, bass: 0.8, pad: 0.6 },
    breakdown: { reese: 0.1, acid: 0.2, arp: 0.3, spectral: 0.8, glitch: 0.2, freeze: 0.9, drums: 0.1, bass: 0.1, pad: 0.7 },
    build2: { reese: 0.5, acid: 0.4, arp: 0.5, spectral: 0.7, glitch: 0.5, freeze: 0.5, drums: 0.7, bass: 0.5, pad: 0.6 },
    drop2: { reese: 1.0, acid: 0.8, arp: 0.7, spectral: 0.5, glitch: 0.9, freeze: 0.3, drums: 1.0, bass: 0.9, pad: 0.5 }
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

      // Compute common layer mix once
      const baseMix = drums[i] * vd * mix.drums +
                      bass[i] * vb * mix.bass +
                      guitar[i] * vg * 0.5 +
                      pad[i] * vp * mix.pad +
                      melodica[i] * vm * 0.3 +
                      reeseBass[i] * mix.reese +
                      acidLine[i] * mix.acid * 0.6 +
                      spectralPad[i] * mix.spectral +
                      glitchPerc[i] * mix.glitch +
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
