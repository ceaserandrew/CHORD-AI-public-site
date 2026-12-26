import { type ResonantChordState } from './chordPhysics';
import { clamp, lerp } from './scrollMath';

export interface SceneRenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  progress: number;
  actOffset: number;
  weight: number;
  pointerX: number;
  pointerY: number;
  pointerActive: boolean;
  voiceEnergy: number;
  stutterDesaturate: number;
  particleScale: number;
  reducedMotion: boolean;
  chords: ResonantChordState[];
}

function hash01(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * Light sunlit floating confetti / ceramic specular motes (Act 01–02)
 */
function drawMosaicAmbient(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  ctx.globalAlpha = weight * 0.72;

  const colors = ['#E64B35', '#F2A922', '#1B56B8', '#18B5B8', '#259C5A'];
  const count = Math.round(28 * particleScale);
  for (let i = 0; i < count; i++) {
    const x = hash01(i * 3.17) * width + Math.sin(time * 0.6 + i) * 14;
    const y = hash01(i * 5.71 + 9) * height + Math.cos(time * 0.55 + i * 1.4) * 14;
    const dist = Math.hypot(x - pointerX, y - pointerY);
    const boost = Math.exp(-dist / 220);
    const size = 2.4 + boost * 3.2 + voiceEnergy * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = weight * (0.2 + boost * 0.45);
    ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
  }
  ctx.restore();
}

/**
 * Delicate drifting sunlit pollen motes across the flower & fern canopy (Act 03–06)
 */
function drawBotanicalPollen(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  const colors = ['#F59E0B', '#22A861', '#14B8C4', '#E64B35'];
  const count = Math.round(36 * particleScale);
  for (let i = 0; i < count; i++) {
    const bx = hash01(i * 4.31) * width;
    const by = hash01(i * 6.91 + 3) * height;
    const x = (bx + time * (8 + (i % 4) * 3) + Math.sin(time + i) * 12) % width;
    const y = by + Math.sin(time * 0.7 + i * 1.7) * 18;
    const dist = Math.hypot(x - pointerX, y - pointerY);
    const glow = Math.exp(-dist / 200);
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = weight * (0.22 + glow * 0.5);
    ctx.beginPath();
    ctx.arc(x, y, 1.8 + glow * 2.2 + voiceEnergy * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Subtle sunlit spiral & geometric pollen drift (Act 07–09)
 */
function drawNaturalGeometryAmbient(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  const cx = width * 0.5;
  const cy = height * 0.5;
  const maxR = Math.min(width, height) * 0.45;
  const count = Math.round(30 * particleScale);

  for (let i = 0; i < count; i++) {
    const a = i * 2.39996 + time * 0.08;
    const r = lerp(maxR * 0.55, maxR * 1.05, hash01(i * 2.7));
    const x = cx + Math.cos(a) * r * 1.15;
    const y = cy + Math.sin(a) * r * 0.85;
    const dist = Math.hypot(x - pointerX, y - pointerY);
    const boost = Math.exp(-dist / 220);

    ctx.fillStyle = i % 2 === 0 ? '#F2A922' : '#18B5B8';
    ctx.globalAlpha = weight * (0.18 + boost * 0.45);
    ctx.beginPath();
    ctx.arc(x, y, 1.8 + boost * 2.4 + voiceEnergy * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Expanding sunlit turquoise water ripple rings around pointer & edges (Act 10–11)
 */
function drawWaterRipplesAmbient(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const ox = lerp(width * 0.5, pointerX, 0.35);
  const oy = lerp(height * 0.5, pointerY, 0.35);
  const maxR = Math.min(width, height) * 0.44;

  for (let i = 0; i < 4; i++) {
    const phase = (time * 0.24 + i * 0.25) % 1;
    const r = 40 + phase * maxR;
    const alpha = Math.sin(phase * Math.PI) * (0.28 + voiceEnergy * 0.2);
    ctx.beginPath();
    ctx.arc(ox, oy, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(20, 168, 192, ${clamp(alpha, 0, 0.6).toFixed(3)})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Calm archival paper chord line on Act 12 Editorial Portal
 */
function drawAct12Portal(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cy = height * 0.52;
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(width, cy);
  ctx.strokeStyle = 'rgba(22, 21, 19, 0.08)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  ctx.beginPath();
  const steps = 80;
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const x = t * width;
    const amp = 18 + Math.sin(time * 0.55) * 6 + voiceEnergy * 14;
    const y = cy + Math.sin(t * Math.PI * 2 + time * 0.35) * amp * Math.sin(t * Math.PI);
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(31, 58, 82, 0.24)';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();
}

const SCENE_DRAWERS = [
  drawMosaicAmbient,
  drawMosaicAmbient,
  drawBotanicalPollen,
  drawBotanicalPollen,
  drawBotanicalPollen,
  drawBotanicalPollen,
  drawNaturalGeometryAmbient,
  drawNaturalGeometryAmbient,
  drawNaturalGeometryAmbient,
  drawWaterRipplesAmbient,
  drawWaterRipplesAmbient,
  drawAct12Portal,
] as const;

export function drawActScene(actIndex: number, params: SceneRenderContext): void {
  const drawer = SCENE_DRAWERS[actIndex];
  if (drawer && params.weight > 0.005) {
    drawer(params);
  }
}
