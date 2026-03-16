// Audio synthesis engine exports
export { SR, TRACKS, NOTE_FREQS, MODES, getScale } from './constants.js';
export { sine, saw, sqr, tri, nz, adsr, expDec, mix, scale, mulEnv } from './synthesis.js';
export { lp1, hp1, softClip } from './filters.js';
export {
  dubDelay, reverb, chorus, springReverb, tapeWobble,
  filterSweep, granularDelay, haasWiden, sidechain, glitch
} from './effects.js';
export {
  synthKick, synthSnare, synthRim, synthHHC, synthHHO,
  synthPerc, synthTabla, synthShaker, synthFrame,
  synthBass, synthSkank, synthPad, synthMelodica, synthOrgan,
  synthKeys, synthGranular, synthPsyRiser,
  synthReeseBass, synthAcidLine, synthArpeggio, synthGlitchPerc,
  synthSpectralPad, synthTextureFreeze, synthPsyBassHit
} from './instruments.js';
export { b2s, placeAt, genDrums, genBass, genGuitar, genPad, genMelodica } from './patterns.js';
export {
  DRUM_ROWS, DEFAULT_PATTERNS, patternToNotes, renderPattern,
  createEmptyPattern, clonePattern, toggleStep, setVelocity,
  getPatternNames, getPatternByKey
} from './sequencer.js';
export { generateTrack, generateTrackWithPsyMode, generateDubNebuMode, generateSong } from './generator.js';
export { encodeWAV, downloadWAV } from './exporter.js';
export {
  generateWaveform, generateWaveformStereo, getPositionFromClick, getPixelPosition,
  sliceAudio, sliceAudioStereo, getDuration, getStereoDuration,
  createSelection, formatTime, formatTimeShort, findPeak, findStereoPeak,
  waveformToPath, calculateRMS
} from './waveform.js';
export { generateAlbum, crossfade, chainTracks } from './album.js';
export { generateTrackAsync } from './asyncGenerator.js';
export { conductReview, getQuickImpression, compareTracks } from './conductor.js';
