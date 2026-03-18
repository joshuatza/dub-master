// Audio Constants
export const SR = 44100;

export const NOTE_FREQS = {
  C: 32.7, "C#": 34.65, Db: 34.65, D: 36.71, "D#": 38.89,
  Eb: 38.89, E: 41.2, F: 43.65, "F#": 46.25, Gb: 46.25,
  G: 49.0, "G#": 51.91, Ab: 51.91, A: 55.0, "A#": 58.27,
  Bb: 58.27, B: 61.74,
};

export const MODES = {
  ionian: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  aeolian: [0, 2, 3, 5, 7, 8, 10],
  harmonic_minor: [0, 2, 3, 5, 7, 8, 11],
  locrian: [0, 1, 3, 5, 6, 8, 10],
};

export const TRACKS = [
  { id: 0, name: "Depths of Delay", key: "Eb", bpm: 68, mode: "aeolian", character: "subaquatic", delayFb: 0.8, reverbSize: 0.9, bassStyle: "sub", drumDensity: 0.3 },
  { id: 1, name: "Analog Drift", key: "A", bpm: 78, mode: "mixolydian", character: "hazy", delayFb: 0.6, reverbSize: 0.7, bassStyle: "round", drumDensity: 0.5 },
  { id: 2, name: "Echo Chamber Meditation", key: "B", bpm: 60, mode: "dorian", character: "ambient", delayFb: 0.85, reverbSize: 0.95, bassStyle: "drone", drumDensity: 0.2 },
  { id: 3, name: "Subsonic Haze", key: "C#", bpm: 63, mode: "phrygian", character: "heavy", delayFb: 0.7, reverbSize: 0.8, bassStyle: "sub", drumDensity: 0.4 },
  { id: 4, name: "Dub Nebula", key: "G", bpm: 82, mode: "lydian", character: "bright", delayFb: 0.5, reverbSize: 0.6, bassStyle: "melodic", drumDensity: 0.6 },
  { id: 5, name: "Reverb Theology", key: "Db", bpm: 58, mode: "ionian", character: "sacred", delayFb: 0.75, reverbSize: 0.95, bassStyle: "round", drumDensity: 0.3 },
  { id: 6, name: "Bass Communion", key: "F", bpm: 55, mode: "aeolian", character: "hypnotic", delayFb: 0.5, reverbSize: 0.7, bassStyle: "sub", drumDensity: 0.35 },
  { id: 7, name: "Swirl & Decay", key: "F#", bpm: 74, mode: "harmonic_minor", character: "psychedelic", delayFb: 0.7, reverbSize: 0.8, bassStyle: "round", drumDensity: 0.5 },
  { id: 8, name: "Phase Ritual", key: "D", bpm: 90, mode: "dorian", character: "driving", delayFb: 0.65, reverbSize: 0.5, bassStyle: "tight", drumDensity: 0.7 },
  { id: 9, name: "The Delay Between Worlds", key: "Ab", bpm: 50, mode: "aeolian", character: "vast", delayFb: 0.9, reverbSize: 0.98, bassStyle: "drone", drumDensity: 0.15 },
];

export function getScale(root, mode, octave = 2, count = 14) {
  const base = NOTE_FREQS[root];
  const iv = MODES[mode];
  const f = [];
  for (let i = 0; i < count; i++) {
    const o = Math.floor(i / iv.length);
    const d = i % iv.length;
    f.push(base * 2 ** (octave + o) * 2 ** (iv[d] / 12));
  }
  return f;
}

