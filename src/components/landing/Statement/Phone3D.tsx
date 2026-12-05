'use client';

import React from 'react';
import { PhoneScreens } from './PhoneScreens';

export const Phone3D: React.FC = () => {
  return (
    <div
      className="perspective-1200 w-full flex justify-center items-center pointer-events-none select-none"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Rotating Phone Container */}
      <div
        data-anim="phone-3d-inner"
        className="preserve-3d relative w-[250px] sm:w-[290px] md:w-[330px] h-[480px] sm:h-[550px] md:h-[610px] rounded-[36px] sm:rounded-[44px] shadow-[0_30px_70px_rgba(0,0,0,0.85)]"
        style={{
          transformStyle: 'preserve-3d',
          transform: 'translateY(45vh) rotateY(60deg) rotateZ(-3deg)',
          willChange: 'transform',
        }}
      >
        {/* Thin Silver/Titanium Side Face (visible during 3D rotation) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[36px] sm:rounded-[44px] pointer-events-none"
          style={{
            transform: 'translateZ(-8px)',
            background: 'linear-gradient(90deg, #475569 0%, #E2E8F0 50%, #64748B 100%)',
            boxShadow: '0 0 20px rgba(56,189,248,0.3)',
          }}
        />

        {/* Outer Titanium Frame */}
        <div
          className="relative w-full h-full rounded-[36px] sm:rounded-[44px] p-2.5 sm:p-3 bg-gradient-to-b from-[#2A2A34] via-[#16161E] to-[#0E0E14] border-[2.5px] border-[#4B4B5C] shadow-2xl overflow-hidden"
          style={{ transform: 'translateZ(0px)' }}
        >
          {/* Dynamic Island Pill at top center */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-black z-30 flex items-center justify-between px-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#111] border border-white/10" />
            <div className="w-2 h-2 rounded-full bg-[#052e16] border border-emerald-500/40" />
          </div>

          {/* Screen Display with Crossfade to Document Chat */}
          <PhoneScreens />
        </div>
      </div>
    </div>
  );
};
