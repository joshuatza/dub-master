// Procedural Track Generation for Radio Mode
// Generates truly random, unique track configurations on-the-fly

import { NOTE_FREQS, MODES } from './constants.js';

/**
 * Seeded random number generator for deterministic generation
 */
export class SeededRandom {
  constructor(seed = null) {
    this.seed = seed !== null ? seed : Math.floor(Math.random() * 2147483647);
  }

  // Linear congruential generator
  next() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }

  // Random float between min and max
  float(min = 0, max = 1) {
    return min + this.next() * (max - min);
  }

  // Random integer between min and max (inclusive)
  int(min, max) {
    return Math.floor(this.float(min, max + 1));
  }

  // Pick random element from array
  pick(array) {
    return array[this.int(0, array.length - 1)];
  }

  // Chance check (0-1 probability)
  chance(probability) {
    return this.next() < probability;
  }
}

/**
 * Simple non-seeded random wrapper for convenience
 */
export class Random {
  float(min = 0, max = 1) {
    return min + Math.random() * (max - min);
  }

  int(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  pick(array) {
    return array[Math.floor(Math.random() * array.length)];
  }

  chance(probability) {
    return Math.random() < probability;
  }
}

// Available keys (filter to common ones for musical coherence)
const KEYS = Object.keys(NOTE_FREQS).filter(k =>
  !k.includes('#') || ['C#', 'F#'].includes(k)
);

// Character options for track personality
const CHARACTERS = [
  'subaquatic', 'hazy', 'ambient', 'heavy', 'bright',
  'sacred', 'hypnotic', 'psychedelic', 'driving', 'vast'
];

// Bass style options
const BASS_STYLES = ['sub', 'round', 'tight', 'drone', 'melodic'];

// Mode options
const MODES_LIST = Object.keys(MODES);

/**
 * Generate a completely random track configuration
 * @param {number|null} seed - Optional seed for deterministic generation
 * @returns {Object} Track configuration object
 */
export function generateRandomTrackConfig(seed = null) {
  const rng = seed !== null ? new SeededRandom(seed) : new Random();

  const key = rng.pick(KEYS);
  const mode = rng.pick(MODES_LIST);
  const bpm = rng.int(55, 95); // Psy dub range
  const character = rng.pick(CHARACTERS);

  // Generate derived parameters based on character
  const delayFb = character === 'ambient' || character === 'vast'
    ? rng.float(0.75, 0.95)
    : rng.float(0.4, 0.8);

  const reverbSize = character === 'subaquatic' || character === 'sacred'
    ? rng.float(0.85, 0.98)
    : rng.float(0.5, 0.85);

  const bassStyle = rng.pick(BASS_STYLES);
  const drumDensity = character === 'driving'
    ? rng.float(0.5, 0.8)
    : character === 'ambient'
      ? rng.float(0.15, 0.35)
      : rng.float(0.25, 0.6);

  // Generate procedural patterns
  const progression = generateProgression(rng);
  const drumPattern = generateDrumPattern(rng);
  const bassPattern = generateBassPattern(rng);
  const melodicPhrase = generateMelodicPhrase(rng);

  // Generate a name based on characteristics
  const name = generateTrackName(rng, character, key, mode);

  return {
    name,
    key,
    mode,
    bpm,
    character,
    delayFb,
    reverbSize,
    bassStyle,
    drumDensity,
    // Procedural patterns
    progression,
    drumPattern,
    bassPattern,
    melodicPhrase,
    // Metadata
    seed: seed !== null ? seed : Math.floor(Math.random() * 2147483647),
    generatedAt: Date.now()
  };
}

/**
 * Generate a random drum pattern with variations
 * Creates unique one-drop style patterns with randomized variations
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
    bar2: rng.chance(0.5) ? varyPattern(base, rng) : base,
    bar3: base,
    bar4: varyPattern(base, rng)
  };
}

/**
 * Vary a drum pattern slightly for B-sections
 */
function varyPattern(basePattern, rng) {
  const varied = {
    kick: [...basePattern.kick],
    snare: [...basePattern.snare],
    hihat: [...basePattern.hihat]
  };

  // Random modifications
  if (rng.chance(0.5)) {
    // Add or remove a kick
    const pos = rng.int(0, 7);
    varied.kick[pos] = varied.kick[pos] ? 0 : 1;
  }

  if (rng.chance(0.3)) {
    // Modify snare
    const pos = rng.int(0, 7);
    varied.snare[pos] = varied.snare[pos] ? 0 : 1;
  }

  return varied;
}

/**
 * Generate a unique bass pattern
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
    [0, null, null, null, 0, null, 4, null]         // Sparse root-fifth
  ];
  return rng.pick(patterns);
}

/**
 * Generate a unique chord progression
 */
export function generateProgression(rng) {
  const progressions = [
    [0, 3, 4, 3],      // I-IV-V-IV
    [0, 4, 3, 4],      // I-V-IV-V
    [0, 3, 0, 4],      // I-IV-I-V
    [0, 5, 3, 4],      // I-VI-IV-V
    [0, 2, 3, 4],      // I-III-IV-V (psychill)
    [0, 3, 5, 4],      // I-IV-VI-V
    [0, 4, 0, 3],      // I-V-I-IV
    [0, 3, 5, 3],      // I-IV-VI-IV
    [0, 1, 4, 0],      // I-II-V-I
    [0, 4, 5, 3]       // I-V-VI-IV (pop)
  ];
  return rng.pick(progressions);
}

/**
 * Generate a melodic phrase
 */
export function generateMelodicPhrase(rng) {
  const degrees = [0, 2, 3, 4, 5, 7, 9];  // Scale degrees (pentatonic-ish)
  const phrase = [];

  for (let i = 0; i < 8; i++) {
    if (rng.chance(0.3)) {
      phrase.push(null);  // Rest
    } else {
      // Add octave variation
      const octave = rng.pick([0, 7, 14]);
      phrase.push(rng.pick(degrees) + octave);
    }
  }

  return phrase;
}

/**
 * Generate a track name based on characteristics
 */
function generateTrackName(rng, character, key, mode) {
  const prefixes = {
    subaquatic: ['Depths', 'Submerged', 'Abyssal', 'Aquatic', 'Deep'],
    hazy: ['Haze', 'Mist', 'Fog', 'Blur', 'Drift'],
    ambient: ['Space', 'Void', 'Eternal', 'Infinite', 'Astral'],
    heavy: ['Iron', 'Steel', 'Stone', 'Weight', 'Mass'],
    bright: ['Light', 'Sun', 'Gold', 'Glow', 'Shine'],
    sacred: ['Temple', 'Ritual', 'Holy', 'Divine', 'Spirit'],
    hypnotic: ['Trance', 'Spiral', 'Loop', 'Cycle', 'Orbit'],
    psychedelic: ['Vision', 'Trip', 'Cosmic', 'Nebula', 'Galaxy'],
    driving: ['Motion', 'Force', 'Pulse', 'Drive', 'Push'],
    vast: ['Horizon', 'Expanse', 'Eternal', 'Endless', 'Vast']
  };

  const suffixes = {
    subaquatic: ['Echo', 'Current', 'Pressure', 'Blue'],
    hazy: ['Memory', 'Dream', 'Blur', 'Fade'],
    ambient: ['Silence', 'Stillness', 'Peace', 'Calm'],
    heavy: ['Drop', 'Crush', 'Thunder', 'Rumble'],
    bright: ['Ray', 'Beam', 'Flash', 'Glitter'],
    sacred: ['Prayer', 'Chant', 'Hymn', 'Mantra'],
    hypnotic: ['Swirl', 'Spin', 'Turn', 'Whirl'],
    psychedelic: ['Vision', 'Journey', 'Trip', 'Dream'],
    driving: ['Beat', 'Groove', 'Rhythm', 'Flow'],
    vast: ['Distance', 'Sky', 'Space', 'Beyond']
  };

  const chars = ['Ø', '∆', '◊', '◬', '◎', '◉', '✦', '✧', '◈', '◇'];

  const prefixList = prefixes[character] || prefixes.ambient;
  const suffixList = suffixes[character] || suffixes.ambient;

  const format = rng.int(0, 3);

  switch (format) {
    case 0:
      return `${rng.pick(prefixList)} ${rng.pick(suffixList)}`;
    case 1:
      return `${rng.pick(prefixList)} ${key}`;
    case 2:
      return `${rng.pick(chars)} ${rng.pick(prefixList)} ${rng.pick(suffixList)}`;
    case 3:
      return `${mode.charAt(0).toUpperCase() + mode.slice(1)} ${rng.pick(suffixList)}`;
    default:
      return `${rng.pick(prefixList)} ${rng.pick(suffixList)}`;
  }
}

/**
 * Generate random mix volumes for variety
 */
export function generateRandomMix(rng) {
  return {
    drums: rng.float(0.6, 0.9),
    bass: rng.float(0.8, 1.2),
    guitar: rng.float(0.4, 0.8),
    pad: rng.float(0.6, 1.0),
    melodica: rng.float(0.3, 0.7)
  };
}

/**
 * Get random bars for radio track length (shorter for variety)
 */
export function randomBars(rng) {
  const options = [16, 16, 24, 24, 32];
  return rng.pick(options);
}

/**
 * Check if two track configs are too similar
 * Used to avoid repetitive sequences
 */
export function areConfigsSimilar(config1, config2, threshold = 0.7) {
  let similarity = 0;
  let checks = 0;

  // Check key
  if (config1.key === config2.key) similarity += 0.3;
  checks++;

  // Check BPM proximity
  if (Math.abs(config1.bpm - config2.bpm) < 5) similarity += 0.3;
  checks++;

  // Check mode
  if (config1.mode === config2.mode) similarity += 0.2;
  checks++;

  // Check character
  if (config1.character === config2.character) similarity += 0.2;
  checks++;

  return similarity >= threshold;
}

/**
 * Create a track history manager to avoid repetition
 */
export function createTrackHistory(maxSize = 10) {
  const history = [];

  return {
    add(config) {
      history.push(config);
      if (history.length > maxSize) {
        history.shift();
      }
    },

    isTooSimilar(config, threshold = 0.5) {
      return history.some(h => areConfigsSimilar(h, config, threshold));
    },

    getHistory() {
      return [...history];
    },

    clear() {
      history.length = 0;
    }
  };
}
