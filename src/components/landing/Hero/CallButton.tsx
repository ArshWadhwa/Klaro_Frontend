'use client';

import React from 'react';

export const CallButton: React.FC = () => {
  return (
    <div
      data-anim="stagger-item"
      data-cursor="hover"
      className="relative z-30 flex items-center justify-center cursor-pointer group"
    >
      {/* Ripple ring 1 - Electric Blue */}
      <div
        data-anim="call-ripple-1"
        className="absolute w-16 h-16 rounded-full border border-[#38BDF8] pointer-events-none"
      />
      {/* Ripple ring 2 - Royal Blue */}
      <div
        data-anim="call-ripple-2"
        className="absolute w-16 h-16 rounded-full border border-[#2563EB] pointer-events-none"
      />

      {/* Main Electric Blue AI Mode circle button */}
      <button
        aria-label="AI Mode Assistant"
        className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white font-medium text-sm flex flex-col items-center justify-center shadow-[0_8px_24px_rgba(37,99,235,0.5)] transition-transform duration-300 group-hover:scale-105 active:scale-95 border border-[#60A5FA]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="mb-0.5 text-white"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
        </svg>
        <span className="text-[10px] font-bold tracking-tight leading-none text-white">AI Mode</span>
      </button>
    </div>
  );
};
