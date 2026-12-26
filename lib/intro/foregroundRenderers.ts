import type { ForegroundLayerTransform, IntroPlateId } from './plateChoreography';

export interface ForegroundDrawContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  voiceEnergy: number;
  transform: ForegroundLayerTransform;
}

const INK = '#151A22';

function drawGlossyBead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  baseColor: string,
  darkColor: string
) {
  ctx.save();
  // Soft drop shadow
  ctx.beginPath();
  ctx.arc(x + r * 0.22, y + r * 0.3, r * 0.96, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(21, 26, 34, 0.2)';
  ctx.fill();

  const grad = ctx.createRadialGradient(
    x - r * 0.32,
    y - r * 0.35,
    r * 0.1,
    x,
    y,
    r
  );
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(0.28, baseColor);
  grad.addColorStop(1, darkColor);

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(21, 26, 34, 0.45)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Crisp studio specular glint
  ctx.beginPath();
  ctx.ellipse(x - r * 0.3, y - r * 0.32, r * 0.24, r * 0.14, -0.6, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fill();
  ctx.restore();
}

function drawCrystalDewdrop(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number
) {
  ctx.save();
  // Cast shadow beneath dewdrop
  ctx.beginPath();
  ctx.ellipse(x + r * 0.18, y + r * 0.36, r * 0.95, r * 0.72, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(14, 52, 42, 0.22)';
  ctx.fill();

  const grad = ctx.createRadialGradient(
    x - r * 0.3,
    y - r * 0.3,
    r * 0.08,
    x,
    y,
    r
  );
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
  grad.addColorStop(0.45, 'rgba(210, 248, 245, 0.48)');
  grad.addColorStop(0.82, 'rgba(72, 186, 172, 0.42)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.78)');

  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.84, -0.18, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(21, 68, 62, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Specular window catchlight
  ctx.beginPath();
  ctx.ellipse(x - r * 0.34, y - r * 0.28, r * 0.28, r * 0.14, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.fill();

  // Bottom internal refraction crescent
  ctx.beginPath();
  ctx.arc(x + r * 0.18, y + r * 0.2, r * 0.22, 0.2, Math.PI * 0.9);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws a single glazed 3D beveled ceramic tessera tile floating in Z+1.
 */
function drawGlazedMicroTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number,
  baseColor: string,
  edgeColor: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const half = size / 2;
  const depth = Math.max(4, size * 0.24);
  const r = Math.max(3, size * 0.14);

  // Soft realistic cast shadow on paper
  ctx.save();
  ctx.fillStyle = 'rgba(21, 26, 34, 0.16)';
  ctx.beginPath();
  ctx.roundRect(-half + depth * 1.15, -half + depth * 1.35, size, size, r);
  ctx.fill();
  ctx.restore();

  // Thick 3D ceramic side bevel
  ctx.fillStyle = edgeColor;
  ctx.beginPath();
  ctx.roundRect(-half + depth * 0.45, -half + depth * 0.5, size, size, r);
  ctx.fill();

  // Top glazed ceramic face
  const grad = ctx.createLinearGradient(-half, -half, half, half);
  grad.addColorStop(0, '#FFFFFF');
  grad.addColorStop(0.18, baseColor);
  grad.addColorStop(0.85, baseColor);
  grad.addColorStop(1, edgeColor);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(-half, -half, size, size, r);
  ctx.fill();

  // Soft glossy highlight corner
  ctx.beginPath();
  ctx.ellipse(-half * 0.34, -half * 0.34, size * 0.22, size * 0.11, -0.75, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
  ctx.fill();

  ctx.restore();
}

function drawInkSprig(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  length: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.65;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(21, 26, 34, 0.1)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(length * 0.46, -length * 0.15, length, 0);
  ctx.stroke();

  const pairs = 6;
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 0.55);
    const px = length * t;
    const py = -Math.sin(t * Math.PI) * length * 0.08;
    const leafLen = (1 - t * 0.42) * length * 0.23;

    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(
        px + leafLen * 0.45,
        py + dir * leafLen * 0.58,
        px + leafLen * 0.94,
        py + dir * leafLen * 0.22
      );
      ctx.quadraticCurveTo(
        px + leafLen * 0.36,
        py + dir * leafLen * 0.12,
        px,
        py
      );
      ctx.fillStyle = '#FAF7F0';
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * FOREGROUND 01 — Delicate Ink Botanical Sprigs & Drifting Glazed 3D Micro-Tiles (Act 01–02)
 * Harmonizes seamlessly with the photorealistic ceramic mosaic background without clashing cards.
 */
function drawMosaicForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const s = Math.min(width / 1440, height / 900);
  const sway = Math.sin(time * 1.05) * 0.03;

  // Delicate pen-and-ink sprig arching lightly across lower-left edge of typography
  drawInkSprig(
    ctx,
    width * 0.24 - partPx + parX,
    height * 0.67 + offY + parY,
    -0.52 + sway,
    138 * s
  );

  // Delicate pen-and-ink sprig arching lightly near upper-right edge of typography
  drawInkSprig(
    ctx,
    width * 0.76 + partPx + parX,
    height * 0.31 - offY * 0.5 + parY,
    2.58 - sway,
    132 * s
  );

  // Handful of floating individual glazed 3D porcelain tesserae drifting off the mosaic frame
  drawGlazedMicroTile(
    ctx,
    width * 0.27 - partPx + parX,
    height * 0.32 + offY * 0.4 + parY + Math.sin(time * 1.1) * 4,
    28 * s,
    0.58 + Math.sin(time * 0.5) * 0.04,
    '#20B7C4',
    '#107680'
  );
  drawGlazedMicroTile(
    ctx,
    width * 0.72 + partPx + parX,
    height * 0.63 + offY * 0.6 + parY + Math.cos(time * 0.95) * 4,
    26 * s,
    -0.46 + Math.cos(time * 0.6) * 0.04,
    '#F59E0B',
    '#B46807'
  );
  drawGlazedMicroTile(
    ctx,
    width * 0.31 - partPx + parX,
    height * 0.74 + offY + parY + Math.sin(time * 0.8 + 1) * 4,
    22 * s,
    -0.68,
    '#E84A32',
    '#A42A18'
  );
  drawGlossyBead(
    ctx,
    width * 0.69 + partPx + parX,
    height * 0.34 + parY + Math.sin(time * 1.2) * 3,
    9 * s,
    '#1D5BC6',
    '#0E2D6D'
  );
}

/**
 * Hand-drawn Ligne Claire botanical flower helpers for Act 03 ("字在花丛后面")
 */
function drawPoppy(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  fill: string,
  accent: string,
  rot: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.shadowColor = 'rgba(21, 26, 34, 0.16)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  const petals = 5;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);

    const pGrad = ctx.createRadialGradient(0, -r * 0.35, r * 0.1, 0, -r * 0.65, r * 0.95);
    pGrad.addColorStop(0, accent);
    pGrad.addColorStop(1, fill);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r * 0.65, -r * 0.45, -r * 0.72, -r * 1.18, 0, -r * 1.08);
    ctx.bezierCurveTo(r * 0.72, -r * 1.18, r * 0.65, -r * 0.45, 0, 0);
    ctx.fillStyle = pGrad;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    // Fine hand-drawn ink hatching lines inside petal
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.24);
    ctx.lineTo(0, -r * 0.72);
    ctx.moveTo(-r * 0.14, -r * 0.28);
    ctx.lineTo(-r * 0.28, -r * 0.64);
    ctx.moveTo(r * 0.14, -r * 0.28);
    ctx.lineTo(r * 0.28, -r * 0.64);
    ctx.strokeStyle = 'rgba(21, 26, 34, 0.45)';
    ctx.lineWidth = 1.05;
    ctx.stroke();
    ctx.restore();
  }

  ctx.shadowColor = 'transparent';

  // Center stamen disc
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#F7C948';
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.stroke();

  for (let s = 0; s < 10; s++) {
    const a = (s / 10) * Math.PI * 2;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.15, Math.sin(a) * r * 0.15, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBellflower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  angle: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.shadowColor = 'rgba(21, 26, 34, 0.16)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-size * 0.55, size * 0.25, -size * 0.72, size * 0.85, -size * 0.62, size * 1.12);
  ctx.lineTo(-size * 0.22, size * 0.92);
  ctx.lineTo(0, size * 1.18);
  ctx.lineTo(size * 0.22, size * 0.92);
  ctx.lineTo(size * 0.62, size * 1.12);
  ctx.bezierCurveTo(size * 0.72, size * 0.85, size * 0.55, size * 0.25, 0, 0);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, 0, size * 1.15);
  grad.addColorStop(0, '#1D4ED8');
  grad.addColorStop(0.55, '#3B82F6');
  grad.addColorStop(1, '#7DB4FA');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Ink ribs
  ctx.beginPath();
  ctx.moveTo(0, size * 0.12);
  ctx.lineTo(0, size * 0.88);
  ctx.moveTo(-size * 0.16, size * 0.22);
  ctx.lineTo(-size * 0.34, size * 0.88);
  ctx.moveTo(size * 0.16, size * 0.22);
  ctx.lineTo(size * 0.34, size * 0.88);
  ctx.strokeStyle = 'rgba(21, 26, 34, 0.5)';
  ctx.lineWidth = 1.05;
  ctx.stroke();
  ctx.restore();
}

function drawHandDrawnLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  len: number,
  wid: number,
  angle: number,
  fill: string,
  tipFill?: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.shadowColor = 'rgba(21, 26, 34, 0.14)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  const grad = ctx.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, fill);
  grad.addColorStop(1, tipFill ?? '#7CD040');

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(len * 0.28, -wid, len * 0.78, -wid * 0.72, len, 0);
  ctx.bezierCurveTo(len * 0.78, wid * 0.72, len * 0.28, wid, 0, 0);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Central vein & side ticks
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(len * 0.9, 0);
  for (let i = 1; i <= 5; i++) {
    const vx = len * (i * 0.16);
    ctx.moveTo(vx, 0);
    ctx.lineTo(vx + wid * 0.34, -wid * 0.42);
    ctx.moveTo(vx, 0);
    ctx.lineTo(vx + wid * 0.34, wid * 0.42);
  }
  ctx.strokeStyle = 'rgba(21, 26, 34, 0.5)';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();
}

/**
 * FOREGROUND 02 — ★ "字在花丛后面" Lush Ligne Claire Wildflowers in Z+1 (Act 03)
 * Tall botanical blades, marigolds, turquoise blossoms, cobalt bellflowers, and a
 * signature vermilion poppy rise directly IN FRONT OF the lower letterforms of
 * "Look Beyond the Surface." for genuine multi-plane 3D occlusion.
 */
function drawFlowersForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, voiceEnergy, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const sway = Math.sin(time * 1.15) * 0.03 + voiceEnergy * 0.02;
  const s = Math.min(width / 1440, height / 900);

  // LEFT FOREGROUND BOTANICAL CLUSTER — rises across the lower-left of "the"
  ctx.save();
  ctx.translate(width * 0.25 - partPx + parX, height * 1.02 + offY + parY);
  drawHandDrawnLeaf(ctx, -58 * s, -20 * s, 510 * s, 26 * s, -1.44 + sway, '#1A9857', '#67C944');
  drawHandDrawnLeaf(ctx, 18 * s, -10 * s, 445 * s, 22 * s, -1.32 - sway * 0.7, '#22A861', '#8BD43F');
  drawHandDrawnLeaf(ctx, -110 * s, -20 * s, 390 * s, 24 * s, -1.64 + sway, '#15864F', '#56BC4C');

  // Golden marigold rising directly over the lower-left baseline of "the"
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(42 * s, 0);
  ctx.quadraticCurveTo(36 * s, -230 * s, 118 * s, -395 * s);
  ctx.stroke();
  drawPoppy(ctx, 118 * s, -395 * s, 44 * s, '#F28E0B', '#FCD34D', 0.2 + sway);

  // Arching cobalt bellflower grazing left of "Look"
  ctx.beginPath();
  ctx.moveTo(-25 * s, 0);
  ctx.quadraticCurveTo(-50 * s, -310 * s, 12 * s, -485 * s);
  ctx.stroke();
  drawBellflower(ctx, 12 * s, -485 * s, 42 * s, 0.34 + sway);
  drawGlossyBead(ctx, 56 * s, -518 * s, 8.5 * s, '#E64B35', '#991B1B');
  ctx.restore();

  // CENTER-BOTTOM FOREGROUND BLOOMS — weaving gracefully across the bottom strokes of "Surface"
  ctx.save();
  ctx.translate(width * 0.5 + parX * 1.15, height * 1.02 + offY * 1.1 + parY);
  // Slender emerald leaf tips rising gently across "S" and "rfa"
  drawHandDrawnLeaf(ctx, -172 * s, 0, 395 * s, 21 * s, -1.42 + sway, '#1FA660', '#7AD142');
  drawHandDrawnLeaf(ctx, 155 * s, 0, 405 * s, 22 * s, -1.72 - sway, '#25AA5C', '#8ED344');
  drawHandDrawnLeaf(ctx, -8 * s, 10 * s, 382 * s, 19 * s, -1.56 + sway * 0.8, '#1B9A58', '#68CA48');

  // Turquoise wildflower crossing the lower curve of "f / a"
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(52 * s, 0);
  ctx.quadraticCurveTo(42 * s, -210 * s, 72 * s, -372 * s);
  ctx.stroke();
  drawPoppy(ctx, 72 * s, -372 * s, 38 * s, '#0EA5B7', '#5CE5EC', -0.25 + sway);

  // Warm marigold blossom tucked gently in front of bottom of "Su"
  ctx.beginPath();
  ctx.moveTo(-105 * s, 0);
  ctx.quadraticCurveTo(-118 * s, -185 * s, -84 * s, -346 * s);
  ctx.stroke();
  drawPoppy(ctx, -84 * s, -346 * s, 40 * s, '#F59E0B', '#FDE047', 0.42 - sway);

  drawBellflower(ctx, 146 * s, -382 * s, 36 * s, -0.34 + sway);
  drawGlossyBead(ctx, -16 * s, -260 * s, 10 * s, '#1B56B8', '#0F2B66');
  ctx.restore();

  // RIGHT FOREGROUND BOTANICAL CLUSTER — vermilion poppy overlapping "ce." & overhanging bellflower
  ctx.save();
  ctx.translate(width * 0.74 + partPx + parX, height * 1.02 + offY + parY);
  drawHandDrawnLeaf(ctx, 42 * s, -15 * s, 470 * s, 26 * s, -1.66 - sway, '#1A9857', '#68CA48');
  drawHandDrawnLeaf(ctx, -28 * s, -10 * s, 415 * s, 23 * s, -1.78 + sway, '#23A861', '#8ED344');

  // Signature large vermilion red poppy overlapping the right end ("ce.")
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(24 * s, 0);
  ctx.quadraticCurveTo(42 * s, -225 * s, -22 * s, -418 * s);
  ctx.stroke();
  drawPoppy(ctx, -22 * s, -418 * s, 58 * s, '#DC3522', '#F96B4B', -0.24 - sway);

  // Arching cobalt bellflower hanging right past the "d" of "Beyond"
  ctx.beginPath();
  ctx.moveTo(86 * s, -175 * s);
  ctx.quadraticCurveTo(46 * s, -545 * s, -52 * s, -578 * s);
  ctx.stroke();
  drawBellflower(ctx, -52 * s, -578 * s, 40 * s, 0.25 + sway);
  drawGlossyBead(ctx, -64 * s, -352 * s, 8.5 * s, '#20B7C4', '#0F5E66');
  ctx.restore();
}

