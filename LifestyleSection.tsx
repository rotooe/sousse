import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES, LIFESTYLE_CHAPTERS } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { InteractiveTiltImage } from './InteractiveTiltImage';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export const LifestyleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxFrontRef = useRef<HTMLDivElement>(null);
  const parallaxBackRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(LIFESTYLE_CHAPTERS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeChapter =
    LIFESTYLE_CHAPTERS.find((c) => c.id === activeId) || LIFESTYLE_CHAPTERS[0];

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (parallaxBackRef.current) {
        gsap.fromTo(
          parallaxBackRef.current,
          { y: 22 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (parallaxFrontRef.current) {
        gsap.fromTo(
          parallaxFrontRef.current,
          { y: -14 },
          {
            y: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="lifestyle"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#071A2B] text-[#F7F4EE] py-24 lg:py-32 border-t border-[#F7F4EE]/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Editorial Intro */}
        <div className="mb-14 grid grid-cols-1 items-end gap-8 border-b border-[#F7F4EE]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFBA68] mb-3">
              The Mediterranean Lifestyle
            </p>
            <h2 className="font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-medium leading-[1.03]">
              Sunny Beaches, Local Flavors &amp; Lively Markets
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-md text-[15px] leading-relaxed text-[#F7F4EE]/78 lg:justify-self-end">
            From peaceful morning swims at Boujaafar Beach to sweet mint tea by the harbor, life in Sousse moves at a warm, welcoming pace.
          </p>
        </div>

        {/* Main Parallax & Lifestyle Composition */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 space-y-6">
            <div className="divide-y divide-[#F7F4EE]/12 border-t border-b border-[#F7F4EE]/12">
              {LIFESTYLE_CHAPTERS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-expanded={isActive}
                    className="group w-full py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tracking-widest transition-colors ${
                            isActive ? 'text-[#DFBA68]' : 'text-[#F7F4EE]/45 group-hover:text-[#F7F4EE]/80'
                          }`}
                        >
                          {item.index}
                        </span>
                        <h3
                          className={`font-serif text-2xl sm:text-[1.7rem] font-medium transition-colors ${
                            isActive ? 'text-[#F7F4EE]' : 'text-[#F7F4EE]/60 group-hover:text-[#F7F4EE]'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`font-mono text-xs transition-transform duration-300 ${
                          isActive ? 'text-[#DFBA68] rotate-45' : 'text-[#F7F4EE]/40'
                        }`}
                      >
                        +
                      </span>
                    </div>

                    {isActive && (
                      <div className="mt-4 pl-8 space-y-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14919B]">
                          {item.kicker}
                        </p>
                        <p className="text-[15px] leading-[1.7] text-[#F7F4EE]/85">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <p className="font-serif text-xl italic text-[#DFBA68] mb-2">
                {activeChapter.detailTitle}
              </p>
              <p className="text-sm leading-relaxed text-[#F7F4EE]/75 max-w-md">
                {activeChapter.detailBody}
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-7 pb-12 lg:pb-20">
            <div ref={parallaxBackRef} className="will-change-transform lg:pl-10">
              <InteractiveTiltImage
                src={activeChapter.image}
                alt={activeChapter.imageAlt}
                objectPosition={activeChapter.objectPosition}
                aspectClass="aspect-[4/3]"
                cursorType="inspect"
                className="border border-[#F7F4EE]/15"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2B]/48 via-transparent to-transparent"
                />
              </InteractiveTiltImage>
            </div>

            <div
              ref={parallaxFrontRef}
              className="mt-6 w-full sm:w-3/5 lg:absolute lg:-bottom-4 lg:left-0 lg:mt-0 lg:w-[46%] will-change-transform border border-[#F7F4EE]/20 bg-[#0B253C] shadow-2xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={
                    activeChapter.id === 'beaches'
                      ? IMAGES.portKantaoui
                      : IMAGES.lifestyleCoast
                  }
                  alt="Mediterranean coastline and Tunisian dining in Sousse"
                  objectPosition={
                    activeChapter.id === 'beaches' ? 'center center' : 'center 80%'
                  }
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-[11px] font-mono uppercase tracking-[0.14em] text-[#F7F4EE]/80">
                <span>Sousse Coast</span>
                <span className="text-[#DFBA68]">Tunisia</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
