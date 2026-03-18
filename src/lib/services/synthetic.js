// Synthetic AI Service - Client Side
// Calls server-side API that has secure access to Synthetic API key

import { browser } from '$app/environment';

const API_BASE = '/api/ai/generate';

/**
 * Generate a song description from a text prompt
 * Uses server-side API which has secure access to Synthetic API key
 * @param {string} prompt - User's song description/prompt
 * @param {Object} options - Additional options
 * @returns {Promise<Object>} Generated song parameters
 */
export async function generateSongDescription(prompt, options = {}) {
  if (!browser) {
    throw new Error('Cannot generate server-side');
  }

  const { psyMode = false, duration = 'medium' } = options;

  try {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prompt, psyMode, duration })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `API request failed: ${response.status}`);
    }

    const data = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Generation failed');
    }

    return data.track;

  } catch (error) {
    console.error('Synthetic API Error:', error);
    // Return a special error that tells the UI to fallback to offline mode
    error.shouldFallback = true;
    throw error;
  }
}

/**
 * Check if AI is available (server has API key configured)
 */
export async function isAIConfigured() {
  if (!browser) return false;

  try {
    // Try a test request or check if we get a specific error
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: 'test', psyMode: false })
    });

    // If we get a 500 with "not configured", AI is not set up
    if (response.status === 500) {
      const data = await response.json().catch(() => ({}));
      return !data.error?.includes('not configured');
    }

    return response.ok;
  } catch (e) {
    return false;
  }
}

// Note: API key is now stored server-side in Cloudflare secrets
// No need for client-side key management

export function isApiKeyConfigured() {
  // Always return true - server handles the key
  // The server will return an error if not configured
  return true;
}

export function setApiKey(key) {
  // No-op - key is server-side only
  console.log('API key is now managed server-side in Cloudflare secrets');
}

export function getStoredApiKey() {
  // Not stored client-side anymore
  return null;
}

/**
 * Parse AI response into track configuration
 * @param {Object} aiResponse - The parsed AI response
 * @returns {Object} Track configuration compatible with generator.js
 */
export function parseAIResponseToTrackConfig(aiResponse) {
  return {
    name: aiResponse.name || 'AI Generated Track',
    key: aiResponse.key || 'C',
    mode: aiResponse.mode || 'aeolian',
    bpm: typeof aiResponse.bpm === 'number' ? aiResponse.bpm : 75,
    character: aiResponse.character || 'hazy',
    bassStyle: aiResponse.bassStyle || 'sub',
    drumDensity: typeof aiResponse.drumDensity === 'number' ? aiResponse.drumDensity : 0.5,
    delayFb: typeof aiResponse.delayFb === 'number' ? aiResponse.delayFb : 0.7,
    reverbSize: typeof aiResponse.reverbSize === 'number' ? aiResponse.reverbSize : 0.8,
    // Metadata
    aiGenerated: true,
    description: aiResponse.description || '',
    mood: aiResponse.mood || ''
  };
}

/**
 * Quick prompt templates for common song types
 */
export const PROMPT_TEMPLATES = {
  'Deep Ocean Dub': 'Cavernous underwater dub with bubbling delays and whale-like bass',
  'Space Station Psy': 'Psybient for zero gravity, floating synthesizers and cosmic delays',
  'Jungle Meditation': 'Tribal drums echoing through misty mountains, deep meditation vibes',
  'Neon Tokyo': 'Cyberpunk dub with glitchy effects and futuristic atmosphere',
  'Desert Sunrise': 'Sparse ambient dub, warm tones, gradual awakening',
  'Temple Ritual': 'Sacred dub with ceremonial drums and reverberating chants',
  'Deep Space': 'Vast cosmic dub, minimal, isolated, infinite reverb',
  'Island Breeze': 'Lighthearted Caribbean dub, warm and relaxing',
  'Underground Club': 'Dark driving psy-dub, hypnotic bass, energetic',
  'Dream State': 'Ethereal dreamlike psybient, soft pads, gentle melodies',
  // Psybient artist-inspired templates
  'Shpongle Journey': 'Ethereal psybient with vocal samples and organic textures, worldly mysticism',
  'Carbon Based Lifeforms': 'Deep space ambient with crystalline synthesizers and vast atmospheres',
  'Aes Dana Style': 'Dark atmospheric psybient with glitch percussion and forest atmospheres',
  'Entheogenic Ritual': 'Tribal psybient with ethnic instruments and hypnotic ceremonial rhythms',
  'Ott-style Dub': 'Liquid psybient dub with shimmering textures and positive vibrations',
  'Bluetech Glitch': 'Minimal psybient with micro-programmed beats and organic textures'
};

/**
 * Get random prompt template
 */
export function getRandomPrompt() {
  const keys = Object.keys(PROMPT_TEMPLATES);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return {
    name: randomKey,
    description: PROMPT_TEMPLATES[randomKey]
  };
}
