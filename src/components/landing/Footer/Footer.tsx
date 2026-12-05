'use client';

import React from 'react';
import { CtaPill } from './CtaPill';
import { FooterMeta } from './FooterMeta';

export const Footer: React.FC = () => {
  return (
    <footer
      data-anim="footer-section"
      className="relative w-full bg-[#0A0A0C] pt-24 pb-8 flex flex-col justify-between items-center z-20"
    >
      {/* Centered CTA Pill */}
      <div className="py-20">
        <CtaPill />
      </div>

      {/* Footer Meta */}
      <FooterMeta />
    </footer>
  );
};
