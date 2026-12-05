'use client';

import React from 'react';

export const LeaCard: React.FC = () => {
  return (
    <div
      data-anim="stagger-item"
      className="flex flex-col items-center gap-2.5 z-20 pointer-events-auto"
    >
      {/* White rounded card (24px radius, ~14% width) */}
      <div className="w-[195px] bg-white rounded-[24px] p-3.5 shadow-2xl text-black border border-white/80">
        {/* Top row: small emerald-ringed avatar + "Alex" + time "22:14" */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="relative w-7 h-7 rounded-full p-[1.5px] bg-emerald-500">
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-100">
                <img
                  src="/assets/faces-1.svg"
                  alt="Alex avatar"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-900 leading-tight">Alex Chen</span>
              <span className="text-[9.5px] text-emerald-600 font-medium">● In Doc Room</span>
            </div>
          </div>
          <span className="text-[11px] font-mono font-medium text-gray-400">22:14</span>
        </div>

        {/* Centered Document & AI Query Card in Pure Blue Theme */}
        <div className="bg-blue-50/80 rounded-xl p-2.5 my-2 border border-blue-100 flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-[11px] font-semibold text-blue-950 truncate">Architecture.pdf</span>
            <span className="text-[9.5px] text-[#0284C7] font-medium">AI Document Co-Pilot</span>
          </div>
        </div>

        {/* Two round icon buttons at bottom: Document Chat & AI Token stream */}
        <div className="flex items-center justify-between mt-2 pt-1 px-1">
          <span className="text-[10px] text-gray-500 font-medium">Live Workspace</span>
          <div className="flex gap-1.5">
            <button
              aria-label="Document Chat"
              data-cursor="hover"
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
            <button
              aria-label="AI Prompt"
              data-cursor="hover"
              className="w-7 h-7 rounded-full bg-blue-100 hover:bg-blue-200 flex items-center justify-center text-[#2563EB] transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Pill: "Chat with AI on Doc" */}
      <button
        data-cursor="hover"
        className="w-[195px] py-2.5 px-4 rounded-full bg-black text-white text-xs font-medium text-center border border-white/20 hover:border-white/40 transition-colors shadow-lg flex items-center justify-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
        Chat with AI on Doc
      </button>
    </div>
  );
};