// Psybient Presets - Curated scale/key combinations for different moods
export const PSYBIENT_PRESETS = {
  deep_meditation: {
    name: "Deep Meditation",
    description: "Melancholic and introspective",
    key: "D",
    mode: "dorian",
    bpm: 70,
    character: "psychedelic",
    delayFb: 0.85,
    reverbSize: 0.95,
    bassStyle: "drone"
  },
  desert_journey: {
    name: "Desert Journey",
    description: "Ethereal and mystical",
    key: "E",
    mode: "phrygian",
    bpm: 75,
    character: "sacred",
    delayFb: 0.8,
    reverbSize: 0.9,
    bassStyle: "sub"
  },
  cosmic_drift: {
    name: "Cosmic Drift",
    description: "Vast space atmosphere",
    key: "A",
    mode: "aeolian",
    bpm: 65,
    character: "vast",
    delayFb: 0.9,
    reverbSize: 0.98,
    bassStyle: "sub"
  },
  tribal_ceremony: {
    name: "Tribal Ceremony",
    description: "Hypnotic and rhythmic",
    key: "F#",
    mode: "harmonic_minor",
    bpm: 85,
    character: "hypnotic",
    delayFb: 0.75,
    reverbSize: 0.85,
    bassStyle: "melodic"
  },
  forest_dawn: {
    name: "Forest Dawn",
    description: "Organic and awakening",
    key: "G",
    mode: "dorian",
    bpm: 72,
    character: "bright",
    delayFb: 0.7,
    reverbSize: 0.88,
    bassStyle: "round"
  },
  void_explorer: {
    name: "Void Explorer",
    description: "Dark and mysterious",
    key: "C",
    mode: "phrygian",
    bpm: 60,
    character: "heavy",
    delayFb: 0.8,
    reverbSize: 0.95,
    bassStyle: "sub"
  },
  // === THE DELAY BETWEEN WORLDS ALBUM PRESETS ===
  echo_chamber: {
    name: "Echo Chamber Meditation",
    description: "Long sustained guitar, cathedral reverb, brushed percussion",
    key: "B",
    mode: "dorian",
    bpm: 60,
    character: "ambient",
    delayFb: 0.85,
    reverbSize: 0.95,
    bassStyle: "drone",
    instruments: ["brushed", "singing_bowl", "detuned_pad"],
    effects: ["cathedral_reverb", "tape_delay"],
    textures: { vinyl: 0.1, tape: 0.05 }
  },
  subsonic_haze: {
    name: "Subsonic Haze",
    description: "Gated snare, industrial textures, heavy bass",
    key: "C#",
    mode: "phrygian",
    bpm: 63,
    character: "heavy",
    delayFb: 0.7,
    reverbSize: 0.8,
    bassStyle: "sub",
    instruments: ["gated_snare", "reese_bass", "acid_line"],
    effects: ["sidechain_heavy", "auto_wah"],
    textures: { industrial: 0.3, tape: 0.1 }
  },
  spring_gospel: {
    name: "Spring Reverb Gospel",
    description: "Spring reverb on guitar, organ pads, ethereal atmosphere",
    key: "G",
    mode: "lydian",
    bpm: 65,
    character: "sacred",
    delayFb: 0.75,
    reverbSize: 0.9,
    bassStyle: "round",
    instruments: ["organ", "skank", "melodica_lead"],
    effects: ["spring_reverb", "rotary_speaker", "tape_wobble"],
    textures: { vinyl: 0.15, tape: 0.08 }
  },
  analog_drift: {
    name: "Analog Drift",
    description: "Detuned analog synths, tape wobble, phaser",
    key: "A",
    mode: "mixolydian",
    bpm: 78,
    character: "hazy",
    delayFb: 0.6,
    reverbSize: 0.7,
    bassStyle: "round",
    instruments: ["detuned_pad", "theremin", "clavinet"],
    effects: ["phaser", "auto_wah", "tape_wobble"],
    textures: { vinyl: 0.12, tape: 0.15 }
  },
  depths_of_delay: {
    name: "Depths of Delay",
    description: "Melodica lead, hand drums, tape saturation",
    key: "Eb",
    mode: "aeolian",
    bpm: 68,
    character: "subaquatic",
    delayFb: 0.8,
    reverbSize: 0.9,
    bassStyle: "sub",
    instruments: ["melodica_lead", "hand_drum", "spectral_pad"],
    effects: ["tape_delay", "dub_delay"],
    textures: { vinyl: 0.1, field: 0.2, fieldType: 'ocean' }
  },
  dub_nebula: {
    name: "Dub Nebula",
    description: "Theremin lead, swirling psychedelic textures",
    key: "G",
    mode: "lydian",
    bpm: 82,
    character: "bright",
    delayFb: 0.5,
    reverbSize: 0.6,
    bassStyle: "melodic",
    instruments: ["theremin", "reese_bass", "arp"],
    effects: ["chorus", "rotary_speaker", "spectral_delay"],
    textures: { tape: 0.1 }
  },
  swirl_decay: {
    name: "Swirl & Decay",
    description: "Phaser, rotary speaker, reverse reverb",
    key: "F#",
    mode: "harmonic_minor",
    bpm: 74,
    character: "psychedelic",
    delayFb: 0.7,
    reverbSize: 0.8,
    bassStyle: "round",
    instruments: ["organ", "melodica", "spectral_pad"],
    effects: ["phaser", "rotary_speaker", "reverse_reverb"],
    textures: { vinyl: 0.08 }
  },
  reverb_theology: {
    name: "Reverb Theology",
    description: "Cathedral reverb, organ, singing bowls",
    key: "Db",
    mode: "ionian",
    bpm: 58,
    character: "sacred",
    delayFb: 0.75,
    reverbSize: 0.95,
    bassStyle: "round",
    instruments: ["organ", "singing_bowl", "pad"],
    effects: ["cathedral_reverb", "delay_throw"],
    textures: { tape: 0.12 }
  },
  bass_communion: {
    name: "Bass Communion",
    description: "Singing bowls, heavy bass, hypnotic",
    key: "F",
    mode: "aeolian",
    bpm: 55,
    character: "hypnotic",
    delayFb: 0.5,
    reverbSize: 0.7,
    bassStyle: "sub",
    instruments: ["singing_bowl", "reese_bass", "texture_freeze"],
    effects: ["sidechain_heavy", "psy_reverb"],
    textures: { tape: 0.1 }
  },
  delay_between_worlds: {
    name: "The Delay Between Worlds",
    description: "Polyrhythmic delays, field recordings, vast atmosphere",
    key: "Ab",
    mode: "aeolian",
    bpm: 50,
    character: "vast",
    delayFb: 0.9,
    reverbSize: 0.98,
    bassStyle: "drone",
    instruments: ["detuned_pad", "melodica_lead", "hand_drum"],
    effects: ["polyrhythmic_delay", "cathedral_reverb"],
    textures: { field: 0.3, fieldType: 'harbor', vinyl: 0.08 }
  },
  tape_saturation: {
    name: "Tape Saturation",
    description: "Muted trumpet, vinyl crackle, jazz textures",
    key: "Bb",
    mode: "dorian",
    bpm: 72,
    character: "psychedelic",
    delayFb: 0.65,
    reverbSize: 0.75,
    bassStyle: "melodic",
    instruments: ["trumpet", "melodica", "clavinet"],
    effects: ["tape_delay", "spring_reverb"],
    textures: { vinyl: 0.15, tape: 0.1 }
  },
  corridor_echoes: {
    name: "Corridor of Echoes",
    description: "Clavinet, auto-wah, spring reverb",
    key: "D",
    mode: "phrygian",
    bpm: 76,
    character: "driving",
    delayFb: 0.7,
    reverbSize: 0.6,
    bassStyle: "tight",
    instruments: ["clavinet", "acid_line", "arp"],
    effects: ["auto_wah", "spring_reverb", "chorus"],
    textures: { vinyl: 0.1 }
  },
  sine_wave_sermon: {
    name: "Sine Wave Sermon",
    description: "Pure sine sweeps, test tone aesthetic",
    key: "E",
    mode: "ionian",
    bpm: 62,
    character: "sacred",
    delayFb: 0.55,
    reverbSize: 0.85,
    bassStyle: "drone",
    instruments: ["sine_sweep", "singing_bowl"],
    effects: ["cathedral_reverb"],
    textures: { tape: 0.05 }
  },
  ghost_frequency: {
    name: "Ghost Frequency",
    description: "Radio static, shortwave artifacts",
    key: "C",
    mode: "aeolian",
    bpm: 68,
    character: "psychedelic",
    delayFb: 0.8,
    reverbSize: 0.9,
    bassStyle: "sub",
    instruments: ["radio_static", "texture_freeze", "spectral_pad"],
    effects: ["spectral_delay", "psy_reverb"],
    textures: { radio: 0.25, tape: 0.1 }
  }
};
