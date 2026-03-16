// The Conductor - PSY PRO SHAMAN REGGAE RUSTA MAN
// Provides mystical reviews and ratings of tracks

import { TRACKS } from './constants.js';

const CONDUCTOR_PERSONAS = {
  name: "I-Ras T. Shaman",
  titles: [
    "Psy Pro Shaman",
    "Reggae Rusta Seer",
    "Dub Dimension Walker",
    "Frequency Mystic",
    "Bass Line Prophet"
  ],
  greetings: [
    "Bless up, seeker of vibrations...",
    "I-and-I sense the frequencies...",
    "The dub spirits whisper to I...",
    "Rastafari guidance for your journey...",
    "Enter the dimension with I, seen?"
  ]
};

// Musical analysis criteria
const ANALYSIS_DIMENSIONS = [
  { name: "Bass Weight", icon: "🔊", max: 10 },
  { name: "Dubwise Depth", icon: "🌊", max: 10 },
  { name: "Psychedelic Lift", icon: "✨", max: 10 },
  { name: "Riddim Foundation", icon: "🥁", max: 10 },
  { name: "Spiritual Resonance", icon: "🔮", max: 10 }
];

// Psybient-specific analysis dimensions (used in PSY mode)
const PSY_DIMENSIONS = [
  { name: "Reese Weight", icon: "🎛️", max: 10 },
  { name: "Glitch Complexity", icon: "⚡", max: 10 },
  { name: "Atmospheric Depth", icon: "🌫️", max: 10 },
  { name: "Acid Resonance", icon: "🎚️", max: 10 },
  { name: "Psychedelic Factor", icon: "🌀", max: 10 }
];

// Sacred ratings
const SACRED_RATINGS = {
  LEGENDARY: { score: "10/10", label: "LEGENDARY DUB", emoji: "👑", color: "#FFD700" },
  BLESSING: { score: "9/10", label: "BLESSED VIBRATION", emoji: "🙏", color: "#4ee8a6" },
  HEAVY: { score: "8/10", label: "HEAVY DUB", emoji: "💨", color: "#e8a64e" },
  NICE: { score: "7/10", label: "NICE UP", emoji: "✌️", color: "#4ea6e8" },
  IRIE: { score: "6/10", label: "IRIE", emoji: "😌", color: "#a64ee8" },
  SEEN: { score: "5/10", label: "SEEN", emoji: "👀", color: "#888" },
  MEH: { score: "4/10", label: "COULD BE HEAVIER", emoji: "🤔", color: "#666" },
  WEAK: { score: "3/10", label: "NEED MORE BASS", emoji: "📉", color: "#e84e4e" }
};

// Mystical observations by track character
const CHARACTER_INSIGHTS = {
  subaquatic: {
    vibes: ["Deep like the Mariana", "Pressure of the depths", "Submerged in bass"],
    advice: ["Let the water wash over ya", "Dive deeper, seen?", "Pressure makes the diamond"]
  },
  hazy: {
    vibes: ["Smoke in the air", "Clouds parting", "Misty mountain hop"],
    advice: ["Clear the mind", "Let the haze settle", "Vision through the smoke"]
  },
  ambient: {
    vibes: ["Floating in space", "Time stands still", "Eternal now"],
    advice: ["Let go completely", "Become the silence", "Infinity within"]
  },
  heavy: {
    vibes: ["Earth shaking", "Weight of creation", "Stone cold dub"],
    advice: ["Feel the ground", "Heavy like lead", "Solid foundation"]
  },
  bright: {
    vibes: ["Sun rising", "Light breaking through", "Golden frequencies"],
    advice: ["Shine the light", "Illumination time", "Brightness bless"]
  },
  sacred: {
    vibes: ["Temple vibrations", "Holy bass", "Prayer in the frequencies"],
    advice: ["Give thanks", "Sacred space", "Bless the dance"]
  },
  hypnotic: {
    vibes: ["Spiral inward", "Trance state", "Mesmerizing riddim"],
    advice: ["Lose yourself", "Follow the spiral", "Trance-port"]
  },
  psychedelic: {
    vibes: ["Colors merging", "Mind expanding", "Third eye open"],
    advice: ["Journey inward", "Paint with sound", "Expand the mind"]
  },
  driving: {
    vibes: ["Forward motion", "Engine running", "Speed of bass"],
    advice: ["Keep it moving", "No brakes", "Drive the riddim"]
  },
  vast: {
    vibes: ["Endless horizon", "Cosmic scale", "Infinite echo"],
    advice: ["Embrace the void", "Vastness within", "Eternal echo"]
  }
};

