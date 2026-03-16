import { writable, derived } from 'svelte/store';
import { TRACKS } from '$lib/audio/constants.js';

// Audio state
export const selectedTrack = writable(0);
export const bars = writable(32);
export const isGenerating = writable(false);
export const isPlaying = writable(false);
export const progress = writable('');
export const audioData = writable(null);
export const playTime = writable(0);
export const duration = writable(0);
export const analyzerData = writable(new Uint8Array(256));

// Track configuration derived from selected track
export const trackCfg = derived(
  selectedTrack,
  $selectedTrack => ({ ...TRACKS[$selectedTrack] })
);

// Volume mixer
export const volumes = writable({
  drums: 0.70,
  bass: 1.0,
  guitar: 0.65,
  pad: 0.80,
  melodica: 0.50
});

// Psy mode toggle for psybient features
export const psyMode = writable(false);

// Song builder - multiple tracks
export const songTracks = writable([]);
export const songName = writable('New Song');
export const isBuildingSong = writable(false);

// Add a track to the song
export function addTrackToSong(trackIndex, bars = 16, volumes = null) {
  songTracks.update(tracks => {
    const track = TRACKS[trackIndex];
    return [...tracks, {
      id: Date.now() + Math.random(),
      trackIndex,
      name: track.name,
      key: track.key,
      bpm: track.bpm,
      bars,
      volumes: volumes || { drums: 0.7, bass: 1.0, guitar: 0.65, pad: 0.8, melodica: 0.5 }
    }];
  });
}

// Remove a track from the song
export function removeTrackFromSong(trackId) {
  songTracks.update(tracks => tracks.filter(t => t.id !== trackId));
}

// Move track up/down in the list
export function moveTrack(trackId, direction) {
  songTracks.update(tracks => {
    const idx = tracks.findIndex(t => t.id === trackId);
    if (idx === -1) return tracks;
    const newIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= tracks.length) return tracks;
    const newTracks = [...tracks];
    [newTracks[idx], newTracks[newIdx]] = [newTracks[newIdx], newTracks[idx]];
    return newTracks;
  });
}

// Clear all tracks
export function clearSong() {
  songTracks.set([]);
}

// Audio context and nodes (module-level state)
let audioCtx = null;
let sourceNode = null;
let analyzerNode = null;
let gainNode = null;

export function getAudioContext() { return audioCtx; }
export function getSourceNode() { return sourceNode; }
export function getAnalyzerNode() { return analyzerNode; }
export function getGainNode() { return gainNode; }

export function setSourceNode(node) { sourceNode = node; }
export function setAudioContext(ctx) { audioCtx = ctx; }

export function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 44100 });
    analyzerNode = audioCtx.createAnalyser();
    analyzerNode.fftSize = 512;
    analyzerNode.smoothingTimeConstant = 0.8;
    gainNode = audioCtx.createGain();
    gainNode.connect(analyzerNode);
    analyzerNode.connect(audioCtx.destination);
  }
  return audioCtx;
}

export function setVolume(channel, value) {
  volumes.update(v => ({ ...v, [channel]: value }));
}

export function updateAnalyzer() {
  if (analyzerNode) {
    const data = new Uint8Array(analyzerNode.frequencyBinCount);
    analyzerNode.getByteFrequencyData(data);
    analyzerData.set(data);
  }
}
