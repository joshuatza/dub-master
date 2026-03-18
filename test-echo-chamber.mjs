// Test script for echo_chamber preset
import { generateTrackWithPreset } from './src/lib/audio/generator-old.js';

const volumes = {
  drums: 0.8,
  bass: 0.9,
  guitar: 0.7,
  pad: 0.6,
  melodica: 0.5
};

console.log('=== Echo Chamber Preset Test ===');
console.log('Volumes:', volumes);
console.log('');

try {
  console.log('Generating track with echo_chamber preset (4 bars)...');
  const track = generateTrackWithPreset('echo_chamber', 4, volumes);

  console.log('\n=== Generation Successful ===');
  console.log('Track Properties:');
  console.log('  Sample Rate:', track.sampleRate, 'Hz');
  console.log('  Left channel length:', track.left.length, 'samples');
  console.log('  Right channel length:', track.right.length, 'samples');
  console.log('  Duration:', (track.left.length / track.sampleRate).toFixed(2), 'seconds');

  // Verify channel data
  let leftPeak = 0, rightPeak = 0;
  let leftNonZero = 0, rightNonZero = 0;

  for (let i = 0; i < track.left.length; i++) {
    const l = Math.abs(track.left[i]);
    const r = Math.abs(track.right[i]);
    if (l > leftPeak) leftPeak = l;
    if (r > rightPeak) rightPeak = r;
    if (l > 0.0001) leftNonZero++;
    if (r > 0.0001) rightNonZero++;
  }

  console.log('\nAudio Analysis:');
  console.log('  Left channel peak:', leftPeak.toFixed(6));
  console.log('  Right channel peak:', rightPeak.toFixed(6));
  console.log('  Left non-zero samples:', leftNonZero);
  console.log('  Right non-zero samples:', rightNonZero);

  // Verify normalization (should be around 0.85)
  if (leftPeak > 0.8 && leftPeak <= 0.9) {
    console.log('  ✓ Normalization: Correct (peak ~0.85)');
  } else {
    console.log('  ✗ Normalization: Unexpected (peak:', leftPeak.toFixed(3) + ')');
  }

  // Check for stereo content
  let stereoDiff = 0;
  for (let i = 0; i < track.left.length; i += 100) {
    stereoDiff += Math.abs(track.left[i] - track.right[i]);
  }
  stereoDiff /= (track.left.length / 100);

  if (stereoDiff > 0.01) {
    console.log('  ✓ Stereo: Present (diff:', stereoDiff.toFixed(4) + ')');
  } else {
    console.log('  ✗ Stereo: Minimal (diff:', stereoDiff.toFixed(4) + ')');
  }

  console.log('\n=== Test Passed ===');

} catch (error) {
  console.error('\n=== Test Failed ===');
  console.error('Error:', error.message);
  console.error(error.stack);
  process.exit(1);
}