/**
 * Recursive fractal fern frond drawn in crisp Ligne Claire ink + watercolor emerald/chartreuse.
 */
function drawFractalFernFrond(
  ctx: CanvasRenderingContext2D,
  startX: number,
  startY: number,
  length: number,
  baseAngle: number,
  curvature: number,
  flip: number
) {
  ctx.save();
  ctx.translate(startX, startY);
  ctx.shadowColor = 'rgba(18, 42, 28, 0.14)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;

  const steps = 16;
  let cx = 0;
  let cy = 0;
  let ang = baseAngle;
  const segLen = length / steps;

  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const nx = cx + Math.cos(ang) * segLen;
    const ny = cy + Math.sin(ang) * segLen;

    const pinnaLen = Math.sin(Math.pow(t, 0.65) * Math.PI * 0.92) * length * 0.22 + 8;
    const pinnaWid = pinnaLen * 0.22;

    if (i >= 1) {
      for (const side of [-1, 1]) {
        const pAng = ang + side * (1.05 - t * 0.25);
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(pAng);

        const pGrad = ctx.createLinearGradient(0, 0, pinnaLen, 0);
        pGrad.addColorStop(0, i % 2 === 0 ? '#1A9852' : '#58BD3E');
        pGrad.addColorStop(1, i % 2 === 0 ? '#69CE44' : '#A9DF48');

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(pinnaLen * 0.5, -pinnaWid, pinnaLen, 0);
        ctx.quadraticCurveTo(pinnaLen * 0.5, pinnaWid, 0, 0);
        ctx.fillStyle = pGrad;
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.35;
        ctx.stroke();
        ctx.restore();
      }
    }

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.35, (1 - t) * 4);
    ctx.lineCap = 'round';
    ctx.stroke();

    cx = nx;
    cy = ny;
    ang += curvature * flip * (0.045 + t * 0.08);
  }

  // Coiled fiddlehead spiral tip (Fibonacci curl)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  let r = segLen * 1.1;
  let a = ang;
  let px = 0;
  let py = 0;
  ctx.moveTo(0, 0);
  for (let k = 0; k < 24; k++) {
    a += 0.36 * flip;
    r *= 0.92;
    px += Math.cos(a) * r * 0.42;
    py += Math.sin(a) * r * 0.42;
    ctx.lineTo(px, py);
  }
  ctx.strokeStyle = '#22A85A';
  ctx.lineWidth = 4.2;
  ctx.stroke();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.65;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * FOREGROUND 03 — Coiled Fractal Fern Fronds & Crystal 3D Dewdrops (Act 04–06)
 */
function drawFernsForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const sway = Math.sin(time * 0.9) * 0.025;
  const s = Math.min(width / 1440, height / 900);

  // Sweeping left fractal fern frond crossing lower-left of "Patterns."
  drawFractalFernFrond(
    ctx,
    width * 0.1 - partPx + parX,
    height * 0.98 + offY + parY,
    535 * s,
    -1.08 + sway,
    0.85,
    1
  );

  // Sweeping right coiled fern gracefully touching lower-right of "Patterns."
  drawFractalFernFrond(
    ctx,
    width * 0.89 + partPx + parX,
    height * 0.96 + offY + parY,
    515 * s,
    -1.94 - sway,
    0.9,
    -1
  );

  // Foreground emerald leaf with crystal-clear 3D dewdrops near lower-right
  const dx = width * 0.74 + partPx + parX;
  const dy = height * 0.84 + offY + parY;
  drawHandDrawnLeaf(ctx, dx - 110 * s, dy + 40 * s, 250 * s, 44 * s, -0.22 + sway, '#45B84B', '#9CE04B');
  drawCrystalDewdrop(ctx, dx + 22 * s, dy + 12 * s, 21 * s);
  drawCrystalDewdrop(ctx, dx - 44 * s, dy + 22 * s, 11 * s);
}

