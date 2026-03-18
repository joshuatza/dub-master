import { SR, getScale } from './constants.js';
import { synthKick, synthSnare, synthRim, synthHHC, synthHHO, synthBass, synthSkank, synthPad, synthMelodica } from './instruments.js';
import { reverb, dubDelay } from './effects.js';
import { lp1, softClip } from './filters.js';

export function b2s(beats, bpm) {
  return (60 / bpm * beats * SR) | 0;
}

export function placeAt(buf, sound, pos, gain = 1) {
  const end = Math.min(pos + sound.length, buf.length);
  for (let i = pos; i < end; i++) {
    buf[i] += sound[i - pos] * gain;
  }
}

// Deterministic drum patterns (A and B sections)
const DRUM_PATTERNS = {
  onedrop: {
    kickA:  [0, 0, 0, 0, 1, 0, 0, 0],  // One drop on beat 3
    kickB:  [0, 0, 0, 0, 1, 0, 0, 1],  // With extra kick on 8
    snareA: [0, 0, 0, 0, 0, 0, 1, 0],  // Snare on 7
    snareB: [0, 0, 1, 0, 0, 0, 1, 0],  // Snare on 3 and 7
    hihat:  [1, 0, 1, 0, 1, 0, 1, 0]   // Steady eighths
  },
  stepper: {
    kickA:  [1, 0, 0, 0, 1, 0, 0, 0],
    kickB:  [1, 0, 0, 1, 1, 0, 0, 0],
    snareA: [0, 0, 0, 0, 1, 0, 0, 0],
    snareB: [0, 0, 1, 0, 1, 0, 0, 0],
    hihat:  [1, 1, 1, 1, 1, 1, 1, 1]
  },
  sparse: {
    kickA:  [1, 0, 0, 0, 0, 0, 0, 0],
    kickB:  [0, 0, 0, 0, 1, 0, 0, 0],
    snareA: [0, 0, 0, 0, 0, 0, 1, 0],
    snareB: [0, 0, 0, 0, 0, 0, 0, 0],
    hihat:  [1, 0, 0, 0, 0, 0, 0, 0]
  }
};

// Structured bass patterns (scale degrees)
const BASS_PATTERNS = {
  root_fifth: {
    sectionA: [0, null, null, null, 4, null, null, null],  // Root then fifth
    sectionB: [0, null, 3, null, 4, null, 0, null]         // Walking motion
  },
  hypnotic: {
    sectionA: [0, 0, 3, 0, 4, 4, 3, 0],
    sectionB: [0, 3, 0, 4, 3, 0, 4, 3]
  },
  melodic: {
    sectionA: [0, 2, 4, 2, 0, 2, 4, 5],
    sectionB: [4, 2, 0, 2, 4, 5, 4, 0]
  }
};

// Melodic phrases (scale degrees with rhythm)
const MELODIC_PHRASES = {
  phrase1: {
    notes: [4, 2, 0, null, 2, 4, 5, 4],
    rhythm: [2, 2, 4, 0, 2, 2, 2, 2]  // Eighth note counts
  },
  phrase2: {
    notes: [0, 2, 4, 2, 0, null, 4, 2],
    rhythm: [2, 2, 2, 2, 4, 0, 2, 2]
  },
  phrase3: {
    notes: [4, 5, 4, 2, 0, 2, null, null],
    rhythm: [2, 2, 2, 2, 2, 2, 0, 0]
  }
};

