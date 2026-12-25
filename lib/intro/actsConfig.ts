import { INTRO_ACTS_MANIFEST, type IntroActSpec } from '@/lib/navigation';

export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

export interface IntroActDetail extends IntroActSpec {
  subtitle: string;
  voiceScript: string;
  voiceStyle: string;
  bgColor: RgbTuple;
  accentColor: RgbTuple;
  /** Subtle radial scrim RGB used behind serif typography to guarantee WCAG AA contrast */
  scrimColor: RgbTuple;
  scrimOpacity: number;
  /** Chladni / harmonic frequency signature (n, m) */
  harmonicMode: readonly [number, number];
}

/**
 * Toggle to true once pre-recorded studio voice files are placed in
 * /public/audio/voice/act-01.mp3 ... act-12.mp3.
 */
export const USE_STATIC_VOICE_FILES = false;

/**
 * Optional legally licensed background audio URL (e.g. '/audio/chord-score.mp3').
 * Leave empty to keep the Intro purely voice + subtle interactive chord resonance.
 */
export const OPTIONAL_BACKGROUND_MUSIC_SRC = '';

const ACT_EXTRAS: readonly Omit<IntroActDetail, keyof IntroActSpec>[] = [
  {
    subtitle: 'Surface geometry in quiet equilibrium',
    voiceScript: 'Discover the patterns.',
    voiceStyle:
      'Calm, contemplative, intimate documentary narrator with warm low register and unhurried pacing',
    bgColor: { r: 238, g: 234, b: 224 },
    accentColor: { r: 31, g: 58, b: 82 },
    scrimColor: { r: 242, g: 238, b: 230 },
    scrimOpacity: 0.74,
    harmonicMode: [2, 3],
  },
  {
    subtitle: 'Standing waves awakening beneath the glaze',
    voiceScript: 'Listen to the hidden order.',
    voiceStyle:
      'Soft, attentive, clear philosophical voice with gentle intimacy and poised cadence',
    bgColor: { r: 232, g: 227, b: 217 },
    accentColor: { r: 35, g: 64, b: 92 },
    scrimColor: { r: 236, g: 231, b: 222 },
    scrimOpacity: 0.68,
    harmonicMode: [3, 5],
  },
  {
    subtitle: 'Orthogonal tiles yielding to golden-angle growth',
    voiceScript: 'Look beyond the surface.',
    voiceStyle:
      'Warm, wonder-filled yet understated documentary narrator, smooth lyrical flow',
    bgColor: { r: 16, g: 33, b: 27 },
    accentColor: { r: 198, g: 155, b: 89 },
    scrimColor: { r: 12, g: 25, b: 20 },
    scrimOpacity: 0.62,
    harmonicMode: [5, 8],
  },
  {
    subtitle: 'Living conduits reaching across spatial depth',
    voiceScript: 'Every system begins as a living branch.',
    voiceStyle:
      'Measured, grounded, thoughtful voice speaking with quiet clarity and natural breath',
    bgColor: { r: 11, g: 20, b: 18 },
    accentColor: { r: 90, g: 158, b: 124 },
    scrimColor: { r: 9, g: 16, b: 14 },
    scrimOpacity: 0.62,
    harmonicMode: [4, 7],
  },
  {
    subtitle: 'Phase shift from organic pigment to pure symmetry',
    voiceScript: 'Beyond interfaces. Into interactions.',
    voiceStyle:
      'Crisp, articulate, decisive documentary narrator with a deliberate pause between the two phrases',
    bgColor: { r: 16, g: 18, b: 22 },
    accentColor: { r: 198, g: 155, b: 89 },
    scrimColor: { r: 13, g: 15, b: 19 },
    scrimOpacity: 0.64,
    harmonicMode: [5, 7],
  },
  {
    subtitle: 'Folded planes rising into resonant vaults',
    voiceScript: 'Structure shapes thought.',
    voiceStyle:
      'Poised, resonant, architectural stillness in tone, slow and authoritative',
    bgColor: { r: 18, g: 20, b: 24 },
    accentColor: { r: 206, g: 168, b: 106 },
    scrimColor: { r: 14, g: 16, b: 20 },
    scrimOpacity: 0.64,
    harmonicMode: [3, 6],
  },
  {
    subtitle: 'Charting latent geodesics across domains of inquiry',
    voiceScript: 'Connect what has never been connected.',
    voiceStyle:
      'Clear, lucid, intellectually incisive voice with quiet momentum',
    bgColor: { r: 11, g: 13, b: 16 },
    accentColor: { r: 95, g: 136, b: 182 },
    scrimColor: { r: 9, g: 11, b: 14 },
    scrimOpacity: 0.66,
    harmonicMode: [6, 9],
  },
  {
    subtitle: 'Move across the chords to pluck sympathetic resonance',
    voiceScript: 'Independent minds. Interconnected missions.',
    voiceStyle:
      'Steady, resonant, inspiring yet restrained voice with clear emphasis on balance between the two statements',
    bgColor: { r: 11, g: 13, b: 16 },
    accentColor: { r: 212, g: 164, b: 89 },
    scrimColor: { r: 9, g: 11, b: 14 },
    scrimOpacity: 0.66,
    harmonicMode: [4, 9],
  },
  {
    subtitle: 'Autonomous rhythms locking into collective harmony',
    voiceScript: 'Intelligence is becoming organizational.',
    voiceStyle:
      'Warm, expansive, quietly monumental philosophical narration',
    bgColor: { r: 12, g: 14, b: 18 },
    accentColor: { r: 204, g: 162, b: 96 },
    scrimColor: { r: 10, g: 12, b: 16 },
    scrimOpacity: 0.66,
    harmonicMode: [7, 11],
  },
  {
    subtitle: 'From cosmic lattice down to organic photolithography',
    voiceScript: "Don't just use the machine. Redesign it.",
    voiceStyle:
      'Firm, resolute, deeply compelling voice at the emotional peak of the narrative, sharp clarity without shouting',
    bgColor: { r: 12, g: 15, b: 20 },
    accentColor: { r: 194, g: 149, b: 82 },
    scrimColor: { r: 10, g: 13, b: 17 },
    scrimOpacity: 0.68,
    harmonicMode: [8, 12],
  },
  {
    subtitle: 'Refracting vast complexity back into pure arcs',
    voiceScript: 'Ideas deserve to become reality.',
    voiceStyle:
      'Gentle release of tension, sincere, luminous, warm and hopeful documentary voice',
    bgColor: { r: 28, g: 30, b: 34 },
    accentColor: { r: 216, g: 185, b: 128 },
    scrimColor: { r: 24, g: 26, b: 30 },
    scrimOpacity: 0.6,
    harmonicMode: [2, 5],
  },
  {
    subtitle: 'Entering CHORD AI',
    voiceScript: 'Just dive into it.',
    voiceStyle:
      'Quiet, welcoming, serene closing invitation with a soft exhaling finish',
    bgColor: { r: 250, g: 249, b: 246 },
    accentColor: { r: 31, g: 58, b: 82 },
    scrimColor: { r: 250, g: 249, b: 246 },
    scrimOpacity: 0.3,
    harmonicMode: [1, 2],
  },
];

export const INTRO_ACTS_CONFIG: readonly IntroActDetail[] =
  INTRO_ACTS_MANIFEST.map((base, idx) => ({
    ...base,
    ...ACT_EXTRAS[idx],
  }));

export const TOTAL_INTRO_ACTS = INTRO_ACTS_CONFIG.length;
export const MAX_INTRO_PROGRESS = TOTAL_INTRO_ACTS - 1;
