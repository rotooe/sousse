import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { DestinationModal } from './components/DestinationModal';
import { DiscoverSection } from './components/DiscoverSection';
import { FinaleSection } from './components/FinaleSection';
import { HeroSection } from './components/HeroSection';
import { HorizontalGallery } from './components/HorizontalGallery';
import { ItineraryDrawer } from './components/ItineraryDrawer';
import { LifestyleSection } from './components/LifestyleSection';
import { PinnedStorySection } from './components/PinnedStorySection';
import { TopBar } from './components/TopBar';
import { Destination } from './data/sousseData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['medina', 'ribat', 'port-el-kantaoui']);
  const [activeDestination, setActiveDestination] = useState<Destination | null>(null);
  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? window.scrollY / docHeight : 0;
      setScrollProgress(Math.min(1, Math.max(0, ratio)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    // Ensure ScrollTrigger recalculates pin bounds after fonts/images settle
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.clearTimeout(refreshTimer);
    };
  }, []);

  const handleToggleSave = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative min-h-screen bg-[#F7F4EE] text-[#141E28]">
      {/* Subtle golden reading depth hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full origin-left bg-[#C89B3C] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <CustomCursor />

      <TopBar
        itineraryCount={selectedIds.length}
        onOpenItinerary={() => setItineraryOpen(true)}
      />

      <main>
        <HeroSection />
        <PinnedStorySection />
        <DiscoverSection
          selectedIds={selectedIds}
          onToggleSave={handleToggleSave}
          onSelectDestination={setActiveDestination}
        />
        <LifestyleSection />
        <HorizontalGallery />
      </main>

      <FinaleSection onOpenItinerary={() => setItineraryOpen(true)} />

      <DestinationModal
        destination={activeDestination}
        isSaved={activeDestination ? selectedIds.includes(activeDestination.id) : false}
        onClose={() => setActiveDestination(null)}
        onToggleSave={handleToggleSave}
        onNavigate={setActiveDestination}
      />

      <ItineraryDrawer
        open={itineraryOpen}
        selectedIds={selectedIds}
        onClose={() => setItineraryOpen(false)}
        onToggleSave={handleToggleSave}
        onSelectPreset={setSelectedIds}
      />
    </div>
  );
}
