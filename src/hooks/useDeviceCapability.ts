import { useEffect, useState } from 'react';

export interface DeviceCapability {
  isMobile: boolean;
  isTouch: boolean;
  prefersReducedMotion: boolean;
  canRunHeavy3D: boolean;
  hasFinePointer: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [cap, setCap] = useState<DeviceCapability>(() => ({
    isMobile: false,
    isTouch: false,
    prefersReducedMotion: false,
    canRunHeavy3D: false,
    hasFinePointer: false,
  }));

  useEffect(() => {
    const evaluate = () => {
      const width = window.innerWidth;
      const isMobile = width < 900;
      const isTouch =
        'ontouchstart' in window || (navigator.maxTouchPoints ?? 0) > 0;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const hasFinePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      ).matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const deviceMem = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      const isLowPower = cores < 4 || (deviceMem !== undefined && deviceMem < 4);
      const webgl = detectWebGL();

      setCap({
        isMobile,
        isTouch,
        prefersReducedMotion,
        hasFinePointer,
        canRunHeavy3D:
          webgl && !isMobile && !prefersReducedMotion && !isLowPower,
      });
    };

    evaluate();
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    window.addEventListener('resize', evaluate, { passive: true });
    mqMotion.addEventListener?.('change', evaluate);
    mqPointer.addEventListener?.('change', evaluate);

    return () => {
      window.removeEventListener('resize', evaluate);
      mqMotion.removeEventListener?.('change', evaluate);
      mqPointer.removeEventListener?.('change', evaluate);
    };
  }, []);

  return cap;
}
