// Radio Engine - Continuous stream generation with seamless crossfades
// Double-buffer system: while Track A plays, generate Track B in background

import { generateTrack, generateTrackWithPsyMode } from './generator.js';
import { generateRandomTrackConfig, generateRandomMix, randomBars, createTrackHistory } from './procedural.js';
import { SR } from './constants.js';

const CROSSFADE_DURATION = 6; // seconds
const LOOKAHEAD_TIME = 8;     // Start generating 8s before end
const DEFAULT_BARS = 16;      // Radio tracks are shorter for variety

/**
 * RadioEngine - Manages continuous playback of procedurally generated tracks
 */
export class RadioEngine {
  constructor(audioContext) {
    this.ctx = audioContext;
    this.isPlaying = false;
    this.psyMode = false;

    // Audio nodes
    this.masterGain = this.ctx.createGain();
    this.analyzer = this.ctx.createAnalyser();
    this.masterGain.connect(this.analyzer);
    this.analyzer.connect(this.ctx.destination);

    // Track management
    this.currentSource = null;
    this.nextSource = null;
    this.currentBuffer = null;
    this.nextBuffer = null;

    // Crossfade nodes
    this.currentGain = null;
    this.nextGain = null;

    // History to avoid repetition
    this.trackHistory = createTrackHistory(10);

    // Timing
    this.nextTimeout = null;
    this.crossfadeTimeout = null;
    this.trackStartTime = 0;
    this.currentTrackDuration = 0;

    // Current track info
    this.currentTrackInfo = null;
    this.nextTrackInfo = null;

    // Callbacks
    this.onTrackChange = null;
    this.onError = null;

    // Generation state
    this.isGenerating = false;
    this.generationQueue = [];
  }

  /**
   * Start the radio stream
   */
  async start(psyMode = false) {
    if (this.isPlaying) return;

    this.psyMode = psyMode;
    this.isPlaying = true;

    try {
      // Generate and play first track
      const firstTrack = await this.generateUniqueTrack();
      await this.playTrack(firstTrack);

      // Start the generation loop
      this.scheduleNextGeneration();

    } catch (error) {
      this.handleError('Failed to start radio', error);
    }
  }

  /**
   * Stop the radio stream
   */
  stop() {
    this.isPlaying = false;

    // Clear timeouts
    if (this.nextTimeout) {
      clearTimeout(this.nextTimeout);
      this.nextTimeout = null;
    }
    if (this.crossfadeTimeout) {
      clearTimeout(this.crossfadeTimeout);
      this.crossfadeTimeout = null;
    }

    // Stop sources
    this.stopSources();

    // Reset gains
    if (this.currentGain) {
      this.currentGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.currentGain.gain.setValueAtTime(0, this.ctx.currentTime);
    }
    if (this.nextGain) {
      this.nextGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.nextGain.gain.setValueAtTime(0, this.ctx.currentTime);
    }

    // Clear buffers
    this.currentBuffer = null;
    this.nextBuffer = null;
    this.currentTrackInfo = null;
    this.nextTrackInfo = null;

    // Clear history
    this.trackHistory.clear();
  }

  /**
   * Stop all audio sources safely
   */
  stopSources() {
    const now = this.ctx.currentTime;

    if (this.currentSource) {
      try {
        this.currentSource.stop(now);
      } catch (e) {}
      this.currentSource = null;
    }

    if (this.nextSource) {
      try {
        this.nextSource.stop(now);
      } catch (e) {}
      this.nextSource = null;
    }
  }

  /**
   * Generate a unique track configuration and audio
   */
  async generateUniqueTrack() {
    let attempts = 0;
    let config;
    const maxAttempts = 15;

    // Try to find a non-similar config
    do {
      config = generateRandomTrackConfig();
      attempts++;
    } while (this.trackHistory.isTooSimilar(config, 0.5) && attempts < maxAttempts);

    // Add to history
    this.trackHistory.add(config);

    // Generate random mix
    const volumes = this.generateRandomMix();

    // Shorter bars for radio (16-24)
    const bars = Math.random() > 0.5 ? 16 : 24;

    // Generate the audio
    const generator = this.psyMode ? generateTrackWithPsyMode : generateTrack;
    const audio = generator(config, bars, volumes, this.psyMode);

    return {
      audio,
      config,
      volumes,
      bars,
      duration: audio.left.length / SR
    };
  }

  /**
   * Generate random mix volumes
   */
  generateRandomMix() {
    return {
      drums: 0.6 + Math.random() * 0.3,    // 0.6 - 0.9
      bass: 0.8 + Math.random() * 0.4,     // 0.8 - 1.2
      guitar: 0.4 + Math.random() * 0.4,   // 0.4 - 0.8
      pad: 0.6 + Math.random() * 0.4,      // 0.6 - 1.0
      melodica: 0.3 + Math.random() * 0.4  // 0.3 - 0.7
    };
  }

