// AI Prompt Parser
// Converts natural language prompts into track configurations

import { NOTE_FREQS, MODES, PSYBIENT_PRESETS } from './constants.js';

// Valid values for validation
const VALID_KEYS = Object.keys(NOTE_FREQS);
const VALID_MODES = Object.keys(MODES);
const VALID_CHARACTERS = [
  'subaquatic', 'hazy', 'ambient', 'heavy', 'bright',
  'sacred', 'hypnotic', 'psychedelic', 'driving', 'vast'
];
const VALID_BASS_STYLES = ['sub', 'round', 'tight', 'drone', 'melodic'];

/**
 * Parse a natural language prompt into track configuration
 * Works with or without AI - uses keyword extraction
 * @param {string} prompt - Natural language description
 * @param {boolean} psyMode - Whether in psy mode
 * @returns {Object} Track configuration
 */
export function parsePrompt(prompt, psyMode = false) {
  const lowerPrompt = prompt.toLowerCase();

  // Extract key
  const key = extractKey(lowerPrompt);

  // Extract mode
  const mode = extractMode(lowerPrompt, psyMode);

  // Extract BPM from explicit mention or infer from keywords
  const bpm = extractBPM(lowerPrompt, psyMode);

  // Extract character from keywords
  const character = extractCharacter(lowerPrompt, psyMode);

  // Extract bass style
  const bassStyle = extractBassStyle(lowerPrompt);

  // Extract density
  const drumDensity = extractDensity(lowerPrompt);

  // Extract delay/reverb from keywords
  const { delayFb, reverbSize } = extractEffects(lowerPrompt);

  // Generate name from prompt
  const name = generateName(prompt);

  return {
    name,
    key,
    mode,
    bpm,
    character,
    bassStyle,
    drumDensity,
    delayFb,
    reverbSize
  };
}

/**
 * Extract musical key from prompt
 */
