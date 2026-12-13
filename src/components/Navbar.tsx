import { memo, useEffect, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { Menu } from 'lucide-react';
import { getEricsoftBookingUrl, type AppPage } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { NavbarDrawer } from './NavbarDrawer';

export type { AppPage } from '../data/hotelData';

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage, sectionId?: string) => void;
}

export const Navbar = memo(function Navbar({ activePage, onNavigate }: NavbarProps) {
  const { locale, t } = useLanguage();
  const bookingUrl = getEricsoftBookingUrl(locale);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 24;
    setIsScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (page: AppPage, sectionId?: string) => {
    setMenuOpen(false);
    onNavigate(page, sectionId);
  };

  const showRatesButton = activePage === 'home' || activePage === 'territorio';

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-3 sm:pt-5">
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 flex items-center justify-between gap-2">
          <div className="flex items-center justify-start shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="hotel-menu-drawer"
              aria-label={t.nav.openMenuAria}
              className={`pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-full border text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132238] ${
                isScrolled
                  ? 'bg-[#FAF8F4]/98 border-[#132238]/18 text-[#132238] shadow-[0_8px_24px_rgba(19,34,56,0.10)] hover:text-[#9E7B43]'
                  : 'bg-[#FAF8F4]/95 border-[#132238]/15 text-[#132238] shadow-[0_8px_24px_rgba(9,18,31,0.14)] hover:bg-[#FAF8F4] hover:text-[#9E7B43]'
              }`}
            >
              <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.menuButton}</span>
            </button>
          </div>

          {showRatesButton && (
            <div className="flex items-center justify-end shrink-0">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="pointer-events-auto inline-flex items-center justify-center min-h-[42px] px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#E2DACB]/96 hover:bg-[#D6CCB8] active:scale-[0.98] text-[#132238] border border-[#132238]/15 shadow-[0_8px_24px_rgba(9,18,31,0.12)] text-[10px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.16em] whitespace-nowrap transition-[background-color,transform] duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132238]"
              >
                {t.nav.ratesButton}
              </a>
            </div>
          )}
        </div>
      </header>

      <NavbarDrawer
        open={menuOpen}
        activePage={activePage}
        onClose={() => setMenuOpen(false)}
        onSelectLink={handleNavClick}
      />
    </>
  );
});
