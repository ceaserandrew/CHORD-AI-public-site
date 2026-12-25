export interface DevicePerformanceProfile {
  isSoftwareGl: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  dpr: number;
  particleScale: number;
}

/**
 * Detects CPU/software WebGL renderers (SwiftShader, llvmpipe, Mesa) so the Intro
 * never stalls on headless or GPU-less environments.
 */
export function detectSoftwareWebGl(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ''
      );
      if (/swiftshader|llvmpipe|software|mesa|microsoft basic|subzero/i.test(renderer)) {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

export function getPerformanceProfile(): DevicePerformanceProfile {
  if (typeof window === 'undefined') {
    return {
      isSoftwareGl: true,
      isMobile: false,
      reducedMotion: false,
      dpr: 1,
      particleScale: 0.5,
    };
  }

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const isMobile = window.innerWidth < 768;
  const isSoftwareGl = detectSoftwareWebGl();

  const rawDpr = window.devicePixelRatio || 1;
  const dpr = isSoftwareGl
    ? 1
    : isMobile
      ? Math.min(rawDpr, 1.5)
      : Math.min(rawDpr, 2);

  const particleScale = isSoftwareGl ? 0.55 : isMobile ? 0.65 : 1;

  return {
    isSoftwareGl,
    isMobile,
    reducedMotion,
    dpr,
    particleScale,
  };
}
