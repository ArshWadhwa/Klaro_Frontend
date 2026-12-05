'use client';

import React from 'react';

export const FloatTile: React.FC = () => {
  return (
    <div
      data-anim="float-tile-a"
      className="w-[74px] h-[74px] rounded-[20px] overflow-hidden shadow-2xl border border-white/20 select-none pointer-events-none"
      style={{
        transform: 'rotate(8deg)',
        willChange: 'transform',
      }}
    >
      <img
        src="/assets/tile-sky.svg"
        alt="Architecture tile"
        className="w-full h-full object-cover"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};
