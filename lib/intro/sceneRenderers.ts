import {
  AGENT_CLUSTERS,
  type ResonantChordState,
} from './chordPhysics';
import { clamp, lerp } from './scrollMath';

export interface SceneRenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  /** Continuous act progress in [0, 11] */
  progress: number;
  /** Normalized progress within the specific act [-1..1] around center */
  actOffset: number;
  /** Weight of this scene [0..1] during cross-act metamorphosis */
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

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ~137.508 deg

// Deterministic pseudo-random helper so every organic detail is stable frame-to-frame
function hash01(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/**
 * ACT 01 — Glazed Ceramic Tile Matrix
 * Tilted mineral alabaster tiles with kiln glaze variance, cobalt-ink grout,
 * breathing surface undulation, and pointer-reactive specular tilt & brass seam glow.
 */
function drawAct01Ceramic(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, actOffset } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const morphTwist = clamp(actOffset, 0, 1) * 0.16;

  ctx.translate(cx, cy);
  ctx.rotate(-0.12 + morphTwist);
  const scale = 1 + clamp(actOffset, 0, 1) * 0.14;
  ctx.scale(scale, scale * 0.9);

  const tileSize = Math.max(54, Math.min(82, Math.min(width, height) * 0.088));
  const cols = Math.ceil((width * 1.45) / tileSize) + 2;
  const rows = Math.ceil((height * 1.45) / tileSize) + 2;
  const halfCols = Math.floor(cols / 2);
  const halfRows = Math.floor(rows / 2);

  // Transform pointer into rotated grid space
  const relPx = pointerX - cx;
  const relPy = pointerY - cy;

  const seamGap = 2.2 + Math.max(0, actOffset) * 3.8 + voiceEnergy * 2.5;

  for (let row = -halfRows; row <= halfRows; row++) {
    for (let col = -halfCols; col <= halfCols; col++) {
      const id = row * 97 + col * 31;
      const kilnTone = hash01(id);
      const baseX = col * tileSize;
      const baseY = row * tileSize;

      const distToPointer = Math.hypot(baseX - relPx, baseY - relPy);
      const ripple = Math.exp(-distToPointer / 240);
      const wave =
        Math.sin(time * 0.9 + col * 0.42 + row * 0.36) * 2.2 +
        ripple * 6.5 +
        voiceEnergy * Math.sin(distToPointer * 0.03 - time * 5) * 3;

      const x = baseX - tileSize / 2 + seamGap * 0.5;
      const y = baseY - tileSize / 2 + seamGap * 0.5 + wave * 0.45;
      const size = tileSize - seamGap;

      // Subtle warm golden light emerging from beneath widening grout near cursor/transition
      if (ripple > 0.18 || actOffset > 0.25) {
        const glowAlpha = Math.min(0.45, ripple * 0.35 + Math.max(0, actOffset) * 0.25);
        ctx.strokeStyle = `rgba(198, 155, 89, ${glowAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x - 1, y - 1, size + 2, size + 2);
      }

      // Kiln-glazed alabaster tile surface
      const shade = Math.round(234 + kilnTone * 14 + ripple * 10);
      const warmG = Math.round(shade - 4);
      const warmB = Math.round(shade - 12);
      ctx.fillStyle = `rgb(${shade}, ${warmG}, ${warmB})`;
      ctx.fillRect(x, y, size, size);

      // Subtle cobalt-ink grout hairline
      ctx.strokeStyle = 'rgba(29, 39, 51, 0.24)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x, y, size, size);

      // Raking morning sunlight specular edge on top-left bevel
      ctx.beginPath();
      ctx.moveTo(x + 1, y + size - 1);
      ctx.lineTo(x + 1, y + 1);
      ctx.lineTo(x + size - 1, y + 1);
      ctx.strokeStyle = `rgba(255, 253, 248, ${(0.42 + ripple * 0.4).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * ACT 02 — Acoustic Cymatics (Chladni Standing-Wave Figures)
 * Fine mineral particles migrating onto harmonic nodal contours driven by voiceEnergy.
 */
function drawAct02Cymatics(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const radius = Math.min(width, height) * 0.42;

  const n = 3 + Math.sin(time * 0.22) * 0.35 + voiceEnergy * 0.9;
  const m = 5 + Math.cos(time * 0.19) * 0.35 + voiceEnergy * 0.7;

  // Delicate concentric acoustic reference rings
  ctx.strokeStyle = 'rgba(31, 58, 82, 0.13)';
  ctx.lineWidth = 0.85;
  for (let i = 1; i <= 5; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (radius * i) / 5 + voiceEnergy * 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Flowing Chladni harmonic curve ribbons
  const lobes = 6;
  for (let ring = 0; ring < 7; ring++) {
    const baseR = radius * (0.2 + ring * 0.125);
    ctx.beginPath();
    const steps = 140;
    for (let s = 0; s <= steps; s++) {
      const a = (s / steps) * Math.PI * 2;
      const harmonic =
        Math.cos(lobes * a + time * 0.35 * (ring % 2 === 0 ? 1 : -1)) *
        (16 + ring * 3.5 + voiceEnergy * 24);
      const r = baseR + harmonic;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle =
      ring % 2 === 0
        ? `rgba(31, 58, 82, ${(0.28 + voiceEnergy * 0.2).toFixed(3)})`
        : 'rgba(182, 138, 72, 0.26)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Resonant mineral sand particles congregating on Chladni nodal crossings
  const count = Math.round(360 * particleScale);
  for (let i = 0; i < count; i++) {
    const u = hash01(i * 1.73) * 2 - 1;
    const v = hash01(i * 3.19 + 11) * 2 - 1;
    const chladni =
      Math.cos(n * Math.PI * u) * Math.cos(m * Math.PI * v) -
      Math.cos(m * Math.PI * u) * Math.cos(n * Math.PI * v);

    // Pull particles tightly toward nodal line (chladni ~ 0)
    const pull = Math.exp(-Math.abs(chladni) * 2.4);
    const px = cx + (u * 0.92 + chladni * 0.08 * Math.sin(time + i)) * radius * 1.15;
    const py = cy + (v * 0.92 - chladni * 0.08 * Math.cos(time + i)) * radius * 1.15;

    const dPtr = Math.hypot(px - pointerX, py - pointerY);
    const scatter = dPtr < 130 ? ((130 - dPtr) / 130) * 18 : 0;
    const angle = Math.atan2(py - pointerY, px - pointerX);

    const fx = px + Math.cos(angle) * scatter;
    const fy = py + Math.sin(angle) * scatter;

    ctx.fillStyle =
      pull > 0.55
        ? `rgba(22, 27, 34, ${(0.35 + pull * 0.45).toFixed(3)})`
        : 'rgba(166, 126, 66, 0.35)';
    ctx.beginPath();
    ctx.arc(fx, fy, 1.1 + pull * 1.35 + voiceEnergy * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * ACT 03 — Botanical Morphogenesis (Haeckel Phyllotaxis & Floral Architecture)
 * Golden-angle 137.5° layered translucent petals, veins, and floating amber pollen.
 */
function drawAct03Botanical(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5 + (pointerX - width * 0.5) * 0.035;
  const cy = height * 0.5 + (pointerY - height * 0.5) * 0.035;
  const maxR = Math.min(width, height) * 0.48;
  const petalCount = Math.round(108 * particleScale);

  // Outer radiating translucent botanical petals following Vogel's phyllotaxis spiral
  for (let i = petalCount; i >= 1; i--) {
    const t = i / petalCount;
    const angle = i * GOLDEN_ANGLE + time * 0.07 + Math.sin(time * 0.4 + t * 5) * 0.03;
    const dist = Math.sqrt(t) * maxR;
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;

    const petalLen = lerp(16, 86, t) * (1 + voiceEnergy * 0.14);
    const petalWid = lerp(6, 28, t);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle);

    // Translucent layered chlorophyll-emerald & ivory-edged petal
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(
      petalLen * 0.35,
      -petalWid,
      petalLen * 0.85,
      -petalWid * 0.55,
      petalLen,
      0
    );
    ctx.bezierCurveTo(
      petalLen * 0.85,
      petalWid * 0.55,
      petalLen * 0.35,
      petalWid,
      0,
      0
    );

    const alphaFill = lerp(0.18, 0.08, t);
    ctx.fillStyle =
      i % 5 === 0
        ? `rgba(210, 172, 102, ${(alphaFill * 0.95).toFixed(3)})`
        : `rgba(64, 132, 98, ${alphaFill.toFixed(3)})`;
    ctx.fill();

    ctx.strokeStyle =
      i % 4 === 0
        ? 'rgba(235, 226, 202, 0.34)'
        : 'rgba(104, 178, 136, 0.28)';
    ctx.lineWidth = 0.85;
    ctx.stroke();

    // Central botanical midrib vein
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(petalLen * 0.86, 0);
    ctx.strokeStyle = 'rgba(220, 198, 146, 0.28)';
    ctx.lineWidth = 0.65;
    ctx.stroke();

    ctx.restore();
  }

  // Luminous golden stamen filaments at core
  const stamens = 28;
  for (let s = 0; s < stamens; s++) {
    const a = (s / stamens) * Math.PI * 2 + time * 0.12;
    const len = 32 + (s % 3) * 14 + voiceEnergy * 18;
    const ex = cx + Math.cos(a) * len;
    const ey = cy + Math.sin(a) * len;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(
      cx + Math.cos(a + 0.25) * len * 0.6,
      cy + Math.sin(a + 0.25) * len * 0.6,
      ex,
      ey
    );
    ctx.strokeStyle = 'rgba(239, 234, 216, 0.42)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.fillStyle = 'rgba(209, 166, 94, 0.85)';
    ctx.beginPath();
    ctx.arc(ex, ey, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * ACT 04 — Organic Branching (3D Vascular & Mycelial Depth Canopy)
 * Recursive branching tendrils reaching outward along Z-depth with nutrient light pulses.
 */
function drawAct04Branching(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, actOffset } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5 + (pointerX - width * 0.5) * 0.06;
  const cy = height * 0.5 + (pointerY - height * 0.5) * 0.06;
  const zoom = 1 + actOffset * 0.35;

  const drawBranch = (
    x: number,
    y: number,
    angle: number,
    len: number,
    depth: number,
    seed: number
  ) => {
    if (depth <= 0 || len < 8) return;

    const sway = Math.sin(time * 0.7 + seed * 3.1 + depth) * 0.07;
    const endX = x + Math.cos(angle + sway) * len;
    const endY = y + Math.sin(angle + sway) * len;
    const midX = (x + endX) * 0.5 + Math.cos(angle + Math.PI * 0.5) * len * 0.14 * Math.sin(seed);
    const midY = (y + endY) * 0.5 + Math.sin(angle + Math.PI * 0.5) * len * 0.14 * Math.sin(seed);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(midX, midY, endX, endY);

    const alpha = 0.14 + depth * 0.085;
    ctx.strokeStyle =
      depth >= 4
        ? `rgba(218, 206, 178, ${alpha.toFixed(3)})`
        : `rgba(96, 168, 132, ${alpha.toFixed(3)})`;
    ctx.lineWidth = Math.max(0.6, depth * 0.55);
    ctx.stroke();

    // Signal pulse travelling along branch
    const pulseT = (time * 0.45 + seed * 0.37) % 1;
    if (depth <= 3 && (pulseT < 0.25 || voiceEnergy > 0.15)) {
      const px = lerp(x, endX, pulseT);
      const py = lerp(y, endY, pulseT);
      ctx.fillStyle = `rgba(214, 172, 102, ${(0.45 + voiceEnergy * 0.45).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.8 + voiceEnergy * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const spread = 0.42 + hash01(seed * 7.3) * 0.22;
    drawBranch(endX, endY, angle - spread, len * 0.72, depth - 1, seed * 1.31 + 1);
    drawBranch(endX, endY, angle + spread, len * 0.72, depth - 1, seed * 1.77 + 2);
  };

  const trunks = 8;
  const baseLen = Math.min(width, height) * 0.135 * zoom;
  for (let i = 0; i < trunks; i++) {
    const a = (i / trunks) * Math.PI * 2 + time * 0.04;
    drawBranch(cx, cy, a, baseLen, 5, i + 1);
  }

  ctx.restore();
}

/**
 * ACT 05 — Geometric Tessellations (Girih / Penrose Star Polygons + Stutter)
 * Precision rotating star-polygons with brushed brass hairlines and pointer-lit facets.
 */
function drawAct05Tessellation(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, stutterDesaturate } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const step = Math.max(104, Math.min(148, Math.min(width, height) * 0.15));
  const cols = Math.ceil(width / step) + 2;
  const rows = Math.ceil(height / (step * 0.866)) + 2;

  for (let r = -1; r <= rows; r++) {
    for (let c = -1; c <= cols; c++) {
      const x = c * step + (r % 2 === 0 ? 0 : step * 0.5);
      const y = r * step * 0.866;

      const dist = Math.hypot(x - pointerX, y - pointerY);
      const spec = Math.exp(-dist / 260);
      const rot = time * 0.12 * ((r + c) % 2 === 0 ? 1 : -1) + spec * 0.25;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);

      // 10-pointed Girih star polygon
      const outerR = step * 0.44;
      const innerR = outerR * 0.48;
      ctx.beginPath();
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const rad = i % 2 === 0 ? outerR : innerR;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      const fillAlpha = 0.04 + spec * 0.14;
      ctx.fillStyle = `rgba(215, 220, 228, ${fillAlpha.toFixed(3)})`;
      ctx.fill();

      const brassR = Math.round(lerp(198, 224, stutterDesaturate));
      const brassG = Math.round(lerp(155, 224, stutterDesaturate));
      const brassB = Math.round(lerp(89, 224, stutterDesaturate));
      ctx.strokeStyle = `rgba(${brassR}, ${brassG}, ${brassB}, ${(0.22 + spec * 0.45).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Inner decagon core
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const px = Math.cos(a) * innerR * 0.58;
        const py = Math.sin(a) * innerR * 0.58;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(243, 241, 236, 0.14)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      ctx.restore();
    }
  }

  // Central focal compass ring
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(width, height) * 0.36, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(198, 155, 89, 0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

/**
 * ACT 06 — Abstract Architectural Vaults (Perspective Acoustic Origami Tunnel)
 * Nested rotating octagonal vaults flying past the camera as the user scrolls.
 */
function drawAct06Vaults(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, actOffset, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const vpX = width * 0.5 + (pointerX - width * 0.5) * 0.08;
  const vpY = height * 0.5 + (pointerY - height * 0.5) * 0.08;
  const maxSpan = Math.hypot(width, height) * 0.65;
  const frames = 18;
  const travel = (actOffset * 2.4 + time * 0.14) % 1;

  // Radial architectural ribs from vanishing point
  const sides = 8;
  for (let s = 0; s < sides; s++) {
    const a = (s / sides) * Math.PI * 2 + Math.PI / 8;
    ctx.beginPath();
    ctx.moveTo(vpX, vpY);
    ctx.lineTo(vpX + Math.cos(a) * maxSpan, vpY + Math.sin(a) * maxSpan);
    ctx.strokeStyle = 'rgba(198, 155, 89, 0.16)';
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Nested perspective vaulted arches
  for (let i = 0; i < frames; i++) {
    const depth = ((i + travel + 1) % frames) / frames; // 0 (far) -> 1 (near)
    const persp = depth * depth * depth;
    const rad = 22 + persp * maxSpan;
    const twist = (1 - depth) * 0.48 + Math.sin(time * 0.25) * 0.05;

    ctx.save();
    ctx.translate(vpX, vpY);
    ctx.rotate(twist);

    ctx.beginPath();
    for (let s = 0; s < sides; s++) {
      const a = (s / sides) * Math.PI * 2 + Math.PI / 8;
      const rx = Math.cos(a) * rad * (1.12 + voiceEnergy * 0.04);
      const ry = Math.sin(a) * rad * 0.86;
      if (s === 0) ctx.moveTo(rx, ry);
      else ctx.lineTo(rx, ry);
    }
    ctx.closePath();

    const alpha = Math.sin(depth * Math.PI) * 0.62;
    ctx.strokeStyle =
      i % 3 === 0
        ? `rgba(206, 168, 106, ${alpha.toFixed(3)})`
        : `rgba(220, 224, 232, ${(alpha * 0.52).toFixed(3)})`;
    ctx.lineWidth = 0.8 + persp * 1.4;
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();
}

/**
 * ACT 07 — Scientific & Knowledge Networks (Celestial Astrolabe Cartography)
 * Graduated geodesic rings, star nodes, and pointer-revealed latent citation arcs.
 */
function drawAct07Knowledge(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, particleScale } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const rMain = Math.min(width, height) * 0.4;

  // Graduated astronomical astrolabe circles
  const rings = [0.35, 0.62, 0.86, 1.08];
  for (let i = 0; i < rings.length; i++) {
    const r = rMain * rings[i];
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      i === 2 ? 'rgba(95, 136, 182, 0.28)' : 'rgba(243, 241, 236, 0.12)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
  }

  // Degree tick marks along outer astrolabe ring
  const ticks = 72;
  for (let t = 0; t < ticks; t++) {
    const a = (t / ticks) * Math.PI * 2 + time * 0.015;
    const isMajor = t % 6 === 0;
    const r0 = rMain * 0.86;
    const r1 = r0 + (isMajor ? 10 : 4);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.strokeStyle = isMajor
      ? 'rgba(198, 155, 89, 0.45)'
      : 'rgba(243, 241, 236, 0.18)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Knowledge nodes & curved geodesic connections
  const nodeCount = Math.round(44 * particleScale);
  const nodes: { x: number; y: number }[] = [];

  for (let i = 0; i < nodeCount; i++) {
    const angle = i * GOLDEN_ANGLE + time * (i % 2 === 0 ? 0.025 : -0.02);
    const rad = (0.18 + hash01(i * 4.7) * 0.92) * rMain;
    nodes.push({
      x: cx + Math.cos(angle) * rad * 1.18,
      y: cy + Math.sin(angle) * rad * 0.92,
    });
  }

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    const distPtr = Math.hypot(a.x - pointerX, a.y - pointerY);
    const focus = Math.exp(-distPtr / 220);

    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < rMain * 0.52 && (i + j) % 3 === 0) {
        ctx.beginPath();
        const midX = (a.x + b.x) * 0.5 + (cy - a.y) * 0.08;
        const midY = (a.y + b.y) * 0.5 + (a.x - cx) * 0.08;
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(midX, midY, b.x, b.y);
        ctx.strokeStyle =
          focus > 0.35
            ? `rgba(212, 164, 89, ${(0.18 + focus * 0.42).toFixed(3)})`
            : 'rgba(128, 160, 198, 0.16)';
        ctx.lineWidth = focus > 0.35 ? 1.05 : 0.7;
        ctx.stroke();
      }
    }

    ctx.fillStyle =
      focus > 0.3
        ? 'rgba(212, 164, 89, 0.95)'
        : 'rgba(243, 241, 236, 0.72)';
    ctx.beginPath();
    ctx.arc(a.x, a.y, 1.8 + focus * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * ACT 08 — Interconnected Agent Chords (Playable Physical Resonant Strings!)
 * 6 autonomous orbital clusters linked by 12 physically plucked damped chords.
 */
function drawAct08AgentChords(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, chords, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const centers = AGENT_CLUSTERS.map((cluster) => ({
    ...cluster,
    x: cluster.nx * width + Math.cos(time * 0.3 + cluster.id) * 8,
    y: cluster.ny * height + Math.sin(time * 0.27 + cluster.id * 1.4) * 8,
  }));

  // Draw the 12 physically simulated elastic chords
  for (const chord of chords) {
    const a = centers[chord.fromCluster];
    const b = centers[chord.toCluster];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    const disp = chord.displacement + Math.sin(time * 8 + chord.id) * voiceEnergy * 6;
    const ctrlX = (a.x + b.x) * 0.5 + nx * disp;
    const ctrlY = (a.y + b.y) * 0.5 + ny * disp;

    const energy = Math.min(1, Math.abs(disp) / 16);

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
    ctx.strokeStyle =
      energy > 0.08
        ? `rgba(222, 178, 102, ${(0.34 + energy * 0.62).toFixed(3)})`
        : 'rgba(243, 241, 236, 0.22)';
    ctx.lineWidth = 0.9 + energy * 1.6;
    ctx.stroke();

    // Travelling impulse spark along plucked chord
    if (chord.pulseProgress >= 0) {
      const t = chord.pulseProgress;
      const inv = 1 - t;
      const px = inv * inv * a.x + 2 * inv * t * ctrlX + t * t * b.x;
      const py = inv * inv * a.y + 2 * inv * t * ctrlY + t * t * b.y;
      ctx.fillStyle = 'rgba(246, 224, 172, 0.95)';
      ctx.beginPath();
      ctx.arc(px, py, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Draw the 6 autonomous agent clusters preserving individual orbits
  for (const cluster of centers) {
    ctx.beginPath();
    ctx.arc(cluster.x, cluster.y, cluster.radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(243, 241, 236, 0.22)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cluster.x, cluster.y, cluster.radius * 0.52, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 164, 89, 0.3)';
    ctx.lineWidth = 0.75;
    ctx.stroke();

    // Orbiting agent nodes inside each autonomous cluster
    for (let n = 0; n < cluster.nodeCount; n++) {
      const a = (n / cluster.nodeCount) * Math.PI * 2 + time * cluster.orbitSpeed;
      const ox = cluster.x + Math.cos(a) * cluster.radius;
      const oy = cluster.y + Math.sin(a) * cluster.radius;
      ctx.fillStyle = n === 0 ? 'rgba(212, 164, 89, 0.95)' : 'rgba(243, 241, 236, 0.8)';
      ctx.beginPath();
      ctx.arc(ox, oy, n === 0 ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Core cluster anchor
    ctx.fillStyle = 'rgba(212, 164, 89, 0.85)';
    ctx.beginPath();
    ctx.arc(cluster.x, cluster.y, 3.2 + voiceEnergy * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * ACT 09 — Organizational Emergence (Phase-Locked Parametric Harmonic Torus)
 * 56 luminous Moiré meridians showing independent minds harmonized in collective geometry.
 */
function drawAct09Torus(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, pointerY, voiceEnergy, particleScale } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const R = Math.min(width, height) * (0.28 + voiceEnergy * 0.03);
  const r = R * 0.44;
  const tiltX = 0.72 + ((pointerY / height) - 0.5) * 0.3;
  const spinY = time * 0.22 + ((pointerX / width) - 0.5) * 0.4;

  const ribbons = Math.round(52 * particleScale);
  const segments = 56;

  for (let i = 0; i < ribbons; i++) {
    const u0 = (i / ribbons) * Math.PI * 2;
    ctx.beginPath();
    for (let j = 0; j <= segments; j++) {
      const v = (j / segments) * Math.PI * 2;
      const u = u0 + v * 0.25; // helical twist creating Moiré harmonics

      const x3 = (R + r * Math.cos(v)) * Math.cos(u);
      const y3 = (R + r * Math.cos(v)) * Math.sin(u);
      const z3 = r * Math.sin(v);

      // Rotate around Y then X
      const rx = x3 * Math.cos(spinY) + z3 * Math.sin(spinY);
      const rz1 = -x3 * Math.sin(spinY) + z3 * Math.cos(spinY);
      const ry = y3 * Math.cos(tiltX) - rz1 * Math.sin(tiltX);
      const rz = y3 * Math.sin(tiltX) + rz1 * Math.cos(tiltX);

      const scale = 680 / (680 + rz);
      const sx = cx + rx * scale * 1.15;
      const sy = cy + ry * scale * 1.15;

      if (j === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }

    const isGold = i % 4 === 0;
    ctx.strokeStyle = isGold
      ? 'rgba(212, 164, 89, 0.36)'
      : 'rgba(232, 234, 240, 0.14)';
    ctx.lineWidth = isGold ? 1.05 : 0.7;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * ACT 10 — Organic Silicon Photolithography (Macro -> Nano Collapse)
 * Concentric monocrystalline wafer with river-delta curved copper-gold buses
 * and thin-film spectral sheen swept by pointer scan beam.
 */
function drawAct10Silicon(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerX, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.52;
  const waferR = Math.min(width, height) * 0.44;

  // Isometric compression
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1.14, 0.68);
  ctx.rotate(-0.18);

  // Monocrystalline silicon wafer perimeter
  ctx.beginPath();
  ctx.arc(0, 0, waferR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(18, 22, 30, 0.72)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(194, 149, 82, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Concentric die rings & subtle Bragg iridescence
  for (let ring = 1; ring <= 4; ring++) {
    ctx.beginPath();
    ctx.arc(0, 0, (waferR * ring) / 4.4, 0, Math.PI * 2);
    ctx.strokeStyle =
      ring % 2 === 0
        ? 'rgba(120, 166, 206, 0.22)'
        : 'rgba(194, 149, 82, 0.22)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Organic river-delta curved computational signal buses
  const busGroups = 16;
  for (let g = 0; g < busGroups; g++) {
    const baseAngle = (g / busGroups) * Math.PI * 2;
    const isHighlight = g % 3 === 0;

    for (let lane = -1; lane <= 1; lane++) {
      const a0 = baseAngle + lane * 0.045;
      const rStart = waferR * 0.14;
      const rMid = waferR * (0.48 + (g % 2) * 0.1);
      const rEnd = waferR * 0.94;

      const x0 = Math.cos(a0) * rStart;
      const y0 = Math.sin(a0) * rStart;
      const xm = Math.cos(a0 + 0.16) * rMid;
      const ym = Math.sin(a0 + 0.16) * rMid;
      const x1 = Math.cos(a0 + 0.05) * rEnd;
      const y1 = Math.sin(a0 + 0.05) * rEnd;

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(xm, ym, x1, y1);
      ctx.strokeStyle = isHighlight
        ? `rgba(206, 162, 94, ${(0.42 + voiceEnergy * 0.25).toFixed(3)})`
        : 'rgba(138, 172, 206, 0.22)';
      ctx.lineWidth = lane === 0 ? 1.15 : 0.7;
      ctx.stroke();

      // Micro-via pads
      if (lane === 0) {
        ctx.fillStyle = 'rgba(222, 184, 118, 0.85)';
        ctx.beginPath();
        ctx.arc(xm, ym, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Flowing electron / optical packets along wafer traces
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    const t = (time * 0.42 + k * 0.13) % 1;
    const rad = lerp(waferR * 0.14, waferR * 0.92, t);
    const px = Math.cos(a + Math.sin(t * Math.PI) * 0.14) * rad;
    const py = Math.sin(a + Math.sin(t * Math.PI) * 0.14) * rad;
    ctx.fillStyle = 'rgba(244, 224, 180, 0.88)';
    ctx.beginPath();
    ctx.arc(px, py, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Soft cursor-steered optical diffraction inspection beam
  const beamX = lerp(width * 0.15, width * 0.85, clamp(pointerX / width, 0, 1));
  const beamGrad = ctx.createLinearGradient(beamX - 90, 0, beamX + 90, 0);
  beamGrad.addColorStop(0, 'rgba(120, 174, 214, 0)');
  beamGrad.addColorStop(0.5, 'rgba(206, 174, 118, 0.11)');
  beamGrad.addColorStop(1, 'rgba(120, 174, 214, 0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(beamX - 90, 0, 180, height);

  ctx.restore();
}

/**
 * ACT 11 — Prism Convergence (Dimensional Reduction into Pure Harmonic Arcs)
 * Complex lines converge into a vertical optical axis and emerge as 3 luminous chords.
 */
function drawAct11Prism(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, pointerY, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cx = width * 0.5;
  const cy = height * 0.5;
  const dispOffset = ((pointerY / height) - 0.5) * 28;

  // Serene central optical prism axis
  const axisGrad = ctx.createLinearGradient(0, height * 0.1, 0, height * 0.9);
  axisGrad.addColorStop(0, 'rgba(243, 241, 236, 0)');
  axisGrad.addColorStop(0.5, 'rgba(230, 204, 152, 0.55)');
  axisGrad.addColorStop(1, 'rgba(243, 241, 236, 0)');
  ctx.strokeStyle = axisGrad;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cx, height * 0.12);
  ctx.lineTo(cx, height * 0.88);
  ctx.stroke();

  // Converging filaments entering from left
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(0, cy + i * (height * 0.065));
    ctx.quadraticCurveTo(cx * 0.55, cy + i * 24, cx, cy);
    ctx.strokeStyle = `rgba(218, 214, 204, ${(0.18 - Math.abs(i) * 0.018).toFixed(3)})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Three pure refracted harmonic sine chords emerging across right canvas
  const arcs = [
    { color: 'rgba(226, 188, 122, 0.65)', amp: 46 + dispOffset, phase: 0 },
    { color: 'rgba(243, 241, 236, 0.55)', amp: 24 + voiceEnergy * 24, phase: 1.1 },
    { color: 'rgba(136, 174, 212, 0.48)', amp: -44 + dispOffset * 0.6, phase: 2.2 },
  ];

  for (const arc of arcs) {
    ctx.beginPath();
    const steps = 80;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = lerp(cx, width, t);
      const env = Math.sin(t * Math.PI);
      const y = cy + Math.sin(t * Math.PI * 2 + time * 0.7 + arc.phase) * arc.amp * env;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = arc.color;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * ACT 12 — Editorial Portal (Unfolding into CHORD AI Archival Paper)
 * A single whisper-fine breathing harmonic chord over serene #FAF9F6 canvas.
 */
function drawAct12Portal(p: SceneRenderContext) {
  const { ctx, width, height, time, weight, voiceEnergy } = p;
  ctx.save();
  ctx.globalAlpha = weight;

  const cy = height * 0.52;

  // Ultra-subtle architectural baseline
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(width, cy);
  ctx.strokeStyle = 'rgba(22, 21, 19, 0.08)';
  ctx.lineWidth = 0.85;
  ctx.stroke();

  // Single gently breathing CHORD arc bridging Intro into the Main Website
  ctx.beginPath();
  const steps = 100;
  for (let s = 0; s <= steps; s++) {
    const t = s / steps;
    const x = t * width;
    const amp = 24 + Math.sin(time * 0.55) * 8 + voiceEnergy * 18;
    const y = cy + Math.sin(t * Math.PI * 2 + time * 0.35) * amp * Math.sin(t * Math.PI);
    if (s === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(31, 58, 82, 0.28)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.restore();
}

const SCENE_DRAWERS = [
  drawAct01Ceramic,
  drawAct02Cymatics,
  drawAct03Botanical,
  drawAct04Branching,
  drawAct05Tessellation,
  drawAct06Vaults,
  drawAct07Knowledge,
  drawAct08AgentChords,
  drawAct09Torus,
  drawAct10Silicon,
  drawAct11Prism,
  drawAct12Portal,
] as const;

export function drawActScene(actIndex: number, params: SceneRenderContext): void {
  const drawer = SCENE_DRAWERS[actIndex];
  if (drawer && params.weight > 0.005) {
    drawer(params);
  }
}