  /**
   * Play a track and schedule the next one
   */
  async playTrack(trackData) {
    const { audio, config, duration: trackDuration } = trackData;

    // Create audio buffer
    const buffer = this.ctx.createBuffer(2, audio.left.length, SR);
    buffer.copyToChannel(audio.left, 0);
    buffer.copyToChannel(audio.right, 1);

    // Create gain nodes for this track
    const trackGain = this.ctx.createGain();
    trackGain.connect(this.masterGain);

    // Create source
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(trackGain);

    // Track timing
    this.trackStartTime = this.ctx.currentTime;
    this.currentTrackDuration = trackDuration;

    // Update state
    this.currentBuffer = buffer;
    this.currentSource = source;
    this.currentGain = trackGain;
    this.currentTrackInfo = {
      ...config,
      duration: trackDuration,
      startTime: this.trackStartTime
    };

    // Start playback
    source.start();

    // Notify UI
    if (this.onTrackChange) {
      this.onTrackChange({
        config,
        duration: trackDuration,
        startTime: this.trackStartTime,
        isTransition: false
      });
    }

    return trackDuration;
  }

  /**
   * Schedule the next track generation
   */
  scheduleNextGeneration() {
    if (!this.isPlaying) return;

    const generationStartTime = (this.currentTrackDuration - LOOKAHEAD_TIME) * 1000;

    this.nextTimeout = setTimeout(async () => {
      if (!this.isPlaying) return;

      try {
        // Generate next track while current plays
        this.isGenerating = true;
        this.nextTrackInfo = await this.generateUniqueTrack();
        this.isGenerating = false;

        // Schedule the crossfade
        this.scheduleCrossfade();
      } catch (error) {
        this.handleError('Failed to generate next track', error);
        this.isGenerating = false;
      }
    }, Math.max(0, generationStartTime));
  }

  /**
   * Schedule crossfade to next track
   */
  scheduleCrossfade() {
    if (!this.isPlaying || !this.nextTrackInfo) return;

    const { audio, config, duration: nextDuration } = this.nextTrackInfo;

    // Calculate when to start crossfade
    const currentElapsed = this.ctx.currentTime - this.trackStartTime;
    const timeRemaining = this.currentTrackDuration - currentElapsed;
    const crossfadeStartDelay = Math.max(0, (timeRemaining - CROSSFADE_DURATION) * 1000);

    this.crossfadeTimeout = setTimeout(() => {
      if (!this.isPlaying) return;
      this.executeCrossfade();
    }, crossfadeStartDelay);
  }

  /**
   * Execute the crossfade between current and next track
   */
  executeCrossfade() {
    if (!this.isPlaying || !this.nextTrackInfo) return;

    const { audio, config, duration: nextDuration } = this.nextTrackInfo;

    // Create buffer for next track
    const nextBuffer = this.ctx.createBuffer(2, audio.left.length, SR);
    nextBuffer.copyToChannel(audio.left, 0);
    nextBuffer.copyToChannel(audio.right, 1);

    // Create gain node for next track (starts at 0)
    const nextGain = this.ctx.createGain();
    nextGain.connect(this.masterGain);
    nextGain.gain.setValueAtTime(0, this.ctx.currentTime);

    // Create source for next track
    const nextSource = this.ctx.createBufferSource();
    nextSource.buffer = nextBuffer;
    nextSource.connect(nextGain);

    // Schedule crossfade
    const now = this.ctx.currentTime;
    const fadeDuration = CROSSFADE_DURATION;

    // Fade out current track
    if (this.currentGain) {
      this.currentGain.gain.cancelScheduledValues(now);
      this.currentGain.gain.setValueAtTime(1, now);
      this.currentGain.gain.exponentialRampToValueAtTime(0.001, now + fadeDuration);
    }

    // Fade in next track
    nextGain.gain.setValueAtTime(0.001, now);
    nextGain.gain.exponentialRampToValueAtTime(1, now + fadeDuration);

    // Start next track
    nextSource.start(now);

    // Update state
    const oldSource = this.currentSource;
    this.currentSource = nextSource;
    this.nextSource = null;

    this.currentBuffer = nextBuffer;
    this.nextBuffer = null;

    this.currentGain = nextGain;
    this.nextGain = null;

    // Update timing
    this.trackStartTime = now;
    this.currentTrackDuration = nextDuration;

    // Update track info
    this.currentTrackInfo = {
      ...config,
      duration: nextDuration,
      startTime: this.trackStartTime
    };
    this.nextTrackInfo = null;

    // Clean up old source after fade
    setTimeout(() => {
      if (oldSource) {
        try {
          oldSource.stop();
        } catch (e) {}
      }
    }, fadeDuration * 1000 + 100);

    // Notify UI
    if (this.onTrackChange) {
      this.onTrackChange({
        config,
        duration: nextDuration,
        startTime: this.trackStartTime,
        isTransition: true
      });
    }

    // Schedule next generation
    this.scheduleNextGeneration();
  }

