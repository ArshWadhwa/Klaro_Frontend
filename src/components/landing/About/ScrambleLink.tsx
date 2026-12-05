'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface ScrambleLinkProps {
  text?: string;
  href?: string;
}

export const ScrambleLink: React.FC<ScrambleLinkProps> = ({
  text = 'Explore Group Projects & Document AI',
  href = '/documents',
}) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = '!@#$%^&*()_+~|}{[]:;?><=/-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

  const triggerScramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((letter, index) => {
            if (letter === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }
      iteration += 1.5;
    }, 28);
  };

  return (
    <Link
      href={href}
      data-anim="scramble-link"
      data-cursor="hover"
      onMouseEnter={triggerScramble}
      className="group inline-flex items-center gap-2 text-sm text-white hover:text-[#38BDF8] transition-colors py-1 select-none"
    >
      <span
        data-anim="scramble-text"
        className="font-normal tracking-wide transition-all duration-200"
      >
        {displayText}
      </span>
      <span
        data-anim="scramble-arrow"
        className="inline-block transition-transform duration-200 group-hover:translate-x-1.5 text-[#38BDF8]"
      >
        &rarr;
      </span>
    </Link>
  );
};
