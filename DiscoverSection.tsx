import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Bookmark, Check } from 'lucide-react';
import { DESTINATIONS, Destination } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { InteractiveTiltImage } from './InteractiveTiltImage';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface DiscoverSectionProps {
  selectedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectDestination: (destination: Destination) => void;
}

export const DiscoverSection: React.FC<DiscoverSectionProps> = ({
  selectedIds,
  onToggleSave,
  onSelectDestination,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.discover-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.discover-zoom-frame').forEach((frame) => {
        const img = frame.querySelector('img');
        if (!img) return;
        gsap.fromTo(
          img,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const leadDestination = DESTINATIONS[0];
  const pairOne = DESTINATIONS.slice(1, 3);
  const pairTwo = DESTINATIONS.slice(3, 5);

  const renderSaveButton = (dest: Destination) => {
    const saved = selectedIds.includes(dest.id);
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleSave(dest.id);
        }}
        className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] ${
          saved
            ? 'border-[#0D7377] bg-[#0D7377] text-[#F7F4EE]'
            : 'border-[#141E28]/20 bg-transparent text-[#141E28] hover:border-[#141E28]'
        }`}
        aria-pressed={saved}
      >
        {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
        <span>{saved ? 'Saved' : 'Save Place'}</span>
      </button>
    );
  };

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="relative w-full bg-[#F7F4EE] text-[#141E28] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header */}
        <div className="discover-reveal mb-16 grid grid-cols-1 items-end gap-8 border-b border-[#141E28]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0D7377] mb-3">
              Discover Sousse
            </p>
            <h2 className="font-serif text-[clamp(2.35rem,4.4vw,3.9rem)] font-medium leading-[1.03] text-[#071A2B]">
              Five Must-See Places in Sousse
            </h2>
          </div>
          <p className="lg:col-span-5 max-w-md text-[15px] leading-relaxed text-[#141E28]/78 lg:justify-self-end">
            Click any landmark to read its full story, see the best time of day to visit, and add it to your travel plan.
          </p>
        </div>

        {/* 1. Lead Feature: The Medina of Sousse */}
        <article className="discover-reveal mb-20 grid grid-cols-1 items-stretch gap-10 border-b border-[#141E28]/12 pb-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div
              onClick={() => onSelectDestination(leadDestination)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDestination(leadDestination);
                }
              }}
              className="discover-zoom-frame group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              <InteractiveTiltImage
                src={leadDestination.image}
                alt={leadDestination.imageAlt}
                objectPosition={leadDestination.objectPosition}
                aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                cursorType="explore"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2B]/32 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-50"
                />
              </InteractiveTiltImage>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5 py-2">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#141E28]/60 mb-4">
                <span className="text-[#0D7377] font-medium">{leadDestination.index}</span>
                <span aria-hidden="true">·</span>
                <span>{leadDestination.era}</span>
                <span aria-hidden="true">·</span>
                <span>{leadDestination.location}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.08] text-[#071A2B] mb-4">
                {leadDestination.name}
              </h3>

              <p className="font-serif text-lg italic text-[#0D7377] mb-5">
                {leadDestination.kicker}
              </p>

              <p className="text-[15px] leading-[1.75] text-[#141E28]/82 mb-6">
                {leadDestination.summary}
              </p>

              <div className="border-t border-[#141E28]/10 pt-4 text-xs text-[#141E28]/70 space-y-1.5">
                <p>
                  <strong className="font-medium text-[#071A2B]">Best Light:</strong>{' '}
                  {leadDestination.bestTime}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={() => onSelectDestination(leadDestination)}
                className="gap-2.5 bg-[#071A2B] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F4EE] hover:bg-[#0D7377]"
              >
                <span>Read More</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              {renderSaveButton(leadDestination)}
            </div>
          </div>
        </article>

        {/* 2. Pair One: The Ribat & The Great Mosque */}
        <div className="mb-20 grid grid-cols-1 gap-12 border-b border-[#141E28]/12 pb-20 lg:grid-cols-12 lg:gap-12">
          {pairOne.map((dest, idx) => (
            <article
              key={dest.id}
              className={`discover-reveal flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div>
                <div
                  onClick={() => onSelectDestination(dest)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDestination(dest);
                    }
                  }}
                  className="discover-zoom-frame group cursor-pointer mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                >
                  <InteractiveTiltImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    objectPosition={dest.objectPosition}
                    aspectClass={idx === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                    cursorType="explore"
                  />
                </div>

                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#141E28]/60 mb-3">
                  <span className="text-[#0D7377] font-medium">{dest.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.era}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.location}</span>
                </div>

                <h3 className="font-serif text-3xl font-medium leading-tight text-[#071A2B] mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="text-left hover:text-[#0D7377] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {dest.name}
                  </button>
                </h3>

                <p className="text-[15px] leading-[1.7] text-[#141E28]/80 max-w-xl mb-6">
                  {dest.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="inline-flex items-center gap-2 border-b border-[#071A2B] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#071A2B] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Full Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {renderSaveButton(dest)}
              </div>
            </article>
          ))}
        </div>

        {/* 3. Pair Two: Sousse Archaeological Museum & Port El Kantaoui */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {pairTwo.map((dest, idx) => (
            <article
              key={dest.id}
              className={`discover-reveal flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-5' : 'lg:col-span-7'
              }`}
            >
              <div>
                <div
                  onClick={() => onSelectDestination(dest)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDestination(dest);
                    }
                  }}
                  className="discover-zoom-frame group cursor-pointer mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                >
                  <InteractiveTiltImage
                    src={dest.image}
                    alt={dest.imageAlt}
                    objectPosition={dest.objectPosition}
                    aspectClass={idx === 0 ? 'aspect-[4/3]' : 'aspect-[16/10]'}
                    cursorType="explore"
                  />
                </div>

                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#141E28]/60 mb-3">
                  <span className="text-[#0D7377] font-medium">{dest.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.era}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.location}</span>
                </div>

                <h3 className="font-serif text-3xl font-medium leading-tight text-[#071A2B] mb-3">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="text-left hover:text-[#0D7377] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {dest.name}
                  </button>
                </h3>

                <p className="text-[15px] leading-[1.7] text-[#141E28]/80 max-w-xl mb-6">
                  {dest.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectDestination(dest)}
                  className="inline-flex items-center gap-2 border-b border-[#071A2B] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#071A2B] hover:border-[#0D7377] hover:text-[#0D7377] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Full Story</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {renderSaveButton(dest)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
