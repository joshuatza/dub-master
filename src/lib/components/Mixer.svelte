<script>
  import { volumes } from '$lib/stores/audio.js';
  import VUMeter from './VUMeter.svelte';

  const channels = [
    { key: 'drums', color: '#e84e4e', label: 'Drums' },
    { key: 'bass', color: '#e8a64e', label: 'Bass' },
    { key: 'guitar', color: '#4ee8a6', label: 'Guitar' },
    { key: 'pad', color: '#a64ee8', label: 'Synth' },
    { key: 'melodica', color: '#4ea6e8', label: 'Melodica' }
  ];

  function updateVolume(key, value) {
    volumes.update(v => ({ ...v, [key]: value }));
  }
</script>

<div class="bg-dub-surface border border-dub-border rounded-lg p-4">
  <div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3">Channel Mixer</div>
  <div class="flex gap-4 justify-center">
    {#each channels as { key, color, label }}
      <div class="flex flex-col items-center gap-1.5">
        <VUMeter level={$volumes[key]} {color} />
        <input
          type="range"
          min="0" max="1.5" step="0.01"
          value={$volumes[key]}
          on:input={(e) => updateVolume(key, +e.currentTarget.value)}
          class="w-5 h-20 vertical-slider"
          style="accent-color: {color}"
        />
        <span class="text-[8px] text-dub-muted uppercase tracking-wider">{label}</span>
        <span class="text-[9px] font-mono" style="color: {color}">{($volumes[key] * 100).toFixed(0)}%</span>
      </div>
    {/each}
  </div>
</div>

<style>
  .vertical-slider {
    writing-mode: vertical-lr;
    direction: rtl;
    appearance: slider-vertical;
  }
</style>
