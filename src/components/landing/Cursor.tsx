'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const Cursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only run on devices with fine pointer (mouse)
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    document.body.classList.add('custom-cursor-active');

    const xQuick = gsap.quickTo(cursorEl, 'x', { duration: 0.25, ease: 'power3.out' });
    const yQuick = gsap.quickTo(cursorEl, 'y', { duration: 0.25, ease: 'power3.out' });
    const scaleQuick = gsap.quickTo(cursorEl, 'scale', { duration: 0.2, ease: 'power2.out' });

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      xQuick(e.clientX);
      yQuick(e.clientY);

      const target = e.target as HTMLElement | null;
      const isHoverable = target?.closest(
        'a, button, [role="button"], [data-cursor="hover"], input, .hoverable'
      );
      if (isHoverable) {
        scaleQuick(1.25);
      } else {
        scaleQuick(1.0);
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ willChange: 'transform' }}
    >
      {/* Paper-plane style triangular electric blue arrow pointing up-left */}
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-translate-x-1 -translate-y-1 drop-shadow-[0_2px_10px_rgba(56,189,248,0.7)]"
      >
        <path
          d="M3 3L10.5 21L13.5 13.5L21 10.5L3 3Z"
          fill="#38BDF8"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
