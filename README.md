# Dub Master - Psy Chill Dub Generator

A fully working Svelte web UI for generating psy chill dub reggae / psybient music with Three.js audio visualizations and Rapier physics.

![Dub Master Screenshot](screenshot.png)

## Features

- **Pure Web Audio Synthesis** - No AI, no external APIs, just code
- **10 Preset Tracks** - From "Depths of Delay" to "The Delay Between Worlds"
- **Customizable Parameters** - BPM, key, mode, bass style, delay feedback, reverb size
- **Channel Mixer** - Independent volume controls for drums, bass, guitar, pad, melodica
- **3D Audio Visualizer** - Three.js visualization with Rapier physics
- **WAV Export** - Download your generated tracks

## Audio Synthesis Engine

### Instruments
- **Drums**: Kick, snare, rimshot, hi-hats (open/closed)
- **Bass**: 5 styles (sub, round, tight, drone, melodic)
- **Skank Guitar**: Reggae-style offbeat chords
- **Pad**: Ambient polyphonic synth
- **Melodica**: Dub-style lead instrument

### Effects
- **Dub Delay** - Custom feedback delay with filtering
- **Reverb** - Multi-tap chamber simulation
- **Soft Clipping** - Analog-style saturation
- **Low/High Pass Filters** - Per-instrument shaping

### Musical System
- Scale-based generation with 8 modes (Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Harmonic Minor, Locrian)
- Pattern generators for each character type (ambient, driving, hypnotic, psychedelic, etc.)
- Dub mixing dropouts for authentic style

## Visualizer Features

- **Audio-Reactive Canvas** - Real-time frequency analysis
- **Frequency Bars** - 64-band spectrum analyzer
- **Particle System** - Floating particles that respond to audio
- **Center Orb** - Pulsing orb that reacts to bass
- **Connection Lines** - Network visualization between particles

## Installation

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Build

```bash
npm run build
```

## Technical Stack

- **Framework**: SvelteKit with Svelte 5 Runes
- **Visualization**: HTML5 Canvas with audio-reactive graphics
- **Styling**: TailwindCSS
- **Audio**: Web Audio API (custom synthesis)

## Project Structure

```
dub-master/
├── src/
│   ├── lib/
│   │   ├── audio/           # Synthesis engine
│   │   │   ├── constants.js     # Tracks, scales, modes
│   │   │   ├── synthesis.js     # Oscillators, envelopes
│   │   │   ├── filters.js       # LP, HP, soft clip
│   │   │   ├── effects.js       # Delay, reverb
│   │   │   ├── instruments.js   # Drum & melodic synths
│   │   │   ├── patterns.js      # Pattern generators
│   │   │   ├── generator.js     # Track generator
│   │   │   └── exporter.js      # WAV encoder
│   │   ├── components/      # Svelte UI components
│   │   ├── three/           # 3D visualization
│   │   └── stores/          # Svelte stores
│   └── routes/
│       └── +page.svelte     # Main page
```

## License

MIT

---

*"The delay between worlds"*
