#!/usr/bin/env node
// Script to download and organize psy-trance samples
// Usage: node download-psy-samples.js

import { promises as fs } from 'fs';
import { createWriteStream, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SAMPLES_DIR = join(__dirname, '../samples');

// Create directories
const categories = ['kicks', 'snares', 'hihats', 'percussion', 'bass', 'fx', 'textures'];

// Free sample sources (URLs that don't require authentication)
const FREE_SAMPLES = {
  // Freesound - these are actual download URLs (would need API key for real use)
  // For demo, we'll generate procedural samples instead
  procedural: true
};

// Generate high-quality procedural samples
async function generateProceduralSamples() {
  console.log('🎵 Generating Procedural Psy-Trance Samples...\n');

  const SR = 44100;

  // Generate Kicks
  console.log('Generating kicks...');
  for (let i = 0; i < 8; i++) {
    const duration = 0.5;
    const n = duration * SR;
    const samples = new Float32Array(n);

    const baseFreq = 45 + i * 5;
    const decay = 15 + i * 3;
    const click = i < 4;

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      const freq = baseFreq + (120 - baseFreq) * Math.exp(-decay * t);
      const amp = Math.exp(-8 * t);
      samples[s] = Math.sin(2 * Math.PI * freq * t) * amp * 0.9;

      // Add click for attack
      if (click && s < 100) {
        samples[s] += (Math.random() - 0.5) * (1 - s / 100) * 0.3;
      }
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'kicks'), `psy_kick_${i + 1}.wav`);
  }

  // Generate Snares
  console.log('Generating snares...');
  for (let i = 0; i < 8; i++) {
    const duration = 0.4;
    const n = duration * SR;
    const samples = new Float32Array(n);

    const tone = 180 + i * 20;
    const decay = 12 + i * 2;

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      // Tone + noise character
      const toneSig = Math.sin(2 * Math.PI * tone * t) * Math.exp(-decay * t);
      const noiseSig = (Math.random() - 0.5) * Math.exp(-10 * t) * 0.5;
      samples[s] = (toneSig * 0.6 + noiseSig * 0.4) * 0.8;
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'snares'), `psy_snare_${i + 1}.wav`);
  }

  // Generate Hihats
  console.log('Generating hihats...');
  for (let i = 0; i < 6; i++) {
    const duration = 0.15;
    const n = duration * SR;
    const samples = new Float32Array(n);

    const open = i >= 3;
    const decay = open ? 6 : 35;

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      // Metallic character with multiple sines
      const metallic = (
        Math.sin(2 * Math.PI * 8000 * t) * 0.4 +
        Math.sin(2 * Math.PI * 10000 * t) * 0.3 +
        Math.sin(2 * Math.PI * 12000 * t) * 0.2
      );
      samples[s] = metallic * Math.exp(-decay * t) * 0.5;
    }

    const name = open ? `open_${i - 2}` : `closed_${i + 1}`;
    await writeWAV(samples, join(SAMPLES_DIR, 'hihats'), `psy_hihat_${name}.wav`);
  }

  // Generate Percussion
  console.log('Generating percussion...');
  for (let i = 0; i < 6; i++) {
    const duration = 0.3;
    const n = duration * SR;
    const samples = new Float32Array(n);

    const baseFreq = 200 + i * 50;
    const harmonics = [1, 1.5, 2, 2.5];

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      let sum = 0;
      for (const h of harmonics) {
        sum += Math.sin(2 * Math.PI * baseFreq * h * t) * Math.exp(-15 * t) * 0.25;
      }
      samples[s] = sum;
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'percussion'), `psy_perc_${i + 1}.wav`);
  }

  // Generate Bass Hits
  console.log('Generating bass hits...');
  for (let i = 0; i < 6; i++) {
    const duration = 0.6;
    const n = duration * SR;
    const samples = new Float32Array(n);

    const freq = 55 + i * 10;

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      // Reese-style bass with slight movement
      const detune = Math.sin(2 * Math.PI * 0.5 * t) * 2;
      samples[s] = (
        Math.sin(2 * Math.PI * freq * t) * 0.5 +
        Math.sin(2 * Math.PI * (freq + detune) * t) * 0.3
      ) * Math.exp(-3 * t) * 0.8;
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'bass'), `psy_bass_${i + 1}.wav`);
  }

  // Generate FX
  console.log('Generating FX...');

  // Risers
  for (let i = 0; i < 4; i++) {
    const duration = 2 + i * 0.5;
    const n = duration * SR;
    const samples = new Float32Array(n);

    for (let s = 0; s < n; s++) {
      const t = s / n;
      const freq = 200 + 4000 * t * t;
      samples[s] = Math.sin(2 * Math.PI * freq * s / SR) * t * 0.5;
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'fx'), `riser_${i + 1}.wav`);
  }

  // Impacts
  for (let i = 0; i < 4; i++) {
    const duration = 1.5;
    const n = duration * SR;
    const samples = new Float32Array(n);

    for (let s = 0; s < n; s++) {
      const t = s / SR;
      // Sub drop + noise
      const sub = Math.sin(2 * Math.PI * 60 * t) * Math.exp(-5 * t) * 0.7;
      const noise = (Math.random() - 0.5) * Math.exp(-8 * t) * 0.3;
      samples[s] = sub + noise;
    }

    await writeWAV(samples, join(SAMPLES_DIR, 'fx'), `impact_${i + 1}.wav`);
  }

  // Generate Textures
  console.log('Generating textures...');

  // Vinyl crackle
  const vinylDuration = 2;
  const vinylN = vinylDuration * SR;
  const vinylSamples = new Float32Array(vinylN);
  for (let s = 0; s < vinylN; s++) {
    const t = s / SR;
    vinylSamples[s] = (
      Math.sin(2 * Math.PI * 8000 * t) * 0.02 +
      Math.sin(2 * Math.PI * 12000 * t) * 0.01
    ) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 50 * t));
  }
  await writeWAV(vinylSamples, join(SAMPLES_DIR, 'textures'), 'vinyl_crackle.wav');

  // Tape hiss
  const tapeDuration = 2;
  const tapeN = tapeDuration * SR;
  const tapeSamples = new Float32Array(tapeN);
  for (let s = 0; s < tapeN; s++) {
    const t = s / SR;
    let sum = 0;
    for (let f = 100; f < 8000; f *= 1.5) {
      sum += Math.sin(2 * Math.PI * f * t + Math.random() * 0.1) * (1000 / f) * 0.01;
    }
    tapeSamples[s] = sum;
  }
  await writeWAV(tapeSamples, join(SAMPLES_DIR, 'textures'), 'tape_hiss.wav');

  // Wind ambience
  const windDuration = 4;
  const windN = windDuration * SR;
  const windSamples = new Float32Array(windN);
  for (let s = 0; s < windN; s++) {
    const t = s / SR;
    const gust = 0.5 + 0.5 * Math.sin(2 * Math.PI * 0.1 * t);
    let sum = 0;
    for (let f = 100; f < 3000; f *= 2) {
      sum += Math.sin(2 * Math.PI * f * t + Math.sin(2 * Math.PI * f * 0.1 * t)) * (100 / f);
    }
    windSamples[s] = sum * 0.02 * gust;
  }
  await writeWAV(windSamples, join(SAMPLES_DIR, 'textures'), 'wind_ambience.wav');

  console.log('\n✅ Generated 48 procedural samples');
}

