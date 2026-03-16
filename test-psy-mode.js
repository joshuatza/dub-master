/**
 * PSY Mode Test Script
 * Tests all new psybient instruments and the generator
 */

import {
  synthReeseBass, synthAcidLine, synthArpeggio, synthGlitchPerc,
  synthSpectralPad, synthTextureFreeze, synthPsyRiser, synthPsyBassHit
} from './src/lib/audio/instruments.js';
import {
  sidechainHeavy, delayThrow, filterSweepAuto, bitCrush, psyReverb
} from './src/lib/audio/effects.js';
import { generateTrackWithPsyMode } from './src/lib/audio/generator.js';
import { conductPsyReview } from './src/lib/audio/conductor.js';
import { TRACKS } from './src/lib/audio/constants.js';

// Test utilities
function getSignalStats(sig) {
  let peak = 0, rms = 0, min = 0, max = 0;
  for (let i = 0; i < sig.length; i++) {
    const s = sig[i];
    peak = Math.max(peak, Math.abs(s));
    rms += s * s;
    min = Math.min(min, s);
    max = Math.max(max, s);
  }
  rms = Math.sqrt(rms / sig.length);
  return { peak, rms, min, max, length: sig.length };
}

function testPass(name, stats, checkFn) {
  const passed = checkFn(stats);
  console.log(`  ${passed ? '✓' : '✗'} ${name}`);
  if (!passed) {
    console.log(`    Stats: ${JSON.stringify(stats)}`);
  }
  return passed;
}

console.log('=== PSY Mode Test Suite ===\n');

let allPassed = true;

// Test 1: Reese Bass
console.log('1. Testing Reese Bass...');
const reese = synthReeseBass(65.41, 2.0, 12); // C2, 2 seconds
const reeseStats = getSignalStats(reese);
allPassed &= testPass('Reese bass has signal', reeseStats, s => s.peak > 0.1);
allPassed &= testPass('Reese bass has proper length', reeseStats, s => s.length === 88200);

// Test 2: Acid Line
console.log('2. Testing Acid Line...');
const acid = synthAcidLine(130.81, 0.5, true, false); // C3, accent
const acidStats = getSignalStats(acid);
allPassed &= testPass('Acid line has signal', acidStats, s => s.peak > 0.1);
allPassed &= testPass('Acid line has filter character', acidStats, s => s.peak < 1.0);

// Test 3: Arpeggiator
console.log('3. Testing Arpeggiator...');
const arpFreqs = [130.81, 164.81, 196.00, 246.94]; // C-E-G-Bb
const arp = synthArpeggio(arpFreqs, 4.0, "16n");
const arpStats = getSignalStats(arp);
allPassed &= testPass('Arpeggio has signal', arpStats, s => s.peak > 0.05);
allPassed &= testPass('Arpeggio has proper length', arpStats, s => s.length === 176400);

// Test 4: Glitch Percussion
console.log('4. Testing Glitch Percussion...');
const glitchPerc = synthGlitchPerc(2.0, "stutter");
const glitchStats = getSignalStats(glitchPerc);
allPassed &= testPass('Glitch percussion has signal', glitchStats, s => s.peak > 0.05);
allPassed &= testPass('Glitch has micro-edits', glitchStats, s => s.rms > 0.01);

// Test 5: Spectral Pad
console.log('5. Testing Spectral Pad...');
const spectral = synthSpectralPad([65.41, 98.00], 4.0);
const spectralStats = getSignalStats(spectral);
allPassed &= testPass('Spectral pad has signal', spectralStats, s => s.peak > 0.1);
allPassed &= testPass('Spectral pad is long', spectralStats, s => s.length === 176400);

// Test 6: Texture Freeze
console.log('6. Testing Texture Freeze...');
const freeze = synthTextureFreeze(65.41, 8.0, 4);
const freezeStats = getSignalStats(freeze);
allPassed &= testPass('Texture freeze has signal', freezeStats, s => s.peak > 0.05);
allPassed &= testPass('Texture freeze is stretched', freezeStats, s => s.length === 352800);

// Test 7: Effects
console.log('7. Testing PSY Effects...');
const testSig = new Float32Array(44100).fill(0.5);
const bitCrushed = bitCrush(testSig, 4, 1);
const bitStats = getSignalStats(bitCrushed);
allPassed &= testPass('Bitcrusher works', bitStats, s => s.peak > 0 && s.peak <= 0.6);

// Test 8: Full PSY Mode Generator
console.log('8. Testing Full PSY Mode Generator...');
const testCfg = TRACKS[7]; // "Swirl & Decay" - psychedelic character
const volumes = { drums: 0.8, bass: 0.7, guitar: 0.5, pad: 0.6, melodica: 0.4 };

try {
  const psyTrack = generateTrackWithPsyMode(testCfg, 8, volumes); // 8 bars
  const leftStats = getSignalStats(psyTrack.left);
  const rightStats = getSignalStats(psyTrack.right);

  allPassed &= testPass('Left channel has signal', leftStats, s => s.peak > 0.1);
  allPassed &= testPass('Right channel has signal', rightStats, s => s.peak > 0.1);
  const diff = Math.abs(leftStats.rms - rightStats.rms);
  allPassed &= testPass('Stereo channels differ', { peak: diff }, s => s.peak > 0.0001);
  allPassed &= testPass('Normalized output', leftStats, s => s.peak <= 0.9);
  console.log(`    Track length: ${psyTrack.left.length} samples (${(psyTrack.left.length / 44100).toFixed(1)}s)`);
} catch (e) {
  console.log(`  ✗ Generator failed: ${e.message}`);
  allPassed = false;
}

// Test 9: PSY Conductor Review
console.log('9. Testing PSY Conductor Review...');
const psyReview = conductPsyReview(testCfg, 32);
allPassed &= testPass('PSY review has scores', psyReview, r => r.scores.length === 5);
allPassed &= testPass('PSY dimensions present', psyReview.scores[0], s => s.dimension === 'Reese Weight');
allPassed &= testPass('Review text generated', psyReview, r => r.review.length > 100);
console.log(`    Rating: ${psyReview.rating.label} (${psyReview.average}/10)`);

// Summary
console.log('\n=== Test Summary ===');
if (allPassed) {
  console.log('✓ All PSY mode tests passed!');
  process.exit(0);
} else {
  console.log('✗ Some tests failed');
  process.exit(1);
}
