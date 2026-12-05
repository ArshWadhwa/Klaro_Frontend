'use client';

import React, { useRef } from 'react';

export const UserCounter: React.FC = () => {
  const counterNumberRef = useRef<HTMLSpanElement | null>(null);

  const avatars = [
    '/assets/faces-1.svg',
    '/assets/faces-2.svg',
    '/assets/faces-3.svg',
    '/assets/faces-4.svg',
  ];

  return (
    <div className="flex flex-col gap-4 select-none">
      {/* 4 overlapping team avatars */}
      <div
        data-anim="counter-avatars"
        className="flex items-center -space-x-3.5 transition-all duration-300"
        style={{ willChange: 'filter, opacity' }}
      >
        {avatars.map((src, i) => (
          <div
            key={i}
            className="w-12 h-12 rounded-full border-2 border-[#0A0A0C] overflow-hidden bg-zinc-800 shadow-md relative z-[4-i]"
          >
            <img
              src={src}
              alt={`Team member ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>

      {/* Verified Product Metrics: 100% Vector Context & Real-Time Sync */}
      <div className="flex flex-col">
        <div className="text-4xl md:text-5xl font-light text-white tracking-tight flex items-baseline">
          <span
            ref={counterNumberRef}
            data-anim="counter-number"
            className="font-medium text-white"
          >
            100
          </span>
          <span className="text-[#38BDF8] font-light ml-0.5">%</span>
        </div>
        <span className="text-xs text-white/60 font-normal tracking-wide mt-1">
          Document context grounded • Built for student project groups
        </span>
      </div>
    </div>
  );
};
