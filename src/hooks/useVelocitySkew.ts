'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface UseVelocitySkewOptions {
  maxSkew?: number;
  sensitivity?: number;
}

export function useVelocitySkew<T extends HTMLElement>(
  velocityRef: React.MutableRefObject<number>,
  options: UseVelocitySkewOptions = {}
) {
  const { maxSkew = -10, sensitivity = 0.4 } = options;
  const elementRef = useRef<T | null>(null);
  const quickToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    quickToRef.current = gsap.quickTo(elementRef.current, 'skewX', {
      duration: 0.35,
      ease: 'power3.out',
    });

    const updateSkew = () => {
      if (quickToRef.current) {
        const vel = velocityRef.current || 0;
        const clampedSkew = Math.max(
          Math.min(vel * sensitivity, Math.abs(maxSkew)),
          -Math.abs(maxSkew)
        );
        quickToRef.current(clampedSkew);
      }
    };

    gsap.ticker.add(updateSkew);

    return () => {
      gsap.ticker.remove(updateSkew);
    };
  }, [velocityRef, maxSkew, sensitivity]);

  return elementRef;
}
