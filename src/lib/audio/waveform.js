import { SR } from './constants.js';

/**
 * Generate waveform data for display
 * Downsamples audio to specified width
 * @param {Float32Array} audioData - Audio buffer (mono or stereo)
 * @param {number} width - Desired width in pixels/samples
 * @param {number} channelCount - Number of channels (1 or 2)
 * @returns {Array<{min: number, max: number, rms: number}>} - Waveform data points
 */
export function generateWaveform(audioData, width = 800, channelCount = 2) {
  const samplesPerChannel = audioData.length / channelCount;
  const samplesPerPixel = samplesPerChannel / width;
  const waveform = [];

  for (let i = 0; i < width; i++) {
    const startSample = Math.floor(i * samplesPerPixel) * channelCount;
    const endSample = Math.floor((i + 1) * samplesPerPixel) * channelCount;

    let min = 0;
    let max = 0;
    let sum = 0;
    let count = 0;

    for (let s = startSample; s < endSample && s < audioData.length; s += channelCount) {
      // Average both channels for display
      let sample = 0;
      if (channelCount === 2) {
        sample = (audioData[s] + audioData[s + 1]) / 2;
      } else {
        sample = audioData[s];
      }

      min = Math.min(min, sample);
      max = Math.max(max, sample);
      sum += sample * sample;
      count++;
    }

    waveform.push({
      min,
      max,
      rms: count > 0 ? Math.sqrt(sum / count) : 0
    });
  }

  return waveform;
}

/**
 * Generate waveform from stereo audio object
 * @param {{left: Float32Array, right: Float32Array}} stereoAudio
 * @param {number} width - Desired width
 * @returns {Array<{min: number, max: number, rms: number}>}
 */
export function generateWaveformStereo(stereoAudio, width = 800) {
  const len = stereoAudio.left.length;
  const interleaved = new Float32Array(len * 2);
  for (let i = 0; i < len; i++) {
    interleaved[i * 2] = stereoAudio.left[i];
    interleaved[i * 2 + 1] = stereoAudio.right[i];
  }
  return generateWaveform(interleaved, width, 2);
}

/**
 * Convert click position to time
 * @param {number} clickX - X coordinate of click
 * @param {number} width - Width of waveform display
 * @param {number} duration - Total duration in seconds
 * @returns {number} - Time at click position
 */
export function getPositionFromClick(clickX, width, duration) {
  const pct = Math.max(0, Math.min(1, clickX / width));
  return pct * duration;
}

/**
 * Convert time to pixel position
 * @param {number} time - Time in seconds
 * @param {number} duration - Total duration
 * @param {number} width - Width of display
 * @returns {number} - Pixel position
 */
export function getPixelPosition(time, duration, width) {
  const pct = Math.max(0, Math.min(1, time / duration));
  return pct * width;
}

/**
 * Slice audio buffer at time positions
 * @param {Float32Array} audio - Audio buffer
 * @param {number} startTime - Start time in seconds
 * @param {number} endTime - End time in seconds
 * @param {number} channelCount - Number of channels
 * @returns {Float32Array} - Sliced buffer
 */
export function sliceAudio(audio, startTime, endTime, channelCount = 2) {
  const startSample = Math.floor(startTime * SR) * channelCount;
  const endSample = Math.floor(endTime * SR) * channelCount;

  const length = Math.min(endSample - startSample, audio.length - startSample);
  const sliced = new Float32Array(Math.max(0, length));

  for (let i = 0; i < length; i++) {
    sliced[i] = audio[startSample + i];
  }

  return sliced;
}

/**
 * Slice stereo audio
 * @param {{left: Float32Array, right: Float32Array}} stereoAudio
 * @param {number} startTime - Start time in seconds
 * @param {number} endTime - End time in seconds
 * @returns {{left: Float32Array, right: Float32Array}}
 */
