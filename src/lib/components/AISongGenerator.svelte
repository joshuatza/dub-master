<script>
  import { onMount } from 'svelte';
  import { fade, slide } from 'svelte/transition';
  import {
    generateSongDescription,
    parseAIResponseToTrackConfig,
    PROMPT_TEMPLATES,
    getRandomPrompt
  } from '$lib/services/synthetic.js';
  import { parsePrompt, validateTrackConfig, enhanceAIConfig, getPromptSuggestions, applyPsybientPreset, getPsybientPresetsList } from '$lib/audio/promptParser.js';
  import { generateTrack, generateTrackWithPsyMode } from '$lib/audio/generator.js';
  import { TRACKS, SR } from '$lib/audio/constants.js';
  import { saveTrack } from '$lib/services/tracksApi.js';

  export let psyMode = false;
  export let onGenerate = null;

  let prompt = '';
  let isGenerating = false;
  let generationStage = '';
  let error = null;
  let offlineMode = false;
  let generatedConfig = null;
  let generationLog = [];
  let saved = false;
  let showSuggestions = false;
  let selectedPreset = 'deep_meditation';
  let showPresetDropdown = false;

  $: suggestions = getPromptSuggestions(psyMode);
  $: psybientPresets = getPsybientPresetsList();
  $: currentPreset = psybientPresets.find(p => p.key === selectedPreset);
  const templates = Object.entries(PROMPT_TEMPLATES);

  async function handleGenerate() {
    if (!prompt.trim() || isGenerating) return;

    error = null;
    isGenerating = true;
    generationLog = [];
    generatedConfig = null;
    saved = false;

    try {
      let trackConfig;

      if (offlineMode) {
        generationStage = 'parsing';
        await new Promise(r => setTimeout(r, 300));
        const parsed = parsePrompt(prompt, psyMode);
        trackConfig = validateTrackConfig(parsed);

        // Apply psybient preset if in psy mode
        if (psyMode) {
          trackConfig = applyPsybientPreset(trackConfig, selectedPreset);
          generationLog = [...generationLog, `Parsed locally: "${trackConfig.name}"`, `Preset: ${trackConfig.psybientPresetName}`];
        } else {
          generationLog = [...generationLog, `Parsed locally: "${trackConfig.name}"`];
        }
      } else {
        generationStage = 'parsing';
        generationLog = [...generationLog, 'Sending to AI...'];

        try {
          const aiResponse = await generateSongDescription(prompt, { psyMode, duration: 'medium' });
          trackConfig = parseAIResponseToTrackConfig(aiResponse);
          trackConfig = validateTrackConfig(trackConfig);
          trackConfig = enhanceAIConfig(trackConfig);

          // Apply psybient preset if in psy mode (preset values can be overridden by prompt)
          if (psyMode) {
            trackConfig = applyPsybientPreset(trackConfig, selectedPreset);
            generationLog = [
              ...generationLog,
              `AI: "${trackConfig.name}"`,
              `Preset: ${trackConfig.psybientPresetName}`,
              `${trackConfig.key} ${trackConfig.mode}, ${trackConfig.bpm} BPM`
            ];
          } else {
            generationLog = [
              ...generationLog,
              `AI: "${trackConfig.name}"`,
              `${trackConfig.key} ${trackConfig.mode}, ${trackConfig.bpm} BPM`
            ];
          }
        } catch (aiError) {
          // AI failed - fallback to offline mode
          generationLog = [...generationLog, '⚠️ AI unavailable, using offline mode...'];

          // Parse locally instead
          const parsed = parsePrompt(prompt, psyMode);
          trackConfig = validateTrackConfig(parsed);

          if (psyMode) {
            trackConfig = applyPsybientPreset(trackConfig, selectedPreset);
            generationLog = [...generationLog, `Offline: "${trackConfig.name}"`, `Preset: ${trackConfig.psybientPresetName}`];
          } else {
            generationLog = [...generationLog, `Offline: "${trackConfig.name}"`];
          }
        }
      }

      generationStage = 'rendering';
      generationLog = [...generationLog, 'Synthesizing audio...'];

      // Show sample info if AI selected specific samples
      if (trackConfig.samples) {
        const s = trackConfig.samples;
        generationLog = [...generationLog, `Samples: ${s.kick || 'default'} kick, ${s.snare || 'default'} snare, ${s.hihat || 'default'} hihat`];
        if (trackConfig.sampleBlend) {
          generationLog = [...generationLog, `Blend: ${Math.round(trackConfig.sampleBlend * 100)}% samples`];
        }
      }

      const volumes = { drums: 0.7, bass: 1.0, guitar: 0.65, pad: 0.8, melodica: 0.5 };
      const bars = 24;
      const generator = psyMode ? generateTrackWithPsyMode : generateTrack;
      const audio = await generator(trackConfig, bars, volumes, psyMode);

      generationLog = [...generationLog, 'Audio complete!'];

      generatedConfig = {
        ...trackConfig,
        audio,
        bars,
        volumes,
        duration: audio.left.length / SR,
        prompt
      };

      try {
        await saveTrack(generatedConfig);
        saved = true;
      } catch (e) {
        console.error('Failed to save track:', e);
      }

      if (onGenerate) onGenerate(generatedConfig);

    } catch (err) {
      error = err.message || 'Generation failed';
      generationLog = [...generationLog, `Error: ${error}`];
    } finally {
      isGenerating = false;
      generationStage = '';
    }
  }

  function applyTemplate(name, desc) {
    prompt = desc;
    showSuggestions = false;
  }

  function useRandom() {
    const r = getRandomPrompt();
    prompt = r.description;
  }

  function clearPrompt() {
    prompt = '';
    generatedConfig = null;
    error = null;
  }

  function formatDuration(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }

  function getIcon(char) {
    const icons = {
      subaquatic: '🌊', hazy: '🌫️', ambient: '🌌', heavy: '⚡',
      bright: '☀️', sacred: '🔮', hypnotic: '🌀', psychedelic: '✨',
      driving: '🚀', vast: '🌅'
    };
    return icons[char] || '🎵';
  }