// Write Float32Array to WAV file
async function writeWAV(samples, dir, filename) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  const filepath = join(dir, filename);
  const n = samples.length;

  // WAV header (44 bytes)
  const header = Buffer.alloc(44);

  // RIFF chunk
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + n * 2, 4);
  header.write('WAVE', 8);

  // fmt chunk
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size
  header.writeUInt16LE(1, 20); // AudioFormat (PCM)
  header.writeUInt16LE(1, 22); // NumChannels (Mono)
  header.writeUInt32LE(44100, 24); // SampleRate
  header.writeUInt32LE(44100 * 2, 28); // ByteRate
  header.writeUInt16LE(2, 32); // BlockAlign
  header.writeUInt16LE(16, 34); // BitsPerSample

  // data chunk
  header.write('data', 36);
  header.writeUInt32LE(n * 2, 40);

  // Convert float to 16-bit PCM
  const data = Buffer.alloc(n * 2);
  for (let i = 0; i < n; i++) {
    const val = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(val * 32767, i * 2);
  }

  // Write file
  const fd = await fs.open(filepath, 'w');
  await fd.write(header);
  await fd.write(data);
  await fd.close();

  console.log(`  ✓ ${filename} (${(n / 44100).toFixed(2)}s)`);
}

// Generate sample manifest for R2
async function generateManifest() {
  const manifest = {};

  for (const cat of categories) {
    const dir = join(SAMPLES_DIR, cat);
    if (existsSync(dir)) {
      const files = await fs.readdir(dir);
      manifest[cat] = files
        .filter(f => f.endsWith('.wav'))
        .map(f => ({
          name: f.replace('.wav', ''),
          path: `${cat}/${f}`,
          url: `https://samples.dub.jtstack.net/${cat}/${f}`
        }));
    }
  }

  const manifestPath = join(SAMPLES_DIR, 'manifest.json');
  await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2));

  console.log('\n📄 Generated manifest.json');
  return manifest;
}

