import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { GALLERY_FRAMES, GalleryFrame } from '../data/sousseData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { InteractiveTiltImage } from './InteractiveTiltImage';
import { ResilientImage } from './ResilientImage';

gsap.registerPlugin(ScrollTrigger);

export const HorizontalGallery: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [filter, setFilter] = useState<'All' | 'Heritage' | 'Coast & Life'>('All');
  const [lightboxFrame, setLightboxFrame] = useState<GalleryFrame | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const frames = useMemo(() => {
    if (filter === 'All') return GALLERY_FRAMES;
    return GALLERY_FRAMES.filter((f) => f.category === filter);
  }, [filter]);

  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);
  const dragMoved = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current || !trackWrapperRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const wrapper = trackWrapperRef.current;
      if (!track || !wrapper) return;

      const getScrollDistance = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);

      if (getScrollDistance() < 60) return;

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollDistance() + 260}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(raf);
        tween.kill();
        gsap.set(track, { clearProps: 'x' });
      };
    });

    const refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshRaf);
      mm.revert();
    };
  }, [prefersReducedMotion, frames.length, filter]);

  useEffect(() => {
    if (!lightboxFrame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxFrame(null);
      } else if (e.key === 'ArrowRight') {
        const idx = frames.findIndex((f) => f.id === lightboxFrame.id);
        setLightboxFrame(frames[(idx + 1) % frames.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = frames.findIndex((f) => f.id === lightboxFrame.id);
        setLightboxFrame(frames[(idx - 1 + frames.length) % frames.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxFrame, frames]);

  const nudgeScroll = (direction: 'prev' | 'next') => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;
    const delta = direction === 'next' ? 420 : -420;
    wrapper.scrollBy({ left: delta, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;
    isDragging.current = true;
    dragMoved.current = false;
    dragStartX.current = e.pageX - wrapper.offsetLeft;
    scrollStartLeft.current = wrapper.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackWrapperRef.current) return;
    const x = e.pageX - trackWrapperRef.current.offsetLeft;
    const walk = x - dragStartX.current;
    if (Math.abs(walk) > 6) dragMoved.current = true;
    trackWrapperRef.current.scrollLeft = scrollStartLeft.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F7F4EE] text-[#141E28] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 mb-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#141E28]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0D7377] mb-2">
              Photo Gallery
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-tight text-[#071A2B]">
              Moments Around Sousse
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label="Filter photo gallery"
              className="inline-flex items-center border border-[#141E28]/15 bg-[#EBE5D9]/60 p-1"
            >
              {(['All', 'Heritage', 'Coast & Life'] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C] ${
                      active
                        ? 'bg-[#071A2B] text-[#F7F4EE]'
                        : 'text-[#141E28]/75 hover:text-[#071A2B]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => nudgeScroll('prev')}
                aria-label="Previous gallery photos"
                className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => nudgeScroll('next')}
                aria-label="Next gallery photos"
                className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal gallery track */}
      <div
        ref={trackWrapperRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        data-cursor="drag"
        className="no-scrollbar overflow-x-auto lg:overflow-visible px-6 lg:px-12 select-none"
      >
        <div ref={trackRef} className="flex items-end gap-8 lg:gap-12 w-max pr-12">
          {frames.map((frame) => (
            <figure key={frame.id} className={`group flex-shrink-0 ${frame.widthClass}`}>
              <div
                onClick={() => {
                  if (!dragMoved.current) setLightboxFrame(frame);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxFrame(frame);
                  }
                }}
                className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
              >
                <InteractiveTiltImage
                  src={frame.image}
                  alt={frame.imageAlt}
                  objectPosition={frame.objectPosition}
                  aspectClass={frame.aspectClass}
                  cursorType="inspect"
                  className="border border-[#141E28]/10"
                />
              </div>

              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#141E28]/12 pt-3">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7377]">
                    <span>{frame.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{frame.location}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#071A2B]">
                    {frame.title}
                  </h3>
                </div>
                <span className="hidden sm:inline font-mono text-[11px] text-[#141E28]/55 whitespace-nowrap shrink-0">
                  {frame.moodTag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFrame.title}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#071A2B]/96 p-6 text-[#F7F4EE] backdrop-blur-md lg:p-10"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#F7F4EE]/12 pb-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#DFBA68]">
              <span>Photo {lightboxFrame.index}</span>
              <span aria-hidden="true">·</span>
              <span>{lightboxFrame.location}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline text-[#F7F4EE]/65">{lightboxFrame.moodTag}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxFrame(null)}
              aria-label="Close photo viewer"
              className="flex h-10 w-10 items-center justify-center border border-[#F7F4EE]/25 text-[#F7F4EE] hover:border-[#C89B3C] hover:text-[#DFBA68] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="my-auto flex max-h-[68vh] items-center justify-center py-4">
            <ResilientImage
              src={lightboxFrame.image}
              alt={lightboxFrame.imageAlt}
              objectPosition={lightboxFrame.objectPosition}
              loading="eager"
              className="max-h-[66vh] w-auto max-w-full object-contain border border-[#F7F4EE]/12"
            />
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-[#F7F4EE]/12 pt-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F7F4EE]">
                {lightboxFrame.title}
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-[#F7F4EE]/80">{lightboxFrame.caption}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const idx = frames.findIndex((f) => f.id === lightboxFrame.id);
                  setLightboxFrame(frames[(idx - 1 + frames.length) % frames.length]);
                }}
                aria-label="Previous photo"
                className="flex h-11 w-11 items-center justify-center border border-[#F7F4EE]/25 hover:border-[#C89B3C] hover:text-[#DFBA68] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = frames.findIndex((f) => f.id === lightboxFrame.id);
                  setLightboxFrame(frames[(idx + 1) % frames.length]);
                }}
                aria-label="Next photo"
                className="flex h-11 w-11 items-center justify-center border border-[#F7F4EE]/25 hover:border-[#C89B3C] hover:text-[#DFBA68] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
