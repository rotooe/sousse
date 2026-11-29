import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { IMAGES } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const indicatorLineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Gentle, subtle 3D mouse parallax strictly on the background photo (never moving text)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      target.x = (e.clientX / innerWidth - 0.5) * 2;
      target.y = (e.clientY / innerHeight - 0.5) * 2;
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `perspective(1600px) rotateX(${(-current.y * 0.65).toFixed(
          3
        )}deg) rotateY(${(current.x * 0.85).toFixed(3)}deg) translate3d(${(-current.x * 8).toFixed(
          2
        )}px, ${(-current.y * 6).toFixed(2)}px, 0) scale(1.05)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  // Smooth GSAP entrance & gentle ScrollTrigger zoom
  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      if (indicatorLineRef.current) {
        gsap.fromTo(
          indicatorLineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 1.5,
            repeat: -1,
            ease: 'power1.inOut',
            yoyo: true,
          }
        );
      }

      gsap.to('.hero-scroll-zoom', {
        scale: 1.08,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToStory = () => {
    const el = document.getElementById('story');
    el?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#071A2B] text-[#F7F4EE]"
    >
      {/* Background subtle mouse-reactive photography layer */}
      <div className="hero-scroll-zoom pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={bgLayerRef}
          className="h-full w-full will-change-transform"
          style={{ transform: 'scale(1.05)' }}
        >
          <ResilientImage
            src={IMAGES.heroRibat}
            alt="Golden sunset view of the ancient Ribat fortress, white Medina rooftops, and blue Mediterranean Sea in Sousse, Tunisia"
            loading="eager"
            objectPosition="center 45%"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071A2B] via-[#071A2B]/44 to-[#071A2B]/24"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A2B]/65 via-transparent to-[#071A2B]/20"
        />
      </div>

      {/* Static, crisp foreground text & controls for effortless reading */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-32 lg:px-12 lg:pb-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="hero-stagger mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#DFBA68]">
              Tunisia · Coastal Sahel · 35°49′N 10°38′E
            </p>

            <h1 className="hero-stagger font-serif text-[clamp(3rem,6.4vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F7F4EE]">
              SOUSSE
              <span className="block font-normal italic text-[#F7F4EE]/92 text-[clamp(1.75rem,3.3vw,3.1rem)] mt-3">
                The Pearl of the Sahel.
              </span>
            </h1>

            <p className="hero-stagger mt-7 max-w-xl text-base leading-relaxed text-[#F7F4EE]/88 sm:text-lg">
              Where History Meets the Mediterranean. Discover golden sandy beaches, ancient stone fortresses, colorful markets, and warm Tunisian hospitality by the sea.
            </p>
          </div>

          <div className="hero-stagger flex flex-col items-start justify-end gap-8 lg:col-span-4 lg:items-end">
            <MagneticButton
              onClick={scrollToStory}
              className="group gap-3 border border-[#C89B3C] bg-[#C89B3C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#071A2B] hover:bg-[#DFBA68]"
              ariaLabel="Start exploring Sousse"
            >
              <span>Start Exploring</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={scrollToStory}
              className="group flex items-center gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
              aria-label="Scroll down to learn about Sousse"
            >
              <div className="relative h-12 w-px overflow-hidden bg-[#F7F4EE]/25">
                <div
                  ref={indicatorLineRef}
                  className="h-full w-full bg-[#C89B3C] will-change-transform"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F7F4EE]/80 group-hover:text-[#DFBA68] transition-colors">
                  Scroll to Explore
                </span>
                <span className="text-xs text-[#F7F4EE]/60">
                  History, Culture &amp; Sea
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
