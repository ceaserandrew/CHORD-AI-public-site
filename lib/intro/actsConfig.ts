import { INTRO_ACTS_MANIFEST, type IntroActSpec } from '@/lib/navigation';

export interface RgbTuple {
  r: number;
  g: number;
  b: number;
}

export interface IntroActDetail extends IntroActSpec {
  subtitle: string;
  bioTag: string;
  bioBrief: string;
  voiceScript: string;
  voiceStyle: string;
  bgColor: RgbTuple;
  accentColor: RgbTuple;
  /** Ultra-light optional scrim RGB (kept at 0 opacity on open art-book compositions) */
  scrimColor: RgbTuple;
  scrimOpacity: number;
  harmonicMode: readonly [number, number];
}

export const USE_STATIC_VOICE_FILES = false;
export const OPTIONAL_BACKGROUND_MUSIC_SRC = '';

const ACT_EXTRAS: readonly Omit<IntroActDetail, keyof IntroActSpec>[] = [
  {
    subtitle: 'Polished glazed tiles in diagonal rhythm',
    bioTag: '01 · ONTOLOGY',
    bioBrief:
      'Every complex system shares an underlying grammar. CHORD searches for the universal patterns that bridge computation, cognition, and human-agent design.',
    voiceScript: 'Discover the patterns.',
    voiceStyle:
      'Bright, warm, intimate documentary narrator with clear articulation and unhurried poise',
    bgColor: { r: 250, g: 247, b: 240 },
    accentColor: { r: 230, g: 75, b: 53 },
    scrimColor: { r: 250, g: 247, b: 240 },
    scrimOpacity: 0,
    harmonicMode: [2, 3],
  },
  {
    subtitle: 'Colliding mosaic squares revealing hand-drawn life beneath',
    bioTag: '02 · OPERATORS',
    bioBrief:
      'Beneath surface representations lies repeatable structure. We distill messy frontier problems into reusable operators that scale across domains.',
    voiceScript: 'Listen to the hidden order.',
    voiceStyle:
      'Attentive, clear, gently curious documentary voice with poised cadence',
    bgColor: { r: 249, g: 246, b: 238 },
    accentColor: { r: 27, g: 86, b: 184 },
    scrimColor: { r: 249, g: 246, b: 238 },
    scrimOpacity: 0,
    harmonicMode: [3, 5],
  },
  {
    subtitle: 'Words resting quietly behind layered wildflowers',
    bioTag: '03 · INTERACTION',
    bioBrief:
      "Intelligence isn't just a benchmark score. Real breakthroughs emerge from how humans, models, and environments actually meet and reason together.",
    voiceScript: 'Look beyond the surface.',
    voiceStyle:
      'Warm, wonder-filled yet understated documentary narrator, smooth lyrical flow',
    bgColor: { r: 252, g: 249, b: 237 },
    accentColor: { r: 230, g: 75, b: 53 },
    scrimColor: { r: 252, g: 249, b: 237 },
    scrimOpacity: 0,
    harmonicMode: [5, 8],
  },
  {
    subtitle: 'Self-similar fern fronds uncurling across sunlit planes',
    bioTag: '04 · ARCHITECTURE',
    bioBrief:
      'From silicon operators and small models to orchestration and workspaces, the same structural elegance repeats across every layer of our stack.',
    voiceScript: 'Patterns within patterns.',
    voiceStyle:
      'Lucid, joyful, grounded narrator speaking with crisp natural rhythm',
    bgColor: { r: 238, g: 250, b: 250 },
    accentColor: { r: 30, g: 158, b: 90 },
    scrimColor: { r: 238, g: 250, b: 250 },
    scrimOpacity: 0,
    harmonicMode: [4, 7],
  },
  {
    subtitle: 'Layered branches parting into natural sky channels',
    bioTag: '05 · PARALLELISM',
    bioBrief:
      'Built on flat, multi-threaded research teams—and agents that explore in parallel—independent paths grow freely until they converge on new frontiers.',
    voiceScript: 'Every branch finds its light.',
    voiceStyle:
      'Crisp, luminous, steady voice with gentle lift and clarity',
    bgColor: { r: 235, g: 249, b: 250 },
    accentColor: { r: 24, g: 168, b: 156 },
    scrimColor: { r: 235, g: 249, b: 250 },
    scrimOpacity: 0,
    harmonicMode: [5, 7],
  },
  {
    subtitle: 'Fine branching leaf veins holding crystal-clear dewdrops',
    bioTag: '06 · GSC',
    bioBrief:
      'Global Shared Context carries memory like living veins—persistent, structured, and addressable, nourishing work across sessions without flooding the prompt.',
    voiceScript: 'Follow the living veins.',
    voiceStyle:
      'Calm, observant, intimate narrator with gentle precision',
    bgColor: { r: 244, g: 250, b: 244 },
    accentColor: { r: 30, g: 158, b: 90 },
    scrimColor: { r: 244, g: 250, b: 244 },
    scrimOpacity: 0,
    harmonicMode: [3, 6],
  },
  {
    subtitle: 'Sunflower whorls, Romanesco pagodas, and coiled shells',
    bioTag: '07 · MOVE UP',
    bioBrief:
      'Great work compounds instead of resetting. Every exploration, artifact, and purpose update lifts the next cycle to a higher level of capability.',
    voiceScript: 'Spirals of growth.',
    voiceStyle:
      'Warm, expansive, quietly wondrous documentary narration',
    bgColor: { r: 251, g: 248, b: 238 },
    accentColor: { r: 242, g: 169, b: 34 },
    scrimColor: { r: 251, g: 248, b: 238 },
    scrimOpacity: 0,
    harmonicMode: [6, 9],
  },
  {
    subtitle: 'Polished hexagonal columns meeting golden honeycomb geometry',
    bioTag: '08 · THYLAS τ',
    bioBrief:
      'Thylas is our agent work system—a structured workspace where humans and coworkers share context, verify state, and turn ambiguity into durable artifacts.',
    voiceScript: 'Structure shapes thought.',
    voiceStyle:
      'Poised, clear, authoritative yet warm architectural stillness',
    bgColor: { r: 252, g: 248, b: 238 },
    accentColor: { r: 27, g: 86, b: 184 },
    scrimColor: { r: 252, g: 248, b: 238 },
    scrimOpacity: 0,
    harmonicMode: [4, 9],
  },
  {
    subtitle: 'Branching turquoise deltas carved across open land',
    bioTag: '09 · WAM ω',
    bioBrief:
      'WAM orchestrates long-horizon, open-ended tasks—navigating unfamiliar workspaces, adapting plans from real feedback, and keeping every step observable.',
    voiceScript: 'Waters carve the map.',
    voiceStyle:
      'Flowing, clear, serene documentary narrator with calm momentum',
    bgColor: { r: 248, g: 249, b: 242 },
    accentColor: { r: 24, g: 181, b: 184 },
    scrimColor: { r: 248, g: 249, b: 242 },
    scrimOpacity: 0,
    harmonicMode: [7, 11],
  },
  {
    subtitle: 'Concentric water ripples crystallizing back into glazed tiles',
    bioTag: '10 · RYM γ',
    bioBrief:
      'Rym and our compute substrate rethink cognitive efficiency from the ground up—small, specialized models and orchestrated operators built as the CUDA of AI.',
    voiceScript: 'Order in every ripple.',
    voiceStyle:
      'Crisp, resonant, uplifting voice bringing the visual cycle full circle',
    bgColor: { r: 236, g: 249, b: 249 },
    accentColor: { r: 24, g: 162, b: 184 },
    scrimColor: { r: 236, g: 249, b: 249 },
    scrimOpacity: 0,
    harmonicMode: [8, 12],
  },
  {
    subtitle: 'Layered worlds parting gently into open daylight',
    bioTag: '11 · FRONTIER',
    bioBrief:
      'Authoring original research, tackling open competitions, building products beyond individual limits—CHORD exists to turn ambitious questions into living work.',
    voiceScript: 'Ideas deserve to become reality.',
    voiceStyle:
      'Sincere, bright, hopeful documentary voice with a gentle release',
    bgColor: { r: 248, g: 250, b: 248 },
    accentColor: { r: 31, g: 58, b: 82 },
    scrimColor: { r: 248, g: 250, b: 248 },
    scrimOpacity: 0,
    harmonicMode: [2, 5],
  },
  {
    subtitle: 'Entering CHORD AI',
    bioTag: '12 · CHORD AI',
    bioBrief:
      'From compute orchestration to agent collaboration, step across the layers with us. "\'Tis not too late to seek a newer world."',
    voiceScript: 'Just dive into it.',
    voiceStyle:
      'Quiet, welcoming, serene closing invitation with a soft exhaling finish',
    bgColor: { r: 250, g: 249, b: 246 },
    accentColor: { r: 31, g: 58, b: 82 },
    scrimColor: { r: 250, g: 249, b: 246 },
    scrimOpacity: 0,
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
