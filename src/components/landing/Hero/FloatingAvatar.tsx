'use client';

import React from 'react';

export const FloatingAvatar: React.FC = () => {
  return (
    <div
      data-anim="floating-avatar"
      className="relative w-16 h-16 rounded-full border-2 border-[#38BDF8]/60 shadow-[0_4px_20px_rgba(56,189,248,0.3)] overflow-visible z-20"
      style={{ willChange: 'transform' }}
    >
      <div className="w-full h-full rounded-full overflow-hidden bg-slate-900">
        <img
          src="/assets/faces-3.svg"
          alt="Active team collaborator"
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Small badge with AI Sparkles / Active status */}
      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#2563EB] border border-[#38BDF8] flex items-center justify-center shadow-md">
        <svg
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-white"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
        </svg>
      </div>
    </div>
  );
};