/**
 * FOREGROUND 04 — Natural Fibonacci Spiral Petals & Ceramic Pearls (Act 07)
 */
function drawSpiralsForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const s = Math.min(width / 1440, height / 900);

  const lx = width * 0.21 - partPx + parX;
  const ly = height * 0.74 + offY + parY;
  drawPoppy(ctx, lx, ly, 58 * s, '#F59E0B', '#FDE047', time * 0.08);
  drawGlossyBead(ctx, lx + 74 * s, ly - 56 * s, 20 * s, '#FAF4E8', '#C6BAA4');

  const rx = width * 0.8 + partPx + parX;
  const ry = height * 0.72 + offY + parY;
  drawPoppy(ctx, rx, ry, 54 * s, '#E84A32', '#F97352', -time * 0.07);
  drawGlossyBead(ctx, rx - 76 * s, ry - 52 * s, 17 * s, '#FAF4E8', '#C6BAA4');
}

/**
 * Studio-lit smooth beveled glossy 3D lacquer hexagonal column (no harsh white wireframe outlines).
 */
function drawHexColumn(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  bottomY: number,
  radius: number,
  highlightColor: string,
  litColor: string,
  midColor: string,
  shadowColor: string
) {
  const ry = radius * 0.3;
  const dx = radius * 0.866;
  const colHeight = Math.max(0, bottomY - topY);

  ctx.save();
  // Soft atmospheric ambient shadow cast onto background plane
  ctx.fillStyle = 'rgba(20, 26, 36, 0.16)';
  ctx.beginPath();
  ctx.roundRect(cx - dx + 10, topY + ry * 0.65, dx * 2, colHeight, 10);
  ctx.fill();

  // Smooth multi-stop studio-lit cylindrical-bevel body across the 3 front hexagonal faces
  const bodyGrad = ctx.createLinearGradient(cx - dx, topY, cx + dx, topY);
  bodyGrad.addColorStop(0, litColor);
  bodyGrad.addColorStop(0.24, highlightColor);
  bodyGrad.addColorStop(0.42, litColor);
  bodyGrad.addColorStop(0.68, midColor);
  bodyGrad.addColorStop(1, shadowColor);

  ctx.beginPath();
  ctx.moveTo(cx - dx, topY + ry * 0.48);
  ctx.lineTo(cx - dx * 0.34, topY + ry * 1.12);
  ctx.lineTo(cx + dx * 0.36, topY + ry * 1.1);
  ctx.lineTo(cx + dx, topY + ry * 0.44);
  ctx.lineTo(cx + dx, bottomY);
  ctx.lineTo(cx - dx, bottomY);
  ctx.closePath();
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Subtle vertical specular bevel ridges between hexagonal faces
  const ridge1 = ctx.createLinearGradient(cx - dx * 0.42, topY, cx - dx * 0.24, topY);
  ridge1.addColorStop(0, 'rgba(255, 255, 255, 0)');
  ridge1.addColorStop(0.5, 'rgba(255, 255, 255, 0.34)');
  ridge1.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = ridge1;
  ctx.fillRect(cx - dx * 0.42, topY + ry * 1.02, dx * 0.18, colHeight);

  const ridge2 = ctx.createLinearGradient(cx + dx * 0.28, topY, cx + dx * 0.44, topY);
  ridge2.addColorStop(0, 'rgba(0, 0, 0, 0)');
  ridge2.addColorStop(0.5, 'rgba(0, 0, 0, 0.14)');
  ridge2.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ridge2;
  ctx.fillRect(cx + dx * 0.28, topY + ry * 1.02, dx * 0.16, colHeight);

  // Softly beveled studio-lit top hexagon cap
  const topGrad = ctx.createLinearGradient(cx - dx * 0.9, topY - ry, cx + dx * 0.9, topY + ry * 1.1);
  topGrad.addColorStop(0, '#FFFDF9');
  topGrad.addColorStop(0.26, highlightColor);
  topGrad.addColorStop(0.75, litColor);
  topGrad.addColorStop(1, midColor);

  ctx.beginPath();
  ctx.moveTo(cx - dx * 0.36, topY - ry);
  ctx.lineTo(cx + dx * 0.36, topY - ry);
  ctx.lineTo(cx + dx, topY + ry * 0.44);
  ctx.lineTo(cx + dx * 0.36, topY + ry * 1.1);
  ctx.lineTo(cx - dx * 0.34, topY + ry * 1.12);
  ctx.lineTo(cx - dx, topY + ry * 0.48);
  ctx.closePath();
  ctx.fillStyle = topGrad;
  ctx.fill();

  // Whisper-soft glossy edge reflection (NOT a harsh white wireframe)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
}

