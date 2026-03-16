<script>
  import { TRACKS } from '$lib/audio/constants.js';
  import { selectedTrack } from '$lib/stores/audio.js';

  function selectTrack(index) {
    selectedTrack.set(index);
  }
</script>

<div class="bg-dub-surface border border-dub-border rounded-lg p-4 mb-3">
  <div class="text-[9px] text-dub-muted uppercase tracking-widest mb-2">Track Select</div>
  <div class="flex flex-wrap gap-1.5">
    {#each TRACKS as track, i}
      <button
        on:click={() => selectTrack(i)}
        class="px-2.5 py-1.5 text-[10px] rounded border transition-all duration-150 font-mono
          {$selectedTrack === i
            ? 'border-dub-gold bg-dub-gold/10 text-dub-gold'
            : 'border-dub-border bg-dub-bg text-dub-muted hover:border-dub-muted'}"
      >
        {track.name}
      </button>
    {/each}
  </div>
</div>