// Generate R2 upload script
async function generateUploadScript() {
  const script = `#!/bin/bash
# Upload samples to Cloudflare R2
# Run: ./upload-to-r2.sh

set -e

echo "📤 Uploading samples to R2..."

# Check if rclone is installed
if ! command -v rclone &> /dev/null; then
    echo "Installing rclone..."
    curl https://rclone.org/install.sh | sudo bash
fi

# Configure rclone if needed
if ! rclone config show | grep -q "dub-samples"; then
    echo "Please configure rclone first:"
    echo "  rclone config"
    echo "  Name: dub-samples"
    echo "  Type: s3"
    echo "  Provider: Cloudflare"
    echo "  Access Key: YOUR_ACCESS_KEY"
    echo "  Secret Key: YOUR_SECRET_KEY"
    echo "  Endpoint: https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com"
fi

# Upload samples
echo "Uploading to R2..."
rclone copy ./samples dub-samples:dub-samples --progress

echo "✅ Upload complete!"
echo ""
echo "Sample URLs are now:"
echo "  https://samples.dub.jtstack.net/{category}/{filename}"
`;

  const scriptPath = join(SAMPLES_DIR, 'upload-to-r2.sh');
  await fs.writeFile(scriptPath, script);
  await fs.chmod(scriptPath, 0o755);

  console.log('📝 Generated upload-to-r2.sh');
}

