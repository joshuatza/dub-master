<script>
  import { onMount, onDestroy } from 'svelte';
  import {
    generateWaveformStereo,
    getPositionFromClick,
    getPixelPosition,
    formatTime,
    formatTimeShort,
    getStereoDuration
  } from '$lib/audio/waveform.js';

  export let audio = null; // { left: Float32Array, right: Float32Array }
  export let width = 800;
  export let height = 120;
  export let currentTime = 0;
  export let onSeek = null;
  export let onSelect = null;
  export let enableSelection = true;

  let waveformData = [];
  let canvas;
  let ctx;
  let duration = 0;
  let isDragging = false;
  let selectionStart = null;
  let selectionEnd = null;
  let animationFrameId = null;

  // Generate waveform when audio changes
  $: if (audio && canvas) {
    duration = getStereoDuration(audio);
    generateWaveform();
  }

  // Redraw on time change
  $: if (currentTime !== undefined && canvas) {
    draw();
  }

  // Redraw on selection change
  $: if ((selectionStart !== null || selectionEnd !== null) && canvas) {
    draw();
  }

  function generateWaveform() {
    if (!audio) return;
    waveformData = generateWaveformStereo(audio, width);
    draw();
  }

  function draw() {
    if (!canvas || !ctx || waveformData.length === 0) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    // Clear
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, width, height);

    const centerY = height / 2;
    const scale = (height / 2) * 0.9;

    // Draw waveform
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath();

    for (let i = 0; i < waveformData.length; i++) {
      const x = i;
      const minY = centerY - (waveformData[i].min * scale);
      const maxY = centerY - (waveformData[i].max * scale);
      const height = maxY - minY;

      ctx.rect(x, minY, 1, height);
    }
    ctx.fill();

    // Draw RMS overlay
    ctx.fillStyle = '#5a5a5a';
    ctx.beginPath();
    for (let i = 0; i < waveformData.length; i++) {
      const x = i;
      const rmsY = waveformData[i].rms * scale;
      ctx.rect(x, centerY - rmsY, 1, rmsY * 2);
    }
    ctx.fill();

    // Draw selection region
    if (enableSelection && selectionStart !== null && selectionEnd !== null) {
      const startX = Math.min(selectionStart, selectionEnd);
      const endX = Math.max(selectionStart, selectionEnd);
      const selWidth = endX - startX;

      ctx.fillStyle = 'rgba(232, 166, 78, 0.3)';
      ctx.fillRect(startX, 0, selWidth, height);

      ctx.strokeStyle = '#e8a64e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, 0);
      ctx.lineTo(startX, height);
      ctx.moveTo(endX, 0);
      ctx.lineTo(endX, height);
      ctx.stroke();
    }

    // Draw playhead
    if (duration > 0) {
      const playheadX = (currentTime / duration) * width;
      ctx.strokeStyle = '#e8a64e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(playheadX, 0);
      ctx.lineTo(playheadX, height);
      ctx.stroke();

      // Draw playhead handle
      ctx.fillStyle = '#e8a64e';
      ctx.beginPath();
      ctx.moveTo(playheadX - 5, 0);
      ctx.lineTo(playheadX + 5, 0);
      ctx.lineTo(playheadX, 8);
      ctx.fill();
    }

    // Draw time markers
    ctx.fillStyle = '#888';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';

    const markerCount = Math.min(10, Math.floor(width / 80));
    for (let i = 0; i <= markerCount; i++) {
      const x = (i / markerCount) * width;
      const time = (i / markerCount) * duration;
      ctx.fillText(formatTimeShort(time), x, height - 5);

      // Draw tick
      ctx.strokeStyle = '#444';
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 5);
      ctx.stroke();
    }
  }

  function handleMouseDown(e) {
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;

    if (enableSelection && e.shiftKey) {
      // Start selection
      isDragging = true;
      selectionStart = x;
      selectionEnd = x;
    } else if (onSeek) {
      // Seek
      const time = getPositionFromClick(x, width, duration);
      onSeek(time);
    }
  }

  function handleMouseMove(e) {
    if (!canvas || !isDragging) return;

    const rect = canvas.getBoundingClientRect();
    selectionEnd = e.clientX - rect.left;
    draw();
  }

  function handleMouseUp(e) {
    if (!isDragging) return;

    isDragging = false;

    if (onSelect && selectionStart !== null && selectionEnd !== null) {
      const startX = Math.min(selectionStart, selectionEnd);
      const endX = Math.max(selectionStart, selectionEnd);

      const startTime = getPositionFromClick(startX, width, duration);
      const endTime = getPositionFromClick(endX, width, duration);

      if (endTime - startTime > 0.5) { // Minimum 0.5s selection
        onSelect({ start: startTime, end: endTime });
      }
    }

    selectionStart = null;
    selectionEnd = null;
  }

  function handleClick(e) {
    if (!canvas || !onSeek) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const time = getPositionFromClick(x, width, duration);
    onSeek(time);
  }

  onMount(() => {
    ctx = canvas.getContext('2d');
    if (audio) {
      generateWaveform();
    }
  });

  onDestroy(() => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  });

  export function getWaveformData() {
    return waveformData;
  }

  export function clearSelection() {
    selectionStart = null;
    selectionEnd = null;
    draw();
  }
</script>

<div class="waveform-container relative" style="width: {width}px;">
  <canvas
    bind:this={canvas}
    class="waveform-canvas rounded cursor-crosshair"
    on:mousedown={handleMouseDown}
    on:mousemove={handleMouseMove}
    on:mouseup={handleMouseUp}
    on:mouseleave={handleMouseUp}
    on:click={handleClick}
  ></canvas>

  <!-- Time display -->
  <div class="flex justify-between mt-2 text-xs text-dub-muted font-mono">
    <span>{formatTime(currentTime)}</span>
    <span>{formatTime(duration)}</span>
  </div>

  <!-- Selection info -->
  {#if selectionStart !== null && selectionEnd !== null}
    <div class="absolute top-2 left-2 bg-dub-surface/90 rounded px-2 py-1 text-xs text-dub-text">
      {#if Math.abs(selectionEnd - selectionStart) > 5}
        {@const start = getPositionFromClick(Math.min(selectionStart, selectionEnd), width, duration)}
        {@const end = getPositionFromClick(Math.max(selectionStart, selectionEnd), width, duration)}
        Selection: {formatTime(start)} - {formatTime(end)} ({formatTime(end - start)})
      {:else}
        Drag to select region
      {/if}
    </div>
  {/if}
</div>

<style>
  .waveform-container {
    background: #1a1a1a;
    border-radius: 8px;
    padding: 8px;
  }

  .waveform-canvas {
    display: block;
  }
</style>
