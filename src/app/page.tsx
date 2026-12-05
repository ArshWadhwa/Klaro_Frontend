'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { useLenis } from '@/hooks/useLenis';
import { useVelocitySkew } from '@/hooks/useVelocitySkew';
import { MOTION_CONFIG } from '@/config/motion';

import { Cursor } from '@/components/landing/Cursor';
import { TopFade } from '@/components/landing/TopFade';
import { Nav } from '@/components/landing/Nav';
import { Hero } from '@/components/landing/Hero/Hero';
import { About } from '@/components/landing/About/About';
import { Statement } from '@/components/landing/Statement/Statement';
import { Footer } from '@/components/landing/Footer/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { lenis, velocityRef } = useLenis(true);

  // Apply velocity skew to headline
  useVelocitySkew(velocityRef, {
    maxSkew: MOTION_CONFIG.scroll.heroSkewMax,
    sensitivity: 0.35,
  });

  useGSAP(
    () => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const startTimeline = async () => {
        if (typeof document !== 'undefined' && document.fonts) {
          await document.fonts.ready;
        }

        // Lock scroll until intro completes
        if (lenis) {
          lenis.stop();
        }

        const mm = gsap.matchMedia();

        mm.add(
          {
            isDesktop: '(min-width: 1024px)',
            reducedMotion: '(prefers-reduced-motion: reduce)',
          },
          (context) => {
            const { isDesktop, reducedMotion } = context.conditions as {
              isDesktop: boolean;
              reducedMotion: boolean;
            };

            // If user prefers reduced motion, show content directly
            if (reducedMotion) {
              gsap.set('[data-anim]', { opacity: 1, y: 0, x: 0, scale: 1, filter: 'none' });
              gsap.set('.nav-morph-pill', { width: 'auto', padding: '6px 14px' });
              gsap.set('[data-anim=nav-pill-label]', { opacity: 1 });
              gsap.set('[data-anim=hero-media-container]', {
                clipPath: 'inset(0 round 44px)',
                y: 0,
                scale: 1,
                filter: 'brightness(1)',
              });
              if (lenis) lenis.start();
              return;
            }

            // ========================================================
            // MASTER INTRO TIMELINE (t=0 to t=2.2s)
            // ========================================================
            const masterTl = gsap.timeline({
              onComplete: () => {
                if (lenis) {
                  lenis.start();
                }
                ScrollTrigger.refresh();
              },
            });

            // Set Initial States
            gsap.set('[data-anim=nav-logo]', { opacity: 0, x: -8 });
            gsap.set('[data-anim="logo-dot-1"]', { cx: 16, cy: 7 });
            gsap.set('[data-anim="logo-dot-2"]', { cx: 16, cy: 16 });
            gsap.set('[data-anim="logo-dot-3"]', { cx: 16, cy: 25 });
            gsap.set('[data-anim=logo-wordmark]', { opacity: 0, x: -8 });

            // Nav morph pill initial state
            gsap.set('.nav-morph-pill', {
              width: 14,
              height: 14,
              padding: 0,
              overflow: 'hidden',
            });
            gsap.set('[data-anim=nav-pill-label]', { opacity: 0 });

            // Headline initial state
            gsap.set('[data-anim=headline-char], [data-anim=headline-accent]', {
              opacity: 0.15,
              skewX: -8,
              filter: 'blur(6px)',
              y: 35,
            });

            // Secondary stagger items
            gsap.set('[data-anim=stagger-item]', {
              opacity: 0,
              y: 24,
              filter: 'blur(6px)',
            });

            // Timeline Labels and Steps:
            masterTl
              .addLabel('logo', 0.15)
              .addLabel('nav', 0.45)
              .addLabel('headline', 0.25)
              .addLabel('media', 0.9)
              .addLabel('stagger', 1.2);

            // 1. Logo Morph & Nav Dots (t 0.15 - 0.45s)
            masterTl
              .to(
                '[data-anim=nav-logo]',
                { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' },
                'logo'
              )
              .to(
                '[data-anim="logo-dot-1"]',
                { cx: 16, cy: 11, duration: 0.3, ease: 'expo.out' },
                'logo'
              )
              .to(
                '[data-anim="logo-dot-2"]',
                { cx: 10, cy: 19, duration: 0.3, ease: 'expo.out' },
                'logo'
              )
              .to(
                '[data-anim="logo-dot-3"]',
                { cx: 21, cy: 19, duration: 0.3, ease: 'expo.out' },
                'logo'
              )
              .to(
                '[data-anim=logo-wordmark]',
                { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' },
                'logo+=0.15'
              );

            // 2. Nav Pills Expand & Labels Stagger (t 0.45 - 0.9s)
            masterTl
              .to(
                '.nav-morph-pill',
                {
                  width: 'auto',
                  height: 'auto',
                  padding: '6px 14px',
                  duration: 0.45,
                  ease: 'expo.out',
                },
                'nav'
              )
              .to(
                '[data-anim=nav-pill-label]',
                {
                  opacity: 1,
                  stagger: 0.05,
                  duration: 0.3,
                  ease: 'power2.out',
                },
                'nav+=0.1'
              );

            // 3. Headline Resolves Cleanly (Single Layer, No Ghosting)
            masterTl.to(
              '[data-anim=headline-char], [data-anim=headline-accent]',
              {
                opacity: 1,
                skewX: 0,
                filter: 'blur(0px)',
                y: 0,
                duration: 0.65,
                ease: 'expo.out',
                stagger: {
                  each: 0.04,
                  from: 'start',
                },
              },
              'headline'
            );

            // 4. Hero Media Rise (t 0.9 - 1.6s)
            masterTl.to(
              '[data-anim=hero-media-container]',
              {
                clipPath: 'inset(0 round 44px)',
                y: 0,
                scale: 1,
                filter: 'brightness(1)',
                duration: 0.85,
                ease: 'expo.out',
              },
              'media'
            );

            // 6. Secondary items stagger in (t 1.3 - 2.0s)
            masterTl.to(
              '[data-anim=stagger-item]',
              {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.08,
                duration: 0.6,
                ease: 'expo.out',
              },
              'stagger'
            );

            // ========================================================
            // IDLE ANIMATIONS
            // ========================================================
            const rippleTl = gsap.timeline({ repeat: -1 });
            rippleTl
              .fromTo(
                '[data-anim=call-ripple-1]',
                { scale: 1, opacity: 0.6 },
                { scale: 2.2, opacity: 0, duration: 1.6, ease: 'power2.out' },
                0
              )
              .fromTo(
                '[data-anim=call-ripple-2]',
                { scale: 1, opacity: 0.6 },
                { scale: 2.2, opacity: 0, duration: 1.6, ease: 'power2.out' },
                0.5
              );

            gsap.to('[data-anim=float-tile-a]', {
              y: -6,
              duration: 5,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: 1,
            });
            gsap.to('[data-anim=float-tile-b]', {
              y: 5,
              duration: 6,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
              delay: 2,
            });

            // ========================================================
            // SECTION 1: HERO EXIT SCROLLTRIGGER
            // ========================================================
            const heroExitTl = gsap.timeline({
              scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            heroExitTl
              .to(
                '[data-anim=hero-headline-container]',
                {
                  y: -120,
                  opacity: 0.3,
                  filter: 'blur(4px)',
                },
                0
              )
              .to(
                '[data-anim=hero-parallax-media]',
                {
                  yPercent: -15,
                },
                0
              )
              .to(
                '[data-anim=hero-parallax-left]',
                {
                  yPercent: -22,
                },
                0
              );

            // ========================================================
            // SECTION 2: ABOUT SECTION
            // Pinned on desktop, natural smooth scrub on mobile
            // ========================================================
            const isDesktopScreen = Boolean(isDesktop);

            const aboutTl = gsap.timeline({
              scrollTrigger: {
                trigger: '#about',
                start: isDesktopScreen ? 'top top' : 'top 80%',
                end: isDesktopScreen ? '+=100%' : 'bottom 20%',
                pin: isDesktopScreen,
                pinSpacing: isDesktopScreen,
                anticipatePin: 1,
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            });

            // Paragraph rises y 30 -> 0 and fades to full opacity
            aboutTl.fromTo(
              '[data-anim=about-paragraph-container]',
              { y: 30, opacity: 0.8 },
              { y: 0, opacity: 1, duration: 0.2 },
              0
            );

            // Words sweep progressively from muted to electric blue to pure white
            const words = gsap.utils.toArray<HTMLElement>('[data-anim=scroll-word]');
            aboutTl.to(
              words,
              {
                color: '#FFFFFF',
                stagger: {
                  each: 0.02,
                  from: 'start',
                },
                duration: 0.7,
                ease: 'none',
              },
              0
            );

            // Counter counts from 0 to 100% Vector Context
            const counterObj = { val: 0 };
            const counterEl = document.querySelector('[data-anim=counter-number]');
            aboutTl.to(
              counterObj,
              {
                val: 100,
                duration: 0.6,
                ease: 'none',
                onUpdate: () => {
                  if (counterEl) {
                    counterEl.textContent = String(Math.round(counterObj.val));
                  }
                },
              },
              0.1
            );

            // Icon pair bloom & glyph cross-fade
            aboutTl
              .fromTo(
                '[data-anim=icon-pair]',
                { scale: 0.7, opacity: 0.7 },
                { scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' },
                0
              )
              .to(
                '[data-anim=glyph-initial-1], [data-anim=glyph-initial-2]',
                { opacity: 0, duration: 0.2 },
                0.15
              )
              .to(
                '[data-anim=glyph-final-1], [data-anim=glyph-final-2]',
                { opacity: 1, duration: 0.2 },
                0.25
              )
              .to(
                '[data-anim=icon-pair]',
                { y: -120, duration: 0.5, ease: 'none' },
                0.4
              );

            // ========================================================
            // SECTION 3: STATEMENT + 3D PHONE
            // Pinned on desktop, smooth scrub on mobile
            // ========================================================
            const statementTl = gsap.timeline({
              scrollTrigger: {
                trigger: '#statement',
                start: isDesktopScreen ? 'top top' : 'top 75%',
                end: isDesktopScreen ? '+=140%' : 'bottom 25%',
                pin: isDesktopScreen,
                pinSpacing: isDesktopScreen,
                anticipatePin: 1,
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            });

            // 1. Statement lines rise quickly and sharply from y: 24 to y: 0
            const statementLines = gsap.utils.toArray<HTMLElement>('[data-anim=statement-line]');
            statementTl.to(
              statementLines,
              {
                y: 0,
                opacity: 1,
                stagger: 0.03,
                duration: 0.25,
                ease: 'power2.out',
              },
              0
            );

            // Floating Tiles
            statementTl.fromTo(
              '[data-anim=float-tile-a]',
              { rotate: 8, yPercent: 30, opacity: 0.5 },
              { rotate: 0, yPercent: -20, opacity: 1, duration: 0.7, ease: 'none' },
              0.1
            );

            statementTl.fromTo(
              '[data-anim=float-tile-b]',
              { filter: 'blur(10px)', scaleY: 0.95, yPercent: 40, opacity: 0.5 },
              { filter: 'blur(0px)', scaleY: 1, yPercent: -25, opacity: 1, duration: 0.7, ease: 'none' },
              0.1
            );

            // 2. 3D Phone Mockup & Screen Crossfade (Desktop only, removed on phone screens)
            if (isDesktopScreen) {
              statementTl
                .fromTo(
                  '[data-anim=phone-3d-inner]',
                  {
                    y: '45vh',
                    rotateY: 60,
                    rotateZ: -3,
                  },
                  {
                    y: '0vh',
                    rotateY: 15,
                    rotateZ: -1,
                    duration: 0.5,
                    ease: 'power2.out',
                  },
                  0.1
                )
                .to(
                  '[data-anim=phone-3d-inner]',
                  {
                    y: '-2vh',
                    rotateY: 0,
                    rotateZ: 0,
                    duration: 0.4,
                    ease: 'power1.out',
                  },
                  0.6
                );

              // As phone reaches center, subtle statement background dimming to hero the phone
              statementTl.to(
                '[data-anim=statement-content]',
                {
                  opacity: 0.4,
                  scale: 0.96,
                  duration: 0.4,
                  ease: 'power1.out',
                },
                0.45
              );

              // Screen crossfade between wallpaper and Mobile Document Chat UI
              statementTl
                .to(
                  '[data-anim=phone-screen-wallpaper]',
                  {
                    opacity: 0,
                    duration: 0.3,
                    ease: 'none',
                  },
                  0.4
                )
                .to(
                  '[data-anim=phone-screen-call]',
                  {
                    opacity: 1,
                    duration: 0.3,
                    ease: 'none',
                  },
                  0.4
                );
            }

            // ========================================================
            // FOOTER / CTA EXPANSION
            // ========================================================
            const footerTl = gsap.timeline({
              scrollTrigger: {
                trigger: '[data-anim=footer-section]',
                start: 'top 80%',
                end: 'bottom bottom',
                scrub: false,
              },
            });

            footerTl
              .fromTo(
                '[data-anim=cta-pill]',
                { width: 110 },
                { width: 240, duration: 0.5, ease: 'expo.out' }
              )
              .to(
                '[data-anim=cta-pill-label]',
                { opacity: 1, duration: 0.3, ease: 'power2.out' },
                0.2
              )
              .fromTo(
                '[data-anim=footer-meta]',
                { opacity: 0, y: 16 },
                { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
                0.25
              );
          }
        );
      };

      startTimeline();
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="landing-body relative bg-[#0A0A0C] text-white min-h-screen overflow-x-hidden selection:bg-[#38BDF8]/30 selection:text-white"
    >
      {/* 1. Global Custom Electric Blue Pointer Cursor */}
      <Cursor />

      {/* 2. Fixed Top 120px Soft Gradient Fade Mask */}
      <TopFade />

      {/* 3. Fixed Nav with Morphing Dots -> Pills */}
      <Nav />

      {/* Main Content Sections */}
      <main className="relative z-10 w-full">
        {/* Section 1: Hero */}
        <Hero velocityRef={velocityRef} />

        {/* Section 2: About / Real-time Document Collaboration & Word Sweep */}
        <About />

        {/* Section 3: Statement + Floating Tiles + 3D Phone */}
        <Statement />

        {/* Section 4: Footer with Expanding CTA Pill */}
        <Footer />
      </main>
    </div>
  );
}