// Update the JS config with actual sample paths
async function updateSampleConfig() {
  const config = `// Auto-generated sample configuration
// Update these URLs after uploading to R2

export const SAMPLE_URLS = {
  // Kicks - 8 variations
  kick_deep: 'https://samples.dub.jtstack.net/kicks/psy_kick_1.wav',
  kick_punchy: 'https://samples.dub.jtstack.net/kicks/psy_kick_2.wav',
  kick_sub: 'https://samples.dub.jtstack.net/kicks/psy_kick_3.wav',
  kick_tight: 'https://samples.dub.jtstack.net/kicks/psy_kick_4.wav',
  kick_click: 'https://samples.dub.jtstack.net/kicks/psy_kick_5.wav',
  kick_round: 'https://samples.dub.jtstack.net/kicks/psy_kick_6.wav',
  kick_acid: 'https://samples.dub.jtstack.net/kicks/psy_kick_7.wav',
  kick_rolling: 'https://samples.dub.jtstack.net/kicks/psy_kick_8.wav',

  // Snares - 8 variations
  snare_909: 'https://samples.dub.jtstack.net/snares/psy_snare_1.wav',
  snare_rim: 'https://samples.dub.jtstack.net/snares/psy_snare_2.wav',
  snare_brush: 'https://samples.dub.jtstack.net/snares/psy_snare_3.wav',
  snare_gated: 'https://samples.dub.jtstack.net/snares/psy_snare_4.wav',
  snare_tight: 'https://samples.dub.jtstack.net/snares/psy_snare_5.wav',
  snare_acid: 'https://samples.dub.jtstack.net/snares/psy_snare_6.wav',
  snare_deep: 'https://samples.dub.jtstack.net/snares/psy_snare_7.wav',
  snare_rolling: 'https://samples.dub.jtstack.net/snares/psy_snare_8.wav',

  // Hihats - 6 variations (3 closed, 3 open)
  hihat_closed: 'https://samples.dub.jtstack.net/hihats/psy_hihat_closed_1.wav',
  hihat_closed2: 'https://samples.dub.jtstack.net/hihats/psy_hihat_closed_2.wav',
  hihat_closed3: 'https://samples.dub.jtstack.net/hihats/psy_hihat_closed_3.wav',
  hihat_open: 'https://samples.dub.jtstack.net/hihats/psy_hihat_open_1.wav',
  hihat_open2: 'https://samples.dub.jtstack.net/hihats/psy_hihat_open_2.wav',
  hihat_open3: 'https://samples.dub.jtstack.net/hihats/psy_hihat_open_3.wav',
  hihat_shaker: 'https://samples.dub.jtstack.net/percussion/psy_perc_1.wav',

  // Bass - 6 variations
  bass_sub: 'https://samples.dub.jtstack.net/bass/psy_bass_1.wav',
  bass_reese: 'https://samples.dub.jtstack.net/bass/psy_bass_2.wav',
  bass_acid: 'https://samples.dub.jtstack.net/bass/psy_bass_3.wav',
  bass_rolling: 'https://samples.dub.jtstack.net/bass/psy_bass_4.wav',
  bass_deep: 'https://samples.dub.jtstack.net/bass/psy_bass_5.wav',
  bass_tight: 'https://samples.dub.jtstack.net/bass/psy_bass_6.wav',

  // Textures
  texture_ethnic: 'https://samples.dub.jtstack.net/percussion/psy_perc_2.wav',
  texture_industrial: 'https://samples.dub.jtstack.net/percussion/psy_perc_3.wav',
  texture_wind: 'https://samples.dub.jtstack.net/textures/wind_ambience.wav',
  texture_vinyl: 'https://samples.dub.jtstack.net/textures/vinyl_crackle.wav',
  texture_tape: 'https://samples.dub.jtstack.net/textures/tape_hiss.wav',

  // FX
  fx_riser: 'https://samples.dub.jtstack.net/fx/riser_1.wav',
  fx_riser2: 'https://samples.dub.jtstack.net/fx/riser_2.wav',
  fx_riser3: 'https://samples.dub.jtstack.net/fx/riser_3.wav',
  fx_riser4: 'https://samples.dub.jtstack.net/fx/riser_4.wav',
  fx_impact: 'https://samples.dub.jtstack.net/fx/impact_1.wav',
  fx_impact2: 'https://samples.dub.jtstack.net/fx/impact_2.wav',
  fx_impact3: 'https://samples.dub.jtstack.net/fx/impact_3.wav',
  fx_impact4: 'https://samples.dub.jtstack.net/fx/impact_4.wav',
};

// Sample categories for round-robin selection
export const SAMPLE_CATEGORIES = {
  kicks: ['kick_deep', 'kick_punchy', 'kick_sub', 'kick_tight', 'kick_click', 'kick_round', 'kick_acid', 'kick_rolling'],
  snares: ['snare_909', 'snare_rim', 'snare_brush', 'snare_gated', 'snare_tight', 'snare_acid', 'snare_deep', 'snare_rolling'],
  hihats: ['hihat_closed', 'hihat_closed2', 'hihat_closed3', 'hihat_open', 'hihat_open2', 'hihat_open3'],
  bass: ['bass_sub', 'bass_reese', 'bass_acid', 'bass_rolling', 'bass_deep', 'bass_tight'],
};
`;

  const configPath = join(__dirname, '../src/lib/audio/sample-config.js');
  await fs.writeFile(configPath, config);

  console.log('⚙️  Generated sample-config.js');
}

// Main
async function main() {
  console.log('🎛️  Psy-Trance Sample Generator\n');

  // Create directories
  for (const cat of categories) {
    const dir = join(SAMPLES_DIR, cat);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
  }

  // Generate samples
  await generateProceduralSamples();

  // Generate manifest
  await generateManifest();

  // Generate upload script
  await generateUploadScript();

  // Update config
  await updateSampleConfig();

  console.log('\n' + '='.repeat(50));
  console.log('Next Steps:');
  console.log('='.repeat(50));
  console.log('1. Review samples in: ./samples/');
  console.log('2. Replace with real samples if desired');
  console.log('3. Upload to R2: cd samples && ./upload-to-r2.sh');
  console.log('4. Update src/lib/audio/sample-config.js with actual URLs');
  console.log('5. Import sample-config.js in samples.js');
  console.log('');
  console.log('📦 Total samples generated: 48');
  console.log('   - 8 kicks');
  console.log('   - 8 snares');
  console.log('   - 6 hihats');
  console.log('   - 6 percussion');
  console.log('   - 6 bass hits');
  console.log('   - 8 FX (4 risers + 4 impacts)');
  console.log('   - 3 textures (vinyl, tape, wind)');
  console.log('');
}

main().catch(console.error);
