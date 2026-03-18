// Expanded Sample Library Configuration (236 samples)
// Uses relative paths for local development

const USE_LOCAL_SAMPLES = true;
const LOCAL_BASE = '/samples';
const R2_BASE = 'https://samples.dub.jtstack.net';
const BASE = USE_LOCAL_SAMPLES ? LOCAL_BASE : R2_BASE;

// Helper to generate URLs
const gen = (cat, prefix, count, names = null) => {
  const urls = {};
  for (let i = 0; i < count; i++) {
    const num = String(i + 1).padStart(2, '0');
    const key = names ? `${prefix}_${names[i]}` : `${prefix}_${num}`;
    const file = names ? `${prefix}_${names[i]}.wav` : `${prefix}_${num}.wav`;
    urls[key] = `${BASE}/${cat}/${file}`;
  }
  return urls;
};

export const SAMPLE_URLS = {
  // KICKS (20)
  ...gen('kicks', 'kick', 20, [
    'deep', 'punchy', 'tight', 'clicky', 'round', 'acid', 'rolling', '808_style',
    'hard', 'soft', 'long_sub', 'short_punch', 'bouncy', 'dark', 'bright',
    'fat', 'thin', 'saturated', 'clean', 'vintage'
  ]),

  // SNARES (20)
  ...gen('snares', 'snare', 20, [
    '909', '808', 'rim', 'brush', 'gated', 'tight', 'deep', 'bright',
    'rolling', 'acid', 'dry', 'wet', 'snap', 'thick', 'thin', 'ringy',
    'muffled', 'sharp', 'vintage', 'modern'
  ]),

  // HIHATS (15)
  ...gen('hihats', 'hihat', 15, [
    'closed_tight', 'closed_loose', 'closed_crisp', 'closed_dark', 'closed_bright',
    'open_short', 'open_long', 'pedal', 'shaker_like', 'splashy', 'thin', 'thick',
    'buzz', 'chip', 'dark_open'
  ]),

  // TOMS (12)
  ...gen('toms', 'tom', 12),

  // CRASHES (10)
  ...gen('crashes', 'crash', 10),

  // RIDES (8)
  ...gen('rides', 'ride', 8),

  // PERCUSSION (25)
  ...gen('percussion', 'perc', 25, [
    'conga_high', 'conga_mid', 'conga_low', 'bongo_high', 'bongo_low',
    'tabla', 'shaker', 'tambourine', 'cowbell', 'woodblock',
    'djembe', 'bass_ethnic', 'triangle', 'clave', 'guiro',
    'agogo', 'block', 'log_drum', 'frame_drum', 'sleigh_bells',
    'finger_cymbal', 'udu', 'surdo', 'timbales', 'vibraslap'
  ]),

  // CLAPS (8)
  ...gen('claps', 'clap', 8),

  // SNAPS (6)
  ...gen('snaps', 'snap', 6),

  // BASS (15)
  ...gen('bass', 'bass', 15, [
    'sub', 'reese', 'fm', 'wobble', 'acid', 'rolling', 'deep', 'tight',
    'smooth', 'gritty', 'warm', 'cold', 'fat', 'thin', 'vintage'
  ]),

  // STABS (15)
  ...gen('stabs', 'stab', 15, [
    'c_major', 'a_minor', 'b_minor', 'g_minor', 'f_major', 'bb_major',
    'f_sharp_dim', 'db_major', 'b_major', 'c_power', 'a_power', 'd_sus',
    'f_sus', 'g_add9', 'bb_maj7'
  ]),

  // FX (20)
  ...gen('fx', 'riser', 5),
  ...gen('fx', 'impact', 5),
  ...gen('fx', 'sweep', 5),
  ...gen('fx', 'sub_drop', 5),

  // TEXTURES (15)
  ...gen('textures', 'texture', 15, [
    'vinyl_1', 'vinyl_2', 'vinyl_3', 'tape_1', 'tape_2',
    'wind', 'ocean', 'rain', 'industrial', 'space_drone',
    'machine_hum', 'radio_static', 'heartbeat', 'sub_rumble', 'digital_glitch'
  ]),

  // VOCALS (10)
  ...gen('vocals', 'vocal', 10),
};

// Sample categories for selection
export const SAMPLE_CATEGORIES = {
  kicks: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('kick_')),
  snares: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('snare_')),
  hihats: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('hihat_')),
  toms: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('tom_')),
  crashes: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('crash_')),
  rides: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('ride_')),
  percussion: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('perc_')),
  claps: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('clap_')),
  snaps: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('snap_')),
  bass: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('bass_')),
  stabs: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('stab_')),
  fx: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('riser_') || k.startsWith('impact_') || k.startsWith('sweep_') || k.startsWith('sub_drop_')),
  risers: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('riser_')),
  impacts: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('impact_')),
  sweeps: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('sweep_')),
  sub_drops: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('sub_drop_')),
  textures: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('texture_')),
  vocals: Object.keys(SAMPLE_URLS).filter(k => k.startsWith('vocal_')),
};

export const SAMPLE_COUNTS = {
  kicks: 20, snares: 20, hihats: 15, toms: 12, crashes: 10, rides: 8,
  percussion: 25, claps: 8, snaps: 6, bass: 15, stabs: 15, fx: 20,
  textures: 15, vocals: 10, total: 236
};

// Round-robin selection
let rrCounters = {};

export function getSampleRoundRobin(category) {
  const samples = SAMPLE_CATEGORIES[category];
  if (!samples?.length) return null;
  const counter = rrCounters[category] || 0;
  rrCounters[category] = (counter + 1) % samples.length;
  return SAMPLE_URLS[samples[counter]];
}

export function resetRoundRobin() {
  rrCounters = {};
}

// Random selection
export function getRandomSample(category) {
  const samples = SAMPLE_CATEGORIES[category];
  if (!samples?.length) return null;
  return SAMPLE_URLS[samples[Math.floor(Math.random() * samples.length)]];
}

// Get all in category
export function getCategorySamples(category) {
  const samples = SAMPLE_CATEGORIES[category] || [];
  return samples.map(key => ({ key, url: SAMPLE_URLS[key] }));
}
