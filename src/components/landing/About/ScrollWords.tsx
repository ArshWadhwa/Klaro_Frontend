'use client';

import React from 'react';

interface ScrollWordsProps {
  text: string;
}

export const ScrollWords: React.FC<ScrollWordsProps> = ({ text }) => {
  const words = text.split(' ');

  return (
    <div
      data-anim="about-paragraph-container"
      className="text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed sm:leading-[1.38] tracking-tight max-w-2xl select-none"
      style={{ willChange: 'transform, opacity' }}
    >
      <p className="flex flex-wrap gap-x-1.5 sm:gap-x-2 gap-y-1">
        {words.map((word, idx) => (
          <span
            key={idx}
            data-anim="scroll-word"
            data-idx={idx}
            className="inline-block transition-colors duration-150 text-white/40"
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
};
