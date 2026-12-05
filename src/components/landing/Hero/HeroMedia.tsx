'use client';

import React from 'react';

export const HeroMedia: React.FC = () => {
  return (
    <div
      data-anim="hero-media-container"
      className="relative w-full h-[260px] sm:h-[380px] md:h-[480px] lg:h-[560px] rounded-[24px] sm:rounded-[36px] md:rounded-[44px] overflow-hidden select-none bg-[#0E131F] shadow-[0_24px_64px_rgba(0,0,0,0.7)] border border-[#38BDF8]/20"
      style={{
        clipPath: 'inset(100% 0 0 0 round 44px)',
        transform: 'translateY(280px) scale(0.94)',
        filter: 'brightness(0.4)',
        willChange: 'transform, clip-path, filter',
      }}
    >
      {/* Real Klaro Dashboard Screenshot - Clean & Unobstructed */}
      <img
        src="/dashboard-preview.png"
        alt="Klaro Project Management & Issue Tracking Dashboard"
        className="w-full h-full object-cover object-top select-none pointer-events-none"
        loading="eager"
        decoding="async"
      />
    </div>
  );
};
