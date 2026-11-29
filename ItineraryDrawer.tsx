import React, { useEffect, useState } from 'react';
import { Check, Copy, Plus, Trash2, X } from 'lucide-react';
import { DESTINATIONS } from '../data/sousseData';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

interface ItineraryDrawerProps {
  open: boolean;
  selectedIds: string[];
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onSelectPreset: (ids: string[]) => void;
}

const TRIP_TEMPLATES: { label: string; ids: string[] }[] = [
  {
    label: 'Old City Morning',
    ids: ['great-mosque', 'ribat', 'medina'],
  },
  {
    label: 'All Five Landmarks',
    ids: ['medina', 'ribat', 'great-mosque', 'archaeological-museum', 'port-el-kantaoui'],
  },
  {
    label: 'Art & Seaside',
    ids: ['archaeological-museum', 'medina', 'port-el-kantaoui'],
  },
];

export const ItineraryDrawer: React.FC<ItineraryDrawerProps> = ({
  open,
  selectedIds,
  onClose,
  onToggleSave,
  onSelectPreset,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedDestinations = DESTINATIONS.filter((d) => selectedIds.includes(d.id));
  const unselectedDestinations = DESTINATIONS.filter((d) => !selectedIds.includes(d.id));

  const copyItinerary = async () => {
    const lines = [
      'SOUSSE — The Pearl of the Sahel | Travel Plan',
      '----------------------------------------------',
      ...selectedDestinations.map(
        (d, i) => `${i + 1}. ${d.name} (${d.era}) — ${d.bestTime}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sousse Travel Planner"
      className="fixed inset-0 z-[80] flex justify-end bg-[#071A2B]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-lg flex-col justify-between bg-[#F7F4EE] text-[#141E28] shadow-2xl border-l border-[#141E28]/15 overflow-y-auto"
      >
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#141E28]/12 bg-[#F7F4EE]/95 px-6 py-5 backdrop-blur-md">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0D7377]">
                Sousse Trip Planner
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#071A2B]">
                Your Places to Visit
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close trip planner"
              className="flex h-10 w-10 items-center justify-center border border-[#141E28]/20 text-[#071A2B] hover:border-[#071A2B] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 space-y-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141E28]/60 mb-3">
                Quick Trip Ideas
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {TRIP_TEMPLATES.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onSelectPreset(preset.ids)}
                    className="border border-[#141E28]/15 bg-white/60 p-3 text-left transition-colors hover:border-[#0D7377] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]"
                  >
                    <p className="text-xs font-semibold text-[#071A2B] whitespace-nowrap">
                      {preset.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#141E28]/65">
                      {preset.ids.length} places
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141E28]/60">
                  Saved Places ({selectedDestinations.length})
                </p>
              </div>

              {selectedDestinations.length === 0 ? (
                <div className="border border-dashed border-[#141E28]/25 p-6 text-center">
                  <p className="font-serif text-xl text-[#071A2B] mb-1">No places saved yet</p>
                  <p className="text-xs text-[#141E28]/65">
                    Pick a quick trip idea above or add places below.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#141E28]/12 border-t border-b border-[#141E28]/12">
                  {selectedDestinations.map((dest, idx) => (
                    <li key={dest.id} className="flex items-center gap-4 py-4">
                      <span className="font-mono text-xs text-[#0D7377] w-5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div className="h-14 w-16 shrink-0 overflow-hidden bg-[#071A2B]">
                        <ResilientImage
                          src={dest.image}
                          alt={dest.name}
                          objectPosition={dest.objectPosition}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-lg font-medium text-[#071A2B] truncate">
                          {dest.name}
                        </p>
                        <p className="text-xs text-[#141E28]/65 truncate">
                          {dest.era} · {dest.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSave(dest.id)}
                        aria-label={`Remove ${dest.name}`}
                        className="flex h-9 w-9 items-center justify-center text-[#141E28]/50 hover:text-[#9A3412] transition-colors shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {unselectedDestinations.length > 0 && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#141E28]/60 mb-3">
                  More Places to Add
                </p>
                <div className="space-y-2">
                  {unselectedDestinations.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onClick={() => onToggleSave(dest.id)}
                      className="flex w-full items-center justify-between border border-[#141E28]/12 px-4 py-3 text-left transition-colors hover:border-[#071A2B]"
                    >
                      <div>
                        <p className="font-serif text-base font-medium text-[#071A2B]">
                          {dest.name}
                        </p>
                        <p className="text-[11px] text-[#141E28]/60">
                          {dest.era} · {dest.location}
                        </p>
                      </div>
                      <Plus className="h-4 w-4 text-[#0D7377] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 border-t border-[#141E28]/12 bg-[#F7F4EE] p-6">
          <MagneticButton
            onClick={copyItinerary}
            className="w-full gap-2.5 bg-[#071A2B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F4EE] hover:bg-[#0D7377]"
          >
            {copied ? <Check className="h-4 w-4 text-[#DFBA68]" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Plan Copied' : 'Copy Travel Plan'}</span>
          </MagneticButton>
        </div>
      </aside>
    </div>
  );
};