export function genDrums(bpm, bars, density, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const kick = synthKick();
  const snare = synthSnare();
  const rim = synthRim();
  const hhc = synthHHC();
  const hho = synthHHO();

  // Select pattern based on character
  let pattern = DRUM_PATTERNS.onedrop;
  if (character === "driving" || character === "heavy") {
    pattern = DRUM_PATTERNS.stepper;
  } else if (character === "vast" || character === "ambient") {
    pattern = DRUM_PATTERNS.sparse;
  }

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    // Alternate between A and B sections every 4 bars
    const isSectionA = Math.floor(bar / 4) % 2 === 0;

    const kickPat = isSectionA ? pattern.kickA : pattern.kickB;
    const snarePat = isSectionA ? pattern.snareA : pattern.snareB;

    // Kick drum - steady pattern
    for (let step = 0; step < 8; step++) {
      if (kickPat[step]) {
        placeAt(out, kick, bo + (step * bl / 2) | 0, 0.9);
      }
    }

    // Snare - on backbeats
    for (let step = 0; step < 8; step++) {
      if (snarePat[step]) {
        placeAt(out, snare, bo + (step * bl / 2) | 0, 0.6);
      }
    }

    // Hi-hats - steady eighths
    for (let step = 0; step < 8; step++) {
      if (pattern.hihat[step]) {
        const isOpen = (bar % 4 === 3) && (step === 7);  // Open hat on last beat of every 4th bar
        const h = isOpen ? hho : hhc;
        const vel = 0.4 + (step % 2 === 0 ? 0.2 : 0);  // Accent on beats
        placeAt(out, h, bo + (step * bl / 2) | 0, vel * density);
      }
    }

    // Rim shots on off-beats for texture (sparse)
    if (character !== "ambient") {
      const rimPattern = isSectionA ? [0, 1, 0, 0, 0, 1, 0, 0] : [0, 0, 0, 1, 0, 0, 0, 1];
      for (let step = 0; step < 8; step++) {
        if (rimPattern[step]) {
          placeAt(out, rim, bo + (step * bl / 2) | 0, 0.3);
        }
      }
    }
  }
  return out;
}

export function genBass(root, mode, bpm, bars, style, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 1, 7);

  // Select pattern
  let pattern = BASS_PATTERNS.root_fifth;
  if (character === "hypnotic") {
    pattern = BASS_PATTERNS.hypnotic;
  } else if (character === "melodic" || character === "bright") {
    pattern = BASS_PATTERNS.melodic;
  }

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    const isSectionA = Math.floor(bar / 4) % 2 === 0;
    const pat = isSectionA ? pattern.sectionA : pattern.sectionB;

    // Play each step of the pattern
    for (let step = 0; step < 8; step++) {
      const degree = pat[step % pat.length];
      if (degree !== null) {
        const freq = sc[degree % sc.length];
        const noteDur = style === "drone" ? 60 / bpm * 2 : 60 / bpm * 0.45;
        const vel = step % 2 === 0 ? 1.0 : 0.7;  // Accent on beats
        placeAt(out, synthBass(freq, noteDur, style), bo + (step * bl / 2) | 0, vel);
      }
    }
  }
  return out;
}

export function genGuitar(root, mode, bpm, bars, character) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);

  // Structured chord progressions (4-bar cycles)
  const progressions = {
    subaquatic: [[0, 2, 4], [0, 2, 4], [3, 5, 0], [4, 6, 1]],
    hazy:       [[0, 2, 4], [4, 6, 1], [3, 5, 0], [0, 2, 4]],
    ambient:    [[0, 2, 4], [0, 2, 4], [0, 2, 4], [0, 2, 4]],
    heavy:      [[0, 2, 4], [1, 3, 5], [0, 2, 4], [1, 3, 5]],
    bright:     [[0, 2, 4], [3, 5, 0], [4, 6, 1], [3, 5, 0]],
    sacred:     [[0, 2, 4], [3, 5, 0], [4, 6, 1], [0, 2, 4]],
    hypnotic:   [[0, 2, 4], [0, 2, 4], [3, 5, 0], [3, 5, 0]],
    psychedelic:[[0, 2, 4], [1, 3, 5], [5, 0, 2], [4, 6, 1]],
    driving:    [[0, 2, 4], [3, 5, 0], [0, 2, 4], [4, 6, 1]],
    vast:       [[0, 2, 4], [0, 2, 4], [3, 5, 0], [0, 2, 4]]
  };

  const prog = progressions[character] || progressions.subaquatic;

  for (let bar = 0; bar < bars; bar++) {
    const bo = bar * 4 * bl;
    const chordIdx = bar % 4;
    const chordDegrees = prog[chordIdx];
    const chordFreqs = chordDegrees.map(d => sc[d % sc.length]);

    if (character === "vast" || character === "ambient") {
      // Sparse, spaced chords
      if (chordIdx === 0 || chordIdx === 2) {
        placeAt(out, synthSkank(chordFreqs, 0.08), bo + 2 * bl, 0.5);
      }
    } else {
      // Active skank pattern - offbeat emphasis
      const skankPattern = chordIdx % 2 === 0
        ? [0, 1, 0, 1, 0, 1, 0, 1]  // Steady offbeats
        : [0, 1, 0, 0, 0, 1, 0, 1]; // Sparse variation

      for (let step = 0; step < 8; step++) {
        if (skankPattern[step]) {
          const isAccent = step === 1 || step === 5;
          const vel = isAccent ? 0.8 : 0.5;
          placeAt(out, synthSkank(chordFreqs, 0.05), bo + (step * bl / 2) | 0, vel);
        }
      }
    }
  }
  return out;
}

