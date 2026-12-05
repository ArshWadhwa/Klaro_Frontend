'use client';

import React, { useRef } from 'react';
import { HeroHeadline } from './HeroHeadline';
import { HeroMedia } from './HeroMedia';
import { GetAppCard } from './GetAppCard';
import { CallButton } from './CallButton';

interface HeroProps {
  velocityRef: React.MutableRefObject<number>;
}

export const Hero: React.FC<HeroProps> = ({ velocityRef }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  return (
    <section
      ref={containerRef}
      id="hero"
      data-anim="hero-section"
      className="relative min-h-screen w-full pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Centered Headline */}
      <div className="w-full max-w-6xl mx-auto pt-4 sm:pt-6 pb-6 sm:pb-10">
        <HeroHeadline ref={headlineRef} />
      </div>

      {/* Main Grid: Left Column + Main Hero Media */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:grid lg:grid-cols-12 gap-8 lg:gap-8 items-center lg:items-end relative z-10 flex-1">
        {/* Left Column */}
        <div
          data-anim="hero-parallax-left"
          className="w-full lg:col-span-4 flex flex-col justify-end gap-5 sm:gap-6 relative mt-4 lg:mt-0"
        >
          {/* Caption left of image */}
          <div
            data-anim="stagger-item"
            className="text-white/80 text-xs font-normal leading-relaxed pl-1 sm:pl-2 tracking-wide text-center sm:text-left"
          >
            <p>Form Groups,</p>
            <p>Ship Projects Together</p>
            <p className="text-[#38BDF8] font-medium">- Klaro</p>
          </div>

          {/* Bottom-left photo card with "Document Hub" overlapping */}
          <div className="relative mt-14 sm:mt-10 lg:mt-2 max-w-xs sm:max-w-sm lg:max-w-none mx-auto lg:mx-0 w-full">
            {/* Document Hub glass card overlapping top-left of photo */}
            <div className="absolute -top-12 -left-2 sm:-left-3 z-30 scale-95 sm:scale-100 origin-bottom-left">
              <GetAppCard />
            </div>

            {/* AI Mode Action Button at junction */}
            <div className="absolute -top-4 right-0 z-30 flex items-center gap-2 sm:gap-3">
              {/* Stacked outline icon circles */}
              <div
                data-anim="stagger-item"
                className="flex flex-col gap-2"
              >
                <div
                  data-cursor="hover"
                  title="Kanban Board View"
                  className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-[#38BDF8] hover:border-[#38BDF8] transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                    <line x1="9" y1="3" x2="9" y2="21"/>
                    <line x1="15" y1="3" x2="15" y2="21"/>
                  </svg>
                </div>
                <div
                  data-cursor="hover"
                  title="Live Collaboration"
                  className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:text-[#22D3EE] hover:border-[#22D3EE] transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4"/>
                    <line x1="1.05" y1="12" x2="7" y2="12"/>
                    <line x1="17.01" y1="12" x2="22.96" y2="12"/>
                  </svg>
                </div>
              </div>

              {/* AI Mode Action Button with electric blue ripple rings */}
              <CallButton />
            </div>

            {/* Bottom-left photo card */}
            <div
              data-anim="stagger-item"
              className="w-full h-[220px] sm:h-[260px] lg:h-[280px] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-slate-900 border border-[#38BDF8]/20 shadow-2xl relative"
            >
              <img
                src="/assets/blue-cap.svg"
                alt="Teammate portrait"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Main Hero Media */}
        <div
          data-anim="hero-parallax-media"
          className="w-full lg:col-span-8 relative"
        >
          <HeroMedia />
        </div>
      </div>

      {/* Bottom Bar: Clean Authentic Text */}
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 sm:pt-8 pb-2 sm:pb-4 relative z-20">
        <div
          data-anim="stagger-item"
          className="text-xs font-medium tracking-wide flex items-center gap-2 text-center sm:text-left"
        >
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-[#38BDF8] font-semibold">Real-Time Sync</span>
          <span className="text-white/70">• Group Projects, Tasks &amp; Document Chat</span>
        </div>
      </div>
    </section>
  );
};
