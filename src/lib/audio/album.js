import { SR } from './constants.js';
import { generateTrack, generateTrackWithPsyMode } from './generator.js';

const CROSSFADE_DURATION = 6; // 6 seconds as specified

/**
 * Crossfade two audio buffers
 * @param {Float32Array} audio1 - First audio buffer (mono or stereo interleaved)
 * @param {Float32Array} audio2 - Second audio buffer (mono or stereo interleaved)
 * @param {number} duration - Crossfade duration in seconds
 * @param {boolean} isStereo - Whether buffers are stereo (interleaved L/R)
 * @returns {Float32Array} - Crossfaded buffer
 */
export function crossfade(audio1, audio2, duration = CROSSFADE_DURATION, isStereo = true) {
  const channelCount = isStereo ? 2 : 1;
  const samples1 = audio1.length / channelCount;
  const samples2 = audio2.length / channelCount;
  const fadeSamples = Math.min((duration * SR) | 0, samples1, samples2);

  // Total length: audio1 full + audio2 minus the fade portion
  const totalSamples = samples1 + samples2 - fadeSamples;
  const output = new Float32Array(totalSamples * channelCount);

  // Copy audio1 (before fade)
  for (let i = 0; i < (samples1 - fadeSamples) * channelCount; i++) {
    output[i] = audio1[i];
  }

  // Crossfade region
  const fadeStart1 = (samples1 - fadeSamples) * channelCount;
  const fadeStart2 = 0;
  const outputFadeStart = (samples1 - fadeSamples) * channelCount;

  for (let i = 0; i < fadeSamples * channelCount; i += channelCount) {
    const t = (i / channelCount) / fadeSamples;
    const fadeOut = Math.cos(t * Math.PI / 2); // Cosine fade out
    const fadeIn = Math.sin(t * Math.PI / 2);  // Sine fade in

    for (let ch = 0; ch < channelCount; ch++) {
      const idx = i + ch;
      const s1 = audio1[fadeStart1 + idx] || 0;
      const s2 = audio2[fadeStart2 + idx] || 0;
      output[outputFadeStart + idx] = s1 * fadeOut + s2 * fadeIn;
    }
  }

  // Copy audio2 (after fade)
  const audio2Start = fadeSamples * channelCount;
  const outputAfterFade = (samples1 * channelCount);
  for (let i = 0; i < (samples2 - fadeSamples) * channelCount; i++) {
    output[outputAfterFade + i] = audio2[audio2Start + i] || 0;
  }

  return output;
}

/**
 * Chain multiple tracks together with crossfades
 * @param {Array<{left: Float32Array, right: Float32Array}>} trackAudios - Array of stereo audio objects
 * @param {number} crossfadeDuration - Duration of crossfade in seconds
 * @returns {{left: Float32Array, right: Float32Array}} - Combined stereo audio
 */
export function chainTracks(trackAudios, crossfadeDuration = CROSSFADE_DURATION) {
  if (trackAudios.length === 0) {
    return { left: new Float32Array(0), right: new Float32Array(0) };
  }

  if (trackAudios.length === 1) {
    return trackAudios[0];
  }

  // Convert each stereo track to interleaved for processing
  const interleaved = trackAudios.map(track => {
    const len = track.left.length;
    const out = new Float32Array(len * 2);
    for (let i = 0; i < len; i++) {
      out[i * 2] = track.left[i];
      out[i * 2 + 1] = track.right[i];
    }
    return out;
  });

  // Chain tracks with crossfades
  let combined = interleaved[0];
  for (let i = 1; i < interleaved.length; i++) {
    combined = crossfade(combined, interleaved[i], crossfadeDuration, true);
  }

  // Convert back to separate L/R channels
  const len = combined.length / 2;
  const left = new Float32Array(len);
  const right = new Float32Array(len);

  for (let i = 0; i < len; i++) {
    left[i] = combined[i * 2];
    right[i] = combined[i * 2 + 1];
  }

  return { left, right, sampleRate: SR };
}

