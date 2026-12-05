'use client';

import { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface LenisContextValue {
  lenis: Lenis | null;
  velocity: number;
}

export function useLenis(enabled = true) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const velocityRef = useRef<number>(0);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    // Create Lenis instance with smooth inertial scrolling
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    setLenis(lenisInstance);

    // Wire Lenis into GSAP's ticker as specified
    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    lenisInstance.on('scroll', (e: { velocity: number }) => {
      updateScrollTrigger();
      velocityRef.current = e.velocity || 0;
    });

    const tickerCb = (time: number) => {
      lenisInstance.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenisInstance.destroy();
      setLenis(null);
    };
  }, [enabled]);

  return { lenis, velocityRef };
}
