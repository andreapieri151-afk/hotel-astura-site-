import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { HOTEL_ROOMS, type AppPage } from './data/hotelData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { PageView } from './components/PageView';
import { Footer } from './components/Footer';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { getInitialPageFromHash } from './utils/navigation';
import {
  buildAcquavivaLightboxItems,
  buildHomeLightboxItems,
  buildRooftopLightboxItems,
  buildRoomsLightboxItems,
  buildTerritoryLightboxItems,
  GALLERY_LIGHTBOX_ITEMS,
} from './utils/lightboxBuilders';

function AppContent() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<AppPage>(getInitialPageFromHash);
  const [lightboxState, setLightboxState] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  const pendingScrollRafRef = useRef<number | null>(null);
  const pendingScrollTimerRef = useRef<number | null>(null);

  const clearPendingScroll = useCallback(() => {
    if (pendingScrollRafRef.current !== null) {
      window.cancelAnimationFrame(pendingScrollRafRef.current);
      pendingScrollRafRef.current = null;
    }
    if (pendingScrollTimerRef.current !== null) {
      window.clearTimeout(pendingScrollTimerRef.current);
      pendingScrollTimerRef.current = null;
    }
  }, []);

  const navigateTo = useCallback(
    (page: AppPage, sectionId?: string) => {
      clearPendingScroll();
      setLightboxState(null);
      setActivePage(page);
      const targetHash = sectionId || (page === 'home' ? 'top' : page);
      if (window.location.hash !== `#${targetHash}`) {
        window.history.replaceState(null, '', `#${targetHash}`);
      }
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      pendingScrollRafRef.current = window.requestAnimationFrame(() => {
        pendingScrollRafRef.current = null;
        pendingScrollTimerRef.current = window.setTimeout(() => {
          pendingScrollTimerRef.current = null;
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else window.scrollTo({ top: 0, behavior: 'auto' });
        }, 60);
      });
    },
    [clearPendingScroll]
  );

  useEffect(() => {
    const handleHashChange = () => {
      clearPendingScroll();
      setLightboxState(null);
      setActivePage(getInitialPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      clearPendingScroll();
    };
  }, [clearPendingScroll]);

  const homeItems = useMemo(() => buildHomeLightboxItems(t), [t]);
  const territoryItems = useMemo(() => buildTerritoryLightboxItems(t), [t]);
  const roomsItems = useMemo(() => buildRoomsLightboxItems(t), [t]);
  const acquavivaItems = useMemo(() => buildAcquavivaLightboxItems(t), [t]);
  const rooftopItems = useMemo(() => buildRooftopLightboxItems(t), [t]);

  const handlePreviewHome = useCallback((idx: number) => setLightboxState({ items: homeItems, index: idx }), [homeItems]);
  const handlePreviewTerritory = useCallback((idx: number) => setLightboxState({ items: territoryItems, index: idx }), [territoryItems]);
  const handlePreviewRoom = useCallback(
    (roomId: string) => {
      const idx = Math.max(0, HOTEL_ROOMS.findIndex((r) => r.id === roomId));
      setLightboxState({ items: roomsItems, index: idx });
    },
    [roomsItems]
  );
  const handlePreviewAcquaviva = useCallback((idx: number) => setLightboxState({ items: acquavivaItems, index: idx }), [acquavivaItems]);
  const handlePreviewRooftop = useCallback((idx: number) => setLightboxState({ items: rooftopItems, index: idx }), [rooftopItems]);
  const handlePreviewGallery = useCallback((idx: number) => setLightboxState({ items: GALLERY_LIGHTBOX_ITEMS, index: idx }), []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#132238] overflow-x-clip">
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main className="flex-1">
        <PageView
          activePage={activePage}
          onPreviewHome={handlePreviewHome}
          onPreviewTerritory={handlePreviewTerritory}
          onPreviewRoom={handlePreviewRoom}
          onPreviewAcquaviva={handlePreviewAcquaviva}
          onPreviewRooftop={handlePreviewRooftop}
          onPreviewGallery={handlePreviewGallery}
          onOpenRooftop={() => navigateTo('rooftop')}
          onOpenAcquaviva={() => navigateTo('acquaviva')}
        />
      </main>
      <Footer onNavigate={navigateTo} />
      <LightboxModal
        activeIndex={lightboxState ? lightboxState.index : null}
        items={lightboxState?.items}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIdx) => setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <AppContent />
      </MotionConfig>
    </LanguageProvider>
  );
}
