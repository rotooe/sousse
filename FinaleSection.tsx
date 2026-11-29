import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Compass } from 'lucide-react';
import { IMAGES } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

interface FinaleSectionProps {
  onOpenItinerary: () => void;
}

export const FinaleSection: React.FC<FinaleSectionProps> = ({ onOpenItinerary }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.07 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      gsap.from('.finale-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer
      id="finale"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#071A2B] text-[#F7F4EE]"
    >
      {/* Full-bleed panoramic photograph */}
      <div ref={bgRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <ResilientImage
          src={IMAGES.portKantaoui}
          alt="Warm sunset light over Port El Kantaoui harbor and the Mediterranean Sea in Sousse, Tunisia"
          objectPosition="center 55%"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071A2B] via-[#071A2B]/65 to-[#071A2B]/35"
        />
      </div>

      {/* Top hairline marker */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-20 lg:px-12">
        <div className="flex items-center justify-between border-b border-[#F7F4EE]/15 pb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#DFBA68]">
          <span>SOUSSE — The Pearl of the Sahel</span>
          <span>Tunisia</span>
        </div>
      </div>

      {/* Center / Lower Closing Invitation */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 py-16 lg:px-12">
        <div className="max-w-4xl">
          <p className="finale-reveal font-serif text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.08] text-[#F7F4EE]">
            “Some places are visited. Others are experienced.{' '}
            <span className="italic text-[#DFBA68]">Discover Sousse.</span>”
          </p>

          <p className="finale-reveal mt-6 max-w-xl text-base leading-relaxed text-[#F7F4EE]/85">
            Come walk along golden beaches, explore ancient stone landmarks, and feel the welcoming warmth of Tunisia’s Mediterranean coast.
          </p>

          <div className="finale-reveal mt-10 flex flex-wrap items-center gap-5">
            <MagneticButton
              onClick={onOpenItinerary}
              className="gap-2.5 bg-[#C89B3C] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#071A2B] hover:bg-[#DFBA68]"
            >
              <Compass className="h-4 w-4" />
              <span>Plan Your Trip</span>
            </MagneticButton>

            <MagneticButton
              onClick={scrollToTop}
              className="gap-2.5 border border-[#F7F4EE]/30 bg-[#071A2B]/50 px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-[#F7F4EE] hover:border-[#F7F4EE]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Back to Top</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Clean Editorial Footer */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-t border-[#F7F4EE]/15 pt-6 text-xs text-[#F7F4EE]/70 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-base tracking-[0.12em] text-[#F7F4EE]">
              SOUSSE — The Pearl of the Sahel
            </span>
            <span aria-hidden="true">·</span>
            <span>Where History Meets the Mediterranean</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em]">
            <a href="#story" className="hover:text-[#DFBA68] transition-colors">
              Story
            </a>
            <a href="#discover" className="hover:text-[#DFBA68] transition-colors">
              Landmarks
            </a>
            <a href="#lifestyle" className="hover:text-[#DFBA68] transition-colors">
              Lifestyle
            </a>
            <a href="#gallery" className="hover:text-[#DFBA68] transition-colors">
              Gallery
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
