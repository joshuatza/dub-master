<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import * as THREE from 'three';
  import { isPlaying, analyzerData } from '$lib/stores/audio.js';

  let container;
  let animationId;
  let scene, camera, renderer;
  let bassMesh, midMesh, trebleMesh;
  let bassParticles = [];
  let midRings = [];
  let trebleSpikes = [];
  let frequencyData = new Uint8Array(256);

  // Frequency bands
  const BASS_RANGE = 10;      // 0-10: Bass
  const MID_RANGE = 40;       // 10-50: Mids
  const TREBLE_RANGE = 78;    // 50-128: Treble

  // Three.js setup
  function init() {
    if (!container) return;

    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0d0d0d);
    scene.fog = new THREE.FogExp2(0x0d0d0d, 0.02);

    // Camera
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;
    camera.position.y = 5;
    camera.lookAt(0, 0, 0);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xe8a64e, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x4ea6e8, 0.8, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    // Create frequency band visualizers
    createBassVisualizer();
    createMidVisualizer();
    createTrebleVisualizer();

    // Handle resize
    window.addEventListener('resize', onResize);
  }

  // Bass: Large wave bars at the bottom
  function createBassVisualizer() {
    const geometry = new THREE.BoxGeometry(1.5, 1, 1.5);
    const material = new THREE.MeshPhongMaterial({
      color: 0xe84e4e,
      emissive: 0xe84e4e,
      emissiveIntensity: 0.3,
      shininess: 100
    });

    for (let i = 0; i < BASS_RANGE; i++) {
      const mesh = new THREE.Mesh(geometry, material.clone());
      mesh.position.x = (i - BASS_RANGE / 2) * 2;
      mesh.position.y = -8;
      mesh.position.z = 0;
      mesh.scale.y = 0.1;
      mesh.userData = { index: i, originalY: -8 };
      scene.add(mesh);
      bassParticles.push(mesh);
    }
  }

  // Mids: Rotating rings in the middle
  function createMidVisualizer() {
    const ringCount = 5;

    for (let i = 0; i < ringCount; i++) {
      const geometry = new THREE.TorusGeometry(5 + i * 2, 0.3, 16, 100);
      const material = new THREE.MeshPhongMaterial({
        color: 0xe8a64e,
        emissive: 0xe8a64e,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.8 - i * 0.1
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = 2;
      mesh.rotation.x = Math.PI / 2;
      mesh.userData = {
        index: i,
        rotationSpeed: 0.005 + i * 0.002,
        baseScale: 1
      };

      scene.add(mesh);
      midRings.push(mesh);
    }
  }

  // Treble: Fine spikes/particles at the top
  function createTrebleVisualizer() {
    // Create spike bars
    const geometry = new THREE.CylinderGeometry(0.1, 0.3, 1, 6);
    const material = new THREE.MeshPhongMaterial({
      color: 0x4ee8a6,
      emissive: 0x4ee8a6,
      emissiveIntensity: 0.4
    });

    for (let i = 0; i < TREBLE_RANGE; i++) {
      const mesh = new THREE.Mesh(geometry, material.clone());

      // Arrange in a semicircle
      const angle = (i / TREBLE_RANGE) * Math.PI;
      mesh.position.x = Math.cos(angle) * 12;
      mesh.position.z = Math.sin(angle) * 12;
      mesh.position.y = 8;

      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = -angle;

      mesh.scale.y = 0.1;
      mesh.userData = { index: i, angle };

      scene.add(mesh);
      trebleSpikes.push(mesh);
    }

    // Add floating particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20 + 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xa64ee8,
      size: 0.2,
      transparent: true,
      opacity: 0.8
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
  }

  // Calculate frequency band values
  function calculateBands(data) {
    if (!data || data.length === 0) return { bass: 0, mid: 0, high: 0 };

    // Bass: 0-10
    let bass = 0;
    for (let i = 0; i < BASS_RANGE; i++) bass += data[i];
    bass = bass / BASS_RANGE / 255;

    // Mids: 10-50
    let mid = 0;
    for (let i = BASS_RANGE; i < BASS_RANGE + MID_RANGE; i++) mid += data[i];
    mid = mid / MID_RANGE / 255;

    // Treble: 50-128
    let high = 0;
    for (let i = BASS_RANGE + MID_RANGE; i < BASS_RANGE + MID_RANGE + TREBLE_RANGE; i++) high += data[i];
    high = high / TREBLE_RANGE / 255;

    return { bass, mid, high };
  }

  // Animation loop
  function animate() {
    animationId = requestAnimationFrame(animate);

    if ($isPlaying) {
      frequencyData = $analyzerData;
    }

    const bands = calculateBands(frequencyData);

    // Animate bass bars (large, pulsing)
    bassParticles.forEach((mesh, i) => {
      const value = frequencyData[i] || 0;
      const normalized = value / 255;

      // Scale based on frequency value
      const targetScale = 1 + normalized * 10 + bands.bass * 5;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.1);

      // Position at bottom
      mesh.position.y = mesh.userData.originalY + mesh.scale.y / 2;

      // Color intensity
      mesh.material.emissiveIntensity = 0.3 + normalized * 0.5;

      // Slight rotation
      mesh.rotation.z = Math.sin(Date.now() * 0.001 + i) * 0.1 * bands.bass;
    });

    // Animate mid rings (rotating, scaling)
    midRings.forEach((mesh, i) => {
      const freqIndex = BASS_RANGE + i * 8;
      const value = frequencyData[freqIndex] || 0;
      const normalized = value / 255;

      // Rotate rings
      mesh.rotation.z += mesh.userData.rotationSpeed + bands.mid * 0.02;

      // Scale based on mids
      const targetScale = 1 + normalized * 2 + bands.mid * 3;
      mesh.scale.setScalar(THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.05));

      // Color shift
      const hue = 0.08 + bands.mid * 0.05; // Orange to yellow
      mesh.material.color.setHSL(hue, 1, 0.5);
      mesh.material.emissive.setHSL(hue, 1, 0.3);

      // Position shift
      mesh.position.y = 2 + Math.sin(Date.now() * 0.002 + i) * bands.mid * 2;
    });

    // Animate treble spikes (fast, sharp movements)
    trebleSpikes.forEach((mesh, i) => {
      const freqIndex = BASS_RANGE + MID_RANGE + i;
      const value = frequencyData[freqIndex] || 0;
      const normalized = value / 255;

      // Scale rapidly
      const targetScale = 1 + normalized * 15 + bands.high * 8;
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.2);

      // Color intensity
      mesh.material.emissiveIntensity = 0.4 + normalized * 0.6;

      // Slight position jitter for energy
      mesh.position.x = Math.cos(mesh.userData.angle) * 12 + (Math.random() - 0.5) * bands.high * 0.5;
      mesh.position.z = Math.sin(mesh.userData.angle) * 12 + (Math.random() - 0.5) * bands.high * 0.5;
    });

    // Camera subtle movement
    const time = Date.now() * 0.0003;
    camera.position.x = Math.sin(time) * 2;
    camera.position.y = 5 + Math.cos(time * 0.7) * 1;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  function onResize() {
    if (!container || !camera || !renderer) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }

  // Reactive band values for UI
  $: currentBands = calculateBands($analyzerData);

  onMount(() => {
    if (browser && container) {
      init();
      animate();
    }
  });

  onDestroy(() => {
    if (animationId) cancelAnimationFrame(animationId);
    window.removeEventListener('resize', onResize);

    // Cleanup Three.js
    if (renderer) {
      renderer.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    }

    // Dispose geometries and materials
    bassParticles.forEach(mesh => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    midRings.forEach(mesh => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    trebleSpikes.forEach(mesh => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
  });
</script>

<div class="visualizer-container">
  <div bind:this={container} class="three-container"></div>

  <!-- Frequency band indicators -->
  <div class="band-indicators">
    <div class="band bass">
      <span class="label">BASS</span>
      <div class="bar"><div class="fill" style="height: {(currentBands?.bass || 0) * 100}%"></div></div>
      <span class="hz">20-200Hz</span>
    </div>
    <div class="band mid">
      <span class="label">MIDS</span>
      <div class="bar"><div class="fill" style="height: {(currentBands?.mid || 0) * 100}%"></div></div>
      <span class="hz">200-2000Hz</span>
    </div>
    <div class="band treble">
      <span class="label">TREBLE</span>
      <div class="bar"><div class="fill" style="height: {(currentBands?.high || 0) * 100}%"></div></div>
      <span class="hz">2k-16kHz</span>
    </div>
  </div>
</div>

<div class="text-center mt-2 text-[10px] text-dub-muted uppercase tracking-wider">
  3D Frequency Visualizer
</div>

<style>
  .visualizer-container {
    position: relative;
    width: 100%;
    height: 400px;
    background: #0d0d0d;
    border-radius: 8px;
    border: 1px solid #2a2a2a;
    overflow: hidden;
  }

  .three-container {
    width: 100%;
    height: 100%;
  }

  .band-indicators {
    position: absolute;
    bottom: 10px;
    left: 10px;
    display: flex;
    gap: 10px;
    background: rgba(13, 13, 13, 0.8);
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #333;
  }

  .band {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .band .label {
    font-size: 8px;
    font-weight: bold;
    color: #888;
    letter-spacing: 1px;
  }

  .band .hz {
    font-size: 7px;
    color: #666;
  }

  .band .bar {
    width: 24px;
    height: 40px;
    background: #1a1a1a;
    border-radius: 2px;
    position: relative;
    overflow: hidden;
  }

  .band .fill {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    transition: height 0.1s ease-out;
  }

  .band.bass .fill { background: linear-gradient(to top, #e84e4e, #ff6b6b); }
  .band.mid .fill { background: linear-gradient(to top, #e8a64e, #ffd93d); }
  .band.treble .fill { background: linear-gradient(to top, #4ee8a6, #6effc0); }

  :global(body) {
    margin: 0;
  }
</style>
