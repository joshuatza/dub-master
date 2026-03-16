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
