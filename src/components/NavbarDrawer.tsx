import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Globe, X } from 'lucide-react';
import type { AppPage } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { LOCALE_OPTIONS } from '../i18n/translations';

interface NavbarDrawerProps {
  open: boolean;
  activePage: AppPage;
  onClose: () => void;
  onSelectLink: (page: AppPage, sectionId?: string) => void;
}

const EASE_SILK = [0.25, 0.1, 0.25, 1] as const;
const BACKDROP_TRANSITION = { duration: 0.22, ease: EASE_SILK };
const DRAWER_ENTER = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  transition: { duration: 0.28, ease: EASE_SILK },
};
const DRAWER_EXIT = {
  opacity: 0,
  x: -24,
  y: -8,
  scale: 0.96,
  transition: { duration: 0.2, ease: EASE_SILK },
};

export function NavbarDrawer({ open, activePage, onClose, onSelectLink }: NavbarDrawerProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <AnimatePresence>
      {open && (
        <div
          id="hotel-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.drawerAria}
          className="fixed inset-0 z-50 flex"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={BACKDROP_TRANSITION}
            onClick={onClose}
            className="fixed inset-0 bg-[#09121F]/65"
          />

          <motion.nav
            aria-label={t.nav.drawerNavAria}
            initial={{ opacity: 0, x: -32, y: -10, scale: 0.95 }}
            animate={DRAWER_ENTER}
            exit={DRAWER_EXIT}
            className="relative z-10 m-3 sm:m-5 self-start origin-top-left w-[calc(100%-1.5rem)] max-w-md max-h-[calc(100svh-2rem)] bg-[#FAF8F4] text-[#132238] rounded-3xl p-5 sm:p-6 shadow-[0_24px_64px_rgba(9,18,31,0.28)] border border-[#132238]/12 overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#132238]/10">
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.closeMenuAria}
                className="inline-flex items-center justify-center w-[42px] h-[42px] shrink-0 rounded-full bg-[#EFECE5] hover:bg-[#E2DACB] border border-[#132238]/12 text-[#132238] hover:text-[#9E7B43] shadow-[0_6px_18px_rgba(19,34,56,0.08)] transition-colors duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132238]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                role="group"
                aria-label={t.nav.languageSwitcherAria}
                className="inline-flex items-center gap-0.5 min-h-[42px] p-1 rounded-full bg-[#EFECE5] border border-[#132238]/12 shadow-[0_6px_18px_rgba(19,34,56,0.06)]"
              >
                <Globe className="w-3.5 h-3.5 text-[#9E7B43] ml-2 mr-1 shrink-0" aria-hidden="true" />
                {LOCALE_OPTIONS.map((opt) => {
                  const isSelected = locale === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLocale(opt.code)}
                      aria-pressed={isSelected}
                      aria-label={opt.nativeLabel}
                      className={`min-h-[32px] px-2.5 sm:px-3 rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#132238] ${
                        isSelected
                          ? 'bg-[#132238] text-[#FAF8F4] shadow-xs'
                          : 'text-[#132238]/75 hover:text-[#132238] hover:bg-[#E2DACB]/60'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="divide-y divide-[#132238]/10 pt-1">
              {t.nav.links.map((item) => {
                const isCurrent =
                  (item.page === 'home' && activePage === 'home') ||
                  (item.page !== 'home' && activePage === item.page);

                return (
                  <li key={item.page}>
                    <button
                      type="button"
                      onClick={() => onSelectLink(item.page, item.sectionId)}
                      className="group w-full py-3 sm:py-3.5 text-left flex items-center justify-between gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#132238]"
                    >
                      <span
                        className={`block font-serif text-lg sm:text-[1.35rem] leading-snug font-medium transition-colors ${
                          isCurrent ? 'text-[#9E7B43]' : 'text-[#132238] group-hover:text-[#9E7B43]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${
                          isCurrent ? 'text-[#9E7B43]' : 'text-[#132238]/40 group-hover:text-[#132238]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
}