/**
 * FOREGROUND 05 — Sculpted Glossy 3D Polished Hexagonal Columns (Act 08–09)
 * Three carefully balanced studio-lit lacquer prisms rise gently in front of the
 * bottom edges of "Structure Shapes Thought." to harmonize with the background scene.
 */
function drawHexagonsForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, voiceEnergy, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const s = Math.min(width / 1440, height / 900);

  const columns = [
    // Far-left tall cobalt lacquer column
    { nx: 0.14, ny: 0.58, r: 54, wing: -1, c: ['#6EA4FF', '#2C64E5', '#1E4CC4', '#133189'] },
    // Center-left warm ochre column gently grazing the lower baseline of "Shapes"
    { nx: 0.41, ny: 0.63, r: 48, wing: 0, c: ['#FDE28A', '#F3AC29', '#DC8614', '#A65B0A'] },
    // Right-center terracotta column gently grazing the lower-right of "Thought."
    { nx: 0.67, ny: 0.61, r: 50, wing: 1, c: ['#FA9678', '#E35B3D', '#C54128', '#8F2918'] },
  ] as const;

  for (let i = 0; i < columns.length; i++) {
    const col = columns[i];
    const bob = Math.sin(time * 0.85 + i * 1.3) * 4 - voiceEnergy * 6;
    const x = col.nx * width + col.wing * partPx + parX;
    const topY = col.ny * height + offY + parY + bob;
    drawHexColumn(
      ctx,
      x,
      topY,
      height + 80,
      col.r * s,
      col.c[0],
      col.c[1],
      col.c[2],
      col.c[3]
    );
  }
}

