'use client';

import React from 'react';

export const TopFade: React.FC = () => {
  return (
    <div
      className="fixed top-0 left-0 right-0 h-[120px] top-fade-mask z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
};
