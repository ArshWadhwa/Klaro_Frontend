'use client';

import React, { forwardRef } from 'react';

interface HeroHeadlineProps {
  className?: string;
}

export const HeroHeadline = forwardRef<HTMLDivElement, HeroHeadlineProps>(
  ({ className = '' }, ref) => {
    return (
      <div
        ref={ref}
        data-anim="hero-headline-container"
        className={`text-center select-none relative z-20 px-2 sm:px-4 max-w-5xl mx-auto ${className}`}
        style={{ willChange: 'transform, opacity, filter' }}
      >
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.4vw] leading-[1.12] sm:leading-[1.05] font-normal tracking-tight text-white">
          {/* Line 1 */}
          <div className="flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-3.5">
            <span
              data-anim="headline-char"
              className="inline-block text-white"
            >
              AI-Powered
            </span>
            <span
              data-anim="headline-accent"
              className="inline-block text-[#38BDF8] font-medium"
            >
              Group Projects
            </span>
          </div>

          {/* Line 2 */}
          <div className="flex flex-wrap justify-center items-center gap-x-2 sm:gap-x-3.5 mt-1 sm:mt-2">
            <span
              data-anim="headline-char"
              className="inline-block text-white"
            >
              for
            </span>
            <span
              data-anim="headline-accent"
              className="inline-block text-[#38BDF8] font-medium"
            >
              Student Collaboration
            </span>
          </div>
        </h1>
      </div>
    );
  }
);

HeroHeadline.displayName = 'HeroHeadline';
