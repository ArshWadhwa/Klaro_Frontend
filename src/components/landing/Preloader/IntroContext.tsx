'use client';

import React, { createContext, useContext, useState, useRef } from 'react';
import gsap from 'gsap';

interface IntroContextType {
  masterTimeline: gsap.core.Timeline | null;
  setMasterTimeline: (tl: gsap.core.Timeline) => void;
  isIntroComplete: boolean;
  setIsIntroComplete: (val: boolean) => void;
}

const IntroContext = createContext<IntroContextType>({
  masterTimeline: null,
  setMasterTimeline: () => {},
  isIntroComplete: false,
  setIsIntroComplete: () => {},
});

export const useIntro = () => useContext(IntroContext);

export const IntroProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [masterTimeline, setMasterTimeline] = useState<gsap.core.Timeline | null>(null);
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  return (
    <IntroContext.Provider
      value={{
        masterTimeline,
        setMasterTimeline,
        isIntroComplete,
        setIsIntroComplete,
      }}
    >
      {children}
    </IntroContext.Provider>
  );
};
