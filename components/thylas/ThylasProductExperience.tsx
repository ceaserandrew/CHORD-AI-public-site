'use client';

import { useCallback, useRef, useState } from 'react';
import type { ThylasScreenId } from '@/lib/thylasShowcaseData';
import { ThylasHeroAndCapabilities } from './ThylasHeroAndCapabilities';
import { ThylasWorkflowSection } from './ThylasWorkflowSection';
import { ThylasDeepDiveSections } from './ThylasDeepDiveSections';
import { ThylasGalleryAndUseCases } from './ThylasGalleryAndUseCases';
import { ThylasLightboxModal, type LightboxState } from './ThylasLightboxModal';

export function ThylasProductExperience() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleExpandScreen = useCallback(
    (
      screenId: ThylasScreenId,
      groupIds: readonly ThylasScreenId[],
      trigger: HTMLButtonElement | null
    ) => {
      triggerRef.current = trigger;
      setLightbox({ activeId: screenId, groupIds });
    },
    []
  );

  const handleSelectLightbox = useCallback((nextId: ThylasScreenId) => {
    setLightbox((prev) => (prev ? { ...prev, activeId: nextId } : null));
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 30);
  }, []);

  return (
    <>
      <ThylasHeroAndCapabilities onExpandScreen={handleExpandScreen} />
      <ThylasWorkflowSection onExpandScreen={handleExpandScreen} />
      <ThylasDeepDiveSections onExpandScreen={handleExpandScreen} />
      <ThylasGalleryAndUseCases onExpandScreen={handleExpandScreen} />
      <ThylasLightboxModal
        state={lightbox}
        onSelect={handleSelectLightbox}
        onClose={handleCloseLightbox}
      />
    </>
  );
}
