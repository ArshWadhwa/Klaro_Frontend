'use client';

import React from 'react';
import { ScrollWords } from './ScrollWords';
import { UserCounter } from './UserCounter';
import { ScrambleLink } from './ScrambleLink';
import { IconPair } from './IconPair';

export const About: React.FC = () => {
  const statementParagraph =
    'We understand the challenges students face when working on group projects - scattered notes, missed deadlines, and messy chats. Our mission is to bring classmates together with project groups, task tracking, and AI-powered document rooms so every student team can collaborate and submit effortlessly.';

  return (
    <section
      id="about"
      data-anim="about-section"
      className="relative min-h-screen w-full bg-[#0A0A0C] flex flex-col justify-between py-16 sm:py-20 lg:py-24 px-4 sm:px-8 overflow-hidden z-20"
    >
      {/* Top spacer */}
      <div className="w-full h-4 sm:h-8" />

      {/* Main Content Area */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-10 lg:gap-8 items-start lg:items-center flex-1 my-auto">
        {/* Left Column */}
        <div className="w-full lg:col-span-7 flex justify-start">
          <ScrollWords text={statementParagraph} />
        </div>

        {/* Right Column */}
        <div
          data-anim="about-right-col"
          className="w-full lg:col-span-5 flex flex-col justify-center items-start lg:pl-12 xl:pl-16 gap-6"
        >
          <UserCounter />
          <ScrambleLink text="Explore Group Projects & Document AI" href="/documents" />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse sm:flex-row items-center sm:items-end justify-between gap-6 pt-10 sm:pt-16 relative">
        {/* Bottom-left text */}
        <div className="text-xs text-white/50 leading-relaxed font-normal tracking-wide text-center sm:text-left">
          <p>Where Students</p>
          <p className="text-[#38BDF8]">Build Together</p>
        </div>

        {/* Bottom-center: IconPair */}
        <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:bottom-0">
          <IconPair />
        </div>

        {/* Empty right placeholder */}
        <div className="w-32 hidden sm:block" />
      </div>
    </section>
  );
};
