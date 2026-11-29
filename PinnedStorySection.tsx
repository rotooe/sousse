import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CHAPTERS } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { InteractiveTiltImage } from './InteractiveTiltImage';

gsap.registerPlugin(ScrollTrigger);

export const PinnedStorySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1900',
        pin: true,
        scrub: 0.65,
        onUpdate: (self) => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleY(${Math.max(0.05, self.progress)})`;
          }
          const idx = Math.min(
            STORY_CHAPTERS.length - 1,
            Math.floor(self.progress * STORY_CHAPTERS.length)
          );
          setActiveIndex(idx);
        },
      });
      triggerRef.current = trigger;

      return () => {
        trigger.kill();
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [prefersReducedMotion]);

  const handleSelectChapter = (idx: number) => {
    setActiveIndex(idx);
    const trigger = triggerRef.current;
    if (trigger && !prefersReducedMotion) {
      const targetProgress = (idx + 0.15) / STORY_CHAPTERS.length;
      const targetY = trigger.start + targetProgress * (trigger.end - trigger.start);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeChapter = STORY_CHAPTERS[activeIndex];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative w-full bg-[#071A2B] text-[#F7F4EE] border-t border-[#F7F4EE]/10"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-center px-6 py-20 lg:px-12 lg:py-16">
        {/* Top chapter header & interactive chapter selectors */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#F7F4EE]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DFBA68] mb-2">
              The Story of Sousse
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight">
              Three Chapters of Sea and Stone
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Historical chapters of Sousse"
            className="flex flex-wrap items-center gap-2"
          >
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectChapter(idx)}
                  className={`px-4 py-2 text-xs font-mono tracking-[0.1em] uppercase transition-colors whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] ${
                    isActive
                      ? 'border-[#C89B3C] bg-[#C89B3C] text-[#071A2B] font-semibold'
                      : 'border-[#F7F4EE]/20 bg-transparent text-[#F7F4EE]/75 hover:border-[#F7F4EE]/50 hover:text-[#F7F4EE]'
                  }`}
                >
                  {chapter.index} · {chapter.era}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column pinned storytelling canvas */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative flex flex-col justify-between lg:col-span-5 pl-6 lg:pl-8">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-0 w-px bg-[#F7F4EE]/15"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top bg-[#C89B3C] transition-transform duration-300"
                style={{
                  transform: `scaleY(${(activeIndex + 1) / STORY_CHAPTERS.length})`,
                }}
              />
            </div>

            <div key={activeChapter.id} className="space-y-5">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#DFBA68]">
                <span>Chapter {activeChapter.index}</span>
                <span aria-hidden="true">/</span>
                <span>{activeChapter.era}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.08] text-[#F7F4EE]">
                {activeChapter.title}
              </h3>

              <p className="font-serif text-lg italic text-[#14919B] sm:text-xl">
                {activeChapter.subtitle}
              </p>

              <p className="max-w-prose text-[15px] leading-[1.75] text-[#F7F4EE]/85 sm:text-base">
                {activeChapter.narrative}
              </p>
            </div>

            <div className="mt-10 border-t border-[#F7F4EE]/12 pt-6">
              <blockquote className="font-serif text-xl italic leading-relaxed text-[#F7F4EE]/92">
                “{activeChapter.quote}”
              </blockquote>
              <p className="mt-3 font-mono text-xs text-[#F7F4EE]/55 tracking-wider">
                {activeChapter.locationNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#F7F4EE]/12 bg-[#0B253C]">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <div
                    key={chapter.id}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isCurrent
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                    }`}
                  >
                    <InteractiveTiltImage
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      objectPosition={chapter.objectPosition}
                      aspectClass="h-full w-full"
                      cursorType="inspect"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2B]/65 via-transparent to-transparent"
                      />
                      <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex items-center justify-between text-xs text-[#F7F4EE]/85 font-mono">
                        <span>{chapter.title}</span>
                        <span>{chapter.era}</span>
                      </div>
                    </InteractiveTiltImage>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