export function genPad(root, mode, bpm, bars) {
  const bl = b2s(1, bpm);
  const barLen = bl * 4;
  const total = barLen * bars;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);

  // Structured pad changes every 4 bars
  const padChanges = Math.ceil(bars / 4);

  for (let change = 0; change < padChanges; change++) {
    const barStart = change * 4;
    const start = barStart * barLen;
    const durBars = Math.min(4, bars - barStart);
    const dur = durBars * barLen;

    // Deterministic chord selection based on section
    const isSectionA = change % 2 === 0;
    const chordType = change % 3;  // Cycle through 3 chord types

    let degrees;
    if (chordType === 0) {
      degrees = [0, 2, 4];  // Major tonic
    } else if (chordType === 1) {
      degrees = isSectionA ? [3, 5, 0] : [4, 6, 1];  // IV or V
    } else {
      degrees = [5, 0, 2];  // Relative minor
    }

    const freqs = degrees.map(d => sc[d % sc.length]);
    const pad = synthPad(freqs, dur / SR);
    placeAt(out, pad, start, 0.8);
  }
  return out;
}

export function genMelodica(root, mode, bpm, bars) {
  const bl = b2s(1, bpm);
  const total = bl * bars * 4;
  const out = new Float32Array(total);
  const sc = getScale(root, mode, 3, 14);

  // Create melodic journey: phrases that develop over time
  const phrasesPerSection = 2;
  const barsPerPhrase = 4;

  const phraseKeys = Object.keys(MELODIC_PHRASES);

  for (let section = 0; section < Math.ceil(bars / barsPerPhrase); section++) {
    const isActive = section % 2 === 0;  // Alternate active/rest sections
    if (!isActive) continue;

    // Select phrase deterministically
    const phraseKey = phraseKeys[section % phraseKeys.length];
    const phrase = MELODIC_PHRASES[phraseKey];

    const sectionStart = section * barsPerPhrase;

    for (let bar = 0; bar < barsPerPhrase && (sectionStart + bar) < bars; bar++) {
      const bo = (sectionStart + bar) * 4 * bl;

      // Play phrase notes for this bar
      for (let step = 0; step < 8; step++) {
        const noteIdx = (bar * 8 + step) % phrase.notes.length;
        const degree = phrase.notes[noteIdx];

        if (degree !== null) {
          const rhythmLen = phrase.rhythm[noteIdx];
          if (rhythmLen > 0) {
            const freq = sc[degree % sc.length];
            const dur = (rhythmLen / 8) * (60 / bpm) * 2;  // Convert to seconds
            const note = synthMelodica(freq, dur);
            placeAt(out, note, bo + (step * bl / 2) | 0, 0.6);
          }
        }
      }
    }
  }
  return out;
}

// ============================================================================
// Procedural Pattern Generation Functions
// Used by RadioEngine for on-the-fly unique pattern generation
// ============================================================================

/**
 * Generate a completely random drum pattern
 * @param {Object} rng - Random generator (SeededRandom or Math.random wrapper)
 * @returns {Object} Drum pattern with bar variations
 */
