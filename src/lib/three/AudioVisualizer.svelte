<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import { isPlaying, analyzerData } from '$lib/stores/audio.js';

  let canvas;
  let animationId;
  let ctx;

  // Audio analysis
  let frequencyData = new Uint8Array(256);
  let particles = [];

  // Initialize particles
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * 800,
      y: Math.random() * 400,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 0.5 + 0.1,
      color: ['#e8a64e', '#e84e4e', '#4ee8a6', '#4ea6e8', '#a64ee8'][Math.floor(Math.random() * 5)]
    });
  }

  function calculateBands(data) {
    if (!data || data.length === 0) return { bass: 0, mid: 0, high: 0 };

    let bass = 0;
    for (let i = 0; i < 10; i++) bass += data[i];
    bass = bass / 10 / 255;

    let mid = 0;
    for (let i = 10; i < 50; i++) mid += data[i];
    mid = mid / 40 / 255;

    let high = 0;
    for (let i = 50; i < 128; i++) high += data[i];
    high = high / 78 / 255;

    return { bass, mid, high };
  }

  function draw() {
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear with fade effect for trails
    ctx.fillStyle = 'rgba(13, 13, 13, 0.3)';
    ctx.fillRect(0, 0, width, height);

    const bands = calculateBands(frequencyData);

    // Draw frequency bars
    const barWidth = width / 64;
    for (let i = 0; i < 64; i++) {
      const value = frequencyData[i] || 0;
      const barHeight = (value / 255) * height * 0.6;

      // Color based on frequency range
      let color;
      if (i < 10) color = '#e84e4e'; // bass
      else if (i < 30) color = '#e8a64e'; // mids
      else color = '#4ee8a6'; // highs

      ctx.fillStyle = color;
      ctx.fillRect(i * barWidth, height - barHeight, barWidth - 1, barHeight);
    }

    // Draw particles
    particles.forEach((p, i) => {
      p.y -= p.speedY + bands.bass * 2;
      if (p.y < 0) {
        p.y = height;
        p.x = Math.random() * width;
      }

      const size = p.size + bands.mid * 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.3 + bands.high * 0.5;
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Draw center orb
    const orbSize = 30 + bands.bass * 50;
    const gradient = ctx.createRadialGradient(
      width / 2, height / 2, 0,
      width / 2, height / 2, orbSize
    );
    gradient.addColorStop(0, '#e8a64e');
    gradient.addColorStop(0.5, '#e84e4e44');
    gradient.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.arc(width / 2, height / 2, orbSize, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw connecting lines
    ctx.strokeStyle = `rgba(232, 166, 78, ${0.1 + bands.mid * 0.3})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < 100) {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
      }
    }
    ctx.stroke();
  }

  function animate() {
    if ($isPlaying) {
      frequencyData = $analyzerData;
    }
    draw();
    animationId = requestAnimationFrame(animate);
  }

  onMount(() => {
    if (browser && canvas) {
      ctx = canvas.getContext('2d');
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      animate();
    }
  });

  onDestroy(() => {
    if (animationId) cancelAnimationFrame(animationId);
  });
</script>

<div class="w-full h-[400px] bg-dub-bg rounded-lg border border-dub-border overflow-hidden relative">
  <canvas bind:this={canvas} class="w-full h-full"></canvas>
</div>

<div class="text-center mt-2 text-[10px] text-dub-muted uppercase tracking-wider">
  Audio-Reactive Visualization
</div>

<style>
  canvas {
    display: block;
  }
</style>
