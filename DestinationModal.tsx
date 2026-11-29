import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, MapPin, Sun, X } from 'lucide-react';
import { DESTINATIONS, Destination } from '../data/sousseData';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

interface DestinationModalProps {
  destination: Destination | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onNavigate: (destination: Destination) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  isSaved,
  onClose,
  onToggleSave,
  onNavigate,
}) => {
  useEffect(() => {
    if (!destination) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  const currentIdx = DESTINATIONS.findIndex((d) => d.id === destination.id);
  const prevDest = DESTINATIONS[(currentIdx - 1 + DESTINATIONS.length) % DESTINATIONS.length];
  const nextDest = DESTINATIONS[(currentIdx + 1) % DESTINATIONS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={destination.name}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-[#071A2B]/80 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto bg-[#F7F4EE] text-[#141E28] shadow-2xl border border-[#141E28]/15"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#141E28]/12 bg-[#F7F4EE]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#0D7377]">
            <span>Landmark {destination.index}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#141E28]/60">{destination.era}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close landmark details"
            className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-[#071A2B]">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px]">
              <ResilientImage
                src={destination.image}
                alt={destination.imageAlt}
                objectPosition={destination.objectPosition}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="font-serif text-base italic text-[#0D7377] mb-2">
                {destination.kicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#071A2B] mb-5">
                {destination.name}
              </h2>

              <p className="text-[15px] leading-[1.78] text-[#141E28]/85 mb-6">
                {destination.story}
              </p>

              {/* Verified Landmark Facts */}
              <dl className="divide-y divide-[#141E28]/10 border-t border-b border-[#141E28]/10 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#141E28]/55 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0D7377]" />
                    <span>Location</span>
                  </dt>
                  <dd className="sm:col-span-2 text-xs text-[#071A2B] font-medium">
                    {destination.location}
                  </dd>
                </div>

                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#141E28]/55 flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-[#C89B3C]" />
                    <span>Best Light</span>
                  </dt>
                  <dd className="sm:col-span-2 text-xs leading-relaxed text-[#141E28]/80">
                    {destination.bestTime}
                  </dd>
                </div>

                <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#141E28]/55">
                    What to See
                  </dt>
                  <dd className="sm:col-span-2 text-xs leading-relaxed text-[#141E28]/80">
                    {destination.highlight}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton
                onClick={() => onToggleSave(destination.id)}
                className={`gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] ${
                  isSaved
                    ? 'bg-[#0D7377] text-[#F7F4EE]'
                    : 'bg-[#071A2B] text-[#F7F4EE] hover:bg-[#0D7377]'
                }`}
              >
                {isSaved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                <span>{isSaved ? 'Saved to Plan' : 'Add to Plan'}</span>
              </MagneticButton>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(prevDest)}
                  aria-label={`Previous: ${prevDest.name}`}
                  className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(nextDest)}
                  aria-label={`Next: ${nextDest.name}`}
                  className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
