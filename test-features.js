// Test script for Radio and AI features
// Run this in browser console on http://localhost:5173

// Test 1: Procedural Generation
console.log('=== Test 1: Procedural Generation ===');
import('./src/lib/audio/procedural.js').then(m => {
  const config = m.generateRandomTrackConfig();
  console.log('✓ Generated track config:', config.name);
  console.log('  Key:', config.key, config.mode);
  console.log('  BPM:', config.bpm);
  console.log('  Character:', config.character);
});

// Test 2: Prompt Parser
console.log('=== Test 2: Prompt Parser ===');
import('./src/lib/audio/promptParser.js').then(m => {
  const parsed = m.parsePrompt('Deep underwater dub with bubbling delays', false);
  console.log('✓ Parsed prompt:', parsed);

  const psyParsed = m.parsePrompt('Cosmic psybient floating through nebulas', true);
  console.log('✓ Parsed psy prompt:', psyParsed);
});

// Test 3: Track Generation
console.log('=== Test 3: Track Generation ===');
Promise.all([
  import('./src/lib/audio/generator.js'),
  import('./src/lib/audio/procedural.js')
]).then(([gen, proc]) => {
  const config = proc.generateRandomTrackConfig();
  const volumes = { drums: 0.7, bass: 1.0, guitar: 0.65, pad: 0.8, melodica: 0.5 };

  console.time('generateTrack');
  const audio = gen.generateTrack(config, 16, volumes, false);
  console.timeEnd('generateTrack');

  console.log('✓ Generated audio:', {
    left: audio.left.length,
    right: audio.right.length,
    duration: audio.left.length / 44100
  });
});

// Test 4: RadioEngine (without playing)
console.log('=== Test 4: RadioEngine ===');
import('./src/lib/audio/radio.js').then(m => {
  console.log('✓ RadioEngine class available:', typeof m.RadioEngine);
  console.log('✓ generateRadioStream available:', typeof m.generateRadioStream);
});

// Test 5: Synthetic Service
console.log('=== Test 5: Synthetic Service ===');
import('./src/lib/services/synthetic.js').then(m => {
  console.log('✓ generateSongDescription available:', typeof m.generateSongDescription);
  console.log('✓ isApiKeyConfigured:', m.isApiKeyConfigured());
  console.log('✓ PROMPT_TEMPLATES:', Object.keys(m.PROMPT_TEMPLATES));
});

console.log('\n=== All tests initiated ===');
console.log('Check console for results');
