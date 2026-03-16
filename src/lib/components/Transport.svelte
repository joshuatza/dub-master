<script>
  import { isGenerating, isPlaying, progress, audioData, playTime, duration, trackCfg, bars } from '$lib/stores/audio.js';

  export let onGenerate;
  export let onPlayStop;
  export let onDownload;

  function fmtTime(s) {
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
</script>

<div class="bg-dub-surface border border-dub-border rounded-lg p-4 mb-3">
  <div class="flex items-center gap-3 flex-wrap">
    <button
      on:click={onGenerate}
      disabled={$isGenerating}
      class="px-6 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-all duration-200 font-mono
        {$isGenerating
          ? 'bg-dub-border text-dub-muted cursor-wait'
          : 'bg-dub-gold text-dub-bg hover:brightness-110'}"
    >
      {$isGenerating ? '⏳ Generating...' : '⚡ Generate'}
    </button>

    <button
      on:click={onPlayStop}
      disabled={!$audioData}
      class="px-5 py-2.5 rounded border font-bold text-xs uppercase tracking-wider font-mono transition-all duration-200
        {$isPlaying
          ? 'bg-dub-red/10 border-dub-red text-dub-red'
          : $audioData
            ? 'bg-dub-bg border-dub-green/20 text-dub-green hover:border-dub-green/50'
            : 'bg-dub-bg border-dub-border text-dub-muted cursor-default'}"
    >
      {$isPlaying ? '⏹ Stop' : '▶ Play'}
    </button>

    <button
      on:click={onDownload}
      disabled={!$audioData}
      class="px-5 py-2.5 rounded border font-bold text-xs uppercase tracking-wider font-mono transition-all duration-200
        {$audioData
          ? 'bg-dub-bg border-dub-blue/20 text-dub-blue hover:border-dub-blue/50'
          : 'bg-dub-bg border-dub-border text-dub-muted cursor-default'}"
    >
      💾 Download WAV
    </button>

    <div class="ml-auto flex items-center gap-2">
      {#if $progress}
        <span class="text-[10px] text-dub-gold animate-pulse">{$progress}</span>
      {/if}
      <span class="text-lg text-dub-gold font-mono font-bold bg-dub-bg px-3 py-1 rounded border border-dub-border min-w-[80px] text-center">
        {fmtTime($isPlaying ? $playTime : 0)} / {fmtTime($duration)}
      </span>
    </div>
  </div>

  {#if $audioData}
    <div class="mt-3 h-1 bg-dub-bg rounded overflow-hidden">
      <div
        class="h-full bg-gradient-to-r from-dub-gold to-dub-red transition-all duration-200 rounded"
        style="width: {$duration > 0 ? ($playTime / $duration) * 100 : 0}%"
      ></div>
    </div>
  {/if}
</div>