// Psybient-specific insights
const PSY_INSIGHTS = {
  reese: {
    high: ["Reese bass massive", "Detuned waves washing over", "Sub-bass foundation deep"],
    low: ["Needs more weight", "Detune the oscillators", "Bring the sub forward"]
  },
  acid: {
    high: ["303 screaming", "Resonant filter sweeps", "Acid lines hypnotic"],
    low: ["Where is the 303?", "Open the filter", "Add some resonance"]
  },
  glitch: {
    high: ["Micro-edits intricate", "Stutter rhythms complex", "Glitch textures rich"],
    low: ["Too clean", "Needs more stutter", "Chop the beats"]
  },
  atmosphere: {
    high: ["Spectral pads evolving", "Time-stretched beauty", "Granular clouds"],
    low: ["Space needs filling", "Longer fades", "More atmosphere"]
  }
};

// Hash function to make ratings deterministic based on track config
function hashConfig(cfg, bars, psyMode = false) {
  const str = `${cfg.name}-${cfg.key}-${cfg.mode}-${cfg.bpm}-${cfg.character}-${bars}-${psyMode}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

// Generate deterministic scores based on config
function generateScores(hash, dimensions) {
  const scores = [];
  let remaining = hash;
  for (let i = 0; i < dimensions.length; i++) {
    scores.push((remaining % 4) + 6); // 6-9 range
    remaining = Math.floor(remaining / 4);
  }
  return scores;
}

// Get overall rating
function getOverallRating(totalScore, numDimensions) {
  const avg = totalScore / numDimensions;
  if (avg >= 9) return SACRED_RATINGS.LEGENDARY;
  if (avg >= 8.5) return SACRED_RATINGS.BLESSING;
  if (avg >= 7.5) return SACRED_RATINGS.HEAVY;
  if (avg >= 6.5) return SACRED_RATINGS.NICE;
  if (avg >= 5.5) return SACRED_RATINGS.IRIE;
  if (avg >= 4.5) return SACRED_RATINGS.SEEN;
  if (avg >= 3.5) return SACRED_RATINGS.MEH;
  return SACRED_RATINGS.WEAK;
}

// Generate mystical review
function generateReview(cfg, scores, hash, psyMode = false) {
  const insights = CHARACTER_INSIGHTS[cfg.character] || CHARACTER_INSIGHTS.subaquatic;
  const title = CONDUCTOR_PERSONAS.titles[hash % CONDUCTOR_PERSONAS.titles.length];
  const greeting = CONDUCTOR_PERSONAS.greetings[hash % CONDUCTOR_PERSONAS.greetings.length];
  const vibe = insights.vibes[hash % insights.vibes.length];
  const advice = insights.advice[hash % insights.advice.length];

  // Find strongest dimension
  const maxScore = Math.max(...scores);
  const strongestIdx = scores.indexOf(maxScore);
  const dimensions = psyMode ? PSY_DIMENSIONS : ANALYSIS_DIMENSIONS;
  const strongest = dimensions[strongestIdx];

  // Find weakest dimension
  const minScore = Math.min(...scores);
  const weakestIdx = scores.indexOf(minScore);
  const weakest = dimensions[weakestIdx];

  // PSY-specific insights
  let psyParagraph = "";
  if (psyMode) {
    const psyInsight = PSY_INSIGHTS.reese[maxScore >= 8 ? 'high' : 'low'][hash % 3];
    psyParagraph = `\nIn the psybient realm, I-and-I sense **${psyInsight}**. The detuned oscillators create that classic Reese movement.`;
  }

  const paragraphs = [
    `${greeting} I am ${CONDUCTOR_PERSONAS.name}, ${title}.`,
    "",
    `This track **${cfg.name}** speaks to I-and-I. In the key of **${cfg.key} ${cfg.mode}** at **${cfg.bpm} BPM**, I feel the **${vibe.toLowerCase()}**.${psyParagraph}`,
    "",
    `The **${strongest.name}** ${strongest.icon} resonates most strongly - ${maxScore}/${strongest.max} on the sacred scale. The vibration here is **${getVibrationDescription(maxScore)}**.`,
    "",
    minScore < 7 ? `Yet the **${weakest.name}** ${weakest.icon} needs more fire - only ${minScore}/${weakest.max}. ${advice}.` : "",
    "",
    "**I-and-I verdict:**",
  ].filter(p => p !== "");

  return paragraphs.join("\n");
}

function getVibrationDescription(score) {
  if (score >= 9) return "pure transcendence";
  if (score >= 8) return "heavy like lead";
  if (score >= 7) return "irie vibrations";
  if (score >= 6) return "solid foundation";
  return "needs more dub";
}

// Main conductor review function
export function conductReview(cfg, bars, psyMode = false) {
  const hash = hashConfig(cfg, bars, psyMode);
  const dimensions = psyMode ? PSY_DIMENSIONS : ANALYSIS_DIMENSIONS;
  const scores = generateScores(hash, dimensions);
  const totalScore = scores.reduce((a, b) => a + b, 0);
  const rating = getOverallRating(totalScore, dimensions.length);
  const review = generateReview(cfg, scores, hash, psyMode);

  return {
    reviewer: CONDUCTOR_PERSONAS.name,
    title: CONDUCTOR_PERSONAS.titles[hash % CONDUCTOR_PERSONAS.titles.length],
    rating,
    review,
    scores: dimensions.map((dim, i) => ({
      dimension: dim.name,
      icon: dim.icon,
      score: scores[i],
      max: dim.max
    })),
    totalScore,
    average: (totalScore / dimensions.length).toFixed(1),
    psyMode
  };
}

// PSY-specific review function
export function conductPsyReview(cfg, bars) {
  return conductReview(cfg, bars, true);
}

// Quick impression for preview
export function getQuickImpression(cfg) {
  const hash = hashConfig(cfg, 32);
  const phrases = [
    "Ya, I feel that one...",
    "Heavy vibrations, seen?",
    "The bass speaks truth",
    "Mystical frequencies",
    "Dubwise selection",
    "I-and-I approve",
    "Proper foundation",
    "Spiritual elevation"
  ];

  const emojis = ["🔊", "🎵", "✨", "🌊", "🔮", "🙏", "💨", "🥁"];

  return {
    text: phrases[hash % phrases.length],
    emoji: emojis[hash % emojis.length],
    energy: ((hash % 5) + 5) // 5-10 energy level
  };
}

// Compare two tracks
export function compareTracks(cfg1, cfg2) {
  const review1 = conductReview(cfg1, 32);
  const review2 = conductReview(cfg2, 32);

  const winner = review1.totalScore > review2.totalScore ? cfg1.name : cfg2.name;
  const diff = Math.abs(review1.totalScore - review2.totalScore);

  return {
    track1: review1,
    track2: review2,
    winner,
    margin: diff,
    commentary: diff > 5
      ? `${winner} carries the heavier vibration by ${diff} points. Respect due.`
      : "Both tracks hold their weight. Different frequencies, same foundation."
  };
}
