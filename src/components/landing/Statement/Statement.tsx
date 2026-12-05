'use client';

import React from 'react';
import { FloatTile } from './FloatTile';
import { GlassFaces } from './GlassFaces';
import { Phone3D } from './Phone3D';

export const Statement: React.FC = () => {
  return (
    <section
      id="statement"
      data-anim="statement-section"
      className="relative min-h-screen w-full bg-[#0A0A0C] flex flex-col items-center justify-center py-16 sm:py-20 lg:py-12 px-4 sm:px-6 overflow-hidden z-20"
    >
      {/* Top Floating Tile A (top right of statement, hidden on small screens) */}
      <div className="hidden md:block absolute top-12 right-10 lg:right-24 z-10">
        <FloatTile />
      </div>

      {/* Mid-height Floating Tile B (left side, hidden on small screens) */}
      <div className="hidden md:block absolute left-6 lg:left-16 top-1/2 -translate-y-1/2 z-10">
        <GlassFaces />
      </div>

      {/* Huge Centered Statement */}
      <div
        data-anim="statement-content"
        className="relative z-10 max-w-6xl mx-auto text-center select-none transition-all duration-500 px-2 sm:px-4"
      >
        <div className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[4.6vw] leading-[1.28] sm:leading-[1.18] lg:leading-[1.12] font-normal tracking-[-0.015em] flex flex-col items-center justify-center space-y-0.5 sm:space-y-1">
          {/* Line 1 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="text-white">Our </span>
              <span className="w-blue font-medium text-[#38BDF8]">collaborative</span>
            </div>
          </div>

          {/* Line 2 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="text-white">platform is designed</span>
            </div>
          </div>

          {/* Line 3 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="text-white">to bring together student</span>
            </div>
          </div>

          {/* Line 4 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="w-blue font-medium text-[#38BDF8]">groups, making </span>
              <span className="text-white">every</span>
            </div>
          </div>

          {/* Line 5 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="text-white">project and study </span>
              <span className="w-blue font-medium text-[#38BDF8]">session</span>
            </div>
          </div>

          {/* Line 6 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="w-cyan font-medium text-[#22D3EE]">organized and seamless,</span>
            </div>
          </div>

          {/* Line 7 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="text-white">while helping classmates</span>
            </div>
          </div>

          {/* Line 8 */}
          <div className="overflow-hidden py-0.5">
            <div data-anim="statement-line" className="translate-y-6 opacity-40">
              <span className="w-blue font-medium text-[#38BDF8]">build better together.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Phone (Desktop only, hidden on mobile phone displays) */}
      <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none z-30">
        <Phone3D />
      </div>
    </section>
  );
};