export function generateDrumPattern(rng) {
  // Base one-drop pattern
  const base = {
    kick: [0, 0, 0, 0, 1, 0, 0, 0],   // Beat 3
    snare: [0, 0, 0, 0, 0, 0, 1, 0],  // Beat 7
    hihat: [1, 0, 1, 0, 1, 0, 1, 0]   // Eighths
  };

  // Add random variations
  if (rng.chance(0.3)) base.kick[7] = 1;      // Extra kick on beat 8
  if (rng.chance(0.2)) base.snare[3] = 1;     // Extra snare on beat 4
  if (rng.chance(0.4)) base.kick[1] = 1;      // Syncopated kick on beat 2
  if (rng.chance(0.25)) base.kick[5] = 1;     // Extra kick on beat 6
  if (rng.chance(0.35)) base.snare[1] = 1;    // Ghost snare on beat 2

  // Generate 4-bar variations
  return {
    bar1: { ...base },
    bar2: rng.chance(0.5) ? varyDrumPattern(base, rng) : base,
    bar3: base,
    bar4: varyDrumPattern(base, rng)
  };
}

/**
 * Create variation of a drum pattern for B-sections
 */
function varyDrumPattern(base, rng) {
  const varied = {
    kick: [...base.kick],
    snare: [...base.snare],
    hihat: [...base.hihat]
  };

  // Random modifications
  if (rng.chance(0.5)) {
    const pos = rng.int(0, 7);
    varied.kick[pos] = varied.kick[pos] ? 0 : 1;
  }

  if (rng.chance(0.3)) {
    const pos = rng.int(0, 7);
    varied.snare[pos] = varied.snare[pos] ? 0 : 1;
  }

  if (rng.chance(0.4)) {
    // Modify hihat density
    for (let i = 0; i < 8; i++) {
      if (rng.chance(0.2)) {
        varied.hihat[i] = varied.hihat[i] ? 0 : 1;
      }
    }
  }

  return varied;
}

/**
 * Generate a unique bass pattern
 * @param {Object} rng - Random generator
 * @returns {Array} Array of scale degrees (with null for rests)
 */
export function generateBassPattern(rng) {
  const patterns = [
    [0, null, null, null, 4, null, null, null],     // Root-fifth
    [0, 2, null, 3, 4, null, 0, null],              // Walking
    [0, null, 0, null, 4, null, 3, null],           // Dub style
    [0, null, null, 2, 0, null, 4, null],           // Psy style
    [0, null, 4, null, 3, null, 0, null],           // Alternating
    [0, 0, null, 4, null, 3, null, 0],              // Double root
    [0, null, 3, null, 4, null, 5, null],           // Full walk
    [0, null, null, null, 0, null, 4, null],        // Sparse root-fifth
    [0, 2, 4, null, 3, null, 0, null],              // Arpeggiated
    [0, null, 4, 4, null, 3, 0, null]               // Dub bounce
  ];
  return rng.pick(patterns);
}

/**
 * Generate A and B section bass patterns
 */
export function generateBassPatternPair(rng) {
  const sectionA = generateBassPattern(rng);

  // Create section B by varying section A
  const sectionB = [...sectionA];
  for (let i = 0; i < sectionB.length; i++) {
    if (sectionB[i] !== null && rng.chance(0.3)) {
      // Vary the note
      sectionB[i] = rng.pick([0, 2, 3, 4, 5]);
    }
  }

  return { sectionA, sectionB };
}

/**
 * Generate a chord progression
 * @param {Object} rng - Random generator
 * @returns {Array} Array of chord root degrees
 */
export function generateProgression(rng) {
  const progressions = [
    [0, 3, 4, 3],      // I-IV-V-IV
    [0, 4, 3, 4],      // I-V-IV-V
    [0, 3, 0, 4],      // I-IV-I-V
    [0, 5, 3, 4],      // I-VI-IV-V
    [0, 2, 3, 4],      // I-III-IV-V
    [0, 3, 5, 4],      // I-IV-VI-V
    [0, 4, 0, 3],      // I-V-I-IV
    [0, 3, 5, 3],      // I-IV-VI-IV
    [0, 1, 4, 0],      // I-II-V-I
    [0, 4, 5, 3],      // I-V-VI-IV
    [0, 3, 4, 0],      // I-IV-V-I
    [0, 5, 4, 3]       // I-VI-V-IV
  ];
  return rng.pick(progressions);
}

