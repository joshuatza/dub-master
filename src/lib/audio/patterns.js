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