  /**
   * Get current time remaining in track
   */
  getTimeRemaining() {
    if (!this.isPlaying || !this.currentTrackInfo) return 0;
    const elapsed = this.ctx.currentTime - this.trackStartTime;
    return Math.max(0, this.currentTrackDuration - elapsed);
  }

  /**
   * Get current track progress (0-1)
   */
  getProgress() {
    if (!this.isPlaying || !this.currentTrackInfo) return 0;
    const elapsed = this.ctx.currentTime - this.trackStartTime;
    return Math.min(1, elapsed / this.currentTrackDuration);
  }

  /**
   * Get analyzer data for visualization
   */
  getAnalyzerData() {
    if (!this.analyzer) return new Uint8Array(0);
    const data = new Uint8Array(this.analyzer.frequencyBinCount);
    this.analyzer.getByteFrequencyData(data);
    return data;
  }

  /**
   * Set master volume
   */
  setVolume(value) {
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(value, this.ctx.currentTime);
    }
  }

  /**
   * Check if currently generating
   */
  isCurrentlyGenerating() {
    return this.isGenerating;
  }

  /**
   * Get current track info
   */
  getCurrentTrackInfo() {
    return this.currentTrackInfo;
  }

  /**
   * Handle errors
   */
  handleError(message, error) {
    console.error(`[RadioEngine] ${message}:`, error);
    if (this.onError) {
      this.onError(message, error);
    }
  }
}

/**
 * Create a crossfaded audio buffer from two tracks (for offline/export)
 * Used when generating a continuous stream buffer
 */
export function crossfadeBuffers(track1, track2, durationSeconds = CROSSFADE_DURATION) {
  const fadeSamples = Math.floor(durationSeconds * SR);
  const len1 = track1.left.length;
  const len2 = track2.left.length;

  // Total length: track1 + track2 - overlap
  const totalLen = len1 + len2 - fadeSamples;

  const left = new Float32Array(totalLen);
  const right = new Float32Array(totalLen);

  // Copy track1 (before fade region)
  const track1Keep = len1 - fadeSamples;
  left.set(track1.left.subarray(0, track1Keep), 0);
  right.set(track1.right.subarray(0, track1Keep), 0);

  // Crossfade region
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    const fadeOut = Math.cos(t * Math.PI / 2);  // Cosine fade out
    const fadeIn = Math.sin(t * Math.PI / 2);   // Sine fade in

    const idx1 = track1Keep + i;
    const idx2 = i;

    left[idx1] = (track1.left[idx1] || 0) * fadeOut + (track2.left[idx2] || 0) * fadeIn;
    right[idx1] = (track1.right[idx1] || 0) * fadeOut + (track2.right[idx2] || 0) * fadeIn;
  }

  // Copy track2 (after fade region)
  left.set(track2.left.subarray(fadeSamples), len1);
  right.set(track2.right.subarray(fadeSamples), len1);

  return { left, right, sampleRate: SR };
}

/**
 * Generate a continuous radio stream buffer (for export/recording)
 */
export async function generateRadioStream(minutes, psyMode = false, onProgress = null) {
  const tracks = [];
  const targetDuration = minutes * 60;
  let currentDuration = 0;
  const history = createTrackHistory(10);

  while (currentDuration < targetDuration) {
    // Generate unique config
    let attempts = 0;
    let config;
    do {
      config = generateRandomTrackConfig();
      attempts++;
    } while (history.isTooSimilar(config, 0.5) && attempts < 10);

    history.add(config);

    // Generate track
    const volumes = {
      drums: 0.6 + Math.random() * 0.3,
      bass: 0.8 + Math.random() * 0.4,
      guitar: 0.4 + Math.random() * 0.4,
      pad: 0.6 + Math.random() * 0.4,
      melodica: 0.3 + Math.random() * 0.4
    };

    const bars = Math.random() > 0.5 ? 16 : 24;
    const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
    const audio = generator(config, bars, volumes, psyMode);

    tracks.push(audio);
    currentDuration += audio.left.length / SR;

    if (onProgress) {
      onProgress({
        duration: currentDuration,
        targetDuration,
        percent: (currentDuration / targetDuration) * 100
      });
    }

    // Allow UI to update
    await new Promise(resolve => setTimeout(resolve, 10));
  }

  // Crossfade all tracks together
  let result = tracks[0];
  for (let i = 1; i < tracks.length; i++) {
    result = crossfadeBuffers(result, tracks[i], CROSSFADE_DURATION);
  }

  return result;
}