/**
 * Generate a melodic phrase
 * @param {Object} rng - Random generator
 * @returns {Object} Phrase with notes and rhythm arrays
 */
export function generateMelodicPhrase(rng) {
  const degrees = [0, 2, 3, 4, 5, 7, 9];  // Scale degrees
  const phraseLength = rng.int(6, 10);

  const notes = [];
  const rhythm = [];

  for (let i = 0; i < phraseLength; i++) {
    if (rng.chance(0.3)) {
      notes.push(null);  // Rest
      rhythm.push(0);
    } else {
      const octave = rng.pick([0, 7, 14]);
      notes.push(rng.pick(degrees) + octave);

      // Rhythm values (eighth note counts)
      const rhythmOptions = [1, 2, 2, 2, 4, 4];
      rhythm.push(rng.pick(rhythmOptions));
    }
  }

  return { notes, rhythm };
}

/**
 * Generate complete guitar progression for a character
 * @param {Object} rng - Random generator
 * @param {string} character - Track character type
 * @returns {Array} 4-bar progression array
 */
export function generateGuitarProgression(rng, character = 'subaquatic') {
  const chordTypes = [
    [0, 2, 4],    // Major
    [0, 2, 4, 6], // Major 7
    [0, 2, 3, 5], // Minor
    [0, 2, 4, 7]  // Add9
  ];

  // Base progressions by character
  const baseProgressions = {
    subaquatic: [0, 0, 3, 4],
    hazy: [0, 4, 3, 0],
    ambient: [0, 0, 0, 0],
    heavy: [0, 1, 0, 1],
    bright: [0, 3, 4, 3],
    sacred: [0, 3, 4, 0],
    hypnotic: [0, 0, 3, 3],
    psychedelic: [0, 1, 5, 4],
    driving: [0, 3, 0, 4],
    vast: [0, 0, 3, 0]
  };

  const base = baseProgressions[character] || baseProgressions.subaquatic;
  const chordType = rng.pick(chordTypes);

  // Build 4-bar progression
  return base.map(rootDegree => {
    return chordType.map(d => (rootDegree + d) % 7);
  });
}

/**
 * Generate skank pattern for a bar
 * @param {Object} rng - Random generator
 * @param {number} barIndex - Bar index (for variation)
 * @returns {Array} 8-step pattern
 */
export function generateSkankPattern(rng, barIndex = 0) {
  // Even bars: steady offbeats
  // Odd bars: sparser variation
  const isEven = barIndex % 2 === 0;

  if (isEven) {
    return [0, 1, 0, 1, 0, 1, 0, 1];
  } else {
    // Random sparse variation
    return rng.chance(0.5)
      ? [0, 1, 0, 0, 0, 1, 0, 1]
      : [0, 1, 0, 1, 0, 0, 0, 1];
  }
}

/**
 * Generate pad chord sequence
 * @param {Object} rng - Random generator
 * @param {number} sections - Number of 4-bar sections
 * @returns {Array} Array of chord degree arrays
 */
export function generatePadSequence(rng, sections = 2) {
  const chords = [];

  for (let section = 0; section < sections; section++) {
    const isSectionA = section % 2 === 0;
    const chordType = section % 3;

    if (chordType === 0) {
      chords.push([0, 2, 4]);  // Major tonic
    } else if (chordType === 1) {
      chords.push(isSectionA ? [3, 5, 0] : [4, 6, 1]);  // IV or V
    } else {
      chords.push([5, 0, 2]);  // Relative minor
    }
  }

  return chords;
}

/**
 * Generate a complete rhythmic pattern for a section
 * Combines drums, bass timing, and melodic hits
 * @param {Object} rng - Random generator
 * @param {number} bars - Number of bars
 * @returns {Object} Combined rhythm pattern
 */
export function generateSectionPattern(rng, bars = 4) {
  const drumPattern = generateDrumPattern(rng);
  const bassPattern = generateBassPatternPair(rng);
  const progression = generateProgression(rng);
  const melodicPhrase = generateMelodicPhrase(rng);

  return {
    drums: drumPattern,
    bass: bassPattern,
    chords: progression,
    melody: melodicPhrase,
    bars
  };
}
