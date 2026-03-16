import { generateTrack, generateTrackWithPsyMode } from './generator.js';
import { TRACKS } from './constants.js';

/**
 * Web Worker URL
 */
const WORKER_URL = '/workers/audioWorker.js';

/**
 * Generate a track asynchronously using Web Worker
 * Falls back to main thread generation if worker fails
 * @param {Object} cfg - Track configuration
 * @param {number} bars - Number of bars
 * @param {Object} volumes - Volume settings
 * @param {boolean} psyMode - Whether to use psybient mode
 * @returns {Promise<{left: Float32Array, right: Float32Array}>} - Generated audio
 */
export async function generateTrackAsync(cfg, bars, volumes, psyMode = false) {
  return new Promise((resolve, reject) => {
    try {
      // Try to use Web Worker
      const worker = new Worker(WORKER_URL, { type: 'module' });
      const id = Math.random().toString(36).substr(2, 9);

      worker.onmessage = (e) => {
        const { type, payload } = e.data;

        if (type === 'complete') {
          resolve(payload);
          worker.terminate();
        } else if (type === 'error') {
          // Fallback to main thread
          console.warn('Worker failed, falling back to main thread:', payload.message);
          const result = psyMode
            ? generateTrackWithPsyMode(cfg, bars, volumes)
            : generateTrack(cfg, bars, volumes);
          resolve(result);
          worker.terminate();
        }
      };

      worker.onerror = (err) => {
        // Fallback to main thread
        console.warn('Worker error, falling back to main thread:', err);
        const result = psyMode
          ? generateTrackWithPsyMode(cfg, bars, volumes)
          : generateTrack(cfg, bars, volumes);
        resolve(result);
        worker.terminate();
      };

      // Send generation request
      worker.postMessage({
        type: 'generate',
        id,
        payload: { cfg, bars, volumes, psyMode }
      });

      // Timeout after 30 seconds
      setTimeout(() => {
        worker.terminate();
        // Fallback to main thread
        const result = psyMode
          ? generateTrackWithPsyMode(cfg, bars, volumes)
          : generateTrack(cfg, bars, volumes);
        resolve(result);
      }, 30000);

    } catch (err) {
      // If worker creation fails, use main thread
      console.warn('Worker creation failed, using main thread:', err);
      const result = psyMode
        ? generateTrackWithPsyMode(cfg, bars, volumes)
        : generateTrack(cfg, bars, volumes);
      resolve(result);
    }
  });
}

/**
 * Generate multiple tracks in sequence with progress reporting
 * @param {Array<number>} trackIndices - Indices of tracks to generate
 * @param {number} bars - Number of bars per track
 * @param {Object} volumes - Volume settings
 * @param {boolean} psyMode - Whether to use psybient mode
 * @param {Function} onProgress - Progress callback (trackIndex, totalTracks, trackName)
 * @returns {Promise<Array<{left: Float32Array, right: Float32Array, track: Object}>>} - Generated tracks
 */
export async function generateTracksSequentially(
  trackIndices,
  bars,
  volumes,
  psyMode = false,
  onProgress = null
) {
  const results = [];

  for (let i = 0; i < trackIndices.length; i++) {
    const track = TRACKS[trackIndices[i]];

    if (onProgress) {
      onProgress(i + 1, trackIndices.length, track.name);
    }

    // Small delay to allow UI update
    await new Promise(resolve => setTimeout(resolve, 10));

    const audio = await generateTrackAsync(track, bars, volumes, psyMode);
    results.push({ ...audio, track });
  }

  return results;
}

/**
 * Generate tracks in batches (for memory management)
 * @param {Array<number>} trackIndices - Indices of tracks to generate
 * @param {number} bars - Number of bars per track
 * @param {Object} volumes - Volume settings
 * @param {boolean} psyMode - Whether to use psybient mode
 * @param {number} batchSize - Number of tracks to generate before yielding
 * @yields {Array<{left: Float32Array, right: Float32Array, track: Object}>>} - Batch of tracks
 */
export async function* generateTracksBatched(
  trackIndices,
  bars,
  volumes,
  psyMode = false,
  batchSize = 3
) {
  const totalTracks = trackIndices.length;
  let currentBatch = [];

  for (let i = 0; i < totalTracks; i++) {
    const track = TRACKS[trackIndices[i]];

    // Generate track
    const audio = await generateTrackAsync(track, bars, volumes, psyMode);
    currentBatch.push({ ...audio, track });

    // Yield batch when full
    if (currentBatch.length >= batchSize || i === totalTracks - 1) {
      yield currentBatch;
      currentBatch = [];
    }

    // Allow GC and UI update
    await new Promise(resolve => setTimeout(resolve, 10));
  }
}

/**
 * Check if Web Workers are supported
 * @returns {boolean}
 */
export function isWorkerSupported() {
  try {
    return typeof Worker !== 'undefined';
  } catch {
    return false;
  }
}

/**
 * Check if the audio worker is available
 * @returns {Promise<boolean>}
 */
export async function isWorkerAvailable() {
  return new Promise((resolve) => {
    try {
      const worker = new Worker(WORKER_URL, { type: 'module' });
      const id = Math.random().toString(36).substr(2, 9);

      worker.onmessage = (e) => {
        if (e.data.type === 'pong') {
          resolve(true);
          worker.terminate();
        }
      };

      worker.onerror = () => {
        resolve(false);
      };

      worker.postMessage({ type: 'ping', id });

      // Timeout after 1 second
      setTimeout(() => {
        resolve(false);
        worker.terminate();
      }, 1000);
    } catch {
      resolve(false);
    }
  });
}
