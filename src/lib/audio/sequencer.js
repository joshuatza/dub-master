import { SR } from './constants.js';
import {
  synthKick, synthSnare, synthRim, synthHHC, synthHHO,
  synthPerc, synthTabla, synthShaker, synthFrame
} from './instruments.js';

export const DRUM_ROWS = ['kick', 'snare', 'rim', 'hhc', 'hho', 'perc', 'tabla', 'shaker', 'frame'];

export const DEFAULT_PATTERNS = {
  onedrop: {
    name: 'One Drop',
    rows: {
      kick:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      rim:   [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      hhc:   [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      hho:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      perc:  [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      shaker:[0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
      frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
  },
  stepper: {
    name: 'Stepper',
    rows: {
      kick:  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      rim:   [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      hhc:   [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      hho:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      perc:  [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      shaker:[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
  },
  halftime: {
    name: 'Half Time',
    rows: {
      kick:  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      rim:   [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
      hhc:   [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hho:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      perc:  [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      shaker:[0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
      frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    }
  },
  sparse: {
    name: 'Sparse',
    rows: {
      kick:  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      rim:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      hhc:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      hho:   [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      perc:  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      tabla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      shaker:[0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      frame: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]
    }
  },
  tribal: {
    name: 'Tribal',
    rows: {
      kick:  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      rim:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      hhc:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      hho:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      perc:  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      tabla: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      shaker:[1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
      frame: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]
    }
  }
};

const INSTRUMENT_MAP = {
  kick: synthKick,
  snare: synthSnare,
  rim: synthRim,
  hhc: synthHHC,
  hho: synthHHO,
  perc: synthPerc,
  tabla: synthTabla,
  shaker: synthShaker,
  frame: synthFrame
};

export function patternToNotes(pattern, bpm, bars = 1) {
  const beatDur = 60 / bpm;
  const stepDur = beatDur / 4; // 16th notes
  const stepSamples = (stepDur * SR) | 0;
  const totalSteps = 16 * bars;
  const totalSamples = stepSamples * totalSteps;

  const events = [];
  const velocities = pattern.velocities || {};

  for (let bar = 0; bar < bars; bar++) {
    const barOffset = bar * 16 * stepSamples;

    DRUM_ROWS.forEach(row => {
      const rowPattern = pattern.rows[row];
      if (!rowPattern) return;

      for (let step = 0; step < 16; step++) {
        if (rowPattern[step]) {
          const velocity = (velocities[row]?.[step] ?? 1) * 0.8;
          events.push({
            row,
            time: barOffset + step * stepSamples,
            velocity,
            sample: null // Will be filled on first use
          });
        }
      }
    });
  }

  return { events, totalSamples, stepSamples };
}

export function renderPattern(pattern, bpm, bars = 1, gain = 1) {
  const { events, totalSamples } = patternToNotes(pattern, bpm, bars);
  const out = new Float32Array(totalSamples);

  // Sort events by time
  events.sort((a, b) => a.time - b.time);

  // Render each event
  events.forEach(event => {
    const synthFn = INSTRUMENT_MAP[event.row];
    if (!synthFn) return;

    const sample = synthFn();
    const end = Math.min(event.time + sample.length, out.length);

    for (let i = event.time; i < end; i++) {
      out[i] += sample[i - event.time] * event.velocity * gain;
    }
  });

  return out;
}

export function createEmptyPattern() {
  const rows = {};
  DRUM_ROWS.forEach(row => {
    rows[row] = new Array(16).fill(0);
  });
  return {
    name: 'Custom',
    rows,
    velocities: {}
  };
}

export function clonePattern(pattern) {
  const clonedRows = {};
  const clonedVelocities = {};

  DRUM_ROWS.forEach(row => {
    clonedRows[row] = [...(pattern.rows[row] || new Array(16).fill(0))];
    clonedVelocities[row] = pattern.velocities?.[row]
      ? [...pattern.velocities[row]]
      : new Array(16).fill(1);
  });

  return {
    name: pattern.name + ' (Copy)',
    rows: clonedRows,
    velocities: clonedVelocities
  };
}

export function toggleStep(pattern, row, step) {
  const newPattern = clonePattern(pattern);
  newPattern.rows[row][step] = newPattern.rows[row][step] ? 0 : 1;
  return newPattern;
}

export function setVelocity(pattern, row, step, velocity) {
  const newPattern = clonePattern(pattern);
  if (!newPattern.velocities[row]) {
    newPattern.velocities[row] = new Array(16).fill(1);
  }
  newPattern.velocities[row][step] = Math.max(0, Math.min(1, velocity));
  return newPattern;
}

export function getPatternNames() {
  return Object.entries(DEFAULT_PATTERNS).map(([key, pattern]) => ({
    key,
    name: pattern.name
  }));
}

export function getPatternByKey(key) {
  return DEFAULT_PATTERNS[key] ? clonePattern(DEFAULT_PATTERNS[key]) : null;
}
