'use client';

import React, { useRef } from 'react';
import Link from 'next/link';

export const Logo: React.FC = () => {
  const dot1Ref = useRef<SVGCircleElement | null>(null);
  const dot2Ref = useRef<SVGCircleElement | null>(null);
  const dot3Ref = useRef<SVGCircleElement | null>(null);
  const wordmarkRef = useRef<HTMLSpanElement | null>(null);

  return (
    <Link
      href="/"
      data-cursor="hover"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <div className="relative w-7 h-7 flex items-center justify-center">
        <svg
          viewBox="0 0 32 32"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* 3 blobs / circles in Klaro electric and royal blue */}
          <circle
            ref={dot1Ref}
            data-anim="logo-dot-1"
            cx="16"
            cy="11"
            r="6.5"
            fill="#38BDF8"
            className="transition-transform"
          />
          <circle
            ref={dot2Ref}
            data-anim="logo-dot-2"
            cx="10"
            cy="19"
            r="5.5"
            fill="#2563EB"
            className="transition-transform"
          />
          <circle
            ref={dot3Ref}
            data-anim="logo-dot-3"
            cx="21"
            cy="19"
            r="5"
            fill="#22D3EE"
            className="transition-transform"
          />
        </svg>
      </div>

      <span
        ref={wordmarkRef}
        data-anim="logo-wordmark"
        className="text-white text-lg font-medium tracking-tight font-sans select-none"
      >
        Klaro
      </span>
    </Link>
  );
};
