'use client';

import React from 'react';

export const GlassFaces: React.FC = () => {
  const avatars = [
    '/assets/faces-1.svg',
    '/assets/faces-2.svg',
    '/assets/faces-3.svg',
    '/assets/faces-4.svg',
  ];

  return (
    <div
      data-anim="float-tile-b"
      className="glass-panel w-[104px] h-[104px] rounded-[24px] p-2.5 shadow-2xl flex flex-col justify-center items-center select-none pointer-events-none"
      style={{
        filter: 'blur(14px)',
        transform: 'scaleY(0.9)',
        willChange: 'transform, filter',
      }}
    >
      <div className="grid grid-cols-2 gap-2 w-full h-full">
        {avatars.map((src, i) => (
          <div
            key={i}
            className="w-full h-full rounded-full overflow-hidden border border-white/20 bg-zinc-800 shadow-sm"
          >
            <img
              src={src}
              alt={`Teammate ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
