'use client';

import React from 'react';

export const PhoneScreens: React.FC = () => {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-[38px] bg-black">
      {/* Screen 1: Ocean & Cyan Blue 3D sphere wallpaper */}
      <div
        data-anim="phone-screen-wallpaper"
        className="absolute inset-0 w-full h-full transition-opacity duration-300"
      >
        <img
          src="/assets/phone-wallpaper.svg"
          alt="Phone Wallpaper Screen"
          className="w-full h-full object-cover pointer-events-none select-none"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Screen 2: Klaro Real-Time Document Chat UI (crossfades in) */}
      <div
        data-anim="phone-screen-call"
        className="absolute inset-0 w-full h-full opacity-0 pointer-events-none select-none transition-opacity duration-300"
      >
        <img
          src="/assets/call-ui.svg"
          alt="Klaro Real-Time Document Chat"
          className="w-full h-full object-cover pointer-events-none select-none"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  );
};
