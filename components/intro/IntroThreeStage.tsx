'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MAX_INTRO_PROGRESS } from '@/lib/intro/actsConfig';
import {
  computeCameraRig,
  computeWorldSloganOpacity,
  isZoneVisibleForCamera,
} from '@/lib/intro/scene3d/cameraFlight';
import { buildIntro3DWorld } from '@/lib/intro/scene3d/worldBuilders';
import {
  buildNarrativeArrow3D,
  type NarrativeArrow3DHandle,
} from '@/lib/intro/scene3d/narrativeArrow3d';
import { createCeramicBumpTexture } from '@/lib/intro/scene3d/proceduralTextures';
import type { DevicePerformanceProfile } from '@/lib/intro/softwareGl';
import {
  decayTransitionImpulse,
  stepArrowVisibility,
  type SeamlessTransitionPhase,
  type SharedStageMode,
} from '@/lib/intro/transitionState';
import type { SharedIntroFrameRef } from './IntroShaderLayer';

interface IntroThreeStageProps {
  frameRef: React.RefObject<SharedIntroFrameRef>;
  profile: DevicePerformanceProfile;
  positioned?: 'fixed' | 'absolute';
  active?: boolean;
  activeRefOverride?: React.RefObject<boolean>;
  showNarrativeArrow?: boolean;
  narrativeArrowHoveredRef?: React.RefObject<boolean>;
  narrativeArrowOverlayRef?: React.RefObject<HTMLDivElement | null>;
  stageWrapperRef?: React.RefObject<HTMLDivElement | null>;
  stageMode?: SharedStageMode;
  transitionPhase?: SeamlessTransitionPhase;
}

const _skyColor = new THREE.Color();
const _targetCamPos = new THREE.Vector3();
const _currentCamPos = new THREE.Vector3(0, 0.55, 14.5);
const _targetLookAt = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(0, 0.25, -1.5);
const _arrowProjVec = new THREE.Vector3();

let nextStageInstanceCounter = 0;

function resolveSerifFontFamily(): string {
  if (typeof window === 'undefined') {
    return '"Source Serif 4", Georgia, serif';
  }
  const computed = getComputedStyle(document.documentElement)
    .getPropertyValue('--font-source-serif-4')
    .trim();
  if (computed) {
    return `${computed}, "Source Serif 4", Georgia, serif`;
  }
  return '"Source Serif 4", Georgia, serif';
}

