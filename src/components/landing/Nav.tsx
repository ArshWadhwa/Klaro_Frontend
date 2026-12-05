'use client';

import React from 'react';
import Link from 'next/link';
import { Logo } from './Logo';

export const Nav: React.FC = () => {
  const centerNavItems = [
    { label: 'Explore', href: '#hero', active: true },
    { label: 'Features', href: '#about', active: false },
    { label: 'Solutions', href: '#statement', active: false },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 px-4 sm:px-8 flex items-center justify-between pointer-events-auto">
      {/* Left: Logo */}
      <div className="flex items-center">
        <div data-anim="nav-logo" className="opacity-0">
          <Logo />
        </div>
      </div>

      {/* Center Pills (Desktop & Tablet) */}
      <div className="hidden md:flex items-center gap-2 lg:gap-2.5">
        {centerNavItems.map((item, idx) => (
          <Link
            key={item.label}
            href={item.href}
            data-cursor="hover"
            data-anim="nav-pill-center"
            data-idx={idx}
            className={`nav-morph-pill flex items-center justify-center rounded-full text-xs lg:text-[13px] font-normal transition-colors ${
              item.active
                ? 'bg-white text-black font-medium border border-white'
                : 'bg-transparent text-white border border-white/85 hover:border-white hover:bg-white/10'
            }`}
            style={{
              width: '14px',
              height: '14px',
              padding: 0,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              data-anim="nav-pill-label"
              className="opacity-0 px-3.5 py-1.5 inline-block text-xs lg:text-[13px]"
            >
              {item.label}
            </span>
          </Link>
        ))}
      </div>

      {/* Right 2 Pills */}
      <div className="flex items-center justify-end gap-2">
        <Link
          href="/login"
          data-cursor="hover"
          data-anim="nav-pill-right"
          className="nav-morph-pill flex items-center justify-center rounded-full text-xs sm:text-[13px] font-normal bg-transparent text-white border border-white/85 hover:border-white hover:bg-white/10 transition-colors"
          style={{
            width: '14px',
            height: '14px',
            padding: 0,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <span data-anim="nav-pill-label" className="opacity-0 px-3 sm:px-4 py-1.5 inline-block">
            Log In
          </span>
        </Link>

        <Link
          href="/signup"
          data-cursor="hover"
          data-anim="nav-pill-right"
          className="nav-morph-pill flex items-center justify-center rounded-full text-xs sm:text-[13px] font-medium bg-[#2563EB] text-white border border-[#38BDF8] hover:bg-[#1D4ED8] transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]"
          style={{
            width: '14px',
            height: '14px',
            padding: 0,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <span data-anim="nav-pill-label" className="opacity-0 px-3 sm:px-4 py-1.5 inline-block">
            Sign Up
          </span>
        </Link>
      </div>
    </nav>
  );
};
