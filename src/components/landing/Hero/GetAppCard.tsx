'use client';

import React from 'react';

export const GetAppCard: React.FC = () => {
  return (
    <div
      data-anim="stagger-item"
      className="glass-panel rounded-[20px] sm:rounded-[24px] p-3.5 sm:p-4 w-[200px] sm:w-[215px] text-white shadow-2xl relative overflow-hidden z-20 border border-[#38BDF8]/25"
    >
      <div className="flex items-center gap-1.5 mb-1">
        <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
        <h3 className="text-xs font-semibold text-white tracking-tight">Document Hub</h3>
      </div>
      <p className="text-[11px] leading-snug text-white/70 mb-2.5 sm:mb-3">
        Upload lecture notes &amp; project docs to chat live with your group &amp; AI.
      </p>

      {/* Feature tags along bottom edge */}
      <div className="bg-[#0A0E1A]/85 backdrop-blur-md -mx-3.5 sm:-mx-4 -mb-3.5 sm:-mb-4 p-2 sm:p-2.5 flex items-center justify-around border-t border-[#38BDF8]/15">
        <div className="flex items-center gap-1 text-[10px] text-[#38BDF8] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
          <span>Group Rooms</span>
        </div>
        <div className="w-[1px] h-3.5 bg-white/15" />
        <div className="flex items-center gap-1 text-[10px] text-[#22D3EE] font-medium">
          <span>AI Co-Pilot</span>
        </div>
      </div>
    </div>
  );
};
