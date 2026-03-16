<script>
  import { DRUM_ROWS, DEFAULT_PATTERNS, toggleStep, setVelocity, getPatternNames, getPatternByKey, clonePattern } from '$lib/audio/sequencer.js';

  export let pattern = clonePattern(DEFAULT_PATTERNS.onedrop);
  export let onChange = () => {};
  export let isPlaying = false;
  export let currentStep = -1;

  const ROW_COLORS = {
    kick:  '#e8a64e',
    snare: '#5a9fd4',
    rim:   '#7cb87c',
    hhc:   '#c9a0dc',
    hho:   '#d4a5a5',
    perc:  '#87ceeb',
    tabla: '#dda0dd',
    shaker:'#f0e68c',
    frame: '#d2b48c'
  };

  const ROW_ICONS = {
    kick:  '●',
    snare: '○',
    rim:   '◇',
    hhc:   '†',
    hho:   '‡',
    perc:  '✦',
    tabla: '☸',
    shaker:'✧',
    frame: '◎'
  };

  function handleStepClick(row, step) {
    const newPattern = toggleStep(pattern, row, step);
    onChange(newPattern);
  }

  function handleVelocityChange(row, step, e) {
    const newPattern = setVelocity(pattern, row, step, parseFloat(e.target.value));
    onChange(newPattern);
  }

  function handlePresetChange(key) {
    const newPattern = getPatternByKey(key);
    if (newPattern) {
      onChange(newPattern);
    }
  }

  function clearPattern() {
    const cleared = { name: 'Cleared', rows: {}, velocities: {} };
    DRUM_ROWS.forEach(row => {
      cleared.rows[row] = new Array(16).fill(0);
      cleared.velocities[row] = new Array(16).fill(1);
    });
    onChange(cleared);
  }

  function randomizePattern() {
    const randomized = clonePattern(pattern);
    DRUM_ROWS.forEach(row => {
      const density = row === 'kick' ? 0.3 : row === 'hhc' ? 0.6 : 0.2;
      for (let i = 0; i < 16; i++) {
        randomized.rows[row][i] = Math.random() < density ? 1 : 0;
        randomized.velocities[row] = randomized.velocities[row] || new Array(16).fill(1);
        randomized.velocities[row][i] = 0.5 + Math.random() * 0.5;
      }
    });
    onChange(randomized);
  }

  function getVelocity(row, step) {
    return pattern.velocities?.[row]?.[step] ?? 1;
  }
</script>

<div class="drum-sequencer bg-dub-surface rounded-lg p-4 border border-dub-border">
  <div class="flex items-center justify-between mb-4">
    <h3 class="text-sm font-bold text-dub-text uppercase tracking-wider">
      Drum Sequencer: {pattern.name}
    </h3>
    <div class="flex gap-2">
      <select
        class="bg-dub-bg text-dub-text text-xs px-2 py-1 rounded border border-dub-border"
        on:change={(e) => handlePresetChange(e.target.value)}
      >
        <option value="">Load Preset...</option>
        {#each getPatternNames() as { key, name }}
          <option value={key}>{name}</option>
        {/each}
      </select>
      <button
        class="text-xs px-2 py-1 bg-dub-bg text-dub-muted hover:text-dub-text border border-dub-border rounded transition-colors"
        on:click={randomizePattern}
      >
        Random
      </button>
      <button
        class="text-xs px-2 py-1 bg-dub-bg text-dub-muted hover:text-red-400 border border-dub-border rounded transition-colors"
        on:click={clearPattern}
      >
        Clear
      </button>
    </div>
  </div>

  <!-- Step numbers -->
  <div class="grid grid-cols-[60px_repeat(16,1fr)] gap-1 mb-1">
    <div></div>
    {#each Array(16) as _, i}
      <div
        class="text-center text-[9px] font-mono {i % 4 === 0 ? 'text-dub-accent' : 'text-dub-muted'}"
      >
        {i + 1}
      </div>
    {/each}
  </div>

  <!-- Grid -->
  {#each DRUM_ROWS as row}
    <div class="grid grid-cols-[60px_repeat(16,1fr)] gap-1 mb-1 items-center">
      <!-- Row label -->
      <div class="flex items-center gap-1 text-xs text-dub-muted">
        <span style="color: {ROW_COLORS[row]}">{ROW_ICONS[row]}</span>
        <span class="capitalize">{row}</span>
      </div>

      <!-- Steps -->
      {#each Array(16) as _, step}
        <button
          class="step-btn relative h-8 rounded border transition-all duration-75
                 {pattern.rows[row]?.[step]
                   ? 'border-transparent'
                   : 'border-dub-border bg-dub-bg'}
                 {isPlaying && currentStep === step ? 'ring-1 ring-white' : ''}
                 {step % 4 === 0 ? 'bg-dub-surface/50' : ''}"
          style="background-color: {pattern.rows[row]?.[step] ? ROW_COLORS[row] + '80' : ''}"
          on:click={() => handleStepClick(row, step)}
          on:contextmenu|preventDefault={(e) => {
            const newVelocity = getVelocity(row, step) > 0.5 ? 0.5 : 1;
            onChange(setVelocity(pattern, row, step, newVelocity));
          }}
          title="Click to toggle, right-click to change velocity"
        >
          {#if pattern.rows[row]?.[step]}
            <div
              class="absolute inset-0 rounded opacity-100"
              style="background-color: {ROW_COLORS[row]}; opacity: {getVelocity(row, step)}"
            ></div>
          {/if}
        </button>
      {/each}
    </div>
  {/each}

  <!-- Velocity legend -->
  <div class="flex items-center justify-between mt-3 pt-3 border-t border-dub-border">
    <div class="flex items-center gap-4 text-xs text-dub-muted">
      <span>Click to toggle • Right-click for velocity</span>
    </div>
    <div class="flex items-center gap-2">
      <span class="text-[10px] text-dub-muted uppercase">Velocity</span>
      <div class="flex gap-0.5">
        {#each [0.25, 0.5, 0.75, 1] as v}
          <div
            class="w-4 h-4 rounded-sm bg-dub-accent"
            style="opacity: {v}"
          ></div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  .drum-sequencer {
    --accent: #e8a64e;
  }

  .step-btn:hover {
    border-color: var(--accent);
  }

  .step-btn:active {
    transform: scale(0.95);
  }
</style>
