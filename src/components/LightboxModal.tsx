import { memo, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { EASE_OUT_EXPO } from '../utils/motion';
import { ResilientImage } from './ResilientImage';

export interface LightboxItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

interface LightboxModalProps {
  activeIndex: number | null;
  items?: LightboxItem[];
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

const MODAL_TRANSITION = { duration: 0.18 };
const SLIDE_TRANSITION = { duration: 0.28, ease: EASE_OUT_EXPO };
const SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 24, scale: 0.985 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -24, scale: 0.985 }),
};

export const LightboxModal = memo(function LightboxModal({
  activeIndex,
  items = [],
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const { t } = useLanguage();
  const prevIndexRef = useRef<number | null>(activeIndex);
  const directionRef = useRef(1);

  if (activeIndex !== null && prevIndexRef.current !== null && activeIndex !== prevIndexRef.current) {
    const len = items.length;
    const isWrapForward = prevIndexRef.current === len - 1 && activeIndex === 0;
    const isWrapBackward = prevIndexRef.current === 0 && activeIndex === len - 1;
    if (isWrapForward) directionRef.current = 1;
    else if (isWrapBackward) directionRef.current = -1;
    else directionRef.current = activeIndex > prevIndexRef.current ? 1 : -1;
  }
  prevIndexRef.current = activeIndex;

  const callbacksRef = useRef({ onClose, onNavigate, activeIndex, itemsLength: items.length });
  callbacksRef.current = { onClose, onNavigate, activeIndex, itemsLength: items.length };

  const isOpen = activeIndex !== null && items.length > 0;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const { activeIndex: idx, itemsLength, onClose: close, onNavigate: nav } = callbacksRef.current;
      if (idx === null || itemsLength === 0) return;

      if (e.key === 'Escape') {
        close();
      } else if (e.key === 'ArrowRight') {
        nav((idx + 1) % itemsLength);
      } else if (e.key === 'ArrowLeft') {
        nav((idx - 1 + itemsLength) % itemsLength);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const currentItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <AnimatePresence>
      {currentItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.lightbox.galleryAria(currentItem.title)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_TRANSITION}
          className="fixed inset-0 z-50 bg-[#0B1422]/95 flex flex-col justify-between p-4 sm:p-8"
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="max-w-[1200px] w-full mx-auto flex items-center justify-between text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm font-medium tabular-nums text-[#FAF8F4]/85">
              <span>{activeIndex + 1} / {items.length}</span>
              {currentItem.label && (
                <>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{currentItem.label}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.lightbox.closeAria}
              className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/10 text-[#FAF8F4] hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative max-w-[1100px] w-full mx-auto flex-1 my-4 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
              aria-label={t.lightbox.prevAria}
              className="hidden sm:inline-flex mr-4 w-12 h-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FAF8F4] hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full max-w-[920px] aspect-[16/10] max-h-[70vh] rounded-2xl overflow-hidden bg-black/50 border border-white/15 flex items-center justify-center">
              <AnimatePresence mode="wait" custom={directionRef.current}>
                <motion.div
                  key={currentItem.id}
                  custom={directionRef.current}
                  variants={SLIDE_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={SLIDE_TRANSITION}
                  className="w-full h-full"
                >
                  <ResilientImage
                    src={currentItem.image}
                    alt={currentItem.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain bg-[#0B1422]"
                    fallbackTitle={currentItem.label || undefined}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % items.length)}
              aria-label={t.lightbox.nextAria}
              className="hidden sm:inline-flex ml-4 w-12 h-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#FAF8F4] hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption & Mobile Nav */}
          <div
            className="max-w-[900px] w-full mx-auto text-center text-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            {currentItem.title && (
              <p className="font-serif text-xl sm:text-2xl font-medium">{currentItem.title}</p>
            )}
            {currentItem.subtitle && (
              <p className="text-xs sm:text-sm text-[#FAF8F4]/75 mt-1">{currentItem.subtitle}</p>
            )}
            <div className="flex sm:hidden justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label={t.lightbox.prevAria}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-medium cursor-pointer"
              >
                {t.lightbox.prevMobile}
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label={t.lightbox.nextAria}
                className="min-h-[44px] px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-medium cursor-pointer"
              >
                {t.lightbox.nextMobile}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