/**
 * Generate a full album with multiple tracks
 * @param {Array<Object>} tracks - Array of track configurations
 * @param {number} bars - Number of bars per track
 * @param {Object} volumes - Volume configuration
 * @param {boolean} psyMode - Whether to use psybient mode
 * @param {Function} progressCallback - Called with progress updates (0-100)
 * @returns {Promise<{left: Float32Array, right: Float32Array}>} - Combined album audio
 */
export async function generateAlbum(tracks, bars, volumes, psyMode = false, progressCallback = null) {
  const generatedTracks = [];

  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];

    // Report progress
    if (progressCallback) {
      progressCallback({
        currentTrack: i + 1,
        totalTracks: tracks.length,
        trackName: track.name,
        percent: (i / tracks.length) * 100
      });
    }

    // Generate track
    const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
    const audio = generator(track, bars, volumes, psyMode);
    generatedTracks.push(audio);

    // Allow UI to update between tracks
    await new Promise(resolve => setTimeout(resolve, 10));
  }

  // Report final progress before crossfade
  if (progressCallback) {
    progressCallback({
      currentTrack: tracks.length,
      totalTracks: tracks.length,
      trackName: 'Finalizing...',
      percent: 95
    });
  }

  // Chain tracks with crossfades
  const result = chainTracks(generatedTracks, CROSSFADE_DURATION);

  if (progressCallback) {
    progressCallback({
      currentTrack: tracks.length,
      totalTracks: tracks.length,
      trackName: 'Complete',
      percent: 100
    });
  }

  return result;
}

/**
 * Generate album sequentially with individual track access
 * Useful for streaming or progressive download
 * @param {Array<Object>} tracks - Array of track configurations
 * @param {number} bars - Number of bars per track
 * @param {Object} volumes - Volume configuration
 * @param {boolean} psyMode - Whether to use psybient mode
 * @yields {{left: Float32Array, right: Float32Array, trackIndex: number, trackName: string}}
 */
export async function* generateAlbumSequentially(tracks, bars, volumes, psyMode = false) {
  for (let i = 0; i < tracks.length; i++) {
    const track = tracks[i];
    const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
    const audio = generator(track, bars, volumes, psyMode);

    yield {
      ...audio,
      trackIndex: i,
      trackName: track.name
    };

    // Allow event loop to process
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}

/**
 * Calculate total album duration
 * @param {number} trackCount - Number of tracks
 * @param {number} barsPerTrack - Bars per track
 * @param {number} bpm - Average BPM
 * @param {number} crossfadeDuration - Crossfade duration in seconds
 * @returns {number} - Total duration in seconds
 */
export function calculateAlbumDuration(trackCount, barsPerTrack, bpm, crossfadeDuration = CROSSFADE_DURATION) {
  const beatDuration = 60 / bpm;
  const beatsPerBar = 4;
  const trackDuration = barsPerTrack * beatsPerBar * beatDuration;

  // Total = track durations minus overlaps from crossfades
  const totalCrossfadeTime = (trackCount - 1) * crossfadeDuration;
  return (trackCount * trackDuration) - totalCrossfadeTime;
}

/**
 * Create a track list suitable for album generation
 * @param {Array<number>} trackIndices - Indices from TRACKS constant
 * @param {Array<Object>} allTracks - Full TRACKS array
 * @returns {Array<Object>} - Selected tracks
 */
export function createAlbumTrackList(trackIndices, allTracks) {
  return trackIndices.map(idx => allTracks[idx]).filter(Boolean);
}

/**
 * Generate a shuffled album track order
 * @param {number} trackCount - Number of tracks to include (max 10)
 * @param {Array<Object>} allTracks - Full TRACKS array
 * @returns {Array<Object>} - Shuffled track list
 */
export function generateShuffledAlbum(trackCount = 10, allTracks) {
  const shuffled = [...allTracks].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(trackCount, allTracks.length));
}
