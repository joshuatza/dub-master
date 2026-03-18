<script>
  import { onMount, onDestroy } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import { RadioEngine } from '$lib/audio/radio.js';
  import { formatTime } from '$lib/audio/waveform.js';

  export let psyMode = false;

  let radio = null;
  let isPlaying = false;
  let isGenerating = false;
  let currentTrack = null;
  let timeRemaining = 0;
  let progress = 0;
  let animationId;
  let error = null;
  let trackHistory = [];

  // Visualizer data
  let canvas;
  let canvasCtx;
  let visualizerAnimationId;

  onMount(() => {
    if (canvas) {
      canvasCtx = canvas.getContext('2d');
    }
  });

  async function startRadio() {
    if (isPlaying) return;

    error = null;

    try {
      // Initialize audio context
      const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 44100 });

      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Create radio engine
      radio = new RadioEngine(ctx);

      // Set up callbacks
      radio.onTrackChange = (info) => {
        currentTrack = info.config;
        trackHistory = [...trackHistory.slice(-4), info.config];

        // Reset timer when track changes
        if (info.isTransition) {
          timeRemaining = info.duration;
        }
      };

      radio.onError = (msg, err) => {
        error = msg;
        console.error(msg, err);
      };

      // Start the radio
      await radio.start(psyMode);
      isPlaying = true;

      // Start update loops
      startTimer();
      startVisualizer();

    } catch (e) {
      error = 'Failed to start radio: ' + e.message;
      console.error(e);
    }
  }

  function stopRadio() {
    if (radio) {
      radio.stop();
      radio = null;
    }

    isPlaying = false;
    currentTrack = null;
    timeRemaining = 0;
    progress = 0;
    trackHistory = [];

    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }

    if (visualizerAnimationId) {
      cancelAnimationFrame(visualizerAnimationId);
      visualizerAnimationId = null;
    }
  }

  function startTimer() {
    function tick() {
      if (radio && isPlaying) {
        timeRemaining = radio.getTimeRemaining();
        progress = radio.getProgress();
        isGenerating = radio.isCurrentlyGenerating();
      }
      animationId = requestAnimationFrame(tick);
    }
    tick();
  }

  function startVisualizer() {
    if (!canvas || !canvasCtx || !radio) return;

    const barCount = 32;
    const barWidth = canvas.width / barCount;

    function draw() {
      if (!isPlaying || !radio) return;

      // Get frequency data
      const data = radio.getAnalyzerData();

      // Clear canvas
      canvasCtx.fillStyle = '#0d0d0d';
      canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw bars
      const step = Math.floor(data.length / barCount);

      for (let i = 0; i < barCount; i++) {
        const value = data[i * step] || 0;
        const percent = value / 255;
        const height = percent * canvas.height;

        // Color based on frequency
        const hue = 40 + (i / barCount) * 40; // Gold to orange range
        const saturation = 70 + percent * 30;
        const lightness = 30 + percent * 40;

        canvasCtx.fillStyle = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

        // Draw bar from bottom
        const x = i * barWidth;
        const y = canvas.height - height;

        canvasCtx.fillRect(x + 1, y, barWidth - 2, height);
      }

      visualizerAnimationId = requestAnimationFrame(draw);
    }

    draw();
  }

  // Reactive: update psyMode if prop changes
  $: if (radio && isPlaying) {
    // Note: psyMode change requires restart
  }

  onDestroy(() => {
    stopRadio();
  });

  function getCharacterIcon(character) {
    const icons = {
      subaquatic: '🌊',
      hazy: '🌫️',
      ambient: '🌌',
      heavy: '⚡',
      bright: '☀️',
      sacred: '🔮',
      hypnotic: '🌀',
      psychedelic: '✨',
      driving: '🚀',
      vast: '🌅'
    };
    return icons[character] || '🎵';
  }

  function getModeIcon(mode) {
    return mode === 'psyMode' ? '🔮' : '🔊';
  }
</script>

