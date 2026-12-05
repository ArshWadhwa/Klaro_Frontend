'use client';

import React from 'react';
import Link from 'next/link';

export const FreeTrialToggle: React.FC = () => {
  return (
    <div
      data-anim="stagger-item"
      className="flex items-center gap-3 pointer-events-auto"
    >
      {/* Explore Docs button */}
      <Link
        href="/documents"
        data-cursor="hover"
        className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors"
      >
        <span data-anim="toggle-text" className="opacity-0">
          Explore Docs
        </span>
      </Link>

      {/* Start Free blue pill with sliding toggle knob */}
      <Link
        href="/signup"
        data-cursor="hover"
        className="relative h-10 px-5 pr-9 rounded-full bg-[#2563EB] text-white text-xs font-semibold flex items-center shadow-[0_4px_20px_rgba(37,99,235,0.45)] cursor-pointer select-none border border-[#38BDF8]/40 hover:bg-[#1D4ED8] transition-colors"
      >
        <span data-anim="toggle-text" className="opacity-0 mr-1.5">
          Start Free
        </span>

        {/* White toggle knob with cyan core */}
        <div
          data-anim="toggle-knob"
          className="absolute left-1.5 top-1.5 w-7 h-7 rounded-full bg-white shadow-md flex items-center justify-center transition-transform"
        >
          <div className="w-2 h-2 rounded-full bg-[#0284C7]" />
        </div>
      </Link>
    </div>
  );
};