/**
 * FOREGROUND 06 — Hand-Drawn Turquoise Ripples & Drifting Glazed Micro-Tiles (Act 10–11)
 */
function drawRipplesForeground(d: ForegroundDrawContext) {
  const { ctx, width, height, time, transform } = d;
  const partPx = (transform.partXPercent / 100) * width;
  const parX = (transform.parallaxXPercent / 100) * width;
  const parY = (transform.parallaxYPercent / 100) * height;
  const offY = (transform.offsetYPercent / 100) * height;
  const s = Math.min(width / 1440, height / 900);

  for (const side of [-1, 1]) {
    const cx = width * (side < 0 ? 0.18 : 0.82) + side * partPx + parX;
    const cy = height * 0.76 + offY + parY;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (r * 28 + ((time * 16) % 28)) * s, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(18, 148, 174, ${(0.36 - r * 0.065).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  // Individual glazed micro-tiles echoing Act 01 as ripples crystallize and clear
  drawGlazedMicroTile(
    ctx,
    width * 0.24 - partPx + parX,
    height * 0.68 + offY + parY + Math.sin(time) * 4,
    26 * s,
    -0.38,
    '#14B8C4',
    '#0C7A85'
  );
  drawGlazedMicroTile(
    ctx,
    width * 0.76 + partPx + parX,
    height * 0.34 - offY * 0.5 + parY + Math.cos(time) * 4,
    24 * s,
    0.42,
    '#F59E0B',
    '#B46807'
  );
  drawInkSprig(
    ctx,
    width * 0.27 - partPx + parX,
    height * 0.34 + parY,
    0.45,
    115 * s
  );
}

const FOREGROUND_PAINTERS: Record<IntroPlateId, (d: ForegroundDrawContext) => void> = {
  mosaic: drawMosaicForeground,
  flowers: drawFlowersForeground,
  ferns: drawFernsForeground,
  spirals: drawSpiralsForeground,
  hexagons: drawHexagonsForeground,
  ripples: drawRipplesForeground,
};

export function drawForegroundWorld(d: ForegroundDrawContext): void {
  if (!d.transform.visible || d.transform.opacity <= 0.005) return;
  const painter = FOREGROUND_PAINTERS[d.transform.id];
  if (!painter) return;

  d.ctx.save();
  d.ctx.globalAlpha = d.transform.opacity;
  painter(d);
  d.ctx.restore();
}
