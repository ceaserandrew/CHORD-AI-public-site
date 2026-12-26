import * as THREE from 'three';

const INK = '#161B22';

function makeCanvas(width: number, height: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for procedural 3D texture.');
  }
  return { canvas, ctx };
}

/**
 * Generates a subtle kiln-fired porcelain glaze micro-bump texture (linear data map).
 */
export function createCeramicBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);

  // Soft pillowed center elevation for subtle glazed dome refraction
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 155);
  grad.addColorStop(0, '#DCDCDC');
  grad.addColorStop(0.75, '#C8C8C8');
  grad.addColorStop(1, '#989898');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle organic kiln ripples
  for (let i = 0; i < 42; i++) {
    const x = ((i * 73) % 256);
    const y = ((i * 131) % 256);
    const r = 14 + (i % 24);
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, 'rgba(255,255,255,0.09)');
    g.addColorStop(1, 'rgba(128,128,128,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-drawn Ligne Claire botanical petal texture with crisp dark ink contour,
 * watercolor radial shading, and fine ink hatching lines.
 */
export function createPetalTexture(
  innerHex: string,
  outerHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  ctx.save();
  ctx.translate(128, 240);

  const grad = ctx.createRadialGradient(0, -40, 12, 0, -125, 175);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.68, outerHex);
  grad.addColorStop(1, outerHex);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-96, -56, -112, -198, -14, -220);
  ctx.quadraticCurveTo(0, -226, 14, -220);
  ctx.bezierCurveTo(112, -198, 96, -56, 0, 0);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();

  // Crisp hand-drawn dark ink border
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Fine botanical ink vein hatching from base
  ctx.strokeStyle = 'rgba(22, 27, 34, 0.45)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  const rays = [-0.42, -0.22, 0, 0.22, 0.42];
  for (const r of rays) {
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.quadraticCurveTo(r * 75, -82, r * 142, -158 + Math.abs(r) * 45);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-drawn Ligne Claire botanical leaf blade texture with ink outline & fine venation.
 */
export function createLeafTexture(
  baseHex: string,
  tipHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 512);
  ctx.clearRect(0, 0, 256, 512);

  ctx.save();
  ctx.translate(128, 496);

  const grad = ctx.createLinearGradient(0, 0, 0, -475);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(0.55, baseHex);
  grad.addColorStop(1, tipHex);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-92, -110, -86, -340, 0, -478);
  ctx.bezierCurveTo(86, -340, 92, -110, 0, 0);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Midrib and lateral ink veins
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(0, -455);
  for (let i = 1; i <= 7; i++) {
    const y = -i * 58;
    const span = Math.sin((i / 8) * Math.PI) * 68;
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(-span * 0.5, y - 16, -span, y - 34);
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(span * 0.5, y - 16, span, y - 34);
  }
  ctx.strokeStyle = 'rgba(22, 27, 34, 0.52)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-drawn Ligne Claire fern leaflet (pinna) texture with serrated silhouette.
 */
export function createFernPinnaTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 128);
  ctx.clearRect(0, 0, 256, 128);

  const grad = ctx.createLinearGradient(8, 64, 248, 64);
  grad.addColorStop(0, '#16924F');
  grad.addColorStop(0.55, '#34B85A');
  grad.addColorStop(1, '#98DC45');

  ctx.beginPath();
  ctx.moveTo(10, 64);
  ctx.bezierCurveTo(60, 14, 175, 16, 246, 64);
  ctx.bezierCurveTo(175, 112, 60, 114, 10, 64);
  ctx.closePath();

  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.stroke();

  // Central vein & fractal pinna ticks
  ctx.beginPath();
  ctx.moveTo(16, 64);
  ctx.lineTo(234, 64);
  for (let i = 1; i <= 5; i++) {
    const x = 22 + i * 36;
    const h = Math.sin((i / 6) * Math.PI) * 28;
    ctx.moveTo(x, 64);
    ctx.lineTo(x + 14, 64 - h);
    ctx.moveTo(x, 64);
    ctx.lineTo(x + 14, 64 + h);
  }
  ctx.strokeStyle = 'rgba(22, 27, 34, 0.5)';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export interface SloganTextureHandle {
  texture: THREE.CanvasTexture;
  redraw: (fontFamily: string) => void;
}

function wrapSloganLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 2) return [text];
  if (words.length === 3) return [`${words[0]} ${words[1]}`, words[2]];
  const splitIdx = Math.ceil(words.length / 2);
  return [words.slice(0, splitIdx).join(' '), words.slice(splitIdx).join(' ')];
}

/**
 * Renders an act's monumental Anthropic Serif headline onto a razor-sharp transparent
 * 3D CanvasTexture so foreground 3D flowers, ferns, ceramic tiles, and hexagonal columns
 * naturally occlude it in the real GPU depth buffer ("字在花丛后面").
 */
export function createSloganTexture(
  text: string,
  initialFontFamily: string,
  maxAnisotropy: number
): SloganTextureHandle {
  const width = 2048;
  const height = 768;
  const { canvas, ctx } = makeCanvas(width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const lines = wrapSloganLines(text);

  const redraw = (fontFamily: string) => {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const fontSize = lines.length === 1 ? 210 : 196;
    const lineHeight = fontSize * 1.12;
    ctx.font = `500 ${fontSize}px ${fontFamily}`;

    const startY =
      height / 2 - ((lines.length - 1) * lineHeight) / 2;

    // Whisper-soft bright warm-ivory edge aura (barely perceptible) keeps glyphs crisp over distant sunlit detail without any scrim box
    ctx.shadowColor = 'rgba(250, 247, 240, 0.55)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#151A22';

    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], width / 2, startY + i * lineHeight, width - 120);
    }
    ctx.restore();
    texture.needsUpdate = true;
  };

  redraw(initialFontFamily);

  return { texture, redraw };
}

