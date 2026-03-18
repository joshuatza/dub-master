// Tracks API client for Cloudflare KV storage
// No localStorage fallback - Cloudflare only

import { browser } from '$app/environment';

const API_BASE = '/api/tracks';

// Generate or retrieve user ID for tracking
function getUserId() {
  if (!browser) return 'anonymous';

  let userId = localStorage.getItem('dubmaster_user_id');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('dubmaster_user_id', userId);
  }
  return userId;
}

// Get auth headers
function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'x-user-id': getUserId()
  };
}

/**
 * Fetch all tracks from Cloudflare KV
 */
export async function fetchTracks() {
  if (!browser) return [];

  const response = await fetch(API_BASE, {
    headers: getHeaders()
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.tracks || [];
}

/**
 * Save a track to Cloudflare KV
 */
export async function saveTrack(track) {
  if (!browser) return null;

  try {
    // Create clean serializable object (metadata only - audio is too large for KV)
    const trackToSave = {
      name: track.name,
      key: track.key,
      mode: track.mode,
      bpm: track.bpm,
      character: track.character,
      bassStyle: track.bassStyle,
      drumDensity: track.drumDensity,
      delayFb: track.delayFb,
      reverbSize: track.reverbSize,
      duration: track.duration,
      bars: track.bars,
      prompt: track.prompt,
      description: track.description,
      mood: track.mood
    };

    // NOTE: Audio data is too large for KV storage (~40MB for a 2-minute track)
    // We only save metadata. To play back, the track would need to be regenerated.
    // Future: Could store a shortened preview or use R2 for full audio storage.

    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(trackToSave)
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Save track error:', errorData);
      throw new Error(errorData.error || `API error: ${response.status}`);
    }

    const data = await response.json();
    return data.track;
  } catch (error) {
    console.error('Failed to save track:', error);
    throw error;
  }
}

/**
 * Delete a track from Cloudflare KV
 */
export async function deleteTrack(trackId) {
  if (!browser) return;

  const response = await fetch(API_BASE, {
    method: 'DELETE',
    headers: getHeaders(),
    body: JSON.stringify({ trackId })
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  return data.tracks;
}

// ============================================================================
// Array conversion utilities
// ============================================================================

function float32ArrayToBase64(floatArray) {
  const bytes = new Uint8Array(floatArray.buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function base64ToFloat32Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Float32Array(bytes.buffer);
}
