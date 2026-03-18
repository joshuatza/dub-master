// Cloudflare Workers API endpoint for tracks
// Uses KV storage for persistence

import { json } from '@sveltejs/kit';

// GET /api/tracks - List all tracks for a user
export async function GET({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: 'KV not available' }, { status: 500 });
    }

    // Get user ID from header or use anonymous
    const userId = request.headers.get('x-user-id') || 'anonymous';
    const key = `tracks:${userId}`;

    const tracksJson = await kv.get(key);
    const tracks = tracksJson ? JSON.parse(tracksJson) : [];

    return json({ tracks });
  } catch (error) {
    console.error('Error fetching tracks:', error);
    return json({ error: 'Failed to fetch tracks' }, { status: 500 });
  }
}

// POST /api/tracks - Save a new track
export async function POST({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: 'KV not available' }, { status: 500 });
    }

    const userId = request.headers.get('x-user-id') || 'anonymous';
    const key = `tracks:${userId}`;

    // Get existing tracks
    const existingJson = await kv.get(key);
    const tracks = existingJson ? JSON.parse(existingJson) : [];

    // Parse new track from request
    const track = await request.json();

    // Add metadata
    const newTrack = {
      ...track,
      id: `track_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      savedAt: Date.now(),
      userId
    };

    // Add to beginning, keep max 20 tracks
    const updatedTracks = [newTrack, ...tracks].slice(0, 20);

    // Save to KV (30 day TTL)
    await kv.put(key, JSON.stringify(updatedTracks), {
      expirationTtl: 60 * 60 * 24 * 30
    });

    return json({ success: true, track: newTrack, tracks: updatedTracks });
  } catch (error) {
    console.error('Error saving track:', error);
    return json({ error: 'Failed to save track' }, { status: 500 });
  }
}

// DELETE /api/tracks - Delete a track
export async function DELETE({ platform, request }) {
  try {
    const kv = platform?.env?.TRACKS_KV;
    if (!kv) {
      return json({ error: 'KV not available' }, { status: 500 });
    }

    const userId = request.headers.get('x-user-id') || 'anonymous';
    const key = `tracks:${userId}`;

    const { trackId } = await request.json();

    // Get existing tracks
    const existingJson = await kv.get(key);
    const tracks = existingJson ? JSON.parse(existingJson) : [];

    // Filter out deleted track
    const updatedTracks = tracks.filter(t => t.id !== trackId);

    // Save back to KV
    await kv.put(key, JSON.stringify(updatedTracks), {
      expirationTtl: 60 * 60 * 24 * 30
    });

    return json({ success: true, tracks: updatedTracks });
  } catch (error) {
    console.error('Error deleting track:', error);
    return json({ error: 'Failed to delete track' }, { status: 500 });
  }
}