/**
 * Hand-drawn Ligne Claire broad botanical leaf texture with watercolor wash,
 * crisp dark ink contour, primary midrib, branching secondary veins, and fine tertiary venation.
 */
export function createBroadLeafTexture(
  baseHex: string,
  midHex: string,
  tipHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);

  const traceLeaf = () => {
    ctx.beginPath();
    ctx.moveTo(256, 482);
    ctx.bezierCurveTo(96, 412, 58, 232, 134, 118);
    ctx.bezierCurveTo(176, 56, 224, 34, 256, 22);
    ctx.bezierCurveTo(288, 34, 336, 56, 378, 118);
    ctx.bezierCurveTo(454, 232, 416, 412, 256, 482);
    ctx.closePath();
  };

  traceLeaf();
  const grad = ctx.createLinearGradient(120, 470, 390, 40);
  grad.addColorStop(0, baseHex);
  grad.addColorStop(0.55, midHex);
  grad.addColorStop(1, tipHex);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.save();
  traceLeaf();
  ctx.clip();

  // Sunlit left-half botanical watercolor highlight
  const sunGrad = ctx.createRadialGradient(185, 220, 20, 200, 240, 240);
  sunGrad.addColorStop(0, 'rgba(255, 255, 230, 0.34)');
  sunGrad.addColorStop(1, 'rgba(255, 255, 230, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle shaded right-half watercolor wash
  const shadeGrad = ctx.createLinearGradient(256, 256, 450, 320);
  shadeGrad.addColorStop(0, 'rgba(14, 58, 36, 0)');
  shadeGrad.addColorStop(1, 'rgba(14, 58, 36, 0.22)');
  ctx.fillStyle = shadeGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Central midrib vein
  ctx.strokeStyle = 'rgba(22, 42, 30, 0.78)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(256, 484);
  ctx.quadraticCurveTo(252, 250, 256, 36);
  ctx.stroke();

  // Paired arching secondary veins + delicate tertiary capillary ticks
  const veinHeights = [415, 350, 285, 220, 158, 102];
  for (let i = 0; i < veinHeights.length; i++) {
    const y0 = veinHeights[i];
    const span = 148 - Math.abs(i - 2) * 24;
    const rise = 64 - i * 4;
    for (const side of [-1, 1]) {
      ctx.strokeStyle = 'rgba(22, 44, 32, 0.56)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(256, y0);
      ctx.quadraticCurveTo(
        256 + side * span * 0.52,
        y0 - rise * 0.28,
        256 + side * span,
        y0 - rise
      );
      ctx.stroke();

      // Tertiary venation web ticks
      ctx.strokeStyle = 'rgba(22, 44, 32, 0.26)';
      ctx.lineWidth = 1.4;
      for (let t = 1; t <= 3; t++) {
        const frac = t * 0.26;
        const vx = 256 + side * span * frac;
        const vy = y0 - rise * frac * 0.78;
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + side * 14, vy - 18);
        ctx.stroke();
      }
    }
  }
  ctx.restore();

  // Crisp hand-inked Ligne Claire perimeter outline
  traceLeaf();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-glazed porcelain nautilus shell texture with warm ivory enamel,
 * ochre/terracotta flame tiger stripes, and subtle chamber suture lines.
 */
export function createNautilusShellTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(512, 256);

  const base = ctx.createLinearGradient(0, 0, 0, 256);
  base.addColorStop(0, '#FCF6E8');
  base.addColorStop(0.5, '#F5E7CE');
  base.addColorStop(1, '#EAD4B0');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 256);

  // Rhythmic organic terracotta & golden-amber nautilus tiger stripes
  const stripeCount = 16;
  const step = 512 / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    const x = i * step;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(196, 86, 40, 0.78)' : 'rgba(224, 138, 42, 0.56)';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + step * 0.55, 84, x - step * 0.15, 168, x + step * 0.4, 256);
    ctx.lineTo(x + step * 0.72, 256);
    ctx.bezierCurveTo(x + step * 0.25, 168, x + step * 0.85, 84, x + step * 0.42, 0);
    ctx.closePath();
    ctx.fill();

    // Fine ink chamber suture line
    ctx.strokeStyle = 'rgba(28, 34, 42, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Hand-drawn floating emerald lotus lily pad texture with organic V-notch and radial ink veins.
 */
export function createLotusPadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const { canvas, ctx } = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  const tracePad = () => {
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 112, 0.24, Math.PI * 2 - 0.24);
    ctx.closePath();
  };

  tracePad();
  const grad = ctx.createRadialGradient(118, 118, 12, 128, 128, 114);
  grad.addColorStop(0, '#72D664');
  grad.addColorStop(0.65, '#1FA058');
  grad.addColorStop(1, '#126D42');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = 'rgba(20, 44, 30, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 11; i++) {
    const a = 0.52 + (i / 10) * (Math.PI * 2 - 1.04);
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(a) * 102, 128 + Math.sin(a) * 102);
    ctx.stroke();
  }

  tracePad();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}
