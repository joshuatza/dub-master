<script>
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { writable } from 'svelte/store';
  import { audioData, duration } from '$lib/stores/audio.js';
  import { fetchTracks, deleteTrack } from '$lib/services/tracksApi.js';
  import { downloadWAV } from '$lib/audio/exporter.js';
  import { formatTime } from '$lib/audio/waveform.js';
  import { generateTrack, generateTrackWithPsyMode } from '$lib/audio/generator.js';
  import { SR } from '$lib/audio/constants.js';

  export let onPlay = null;
  export let onSelect = null;

  let expandedTrack = null;
  let tracks = writable([]);
  let loading = true;
  let error = null;
  let regeneratingTrackId = null;

  onMount(async () => {
    await loadTracks();
  });

  async function loadTracks() {
    try {
      loading = true;
      error = null;
      const loaded = await fetchTracks();
      tracks.set(loaded);
    } catch (e) {
      error = 'Failed to load tracks from Cloudflare KV';
      console.error(e);
    } finally {
      loading = false;
    }
  }

  $: sortedTracks = $tracks.sort((a, b) => b.savedAt - a.savedAt);
  $: totalDuration = $tracks.reduce((acc, t) => acc + (t.duration || 0), 0);

  function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  function getIcon(char) {
    const icons = {
      subaquatic: '🌊', hazy: '🌫️', ambient: '🌌', heavy: '⚡',
      bright: '☀️', sacred: '🔮', hypnotic: '🌀', psychedelic: '✨',
      driving: '🚀', vast: '🌅'
    };
    return icons[char] || '🎵';
  }

  function handlePlay(track) {
    if (track.audio) {
      audioData.set(track.audio);
      duration.set(track.duration);
      if (onPlay) onPlay(track);
    }
  }

  async function handleRegenerate(track) {
    regeneratingTrackId = track.id;
    try {
      // Recreate audio from saved parameters
      const volumes = track.volumes || { drums: 0.7, bass: 1.0, guitar: 0.65, pad: 0.8, melodica: 0.5 };
      const bars = track.bars || 24;
      const psyMode = track.character === 'psychedelic' || track.character === 'sacred';

      const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
      const audio = generator(track, bars, volumes, psyMode);

      const regeneratedTrack = {
        ...track,
        audio,
        duration: audio.left.length / SR
      };

      // Load into player
      audioData.set(audio);
      duration.set(regeneratedTrack.duration);

      // Update local track with audio for this session
      const updatedTracks = $tracks.map(t =>
        t.id === track.id ? { ...t, audio, duration: regeneratedTrack.duration } : t
      );
      tracks.set(updatedTracks);

      if (onPlay) onPlay(regeneratedTrack);

      return regeneratedTrack;
    } catch (e) {
      console.error('Regeneration failed:', e);
      error = 'Failed to regenerate track';
      return null;
    } finally {
      regeneratingTrackId = null;
    }
  }

  async function handlePlayOrRegenerate(track) {
    if (track.audio) {
      handlePlay(track);
    } else {
      await handleRegenerate(track);
    }
  }

  async function handleDownload(track) {
    if (track.audio) {
      downloadWAV(track.audio, track.name.replace(/[^a-zA-Z0-9]/g, '_') + '.wav');
    } else {
      // Regenerate first, then download
      const regeneratedTrack = await handleRegenerate(track);
      if (regeneratedTrack?.audio) {
        downloadWAV(regeneratedTrack.audio, regeneratedTrack.name.replace(/[^a-zA-Z0-9]/g, '_') + '.wav');
      }
    }
  }

  async function handleDelete(trackId) {
    if (!confirm('Delete this track?')) return;
    try {
      const updated = await deleteTrack(trackId);
      tracks.set(updated);
    } catch (e) {
      error = 'Failed to delete track';
    }
  }

  async function handleClearAll() {
    if (!confirm('Delete ALL tracks? This cannot be undone.')) return;
    try {
      for (const track of $tracks) {
        await deleteTrack(track.id);
      }
      tracks.set([]);
    } catch (e) {
      error = 'Failed to clear tracks';
    }
  }

  function toggleExpand(track) {
    expandedTrack = expandedTrack === track.id ? null : track.id;
  }
</script>