</script>

<div class="ai-song-generator bg-dub-surface border border-dub-border rounded-lg overflow-hidden" transition:slide={{ duration: 300 }}>
  <!-- Header -->
  <div class="dub-gradient border-b border-dub-border px-4 py-3">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="text-xl">🤖</span>
        <span class="font-bold text-dub-gold">AI Song Generator</span>
        {#if offlineMode}
          <span class="text-[10px] px-1.5 py-0.5 bg-dub-accent/20 text-dub-accent rounded uppercase tracking-wider">Offline</span>
        {:else}
          <span class="text-[10px] px-1.5 py-0.5 bg-dub-green/20 text-dub-green rounded uppercase tracking-wider">AI</span>
        {/if}
      </div>
      <button on:click={() => offlineMode = !offlineMode} class="text-[10px] text-dub-muted hover:text-dub-gold uppercase tracking-wider">
        {offlineMode ? '💡 Use AI' : '💡 Offline'}
      </button>
    </div>

    <!-- Psybient Preset Selector -->
    {#if psyMode}
      <div class="mt-3 pt-3 border-t border-dub-border/50" transition:slide={{ duration: 200 }}>
        <div class="flex items-center gap-2">
          <span class="text-[10px] text-dub-muted uppercase tracking-wider">Preset:</span>
          <div class="relative flex-1">
            <button
              on:click={() => showPresetDropdown = !showPresetDropdown}
              class="w-full flex items-center justify-between gap-2 px-2 py-1.5 bg-dub-bg border border-dub-border rounded text-xs text-dub-text hover:border-dub-gold transition-colors"
            >
              <span>{currentPreset?.name || 'Select preset...'}</span>
              <span class="text-dub-muted">{showPresetDropdown ? '▲' : '▼'}</span>
            </button>

            {#if showPresetDropdown}
              <div class="absolute top-full left-0 right-0 mt-1 bg-dub-surface border border-dub-border rounded shadow-lg z-10 max-h-48 overflow-y-auto" transition:fade={{ duration: 150 }}>
                {#each psybientPresets as preset}
                  <button
                    on:click={() => { selectedPreset = preset.key; showPresetDropdown = false; }}
                    class="w-full text-left px-3 py-2 text-xs hover:bg-dub-gold/10 transition-colors {selectedPreset === preset.key ? 'bg-dub-gold/20 text-dub-gold' : 'text-dub-text'}"
                  >
                    <div class="font-medium">{preset.name}</div>
                    <div class="text-[10px] text-dub-muted">{preset.description} • {preset.keySignature} • {preset.bpm} BPM</div>
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        </div>
        {#if currentPreset}
          <div class="mt-1.5 text-[10px] text-dub-muted flex items-center gap-1">
            <span class="text-dub-gold">✦</span>
            {currentPreset.description} — {currentPreset.keySignature}, {currentPreset.bpm} BPM
          </div>
        {/if}
      </div>
    {/if}
  </div>

  <div class="p-4">
    {#if offlineMode}
      <div class="mb-4 p-3 bg-dub-bg border border-dub-border rounded" transition:slide>
        <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-1">Offline Mode</div>
        <div class="text-sm text-dub-text">Prompts parsed locally without AI. Works without server connection.</div>
      </div>
    {/if}

    <!-- Prompt Input -->
    <div class="mb-4">
      <div class="flex items-center justify-between mb-2">
        <div class="text-[10px] text-dub-muted uppercase tracking-widest">Describe your song</div>
        <button on:click={() => showSuggestions = !showSuggestions} class="text-[10px] text-dub-gold hover:text-dub-accent">
          {showSuggestions ? 'Hide' : 'Show'} suggestions
        </button>
      </div>

      <div class="relative">
        <textarea
          bind:value={prompt}
          placeholder={psyMode ? "Psybient journey..." : "Dub track description..."}
          rows="3"
          class="w-full bg-dub-bg text-dub-text border border-dub-border rounded px-3 py-2 text-sm resize-none focus:border-dub-gold focus:outline-none"
          disabled={isGenerating}
        ></textarea>
        {#if prompt}
          <button on:click={clearPrompt} class="absolute top-2 right-2 text-dub-muted hover:text-dub-text">✕</button>
        {/if}
      </div>

      <div class="flex gap-2 mt-2">
        <button on:click={useRandom} class="text-[10px] px-2 py-1 bg-dub-bg border border-dub-border rounded text-dub-muted hover:border-dub-gold hover:text-dub-gold">🎲 Random</button>
        <button on:click={() => showSuggestions = !showSuggestions} class="text-[10px] px-2 py-1 bg-dub-bg border border-dub-border rounded text-dub-muted hover:border-dub-gold hover:text-dub-gold">💡 Templates</button>
      </div>
    </div>

    <!-- Suggestions -->
    {#if showSuggestions}
      <div class="mb-4 p-3 bg-dub-bg border border-dub-border rounded" transition:slide>
        <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-2">Templates</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {#each templates.slice(0, 6) as [name, desc]}
            <button on:click={() => applyTemplate(name, desc)} class="text-left text-[11px] p-2 rounded border border-dub-border hover:border-dub-gold hover:bg-dub-gold/5 transition-all">
              <div class="font-bold text-dub-text">{name}</div>
              <div class="text-dub-muted truncate">{desc}</div>
            </button>
          {/each}
        </div>
      </div>
    {/if}

    <!-- Error -->
    {#if error}
      <div class="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded text-sm text-red-400" transition:slide>
        ⚠️ {error}
      </div>
    {/if}

    <!-- Generation Log -->
    {#if generationLog.length > 0}
      <div class="mb-4 p-3 bg-dub-bg border border-dub-border rounded" transition:slide>
        <div class="text-[10px] text-dub-muted uppercase tracking-widest mb-2">Log</div>
        <div class="space-y-1 font-mono text-[11px]">
          {#each generationLog as log}
            <div class="text-dub-text flex items-center gap-2"><span class="text-dub-gold">➜</span>{log}</div>
          {/each}
          {#if isGenerating}
            <div class="text-dub-accent animate-pulse flex items-center gap-2">
              <span class="text-dub-gold">➜</span> {generationStage === 'parsing' ? 'Thinking...' : 'Synthesizing...'} <span class="animate-spin">⟳</span>
            </div>
          {/if}
        </div>
      </div>
    {/if}

    <!-- Generated Preview -->
    {#if generatedConfig}
      <div class="mb-4 p-3 bg-dub-bg border border-dub-gold/30 rounded" transition:slide>
        <div class="text-[10px] text-dub-gold uppercase tracking-widest mb-2 flex items-center gap-2">
          Generated
          {#if saved}<span class="text-dub-green">✓ Saved</span>{/if}
        </div>
        <div class="flex items-start gap-3">
          <div class="text-3xl">{getIcon(generatedConfig.character)}</div>
          <div class="flex-1 min-w-0">
            <div class="font-bold text-dub-text truncate">{generatedConfig.name}</div>
            {#if generatedConfig.psybientPresetName}
              <div class="text-[10px] text-dub-accent mb-1">✦ {generatedConfig.psybientPresetName}</div>
            {/if}
            <div class="flex flex-wrap gap-2 mt-1 text-[10px]">
              <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{generatedConfig.key} {generatedConfig.mode}</span>
              <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{generatedConfig.bpm} BPM</span>
              <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{formatDuration(generatedConfig.duration)}</span>
              <span class="px-1.5 py-0.5 bg-dub-surface rounded text-dub-muted">{generatedConfig.character}</span>
            </div>
          </div>
        </div>
      </div>
    {/if}

    <!-- Generate Button -->
    <button
      on:click={handleGenerate}
      disabled={!prompt.trim() || isGenerating}
      class="w-full py-3 px-4 rounded font-mono text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2
        {isGenerating ? 'bg-dub-purple/20 border border-dub-purple/50 text-dub-purple cursor-not-allowed' : 'bg-gradient-to-r from-dub-gold/20 to-dub-purple/20 border border-dub-gold/50 text-dub-gold hover:from-dub-gold/30 hover:to-dub-purple/30'}"
    >
      {#if isGenerating}
        <svg class="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
        {generationStage === 'parsing' ? 'Thinking...' : 'Synthesizing...'}
      {:else}
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
        Generate Song
      {/if}
    </button>

    <div class="mt-3 flex justify-between text-[10px] text-dub-muted/60">
      <span>{offlineMode ? 'Local parsing' : 'Cloudflare AI'}</span>
      <span>{psyMode ? '🔮 Psy' : '🔊 Dub'}</span>
    </div>
  </div>
</div>