export function IntroThreeStage({
  frameRef,
  profile,
  positioned = 'fixed',
  active = true,
  activeRefOverride,
  showNarrativeArrow = false,
  narrativeArrowHoveredRef,
  narrativeArrowOverlayRef,
  stageWrapperRef,
  stageMode = 'narrative',
  transitionPhase = 'idle',
}: IntroThreeStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef(profile);
  const activeRef = useRef(active);
  const activeRefOverrideRef = useRef(activeRefOverride);
  const showNarrativeArrowRef = useRef(showNarrativeArrow);
  const arrowHoveredPropRef = useRef(narrativeArrowHoveredRef);
  const arrowOverlayPropRef = useRef(narrativeArrowOverlayRef);

  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    activeRefOverrideRef.current = activeRefOverride;
  }, [activeRefOverride]);

  useEffect(() => {
    showNarrativeArrowRef.current = showNarrativeArrow;
  }, [showNarrativeArrow]);

  useEffect(() => {
    arrowHoveredPropRef.current = narrativeArrowHoveredRef;
  }, [narrativeArrowHoveredRef]);

  useEffect(() => {
    arrowOverlayPropRef.current = narrativeArrowOverlayRef;
  }, [narrativeArrowOverlayRef]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isSoftwareGl = profileRef.current.isSoftwareGl;
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    nextStageInstanceCounter += 1;
    const instanceId = String(nextStageInstanceCounter);
    mount.dataset.stageInstanceId = instanceId;
    canvas.dataset.stageInstanceId = instanceId;
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#FAF6EE');
    scene.fog = new THREE.Fog('#FAF6EE', 19, 32);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.62;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.25, 110);
    camera.position.set(0, 0.55, 14.5);
    camera.lookAt(0, 0.25, -1.5);

    const hemiLight = new THREE.HemisphereLight(0xf2fbff, 0xe8d0a8, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2dc, 1.72);
    keyLight.position.set(10, 14, 16);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 48;
      keyLight.shadow.camera.left = -12;
      keyLight.shadow.camera.right = 12;
      keyLight.shadow.camera.top = 10;
      keyLight.shadow.camera.bottom = -10;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);
    scene.add(keyLight.target);

    const rimLight = new THREE.DirectionalLight(0xcceeff, 0.62);
    rimLight.position.set(-11, 8, -10);
    scene.add(rimLight);
    scene.add(rimLight.target);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const initialFont = resolveSerifFontFamily();

    const world = buildIntro3DWorld({
      scene,
      isSoftwareGl,
      maxAnisotropy: maxAniso,
      initialFontFamily: initialFont,
    });

    let arrowBump: THREE.CanvasTexture | null = null;
    let narrativeArrow: NarrativeArrow3DHandle | null = null;
    if (world.zones[0]) {
      arrowBump = createCeramicBumpTexture(maxAniso);
      narrativeArrow = buildNarrativeArrow3D({ ceramicBump: arrowBump });
      narrativeArrow.root.visible = showNarrativeArrowRef.current;
      world.zones[0].group.add(narrativeArrow.root);
    }

    let disposed = false;
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (disposed) return;
        const resolved = resolveSerifFontFamily();
        for (const handle of world.sloganHandles) {
          handle.redraw(resolved);
        }
      });
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.fov = w < 640 ? 60 : w < 1024 ? 50 : 44;
      camera.updateProjectionMatrix();

      const frustumWidth =
        2 * 14.5 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.aspect;
      const sloganScale = Math.min(1, Math.max(0.45, (frustumWidth * 0.92) / 11.4));
      for (let i = 0; i < world.zones.length; i++) {
        const sm = world.zones[i].sloganMesh;
        if (sm) {
          sm.scale.setScalar(sloganScale);
        }
      }
      if (narrativeArrow) {
        narrativeArrow.setResponsiveScale(Math.max(0.7, sloganScale * 0.98));
      }

      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );
      renderer.setSize(w, h, false);
    };
    onResize();
    window.addEventListener('resize', onResize);

    let frameId = 0;
    let isTimeout = false;
    let lastNow = performance.now();
    const startNow = lastNow;
    let initializedCamera = false;
    let arrowVisibility = showNarrativeArrowRef.current ? 1 : 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          isTimeout = true;
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          isTimeout = true;
          frameId = window.setTimeout(cb, 80);
        }
      };
      isTimeout = true;
      frameId = window.setTimeout(poll, 5);
    }

    function scheduleNext() {
      if (disposed) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        isTimeout = false;
        frameId = window.requestAnimationFrame(tick);
      }
    }

    function tick() {
      if (disposed) return;
      const isStageActive =
        activeRefOverrideRef.current !== undefined
          ? activeRefOverrideRef.current.current
          : activeRef.current;

      if (document.hidden || !isStageActive) {
        isTimeout = true;
        frameId = window.setTimeout(tick, 180);
        return;
      }

      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
      lastNow = now;
      const elapsed = (now - startNow) * 0.001;

      const f = frameRef.current;
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const pointerNormX = f.pointerActive ? (f.pointerX / vw) * 2 - 1 : 0;
      const pointerNormY = f.pointerActive ? (f.pointerY / vh) * 2 - 1 : 0;
      const effProgress = Math.max(
        0,
        Math.min(MAX_INTRO_PROGRESS, f.progress + f.stutterOffset)
      );

      const currentImpulseZ = f.transitionImpulseZ ?? 0;
      const nextImpulseZ = decayTransitionImpulse({
        current: currentImpulseZ,
        dt,
        reducedMotion: profileRef.current.reducedMotion,
      });
      f.transitionImpulseZ = nextImpulseZ;

      const rig = computeCameraRig({
        progress: effProgress,
        pointerNormX,
        pointerNormY,
        time: elapsed,
        reducedMotion: profileRef.current.reducedMotion,
      });

      _targetCamPos.set(
        rig.cameraPos[0],
        rig.cameraPos[1],
        rig.cameraPos[2] + nextImpulseZ
      );
      _targetLookAt.set(rig.lookAt[0], rig.lookAt[1], rig.lookAt[2]);

      const shouldSnap = Boolean(f.snapCameraNextFrame);
      if (shouldSnap) {
        f.snapCameraNextFrame = false;
      }

      if (
        !initializedCamera ||
        shouldSnap ||
        profileRef.current.reducedMotion ||
        isSoftwareGl
      ) {
        _currentCamPos.copy(_targetCamPos);
        _currentLookAt.copy(_targetLookAt);
        initializedCamera = true;
      } else {
        const alpha = 1 - Math.exp(-8.5 * dt);
        _currentCamPos.lerp(_targetCamPos, alpha);
        _currentLookAt.lerp(_targetLookAt, alpha);
      }

      camera.position.copy(_currentCamPos);
      camera.lookAt(_currentLookAt);

      keyLight.position.set(
        _currentCamPos.x + 10,
        _currentCamPos.y + 13,
        _currentCamPos.z + 4
      );
      keyLight.target.position.set(0, 0, rig.focalZ);
      rimLight.position.set(
        _currentCamPos.x - 11,
        _currentCamPos.y + 7,
        rig.focalZ - 12
      );
      rimLight.target.position.set(0, 0, rig.focalZ);

      _skyColor.setRGB(
        rig.skyRgb[0] / 255,
        rig.skyRgb[1] / 255,
        rig.skyRgb[2] / 255
      );
      scene.background = _skyColor;
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(_skyColor);
        scene.fog.near = rig.fogNear;
        scene.fog.far = rig.fogFar;
      }

      for (let i = 0; i < world.zones.length; i++) {
        const z = world.zones[i];
        const zoneActive = isZoneVisibleForCamera(z.worldZ, camera.position.z);
        z.group.visible = zoneActive;
        if (zoneActive && z.sloganMesh && z.sloganMaterial) {
          const op = computeWorldSloganOpacity(z.actIndex, effProgress);
          z.sloganMesh.visible = op > 0.01;
          z.sloganMaterial.opacity = op;
        }
      }

      if (!profileRef.current.reducedMotion) {
        for (let i = 0; i < world.animated.length; i++) {
          world.animated[i].update(elapsed, f.voiceEnergy, effProgress);
        }
        world.pollenPoints.position.y = Math.sin(elapsed * 0.45) * 0.25;
      }

      if (narrativeArrow) {
        const targetArrowVis =
          showNarrativeArrowRef.current && effProgress < 0.35 ? 1 : 0;
        arrowVisibility = stepArrowVisibility({
          current: arrowVisibility,
          target: targetArrowVis,
          dt,
          reducedMotion: profileRef.current.reducedMotion || isSoftwareGl,
        });

        const targetHover = arrowHoveredPropRef.current?.current ? 1 : 0;
        narrativeArrow.update(
          elapsed,
          dt,
          targetHover,
          profileRef.current.reducedMotion,
          arrowVisibility
        );

        const overlayEl = arrowOverlayPropRef.current?.current;
        if (overlayEl) {
          if (arrowVisibility > 0.02) {
            narrativeArrow.root.updateWorldMatrix(true, false);
            narrativeArrow.root.getWorldPosition(_arrowProjVec);
            camera.updateMatrixWorld();
            _arrowProjVec.project(camera);
            const rectW = mount?.clientWidth || vw;
            const rectH = mount?.clientHeight || vh;
            const sx = (_arrowProjVec.x * 0.5 + 0.5) * rectW;
            const sy = (-_arrowProjVec.y * 0.5 + 0.5) * rectH;
            overlayEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
            overlayEl.style.opacity = arrowVisibility.toFixed(3);
          } else {
            overlayEl.style.opacity = '0';
          }
        }
      }

      const portalFade = 1 - rig.portalClearAlpha;
      if (mount) {
        mount.style.opacity = portalFade.toFixed(3);
      }

      if (portalFade > 0.01) {
        renderer.render(scene, camera);
      }

      scheduleNext();
    }

    tick();

    return () => {
      disposed = true;
      if (isTimeout) {
        window.clearTimeout(frameId);
      } else {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('resize', onResize);
      narrativeArrow?.dispose();
      arrowBump?.dispose();
      world.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === mount) {
        mount.removeChild(canvas);
      }
    };
  }, [frameRef]);

  return (
    <div
      ref={stageWrapperRef}
      data-testid="intro-3d-stage-shell"
      data-stage-mode={stageMode}
      data-transition-phase={transitionPhase}
      aria-hidden="true"
      className={
        positioned === 'absolute'
          ? 'pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#FAF6EE]'
          : 'pointer-events-none fixed inset-0 z-10 overflow-hidden bg-[#FAF6EE] will-change-transform'
      }
    >
      <div
        ref={mountRef}
        data-testid="intro-3d-canvas"
        className="h-full w-full"
      />
    </div>
  );
}