<div class="tracks-list bg-dub-surface border border-dub-border rounded-lg overflow-hidden" transition:slide={{ duration: 300 }}>
  <!-- Header -->
  <div class="dub-gradient border-b border-dub-border px-4 py-3">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="text-xl">🎵</span>
        <span class="font-bold text-dub-gold">Saved Tracks</span>
        <span class="text-[10px] px-1.5 py-0.5 bg-dub-bg rounded text-dub-muted">{$tracks.length}</span>
        {#if loading}<span class="text-[10px] text-dub-muted animate-pulse">Loading...</span>{/if}
      </div>
      <div class="flex items-center gap-2">
        {#if $tracks.length > 0}
          <span class="text-[10px] text-dub-muted">{formatTime(totalDuration)} total</span>
          <button on:click={handleClearAll} class="text-[10px] text-dub-muted hover:text-red-400 uppercase tracking-wider">Clear All</button>
        {/if}
        <button on:click={loadTracks} class="text-[10px] text-dub-muted hover:text-dub-gold" title="Refresh">🔄</button>
      </div>
    </div>
  </div>

  <div class="p-4">
    {#if error}
      <div class="p-3 bg-red-500/10 border border-red-500/30 rounded text-sm text-red-400 mb-4">
        {error}
        <button on:click={loadTracks} class="ml-2 text-dub-gold hover:underline">Retry</button>
      </div>
    {/if}

    {#if $tracks.length === 0 && !loading}
      <div class="text-center py-8">
        <div class="text-4xl mb-2">🎼</div>
        <div class="text-dub-muted text-sm">No saved tracks yet</div>
        <div class="text-[10px] text-dub-muted/60 mt-1">Generate songs with AI to save them here</div>
      </div>
    {:else}
      <div class="space-y-2">
        {#each sortedTracks as track (track.id)}
          <div class="track-item bg-dub-bg border border-dub-border rounded p-3 transition-all hover:border-dub-gold/30" transition:fade>
            <div class="flex items-center gap-3">
              <div class="text-2xl flex-shrink-0">{getIcon(track.character)}</div>
              <div class="flex-1 min-w-0">
                <div class="font-bold text-dub-text truncate text-sm">{track.name}</div>
                <div class="flex flex-wrap gap-1.5 mt-1 text-[10px]">
                  <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{track.key} {track.mode}</span>
                  <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{track.bpm} BPM</span>
                  <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{formatTime(track.duration)}</span>
                  <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{track.character}</span>
                </div>
              </div>
              <div class="flex items-center gap-1">
                {#if !track.audio}
                  <button
                    on:click={() => handleRegenerate(track)}
                    disabled={regeneratingTrackId === track.id}
                    class="p-2 rounded bg-dub-gold/10 border border-dub-gold/30 text-dub-gold hover:bg-dub-gold/20"
                    title="Regenerate audio"
                  >
                    {regeneratingTrackId === track.id ? '⟳' : '⚡'}
                  </button>
                {:else}
                  <button on:click={() => handlePlay(track)} class="p-2 rounded bg-dub-gold/10 border border-dub-gold/30 text-dub-gold hover:bg-dub-gold/20" title="Play">▶</button>
                {/if}
                <button on:click={() => handleDownload(track)} class="p-2 rounded bg-dub-accent/10 border border-dub-accent/30 text-dub-accent hover:bg-dub-accent/20" title="Download">⬇</button>
                <button on:click={() => toggleExpand(track)} class="p-2 rounded bg-dub-bg border border-dub-border text-dub-muted hover:border-dub-muted">{expandedTrack === track.id ? '▼' : '▶'}</button>
                <button on:click={() => handleDelete(track.id)} class="p-2 rounded bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20" title="Delete">🗑</button>
              </div>
            </div>

            {#if expandedTrack === track.id}
              <div class="mt-3 pt-3 border-t border-dub-border" transition:slide>
                {#if !track.audio}
                  <div class="p-2 mb-2 bg-dub-gold/5 border border-dub-gold/20 rounded text-[10px] text-dub-muted">
                    ⚡ Audio not stored (too large for KV). Click the ⚡ button to regenerate from saved parameters.
                  </div>
                {/if}
                <div class="grid grid-cols-2 gap-2 text-[10px]">
                  <div class="text-dub-muted"><span class="text-dub-text">Bass:</span> {track.bassStyle}</div>
                  <div class="text-dub-muted"><span class="text-dub-text">Density:</span> {track.drumDensity?.toFixed(2)}</div>
                  <div class="text-dub-muted"><span class="text-dub-text">Delay:</span> {track.delayFb?.toFixed(2)}</div>
                  <div class="text-dub-muted"><span class="text-dub-text">Reverb:</span> {track.reverbSize?.toFixed(2)}</div>
                  <div class="text-dub-muted col-span-2"><span class="text-dub-text">Saved:</span> {formatDate(track.savedAt)}</div>
                  {#if track.prompt}<div class="text-dub-muted col-span-2 truncate"><span class="text-dub-text">Prompt:</span> {track.prompt}</div>{/if}
                </div>
              </div>
            {/if}
          </div>
        {/each}
      </div>

      <div class="mt-4 pt-4 border-t border-dub-border text-center">
        <div class="text-[10px] text-dub-muted/60">
          {$tracks.length} tracks • {formatTime(totalDuration)} total • Cloudflare KV Storage
        </div>
      </div>
    {/if}
  </div>
</div>

<style>
  .track-item { transition: all 0.2s ease; }
  .track-item:hover { background: rgba(232, 166, 78, 0.05); }
</style>