function extractKey(prompt) {
  // Look for explicit key mentions
  const keyPattern = /(?:key of |in\s+)([a-g](?:#|b|sharp|flat)?)/i;
  const match = prompt.match(keyPattern);

  if (match) {
    let key = match[1].toUpperCase();
    // Normalize sharp/flat
    if (key.includes('SHARP')) key = key.replace('SHARP', '#');
    if (key.includes('FLAT')) {
      // Convert flats to sharps for consistency
      const flatMap = { 'Bb': 'A#', 'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#' };
      key = flatMap[key] || key.replace('B', 'A#');
    }
    if (VALID_KEYS.includes(key)) return key;
  }

  // Infer from mood keywords
  if (prompt.includes('dark') || prompt.includes('deep') || prompt.includes('shadow')) return 'D';
  if (prompt.includes('bright') || prompt.includes('light') || prompt.includes('sun')) return 'G';
  if (prompt.includes('mystic') || prompt.includes('magic') || prompt.includes('purple')) return 'F#';
  if (prompt.includes('warm') || prompt.includes('earth')) return 'E';
  if (prompt.includes('cool') || prompt.includes('ice') || prompt.includes('water')) return 'Eb';

  // Default
  return 'C';
}

/**
 * Extract mode from prompt
 */
function extractMode(prompt, psyMode) {
  // Explicit mode mentions
  if (prompt.includes('minor')) {
    if (psyMode) return 'dorian';
    return 'aeolian';
  }
  if (prompt.includes('major')) return 'ionian';
  if (prompt.includes('dorian')) return 'dorian';
  if (prompt.includes('phrygian')) return 'phrygian';
  if (prompt.includes('mixolydian')) return 'mixolydian';
  if (prompt.includes('lydian')) return 'lydian';

  // Psy mode defaults
  if (psyMode) {
    if (prompt.includes('mystic') || prompt.includes('ethereal')) return 'dorian';
    if (prompt.includes('exotic') || prompt.includes('foreign')) return 'phrygian';
    return 'dorian';
  }

  // Dub mode defaults
  if (prompt.includes('melancholy') || prompt.includes('sad')) return 'aeolian';
  if (prompt.includes('bluesy')) return 'mixolydian';
  return 'aeolian';
}

/**
 * Extract BPM from prompt
 */
function extractBPM(prompt, psyMode) {
  // Explicit BPM mention
  const bpmMatch = prompt.match(/(\d+)\s*bpm/i);
  if (bpmMatch) {
    const bpm = parseInt(bpmMatch[1]);
    return Math.max(40, Math.min(140, bpm));
  }

  // Psy mode BPM
  if (psyMode) {
    if (prompt.includes('fast') || prompt.includes('energetic') || prompt.includes('driving')) return 95;
    if (prompt.includes('slow') || prompt.includes('chill') || prompt.includes('relaxed')) return 70;
    return 85;
  }

  // Dub mode BPM
  if (prompt.includes('fast') || prompt.includes('upbeat')) return 85;
  if (prompt.includes('slow') || prompt.includes('lazy') || prompt.includes('laid back')) return 60;
  if (prompt.includes('steppers')) return 90;
  return 75;
}

/**
 * Extract character from prompt
 */
function extractCharacter(prompt, psyMode) {
  const characterKeywords = {
    subaquatic: ['water', 'ocean', 'sea', 'underwater', 'depth', 'submarine', 'bubble'],
    hazy: ['haze', 'mist', 'fog', 'smoke', 'blur', 'dream', 'vague'],
    ambient: ['ambient', 'space', 'void', 'background', 'chill', 'relax'],
    heavy: ['heavy', 'dark', 'hard', 'intense', 'aggressive', 'weight'],
    bright: ['bright', 'light', 'sunny', 'happy', 'cheerful', 'day'],
    sacred: ['sacred', 'temple', 'ritual', 'holy', 'spiritual', 'prayer'],
    hypnotic: ['hypnotic', 'trance', 'mesmerizing', 'repetitive', 'loop'],
    psychedelic: ['psychedelic', 'trippy', 'weird', 'strange', 'cosmic', 'acid'],
    driving: ['driving', 'energy', 'force', 'motion', 'pumping', 'groovy'],
    vast: ['vast', 'huge', 'wide', 'expansive', 'horizon', 'desert', 'space']
  };

  for (const [character, keywords] of Object.entries(characterKeywords)) {
    if (keywords.some(kw => prompt.includes(kw))) {
      return character;
    }
  }

  // Default based on mode
  return psyMode ? 'psychedelic' : 'hazy';
}

/**
 * Extract bass style from prompt
 */
function extractBassStyle(prompt) {
  if (prompt.includes('sub') || prompt.includes('deep')) return 'sub';
  if (prompt.includes('round') || prompt.includes('warm') || prompt.includes('smooth')) return 'round';
  if (prompt.includes('tight') || prompt.includes('punchy') || prompt.includes('dry')) return 'tight';
  if (prompt.includes('drone') || prompt.includes('sustain') || prompt.includes('hold')) return 'drone';
  if (prompt.includes('melodic') || prompt.includes('walking') || prompt.includes('busy')) return 'melodic';
  return 'sub';
}

/**
 * Extract drum density from prompt
 */
function extractDensity(prompt) {
  if (prompt.includes('sparse') || prompt.includes('minimal') || prompt.includes('light')) return 0.2;
  if (prompt.includes('heavy drums') || prompt.includes('busy') || prompt.includes('driving')) return 0.7;
  if (prompt.includes('stepper') || prompt.includes('steppers')) return 0.6;
  if (prompt.includes('one drop') || prompt.includes('one-drop')) return 0.4;
  return 0.5;
}

/**
 * Extract delay and reverb settings from prompt
 */
function extractEffects(prompt) {
  let delayFb = 0.7;
  let reverbSize = 0.8;

  // Delay/echo keywords
  if (prompt.includes('heavy delay') || prompt.includes('lots of echo') || prompt.includes('dub delay')) {
    delayFb = 0.9;
  } else if (prompt.includes('light delay') || prompt.includes('subtle echo')) {
    delayFb = 0.5;
  } else if (prompt.includes('no delay') || prompt.includes('dry')) {
    delayFb = 0.3;
  }

  // Reverb keywords
  if (prompt.includes('cavernous') || prompt.includes('cathedral') || prompt.includes('huge reverb')) {
    reverbSize = 0.95;
  } else if (prompt.includes('tight') || prompt.includes('dry') || prompt.includes('close')) {
    reverbSize = 0.5;
  } else if (prompt.includes('intimate') || prompt.includes('small room')) {
    reverbSize = 0.3;
  }

  return { delayFb, reverbSize };
}

/**
 * Generate a name from the prompt
 */
function generateName(prompt) {
  // Use first few words or extract key concepts
  const words = prompt.split(' ').slice(0, 4);
  const name = words.join(' ').replace(/[.,!?;]$/, '');

  // Capitalize
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/**
 * Validate and normalize track configuration
 */
export function validateTrackConfig(config) {
  const validated = { ...config };

  // Ensure key is valid
  if (!VALID_KEYS.includes(validated.key)) {
    // Try to find closest match
    const cleanKey = validated.key.replace(/[^a-g#]/gi, '').toUpperCase();
    validated.key = VALID_KEYS.includes(cleanKey) ? cleanKey : 'C';
  }

  // Ensure mode is valid
  if (!VALID_MODES.includes(validated.mode)) {
    validated.mode = 'aeolian';
  }

  // Clamp values
  validated.bpm = Math.max(40, Math.min(140, validated.bpm || 75));
  validated.drumDensity = Math.max(0.1, Math.min(1, validated.drumDensity || 0.5));
  validated.delayFb = Math.max(0.3, Math.min(0.95, validated.delayFb || 0.7));
  validated.reverbSize = Math.max(0.3, Math.min(0.98, validated.reverbSize || 0.8));

  // Ensure character is valid
  if (!VALID_CHARACTERS.includes(validated.character)) {
    validated.character = 'hazy';
  }

  // Ensure bass style is valid
  if (!VALID_BASS_STYLES.includes(validated.bassStyle)) {
    validated.bassStyle = 'sub';
  }

  return validated;
}

/**
 * Generate prompt suggestions based on current mode
 */
export function getPromptSuggestions(psyMode = false) {
  if (psyMode) {
    return [
      'Ethereal psybient journey through nebula clouds',
      'Deep hypnotic trance with tribal drums',
      'Cosmic meditation with crystalline synthesizers',
      'Psychedelic dub in a forest at dawn',
      'Floating through space stations with ambient pads',
      'Mystical desert journey under starlight',
      'Tribal ceremony with otherworldly echoes'
    ];
  }

  return [
    'Deep underwater dub with whale songs',
    'Laid back reggae on a tropical beach',
    'Dark smoky dub in an underground club',
    'Cavernous delay in ancient temples',
    'Lazy afternoon with hazy guitar skanks',
    'Driving steppers with heavy bass',
    'Ambient space dub for meditation'
  ];
}

/**
 * Enhance AI-generated config with additional calculated fields
 */
export function enhanceAIConfig(aiConfig) {
  return {
    ...aiConfig,
    // Ensure all numeric fields are properly typed
    bpm: Number(aiConfig.bpm) || 75,
    drumDensity: Number(aiConfig.drumDensity) || 0.5,
    delayFb: Number(aiConfig.delayFb) || 0.7,
    reverbSize: Number(aiConfig.reverbSize) || 0.8,
    // Sample blend (how much sample vs synthesis)
    sampleBlend: Number(aiConfig.sampleBlend) || 0.4,
    // Sample selection from AI
    samples: aiConfig.samples || {
      kick: 'deep',
      snare: '909',
      hihat: 'closed',
      bass: 'sub',
      texture: 'vinyl'
    },
    // Add generation timestamp
    generatedAt: Date.now(),
    // Add derived fields
    estimatedDuration: Math.round((16 * 4 * 60) / (Number(aiConfig.bpm) || 75))
  };
}

/**
 * Parse AI sample configuration for use in generator
 */
export function parseSampleConfig(sampleConfig) {
  if (!sampleConfig) return null;

  return {
    kick: sampleConfig.kick || 'deep',
    snare: sampleConfig.snare || '909',
    hihat: sampleConfig.hihat || 'closed',
    bass: sampleConfig.bass || 'sub',
    texture: sampleConfig.texture || 'vinyl',
    fx: sampleConfig.fx || []
  };
}

/**
 * Apply a psybient preset to a track configuration
 * Preset values serve as a base layer that user prompts can override
 * @param {Object} config - Current track configuration
 * @param {string} presetKey - Key of the preset to apply
 * @returns {Object} Merged configuration
 */
export function applyPsybientPreset(config, presetKey) {
  const preset = PSYBIENT_PRESETS[presetKey];
  if (!preset) return config;

  return {
    ...config,
    key: preset.key,
    mode: preset.mode,
    bpm: preset.bpm,
    character: preset.character,
    delayFb: preset.delayFb,
    reverbSize: preset.reverbSize,
    bassStyle: preset.bassStyle,
    // Track which preset was used for logging/display
    psybientPreset: presetKey,
    psybientPresetName: preset.name
  };
}

/**
 * Get all available psybient presets for UI display
 * @returns {Array} Array of preset objects with key, name, and description
 */
export function getPsybientPresetsList() {
  return Object.entries(PSYBIENT_PRESETS).map(([key, preset]) => ({
    key,
    name: preset.name,
    description: preset.description,
    keySignature: `${preset.key} ${preset.mode}`,
    bpm: preset.bpm
  }));
}
