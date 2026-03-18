<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import { slide } from 'svelte/transition';

  // Components
  import TrackSelector from '$lib/components/TrackSelector.svelte';
  import Mixer from '$lib/components/Mixer.svelte';
  import Transport from '$lib/components/Transport.svelte';
  import Knob from '$lib/components/Knob.svelte';
  import AudioVisualizer from '$lib/three/AudioVisualizer.svelte';
  import FrequencyVisualizer from '$lib/three/FrequencyVisualizer.svelte';
  import DrumSequencer from '$lib/components/DrumSequencer.svelte';
  import Waveform from '$lib/components/Waveform.svelte';
  import SongBuilder from '$lib/components/SongBuilder.svelte';
  import RadioPlayer from '$lib/components/RadioPlayer.svelte';
  import AISongGenerator from '$lib/components/AISongGenerator.svelte';
  import TracksList from '$lib/components/TracksList.svelte';

  // Stores
  import {
    selectedTrack, bars, isGenerating, isPlaying, progress,
    audioData, playTime, duration, trackCfg, volumes, psyMode,
    setCustomTrackConfig,
    initAudioContext, getGainNode, getAudioContext, getSourceNode, setSourceNode, updateAnalyzer
  } from '$lib/stores/audio.js';

  // Audio
  import { TRACKS, NOTE_FREQS, MODES, SR } from '$lib/audio/constants.js';
  import { generateTrack, generateTrackWithPsyMode } from '$lib/audio/generator.js';
  import { generateTrackAsync, generateTracksSequentially } from '$lib/audio/asyncGenerator.js';
  import { generateAlbum, generateShuffledAlbum } from '$lib/audio/album.js';
  import { downloadWAV } from '$lib/audio/exporter.js';
  import { getPatternByKey } from '$lib/audio/sequencer.js';
  import { formatTime } from '$lib/audio/waveform.js';
  import { conductReview, getQuickImpression } from '$lib/audio/conductor.js';
  import { generateSong } from '$lib/audio/generator.js';

  // Song builder state
  let showSongBuilder = false;
  let songGenerating = false;

  // Radio mode state
  let radioMode = false;

  // AI mode state
  let aiMode = false;

  // Tracks list state
  let showTracksList = false;

  function handleAIGenerate(aiConfig) {
    // Create track config from AI-generated values
    const config = {
      ...aiConfig,
      id: Date.now(),
      name: aiConfig.name
    };

    // Set custom track config (this updates trackCfg via the store)
    setCustomTrackConfig(config);

    // Set bars to match the generated track
    bars.set(aiConfig.bars);

    // Set the generated audio data
    audioData.set(aiConfig.audio);
    audioBuffer = aiConfig.audio;
    duration.set(aiConfig.duration);
    showWaveform = true;

    // Get conductor review for the AI-generated track
    conductorReview = conductReview(config, aiConfig.bars);
  }

  async function handleGenerateSong(tracks, songName) {
    if (songGenerating) return;

    songGenerating = true;
    isGenerating.set(true);
    progress.set(`Building "${songName}"...`);

    try {
      const audio = generateSong(tracks, $volumes, $psyMode, (prog) => {
        progress.set(`${prog.trackName} (${prog.currentTrack}/${prog.totalTracks})`);
      });

      audioData.set(audio);
      audioBuffer = audio;
      duration.set(audio.left.length / SR);
      showWaveform = true;

      progress.set('Song complete!');
      setTimeout(() => progress.set(''), 2000);
    } catch (e) {
      progress.set('Error: ' + e.message);
      console.error(e);
    }

    songGenerating = false;
    isGenerating.set(false);
  }

  let animationId;
  let startTimeRef = 0;
  let audioBuffer = null;
  let currentPattern = getPatternByKey('onedrop');
  let showSequencer = false;
  let showWaveform = false;
  let albumGenerating = false;
  let albumProgress = { currentTrack: 0, totalTracks: 0, trackName: '', percent: 0 };
  let loopRegion = null;
  let waveformTime = 0;
  let conductorReview = null;
  let showConductor = true;

  async function handleGenerate() {
    if ($isGenerating) return;

    isGenerating.set(true);
    progress.set('Initializing synthesis engine...');
    await new Promise(r => setTimeout(r, 50));

    progress.set('Generating layers...');
    await new Promise(r => setTimeout(r, 50));

    try {
      // Use async generation with Web Worker if available
      const generator = $psyMode ? generateTrackWithPsyMode : generateTrack;
      const audio = generator($trackCfg, $bars, $volumes, $psyMode);
      audioData.set(audio);
      audioBuffer = audio;
      duration.set(audio.left.length / SR);
      showWaveform = true;

      // Get the Conductor's review
      conductorReview = conductReview($trackCfg, $bars);

      progress.set('Done!');
      setTimeout(() => progress.set(''), 1500);
    } catch (e) {
      progress.set('Error: ' + e.message);
      console.error(e);
    }
    isGenerating.set(false);
  }

  async function handleGenerateAlbum() {
    if (albumGenerating) return;

    albumGenerating = true;
    progress.set('Generating album...');

    try {
      const tracks = generateShuffledAlbum(10, TRACKS);
      const audio = await generateAlbum(tracks, $bars, $volumes, $psyMode, (prog) => {
        albumProgress = prog;
        progress.set(`Album: ${prog.trackName} (${prog.currentTrack}/${prog.totalTracks})`);
      });

      audioData.set(audio);
      audioBuffer = audio;
      duration.set(audio.left.length / SR);
      showWaveform = true;
      progress.set('Album complete!');
      setTimeout(() => progress.set(''), 2000);
    } catch (e) {
      progress.set('Error: ' + e.message);
      console.error(e);
    }

    albumGenerating = false;
  }

  function handleSeek(time) {
    if (!$isPlaying && audioBuffer) {
      waveformTime = time;
      playTime.set(time);
    }
  }

  function handleSelect(selection) {
    loopRegion = selection;
  }

  function handlePlayStop() {
    if (!$audioData) return;

    if ($isPlaying) {
      stopPlayback();
    } else {
      startPlayback();
    }
  }

  function startPlayback() {
    if (!browser) return;

    const ctx = initAudioContext();

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const buf = ctx.createBuffer(2, $audioData.left.length, SR);
    buf.copyToChannel($audioData.left, 0);
    buf.copyToChannel($audioData.right, 1);

    const gain = getGainNode();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    if (gain) src.connect(gain);

    src.onended = () => {
      isPlaying.set(false);
      playTime.set(0);
      if (browser && animationId) cancelAnimationFrame(animationId);
    };

    src.start();
    setSourceNode(src);
    startTimeRef = ctx.currentTime;
    isPlaying.set(true);

    // Start analyzer loop
    function tick() {
      const ctx = getAudioContext();
      if (ctx) {
        playTime.set(ctx.currentTime - startTimeRef);
        updateAnalyzer();
      }
      if (browser) animationId = requestAnimationFrame(tick);
    }
    tick();
  }

  function stopPlayback() {
    if (!browser) return;
    try {
      const src = getSourceNode();
      if (src) src.stop();
    } catch (e) {}
    isPlaying.set(false);
    playTime.set(0);
    if (animationId) cancelAnimationFrame(animationId);
  }

  function handleDownload() {
    if (!$audioData) return;
    const filename = $trackCfg.name.replace(/[^a-zA-Z0-9]/g, '_') + '.wav';
    downloadWAV($audioData, filename);
  }

  function fmtDuration(bars, bpm) {
    const seconds = bars * 4 * 60 / bpm;
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  onDestroy(() => {
    if (!browser) return;
    if (animationId) cancelAnimationFrame(animationId);
    stopPlayback();
    const ctx = getAudioContext();
    if (ctx) {
      ctx.close();
    }
  });
</script>

<div class="min-h-screen bg-dub-bg">
  <!-- Header -->
  <div class="dub-gradient border-b border-dub-border px-6 py-5">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-2.5 h-2.5 rounded-full bg-dub-gold shadow-[0_0_12px_#e8a64e88]"></div>
        <h1 class="text-lg font-bold text-dub-gold uppercase tracking-widest">
          Dub Master
        </h1>
        <span class="text-[10px] text-[#665533] uppercase tracking-widest ml-2">
          The Delay Between Worlds
        </span>
      </div>

      <!-- Song Builder Toggle -->
      <div class="flex items-center gap-2">
        <button
          on:click={() => showSongBuilder = !showSongBuilder}
          class="flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all
            {showSongBuilder
              ? 'bg-dub-gold/20 border-dub-gold text-dub-gold'
              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}"
        >
          <span class="w-2 h-2 rounded-full {showSongBuilder ? 'bg-dub-gold' : 'bg-dub-muted'}"></span>
          Song Builder
        </button>

        <!-- AI Mode Toggle -->
        <button
          on:click={() => aiMode = !aiMode}
          class="flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all
            {aiMode
              ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'
              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}"
        >
          <span class="w-2 h-2 rounded-full {aiMode ? 'bg-dub-accent animate-pulse' : 'bg-dub-muted'}"></span>
          AI
        </button>

        <!-- Radio Mode Toggle -->
        <button
          on:click={() => radioMode = !radioMode}
          class="flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all
            {radioMode
              ? 'bg-red-500/20 border-red-500 text-red-400'
              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}"
        >
          <span class="w-2 h-2 rounded-full {radioMode ? 'bg-red-500 animate-pulse' : 'bg-dub-muted'}"></span>
          Play Live
        </button>

        <!-- Psy Mode Toggle -->
        <button
          on:click={() => psyMode.update(v => !v)}
          class="flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all
            {$psyMode
              ? 'bg-dub-purple/20 border-dub-purple text-dub-purple'
              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}"
        >
          <span class="w-2 h-2 rounded-full {$psyMode ? 'bg-dub-purple animate-pulse' : 'bg-dub-muted'}"></span>
          Psy Mode
        </button>

        <!-- Tracks List Toggle -->
        <button
          on:click={() => showTracksList = !showTracksList}
          class="flex items-center gap-2 px-3 py-1.5 rounded border font-mono text-xs uppercase tracking-wider transition-all
            {showTracksList
              ? 'bg-dub-gold/20 border-dub-gold text-dub-gold'
              : 'bg-dub-bg border-dub-border text-dub-muted hover:border-dub-muted'}"
        >
          <span class="w-2 h-2 rounded-full {showTracksList ? 'bg-dub-gold' : 'bg-dub-muted'}"></span>
          Tracks
        </button>
      </div>
    </div>
  </div>

  <div class="max-w-[1200px] mx-auto p-5">
    <!-- Song Builder (conditional) -->
    {#if showSongBuilder}
      <div class="mb-3" transition:slide>
        <SongBuilder
          onGenerate={handleGenerateSong}
          isGenerating={songGenerating}
        />
      </div>
    {/if}

    <!-- AI Song Generator (when AI mode is active) -->
    {#if aiMode}
      <div class="mb-3" transition:slide>
        <AISongGenerator psyMode={$psyMode} onGenerate={handleAIGenerate} />
      </div>
    {/if}

    <!-- Radio Player (when radio mode is active) -->
    {#if radioMode}
      <div class="mb-3" transition:slide>
        <RadioPlayer psyMode={$psyMode} />
      </div>
    {/if}

    <!-- Tracks List (when tracks list mode is active) -->
    {#if showTracksList}
      <div class="mb-3" transition:slide>
        <TracksList
          onPlay={(track) => {
            // Stop any current playback first
            if ($isPlaying) {
              stopPlayback();
            }
            // Load the track data
            audioData.set(track.audio);
            audioBuffer = track.audio;
            duration.set(track.duration);
            showWaveform = true;
            // Set the track config
            setCustomTrackConfig(track);
            // Auto-start playback after a brief delay to ensure data is loaded
            setTimeout(() => {
              startPlayback();
            }, 50);
          }}
        />
      </div>
    {/if}

    <!-- Track Selector (hidden in radio or AI mode) -->
    {#if !radioMode && !aiMode}
      <TrackSelector />
    {/if}

    <!-- Main Grid: Controls + Visualizer -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
      <!-- Left Column: Track Parameters -->
      <div class="bg-dub-surface border border-dub-border rounded-lg p-4">
        <div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3">Track Parameters</div>
        <div class="flex gap-3 flex-wrap">
          <Knob
            label="BPM"
            value={$trackCfg.bpm}
            onChange={(v) => trackCfg.update(c => ({ ...c, bpm: v }))}
            min={40}
            max={120}
            step={1}
          />
          <Knob
            label="Delay FB"
            value={$trackCfg.delayFb}
            onChange={(v) => trackCfg.update(c => ({ ...c, delayFb: v }))}
            color="#4ea6e8"
          />
          <Knob
            label="Reverb"
            value={$trackCfg.reverbSize}
            onChange={(v) => trackCfg.update(c => ({ ...c, reverbSize: v }))}
            color="#a64ee8"
          />
          <Knob
            label="Density"
            value={$trackCfg.drumDensity}
            onChange={(v) => trackCfg.update(c => ({ ...c, drumDensity: v }))}
            color="#4ee8a6"
          />
        </div>

        <div class="flex gap-3 mt-4 flex-wrap">
          <div>
            <div class="text-[9px] text-[#555] mb-1">KEY</div>
            <select
              value={$trackCfg.key}
              on:change={(e) => trackCfg.update(c => ({ ...c, key: e.currentTarget.value }))}
              class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono"
            >
              {#each Object.keys(NOTE_FREQS).filter(k => !k.includes('#') || ['C#', 'F#'].includes(k)) as k}
                <option value={k}>{k}</option>
              {/each}
            </select>
          </div>
          <div>
            <div class="text-[9px] text-[#555] mb-1">MODE</div>
            <select
              value={$trackCfg.mode}
              on:change={(e) => trackCfg.update(c => ({ ...c, mode: e.currentTarget.value }))}
              class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono"
            >
              {#each Object.keys(MODES) as m}
                <option value={m}>{m}</option>
              {/each}
            </select>
          </div>
          <div>
            <div class="text-[9px] text-[#555] mb-1">BASS</div>
            <select
              value={$trackCfg.bassStyle}
              on:change={(e) => trackCfg.update(c => ({ ...c, bassStyle: e.currentTarget.value }))}
              class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono"
            >
              {#each ["sub", "round", "tight", "drone", "melodic"] as s}
                <option value={s}>{s}</option>
              {/each}
            </select>
          </div>
          <div>
            <div class="text-[9px] text-[#555] mb-1">BARS</div>
            <select
              value={$bars}
              on:change={(e) => bars.set(+e.currentTarget.value)}
              class="bg-dub-bg text-dub-text border border-dub-border rounded px-2 py-1 text-[11px] font-mono"
            >
              {#each [8, 16, 24, 32, 48, 64] as b}
                <option value={b}>{b} ({fmtDuration(b, $trackCfg.bpm)})</option>
              {/each}
            </select>
          </div>
        </div>
      </div>

      <!-- Right Column: Mixer -->
      <Mixer />
    </div>

    <!-- Feature Toggles -->
    <div class="flex gap-2 mb-3">
      <button
        on:click={() => showSequencer = !showSequencer}
        class="px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all
          {showSequencer
            ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'
            : 'bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted'}"
      >
        Drum Sequencer
      </button>
      <button
        on:click={() => showWaveform = !showWaveform}
        class="px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all
          {showWaveform
            ? 'bg-dub-accent/20 border-dub-accent text-dub-accent'
            : 'bg-dub-surface border-dub-border text-dub-muted hover:border-dub-muted'}"
      >
        Waveform
      </button>
      <button
        on:click={handleGenerateAlbum}
        disabled={albumGenerating}
        class="px-3 py-1.5 text-xs font-mono uppercase tracking-wider rounded border transition-all
          {albumGenerating
            ? 'bg-dub-purple/10 border-dub-purple/50 text-dub-purple/50'
            : 'bg-dub-purple/20 border-dub-purple text-dub-purple hover:bg-dub-purple/30'}"
      >
        {#if albumGenerating}
          Generating... {albumProgress.percent}%
        {:else}
          Generate Album
        {/if}
      </button>
    </div>

    <!-- Drum Sequencer -->
    {#if showSequencer}
      <div class="mb-3">
        <DrumSequencer
          pattern={currentPattern}
          onChange={(p) => currentPattern = p}
          isPlaying={$isPlaying}
        />
      </div>
    {/if}

    <!-- Waveform Display -->
    {#if showWaveform && audioBuffer}
      <div class="mb-3 bg-dub-surface border border-dub-border rounded-lg p-4">
        <div class="text-[9px] text-dub-muted uppercase tracking-widest mb-3">Waveform</div>
        <Waveform
          audio={audioBuffer}
          width={800}
          height={120}
          currentTime={waveformTime}
          onSeek={handleSeek}
          onSelect={handleSelect}
        />
        {#if loopRegion}
          <div class="mt-2 text-xs text-dub-accent">
            Loop: {formatTime(loopRegion.start)} - {formatTime(loopRegion.end)} ({formatTime(loopRegion.end - loopRegion.start)})
          </div>
        {/if}
      </div>
    {/if}

    <!-- Transport Controls -->
    <Transport
      onGenerate={handleGenerate}
      onPlayStop={handlePlayStop}
      onDownload={handleDownload}
    />

    <!-- Conductor's Review -->
    {#if showConductor && conductorReview}
      <div class="mb-3 bg-dub-surface border border-dub-gold/30 rounded-lg p-4 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-32 h-32 bg-dub-gold/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

        <div class="flex items-start gap-4 relative">
          <!-- Avatar -->
          <div class="flex-shrink-0">
            <div class="w-16 h-16 rounded-full bg-gradient-to-br from-dub-gold to-dub-purple flex items-center justify-center text-2xl">
              🔮
            </div>
          </div>

          <!-- Content -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-3 mb-2">
              <span class="text-dub-gold font-bold">{conductorReview.reviewer}</span>
              <span class="text-dub-muted text-xs">•</span>
              <span class="text-dub-accent text-xs uppercase tracking-wider">{conductorReview.title}</span>
            </div>

            <div class="text-sm text-dub-text mb-3 whitespace-pre-line">{@html conductorReview.review}</div>

            <!-- Rating Badge -->
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3"
                 style="background-color: {conductorReview.rating.color}20; border: 1px solid {conductorReview.rating.color}">
              <span class="text-lg">{conductorReview.rating.emoji}</span>
              <span class="font-bold" style="color: {conductorReview.rating.color}">{conductorReview.rating.score}</span>
              <span class="text-xs uppercase tracking-wider" style="color: {conductorReview.rating.color}">{conductorReview.rating.label}</span>
            </div>

            <!-- Scores Grid -->
            <div class="grid grid-cols-5 gap-2 mt-3">
              {#each conductorReview.scores as score}
                <div class="text-center p-2 bg-dub-bg/50 rounded">
                  <div class="text-lg mb-1">{score.icon}</div>
                  <div class="text-xs text-dub-muted">{score.dimension}</div>
                  <div class="text-sm font-bold {score.score >= 8 ? 'text-dub-green' : score.score >= 6 ? 'text-dub-gold' : 'text-dub-muted'}">
                    {score.score}/{score.max}
                  </div>
                </div>
              {/each}
            </div>
          </div>
        </div>

        <button
          on:click={() => showConductor = false}
          class="absolute top-2 right-2 text-dub-muted hover:text-dub-text"
        >
          ✕
        </button>
      </div>
    {/if}

    <!-- Audio Visualizers -->
    {#if browser}
      <div class="mb-3">
        <FrequencyVisualizer />
      </div>
    {/if}

    <!-- Info Panel -->
    <div class="bg-dub-surface border border-dub-border rounded-lg p-4">
      <div class="flex gap-6 flex-wrap text-[11px]">
        <div>
          <span class="text-[#555]">Track:</span>
          <span class="text-dub-gold">{$trackCfg.name}</span>
        </div>
        <div>
          <span class="text-[#555]">Key:</span>
          <span class="text-dub-text">{$trackCfg.key} {$trackCfg.mode}</span>
        </div>
        <div>
          <span class="text-[#555]">BPM:</span>
          <span class="text-dub-text">{$trackCfg.bpm}</span>
        </div>
        <div>
          <span class="text-[#555]">Character:</span>
          <span class="text-dub-text">{$trackCfg.character}</span>
        </div>
        <div>
          <span class="text-[#555]">Duration:</span>
          <span class="text-dub-text">{fmtDuration($bars, $trackCfg.bpm)}</span>
        </div>
        <div>
          <span class="text-[#555]">Mode:</span>
          {#if aiMode}
            <span class="text-dub-accent font-bold">🤖 AI</span>
          {:else if radioMode}
            <span class="text-red-400 font-bold">📻 RADIO</span>
          {:else if $psyMode}
            <span class="text-dub-purple font-bold">PSY v5 🔮</span>
          {:else}
            <span class="text-dub-gold">DUB v5</span>
          {/if}
        </div>
        <div>
          <span class="text-[#555]">Features:</span>
          <span class="text-dub-accent">11 instruments · 9 effects · 16-step sequencer · Album mode {#if radioMode}· Procedural Radio{/if} {#if aiMode}· AI-Powered{/if}</span>
        </div>
        <div>
          <span class="text-[#555]">Render:</span>
          <span class="text-dub-green">Pure synthesis · Web Worker · Async {#if radioMode}· Seamless crossfade{/if} {#if aiMode}· AI-generated{/if}</span>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  :global(body) {
    background-color: #0d0d0d;
  }
</style>
