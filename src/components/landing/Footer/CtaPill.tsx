'use client';

import React from 'react';
import Link from 'next/link';

export const CtaPill: React.FC = () => {
  return (
    <div className="flex justify-center items-center select-none">
      <Link
        href="/signup"
        data-cursor="hover"
        data-anim="cta-pill"
        className="group relative h-14 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm flex items-center justify-between px-6 shadow-[0_12px_40px_rgba(37,99,235,0.4)] hover:scale-105 transition-transform duration-300 border border-[#38BDF8]/40"
        style={{
          width: '110px',
          overflow: 'hidden',
          willChange: 'width, transform',
        }}
      >
        {/* Label: fades in after 40% of expansion */}
        <span
          data-anim="cta-pill-label"
          className="opacity-0 whitespace-nowrap text-white font-medium tracking-tight pr-2"
        >
          Start Your Group Project
        </span>

        {/* Black circle at right with white arrow */}
        <div
          data-anim="cta-pill-arrow"
          className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-md group-hover:rotate-45 transition-transform duration-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      </Link>
    </div>
  );
};
