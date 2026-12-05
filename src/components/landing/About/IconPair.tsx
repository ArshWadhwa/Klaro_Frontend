'use client';

import React from 'react';

export const IconPair: React.FC = () => {
  return (
    <div
      data-anim="icon-pair"
      className="flex items-center gap-4 select-none relative z-30"
      style={{ willChange: 'transform' }}
    >
      {/* Electric Blue Circle with Sparkles / AI Assistant Glyph */}
      <div className="relative w-12 h-12 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] text-white flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.5)] border border-[#38BDF8]">
        {/* Initial glyph (document icon) cross-fades into AI Sparkles */}
        <div
          data-anim="glyph-initial-1"
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
        </div>
        <div
          data-anim="glyph-final-1"
          className="absolute inset-0 flex items-center justify-center opacity-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
          </svg>
        </div>
      </div>

      {/* White Circle with Drag-and-Drop Kanban Board Glyph */}
      <div className="relative w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.4)]">
        {/* Initial glyph (list icon) cross-fades into Kanban board layout */}
        <div
          data-anim="glyph-initial-2"
          className="absolute inset-0 flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="8" y1="6" x2="21" y2="6"/>
            <line x1="8" y1="12" x2="21" y2="12"/>
            <line x1="8" y1="18" x2="21" y2="18"/>
            <line x1="3" y1="6" x2="3.01" y2="6"/>
            <line x1="3" y1="12" x2="3.01" y2="12"/>
            <line x1="3" y1="18" x2="3.01" y2="18"/>
          </svg>
        </div>
        <div
          data-anim="glyph-final-2"
          className="absolute inset-0 flex items-center justify-center opacity-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <line x1="9" y1="3" x2="9" y2="21"/>
            <line x1="15" y1="3" x2="15" y2="21"/>
          </svg>
        </div>
      </div>
    </div>
  );
};
