'use client';

import { useEffect, useRef } from 'react';
import type { DevicePerformanceProfile } from '@/lib/intro/softwareGl';

export interface SharedIntroFrameRef {
  progress: number;
  velocity: number;
  pointerX: number;
  pointerY: number;
  pointerActive: boolean;
  voiceEnergy: number;
  stutterOffset: number;
  stutterDesaturate: number;
  transitionImpulseZ?: number;
  snapCameraNextFrame?: boolean;
}

interface IntroShaderLayerProps {
  frameRef: React.MutableRefObject<SharedIntroFrameRef>;
  profile: DevicePerformanceProfile;
  fallbackDivRef: React.RefObject<HTMLDivElement | null>;
  initialBgCss: string;
  initialAccentCss: string;
}

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uPointer;
  uniform float uVoice;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  vec3 actAtmosphere(int idx, vec2 uv, vec2 ptr) {
    float ptrDist = length(uv - ptr);
    float ptrGlow = exp(-ptrDist * 2.6);
    float n1 = noise(uv * 3.5 + vec2(uTime * 0.06, -uTime * 0.04));

    if (idx == 0) {
      // Act 01: Warm mineral ceramic sunlight
      vec3 base = vec3(0.933, 0.918, 0.878);
      vec3 sun = vec3(0.985, 0.968, 0.925);
      return mix(base, sun, smoothstep(0.1, 0.9, uv.y * 0.6 + (1.0 - uv.x) * 0.4) * 0.45 + ptrGlow * 0.25);
    }
    if (idx == 1) {
      // Act 02: Mineral acoustic resonance plate
      vec3 base = vec3(0.91, 0.89, 0.85);
      float ring = sin(length(uv - 0.5) * 28.0 - uTime * 1.4) * 0.015 * (1.0 + uVoice * 2.0);
      return base + vec3(ring);
    }
    if (idx == 2) {
      // Act 03: Botanical emerald subsurface glow
      vec3 deep = vec3(0.055, 0.125, 0.098);
      vec3 canopy = vec3(0.14, 0.29, 0.21);
      return mix(deep, canopy, n1 * 0.55 + ptrGlow * 0.35 + uVoice * 0.15);
    }
    if (idx == 3) {
      // Act 04: Deep forest vascular abyss
      vec3 deep = vec3(0.043, 0.078, 0.071);
      vec3 sap = vec3(0.11, 0.21, 0.16);
      return mix(deep, sap, smoothstep(0.7, 0.0, length(uv - 0.5)) * 0.5 + n1 * 0.2);
    }
    if (idx == 4 || idx == 5) {
      // Act 05-06: Basalt & architectural limestone volumetric beam
      vec3 basalt = vec3(0.066, 0.074, 0.09);
      vec3 brassMist = vec3(0.24, 0.19, 0.12);
      float beam = exp(-abs(uv.x - 0.5 + (uv.y - 0.5) * 0.25) * 3.8);
      return basalt + brassMist * (beam * 0.32 + ptrGlow * 0.18);
    }
    if (idx == 6 || idx == 7 || idx == 8) {
      // Act 07-09: Deep mineral obsidian astrolabe cosmos
      vec3 ink = vec3(0.043, 0.051, 0.063);
      vec3 lapis = vec3(0.085, 0.135, 0.205);
      return mix(ink, lapis, smoothstep(0.85, 0.05, length(uv - 0.5)) * 0.42 + uVoice * 0.12);
    }
    if (idx == 9) {
      // Act 10: Silicon wafer Bragg thin-film optical iridescence
      vec3 silicon = vec3(0.047, 0.059, 0.078);
      float phase = (uv.x * 2.4 + uv.y * 1.8) + ptrDist * 3.2 + uTime * 0.12;
      vec3 iridescence = vec3(
        0.5 + 0.5 * cos(phase + 0.2),
        0.5 + 0.5 * cos(phase + 1.4),
        0.5 + 0.5 * cos(phase + 2.6)
      );
      return silicon + iridescence * (0.065 + ptrGlow * 0.08 + uVoice * 0.05);
    }
    if (idx == 10) {
      // Act 11: Prism dusk transition
      vec3 slate = vec3(0.11, 0.118, 0.134);
      vec3 warm = vec3(0.26, 0.23, 0.18);
      return mix(slate, warm, exp(-abs(uv.x - 0.5) * 4.2) * 0.45 + ptrGlow * 0.2);
    }
    // Act 12: Archival mineral paper #FAF9F6
    return vec3(0.980, 0.976, 0.965);
  }

  void main() {
    float p = clamp(uProgress, 0.0, 11.0);
    int actA = int(floor(p));
    int actB = actA < 11 ? actA + 1 : 11;
    float frac = smoothstep(0.22, 0.78, fract(p));

    vec2 ptr = uPointer / max(uResolution, vec2(1.0));
    ptr.y = 1.0 - ptr.y;

    vec3 colA = actAtmosphere(actA, vUv, ptr);
    vec3 colB = actAtmosphere(actB, vUv, ptr);
    vec3 col = mix(colA, colB, frac);

    // Subtle filmic mineral grain
    float grain = (hash(vUv * uResolution * 0.5 + fract(uTime)) - 0.5) * 0.016;
    gl_FragColor = vec4(clamp(col + grain, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Layer 0: Unified WebGL atmospheric material substrate.
 * Automatically switches to a lightweight CSS atmospheric canvas on software-WebGL
 * or reduced-motion devices so frame rates stay effortless everywhere.
 */
export function IntroShaderLayer({
  frameRef,
  profile,
  fallbackDivRef,
  initialBgCss,
  initialAccentCss,
}: IntroShaderLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const useWebGl = !profile.isSoftwareGl && !profile.reducedMotion;

  useEffect(() => {
    if (!useWebGl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      (canvas.getContext('webgl2', { antialias: false, depth: false }) as WebGLRenderingContext | null) ||
      (canvas.getContext('webgl', { antialias: false, depth: false }) as WebGLRenderingContext | null);
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uProgress = gl.getUniformLocation(program, 'uProgress');
    const uPointer = gl.getUniformLocation(program, 'uPointer');
    const uVoice = gl.getUniformLocation(program, 'uVoice');
    const uResolution = gl.getUniformLocation(program, 'uResolution');

    const resize = () => {
      const scale = Math.min(profile.dpr, 1.25);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (document.hidden) return;

      const state = frameRef.current;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uTime, (now - startTime) * 0.001);
      gl.uniform1f(uProgress, state.progress + state.stutterOffset);
      gl.uniform2f(uPointer, state.pointerX, state.pointerY);
      gl.uniform1f(uVoice, state.voiceEnergy);
      gl.uniform2f(uResolution, window.innerWidth, window.innerHeight);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [useWebGl, frameRef, profile.dpr]);

  if (!useWebGl) {
    return (
      <div
        ref={fallbackDivRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: initialBgCss,
          backgroundImage: `radial-gradient(circle at 50% 45%, ${initialAccentCss}, transparent 70%)`,
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="intro-shader-canvas"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
