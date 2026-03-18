// Audio synthesis engine exports
export { SR, TRACKS, NOTE_FREQS, MODES, getScale, PSYBIENT_PRESETS } from './constants.js';
export { sine, saw, sqr, tri, nz, adsr, expDec, mix, scale, mulEnv } from './synthesis.js';
export { lp1, hp1, softClip } from './filters.js';
export {
  dubDelay, reverb, chorus, springReverb, tapeWobble,
  filterSweep, granularDelay, haasWiden, sidechain, glitch,
  // V6 Effects
  tapeDelay, cathedralReverb, rotarySpeaker, phaser, autoWah,
  reverseReverb, polyrhythmicDelay
} from './effects.js';
export {
  synthKick, synthSnare, synthRim, synthHHC, synthHHO,
  synthPerc, synthTabla, synthShaker, synthFrame,
  synthBass, synthSkank, synthPad, synthMelodica, synthOrgan,
  synthKeys, synthGranular, synthPsyRiser,
  synthReeseBass, synthAcidLine, synthArpeggio, synthGlitchPerc,
  synthSpectralPad, synthTextureFreeze, synthPsyBassHit,
  // V6 Instruments
  synthMelodicaLead, synthSitarDrone, synthSingingBowl, synthTheremin,
  synthGatedSnare, synthHandDrum, synthBrushed,
  synthTrumpet, synthClavinet, synthDetunedPad, synthSineSweep, synthRadioStatic
} from './instruments.js';
export {
  vinylCrackle, tapeHiss, radioTuning, fieldRecording,
  industrialTexture, mixTextures
} from './textures.js';
export {
  loadSample, playSample, layerSamples, createHybridDrum, createHybridTexture,
  preloadSamples, clearSampleCache
} from './samples.js';
export {
  SAMPLE_URLS, SAMPLE_CATEGORIES, getSampleRoundRobin, resetRoundRobin
} from './sample-config.js';
export { b2s, placeAt, genDrums, genBass, genGuitar, genPad, genMelodica } from './patterns.js';
export { enhanceAIConfig, parseSampleConfig } from './promptParser.js';
export {
  DRUM_ROWS, DEFAULT_PATTERNS, patternToNotes, renderPattern,
  createEmptyPattern, clonePattern, toggleStep, setVelocity,
  getPatternNames, getPatternByKey
} from './sequencer.js';
export {
  generateTrackV2, generateTrackWithPsyMode as generateTrackWithPsyModeV2, generateDubNebuMode as generateDubNebuModeV2, generateSong
} from './generator.js';
export {
  generateTrack, generateTrackWithPsyMode, generateDubNebuMode,
  generateTrackWithPreset, generateAlbumWithPresets
} from './generator-old.js';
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