export function sliceAudioStereo(stereoAudio, startTime, endTime) {
  const startSample = Math.floor(startTime * SR);
  const endSample = Math.floor(endTime * SR);
  const length = Math.min(endSample - startSample, stereoAudio.left.length - startSample);

  const left = new Float32Array(Math.max(0, length));
  const right = new Float32Array(Math.max(0, length));

  for (let i = 0; i < length; i++) {
    left[i] = stereoAudio.left[startSample + i];
    right[i] = stereoAudio.right[startSample + i];
  }

  return { left, right };
}

/**
 * Get audio duration in seconds
 * @param {Float32Array} audio - Audio buffer
 * @param {number} channelCount - Number of channels
 * @returns {number} - Duration in seconds
 */
export function getDuration(audio, channelCount = 2) {
  return (audio.length / channelCount) / SR;
}

/**
 * Get stereo audio duration
 * @param {{left: Float32Array, right: Float32Array}} stereoAudio
 * @returns {number} - Duration in seconds
 */
export function getStereoDuration(stereoAudio) {
  return stereoAudio.left.length / SR;
}

/**
 * Create a selection region for loop or export
 * @param {number} startTime - Start time in seconds
 * @param {number} endTime - End time in seconds
 * @param {number} duration - Total duration
 * @returns {{start: number, end: number, duration: number, valid: boolean}}
 */
export function createSelection(startTime, endTime, duration) {
  const start = Math.max(0, Math.min(startTime, duration));
  const end = Math.max(start, Math.min(endTime, duration));

  return {
    start,
    end,
    duration: end - start,
    valid: end > start
  };
}

/**
 * Format time as MM:SS.ms
 * @param {number} seconds - Time in seconds
 * @returns {string} - Formatted time
 */
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 100);
  return `${mins}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
}

/**
 * Format time as MM:SS
 * @param {number} seconds - Time in seconds
 * @returns {string} - Formatted time
 */
export function formatTimeShort(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Find peak amplitude in audio
 * @param {Float32Array} audio - Audio buffer
 * @returns {number} - Peak amplitude (0-1)
 */
export function findPeak(audio) {
  let peak = 0;
  for (let i = 0; i < audio.length; i++) {
    peak = Math.max(peak, Math.abs(audio[i]));
  }
  return peak;
}

/**
 * Find peak in stereo audio
 * @param {{left: Float32Array, right: Float32Array}} stereoAudio
 * @returns {number} - Peak amplitude
 */
export function findStereoPeak(stereoAudio) {
  return Math.max(findPeak(stereoAudio.left), findPeak(stereoAudio.right));
}

/**
 * Convert waveform data to SVG path
 * @param {Array<{min: number, max: number}>} waveform - Waveform data
 * @param {number} height - Height of display
 * @returns {string} - SVG path string
 */
export function waveformToPath(waveform, height = 100) {
  const centerY = height / 2;
  const scale = (height / 2) * 0.95;

  let path = `M 0 ${centerY}`;

  // Top line (max values)
  for (let i = 0; i < waveform.length; i++) {
    const y = centerY - (waveform[i].max * scale);
    path += ` L ${i} ${y}`;
  }

  // Right edge down
  path += ` L ${waveform.length - 1} ${centerY + scale}`;

  // Bottom line (min values)
  for (let i = waveform.length - 1; i >= 0; i--) {
    const y = centerY - (waveform[i].min * scale);
    path += ` L ${i} ${y}`;
  }

  path += ' Z';
  return path;
}

/**
 * Calculate RMS energy for time window
 * Useful for visualizing beat detection
 * @param {Float32Array} audio - Audio buffer
 * @param {number} startTime - Start time
 * @param {number} windowSize - Window size in seconds
 * @returns {number} - RMS energy
 */
export function calculateRMS(audio, startTime, windowSize) {
  const startSample = Math.floor(startTime * SR);
  const endSample = Math.floor((startTime + windowSize) * SR);

  let sum = 0;
  let count = 0;

  for (let i = startSample; i < endSample && i < audio.length; i++) {
    sum += audio[i] * audio[i];
    count++;
  }

  return count > 0 ? Math.sqrt(sum / count) : 0;
}
