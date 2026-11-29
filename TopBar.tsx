import React, { useEffect, useState } from 'react';
import { MagneticButton } from './MagneticButton';

interface TopBarProps {
  itineraryCount: number;
  onOpenItinerary: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Landmarks', href: '#discover' },
  { label: 'Lifestyle', href: '#lifestyle' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Horizon', href: '#finale' },
];

export const TopBar: React.FC<TopBarProps> = ({ itineraryCount, onOpenItinerary }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A2B]/88 backdrop-blur-md border-b border-[#F7F4EE]/12 py-3.5'
          : 'bg-gradient-to-b from-[#071A2B]/70 via-[#071A2B]/25 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#hero"
          className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#F7F4EE] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
        >
          SOUSSE
        </a>

        {/* Zone 2: Clean single-line editorial navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.06em] text-[#F7F4EE]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#F7F4EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-[#C89B3C] transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <MagneticButton
            onClick={onOpenItinerary}
            className="border border-[#C89B3C]/70 bg-[#071A2B]/60 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F4EE] hover:bg-[#C89B3C] hover:text-[#071A2B] hover:border-[#C89B3C]"
            ariaLabel="Open Sousse Travel Planner"
          >
            {itineraryCount > 0 ? `My Trip (${itineraryCount})` : 'Plan Trip'}
          </MagneticButton>
        </div>
      </div>
    </header>
  );
};
