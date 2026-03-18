<script>
  import { fly, slide } from 'svelte/transition';
  import { TRACKS } from '$lib/audio/constants.js';
  import {
    songTracks, songName, addTrackToSong, removeTrackFromSong, moveTrack, clearSong
  } from '$lib/stores/audio.js';

  export let onGenerate;
  export let isGenerating = false;

  let selectedTrackIndex = 0;
  let selectedBars = 16;
  let showAddPanel = false;

  const barOptions = [8, 16, 24, 32, 48, 64];

  function handleAddTrack() {
    addTrackToSong(selectedTrackIndex, selectedBars);
    showAddPanel = false;
  }

  function handleGenerate() {
    if ($songTracks.length === 0) return;
    onGenerate($songTracks, $songName);
  }

  function formatDuration(bars, bpm) {
    const seconds = (bars * 4 * 60) / bpm;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  function getTotalDuration() {
    let totalSeconds = 0;
    for (const track of $songTracks) {
      totalSeconds += (track.bars * 4 * 60) / track.bpm;
    }
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
</script>

<div class="bg-dub-surface border border-dub-border rounded-lg p-4">
  <div class="flex items-center justify-between mb-4">
    <div class="flex items-center gap-3">
      <span class="text-dub-gold text-xl">🎵</span>
      <input
        type="text"
        bind:value={$songName}
        class="bg-dub-bg border border-dub-border rounded px-3 py-1.5 text-sm font-mono text-dub-text focus:border-dub-gold focus:outline-none"
        placeholder="Song Name"
      />
    </div>
    <div class="flex items-center gap-2">
      <span class="text-[10px] text-dub-muted uppercase tracking-wider">
        {$songTracks.length} tracks · {getTotalDuration()}
      </span>
      {#if $songTracks.length > 0}
        <button
          on:click={clearSong}
          class="px-2 py-1 text-[10px] border border-dub-border rounded text-dub-muted hover:border-red-500 hover:text-red-400 transition-colors"
        >
          Clear
        </button>
      {/if}
    </div>
  </div>

  <!-- Track List -->
  <div class="space-y-2 mb-4 max-h-[300px] overflow-y-auto">
    {#if $songTracks.length === 0}
      <div class="text-center py-8 text-dub-muted text-sm">
        No tracks added. Click "Add Track" to build your song.
      </div>
    {:else}
      {#each $songTracks as track, i (track.id)}
        <div
          class="flex items-center gap-2 p-2 bg-dub-bg border border-dub-border rounded group hover:border-dub-muted transition-colors"
          transition:slide
        >
          <span class="text-[10px] text-dub-muted w-4">{i + 1}</span>

          <div class="flex-1 min-w-0">
            <div class="text-xs text-dub-text truncate">{track.name}</div>
            <div class="text-[9px] text-dub-muted">
              {track.key} · {track.bpm} BPM · {track.bars} bars · {formatDuration(track.bars, track.bpm)}
            </div>
          </div>

          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              on:click={() => moveTrack(track.id, 'up')}
              disabled={i === 0}
              class="px-1.5 py-0.5 text-[10px] border border-dub-border rounded disabled:opacity-30 hover:border-dub-gold"
            >
              ↑
            </button>
            <button
              on:click={() => moveTrack(track.id, 'down')}
              disabled={i === $songTracks.length - 1}
              class="px-1.5 py-0.5 text-[10px] border border-dub-border rounded disabled:opacity-30 hover:border-dub-gold"
            >
              ↓
            </button>
            <button
              on:click={() => removeTrackFromSong(track.id)}
              class="px-1.5 py-0.5 text-[10px] border border-dub-border rounded text-red-400 hover:border-red-500"
            >
              ✕
            </button>
          </div>
        </div>
      {/each}
    {/if}
  </div>

  <!-- Add Track Panel -->
  {#if showAddPanel}
    <div class="bg-dub-bg border border-dub-border rounded p-3 mb-3" transition:slide>
      <div class="flex items-center gap-3 mb-3">
        <div>
          <label for="track-select" class="text-[9px] text-dub-muted uppercase tracking-wider block mb-1">Track</label>
          <select
            id="track-select"
            bind:value={selectedTrackIndex}
            class="bg-dub-surface border border-dub-border rounded px-2 py-1 text-xs text-dub-text min-w-[150px]"
          >
            {#each TRACKS as track, i}
              <option value={i}>{track.name} ({track.key} · {track.bpm} BPM)</option>
            {/each}
          </select>
        </div>

        <div>
          <label class="text-[9px] text-dub-muted uppercase tracking-wider block mb-1">Length</label>
          <select
            bind:value={selectedBars}
            class="bg-dub-surface border border-dub-border rounded px-2 py-1 text-xs text-dub-text"
          >
            {#each barOptions as bars}
              <option value={bars}>{bars} bars</option>
            {/each}
          </select>
        </div>
      </div>

      <div class="flex gap-2">
        <button
          on:click={handleAddTrack}
          class="px-3 py-1.5 bg-dub-gold text-dub-bg text-xs font-bold uppercase tracking-wider rounded hover:brightness-110"
        >
          Add
        </button>
        <button
          on:click={() => showAddPanel = false}
          class="px-3 py-1.5 border border-dub-border text-dub-muted text-xs uppercase tracking-wider rounded hover:border-dub-muted"
        >
          Cancel
        </button>
      </div>
    </div>
  {/if}

  <!-- Action Buttons -->
  <div class="flex gap-2">
    <button
      on:click={() => showAddPanel = !showAddPanel}
      class="flex-1 px-3 py-2 border border-dub-border rounded text-xs uppercase tracking-wider text-dub-muted hover:border-dub-gold hover:text-dub-gold transition-colors"
    >
      {showAddPanel ? 'Cancel' : '+ Add Track'}
    </button>

    <button
      on:click={handleGenerate}
      disabled={$songTracks.length === 0 || isGenerating}
      class="flex-1 px-3 py-2 bg-dub-purple text-dub-bg rounded text-xs font-bold uppercase tracking-wider hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed"
    >
      {isGenerating ? 'Generating...' : '⚡ Generate Song'}
    </button>
  </div>
</div>

<style>
  .bg-dub-surface { background: #1a1a1a; }
  .bg-dub-bg { background: #0a0a0a; }
  .border-dub-border { border-color: #2a2a2a; }
  .border-dub-muted { border-color: #555; }
  .text-dub-gold { color: #e8a64e; }
  .text-dub-muted { color: #666; }
  .text-dub-text { color: #ccc; }
  .bg-dub-purple { background: #a64ee8; }
</style>
