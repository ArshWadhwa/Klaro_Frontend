'use client';

import React from 'react';

export const FooterMeta: React.FC = () => {
  return (
    <div
      data-anim="footer-meta"
      className="w-full max-w-7xl mx-auto flex items-center justify-between text-xs text-white/50 tracking-wider font-normal px-4 sm:px-8 py-8 select-none border-t border-white/5"
    >
      <div>&copy; Klaro 2026</div>
      <div className="text-white/40 hover:text-white/80 transition-colors">Built for Student Builders</div>
    </div>
  );
};