<div class="radio-player bg-dub-surface border border-dub-border rounded-lg overflow-hidden"
     transition:slide={{ duration: 300 }}>

  <!-- Header / Status Bar -->
  <div class="dub-gradient border-b border-dub-border px-4 py-3">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        {#if isPlaying}
          <span class="live-badge flex items-center gap-1.5 px-2 py-0.5 bg-red-500/20 border border-red-500/50 rounded text-xs font-bold text-red-400 uppercase tracking-wider animate-pulse"
                transition:fade>
            <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            Live
          </span>
        {:else}
          <span class="flex items-center gap-1.5 px-2 py-0.5 bg-dub-bg border border-dub-border rounded text-xs font-bold text-dub-muted uppercase tracking-wider">
            Standby
          </span>
        {/if}

        <span class="text-xs text-dub-muted uppercase tracking-wider">
          Psy Dub Radio
        </span>
      </div>

      {#if currentTrack}
        <div class="flex items-center gap-2 text-xs text-dub-gold" transition:fade>
          <span>{getCharacterIcon(currentTrack.character)}</span>
          <span class="uppercase tracking-wider">{currentTrack.character}</span>
        </div>
      {/if}
    </div>
  </div>

  <!-- Main Display -->
  <div class="p-4">
    {#if error}
      <div class="mb-3 p-3 bg-red-500/10 border border-red-500/30 rounded text-sm text-red-400"
           transition:slide>
        ⚠️ {error}
        <button on:click={() => error = null} class="ml-2 text-xs underline">Dismiss</button>
      </div>
    {/if}

    <!-- Now Playing / Standby -->
    <div class="flex items-center gap-4 mb-4">
      {#if isPlaying && currentTrack}
        <!-- Track Info -->
        <div class="flex-1" transition:fade>
          <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-1">Now Playing</div>
          <div class="text-lg font-bold text-dub-gold mb-1">{currentTrack.name}</div>

          <div class="flex flex-wrap gap-2 text-xs">
            <span class="px-2 py-0.5 bg-dub-bg rounded text-dub-text">
              {currentTrack.key} {currentTrack.mode}
            </span>
            <span class="px-2 py-0.5 bg-dub-bg rounded text-dub-text">
              {currentTrack.bpm} BPM
            </span>
            <span class="px-2 py-0.5 bg-dub-bg rounded text-dub-text">
              {psyMode ? '🔮 Psy' : '🔊 Dub'}
            </span>
          </div>
        </div>

        <!-- Time Remaining -->
        <div class="text-right" transition:fade>
          <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-1">Next Track</div>
          <div class="text-2xl font-mono text-dub-accent">
            {formatTime(timeRemaining)}
          </div>
          {#if isGenerating}
            <div class="text-[10px] text-dub-purple animate-pulse mt-1">Generating...</div>
          {/if}
        </div>
      {:else}
        <!-- Standby State -->
        <div class="flex-1 text-center py-4" transition:fade>
          <div class="text-4xl mb-2">📻</div>
          <div class="text-dub-muted text-sm">
            {#if psyMode}
              Infinite psybient stream awaits
            {:else}
              Infinite dub reggae stream awaits
            {/if}
          </div>
          <div class="text-[10px] text-dub-muted/60 mt-1">
            Procedurally generated • Never repeats • Seamless crossfades
          </div>
        </div>
      {/if}
    </div>

    <!-- Progress Bar -->
    {#if isPlaying}
      <div class="mb-4" transition:slide>
        <div class="h-1 bg-dub-bg rounded-full overflow-hidden">
          <div class="h-full bg-gradient-to-r from-dub-gold to-dub-purple transition-all duration-100"
               style="width: {progress * 100}%"></div>
        </div>
      </div>
    {/if}

    <!-- Visualizer -->
    {#if isPlaying}
      <div class="mb-4 bg-dub-bg rounded border border-dub-border overflow-hidden"
           transition:slide>
        <canvas
          bind:this={canvas}
          width={320}
          height={60}
          class="w-full h-[60px] block"
        ></canvas>
      </div>
    {/if}

    <!-- Play/Stop Button -->
    <button
      on:click={isPlaying ? stopRadio : startRadio}
      class="w-full py-3 px-4 rounded font-mono text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2
        {isPlaying
          ? 'bg-red-500/20 border border-red-500/50 text-red-400 hover:bg-red-500/30'
          : 'bg-dub-gold/20 border border-dub-gold/50 text-dub-gold hover:bg-dub-gold/30'}"
    >
      {#if isPlaying}
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="6" width="12" height="12"/>
        </svg>
        Stop Radio
      {:else}
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
        Play Live Radio
      {/if}
    </button>

    <!-- Track History -->
    {#if trackHistory.length > 0}
      <div class="mt-4 pt-4 border-t border-dub-border" transition:slide>
        <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-2">Recent Tracks</div>
        <div class="flex flex-wrap gap-1.5">
          {#each trackHistory as track, i}
            <span class="px-2 py-1 bg-dub-bg rounded text-[10px] text-dub-muted truncate max-w-[120px]"
                  title={track.name}>
              {i === trackHistory.length - 1 ? '▶ ' : ''}{track.key} {track.character.slice(0, 8)}
            </span>
          {/each}
        </div>
      </div>
    {/if}

    <!-- Stats -->
    {#if isPlaying}
      <div class="mt-4 pt-4 border-t border-dub-border flex justify-between text-[10px] text-dub-muted/60"
           transition:slide>
        <span>Double-buffer system</span>
        <span>{psyMode ? 'Psybient v5' : 'Dub v5'}</span>
        <span>6s crossfade</span>
      </div>
    {/if}
  </div>
</div>

<style>
  .live-badge {
    animation: pulse-red 2s ease-in-out infinite;
  }

  @keyframes pulse-red {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
</style>
