import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  GalleryHorizontalEnd,
  LayoutGrid,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { SITE_GALLERY_PHOTOS, type GalleryCategory } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { EASE_OUT_EXPO } from '../utils/motion';
import { ResilientImage } from './ResilientImage';
import { EditorialHeader } from './shared/EditorialHeader';

interface GallerySectionProps {
  onPreviewPhoto?: (index: number) => void;
}

type GalleryFilter = 'all' | GalleryCategory;
type ViewMode = 'grid' | 'slideshow';

const FILTER_ORDER: GalleryFilter[] = [
  'all',
  'hotel',
  'rooms',
  'restaurant',
  'rooftop',
  'territory',
];

const SLIDE_TRANSITION = { duration: 0.38, ease: EASE_OUT_EXPO };
const VIEW_TRANSITION = { duration: 0.26, ease: EASE_OUT_EXPO };
const INDICATOR_TRANSITION = { duration: 0.28, ease: EASE_OUT_EXPO };

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 28 : -28,
    scale: 0.988,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -28 : 28,
    scale: 0.988,
  }),
};

export const GallerySection = memo(function GallerySection({ onPreviewPhoto }: GallerySectionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const indexedPhotos = useMemo(
    () => SITE_GALLERY_PHOTOS.map((photo, originalIndex) => ({ photo, originalIndex })),
    []
  );

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return indexedPhotos;
    return indexedPhotos.filter(({ photo }) => photo.category === activeCategory);
  }, [activeCategory, indexedPhotos]);

  const safeSlideIndex =
    filteredPhotos.length > 0 ? Math.min(slideIndex, filteredPhotos.length - 1) : 0;
  const currentSlide = filteredPhotos[safeSlideIndex] ?? filteredPhotos[0];

  const handleSelectCategory = useCallback((cat: GalleryFilter) => {
    setActiveCategory(cat);
    setSlideIndex(0);
    setSlideDirection(1);
  }, []);

  const handleStepSlide = useCallback(
    (delta: number) => {
      if (filteredPhotos.length === 0) return;
      setSlideDirection(delta >= 0 ? 1 : -1);
      setSlideIndex((prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length);
    },
    [filteredPhotos.length]
  );

  const handleJumpSlide = useCallback(
    (nextIndex: number) => {
      if (nextIndex === safeSlideIndex) return;
      setSlideDirection(nextIndex > safeSlideIndex ? 1 : -1);
      setSlideIndex(nextIndex);
    },
    [safeSlideIndex]
  );

  useEffect(() => {
    if (viewMode !== 'slideshow' || !isPlaying || filteredPhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setSlideIndex((prev) => (prev + 1) % filteredPhotos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [viewMode, isPlaying, filteredPhotos.length]);

  useEffect(() => {
    if (viewMode !== 'slideshow' || !currentSlide) return;
    const thumb = thumbRefs.current[currentSlide.photo.id];
    thumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [viewMode, currentSlide]);

  useEffect(() => {
    if (viewMode !== 'slideshow') return;
    const handleKey = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (e.key === 'ArrowRight') handleStepSlide(1);
      else if (e.key === 'ArrowLeft') handleStepSlide(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewMode, handleStepSlide]);

  return (
    <section
      id="gallery"
      aria-label={t.gallery.sectionAria}
      className="min-h-screen bg-[#FAF8F4] pt-24 sm:pt-28 pb-16 sm:pb-24 text-[#132238]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-6 sm:py-10">
          <EditorialHeader
            badge={t.gallery.badge}
            heading={t.gallery.heading}
            intro={t.gallery.intro}
          >
            <p className="mt-4 text-xs sm:text-[13px] font-medium text-[#132238]/60 tabular-nums">
              {t.gallery.countLabel(filteredPhotos.length)}
            </p>
          </EditorialHeader>

          {/* Interactive Filter & View Mode Toolbar */}
          <div className="mt-10 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-y border-[#132238]/10 py-4">
            <div
              role="group"
              aria-label={t.gallery.filterAria}
              className="flex items-center gap-1 p-1 rounded-xl bg-[#EFECE5] border border-[#132238]/10 overflow-x-auto"
            >
              {FILTER_ORDER.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    aria-pressed={isActive}
                    className={`relative min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#132238] ${
                      isActive
                        ? 'text-[#132238]'
                        : 'text-[#132238]/65 hover:text-[#132238]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-active-category"
                        transition={INDICATOR_TRANSITION}
                        className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#132238]/8"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{t.gallery.categories[cat]}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={t.gallery.viewModeAria}
              className="inline-flex self-start lg:self-auto items-center gap-1 p-1 rounded-xl bg-[#EFECE5] border border-[#132238]/10 shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  setViewMode('grid');
                  setIsPlaying(false);
                }}
                aria-pressed={viewMode === 'grid'}
                className={`relative inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#132238] ${
                  viewMode === 'grid'
                    ? 'text-[#132238]'
                    : 'text-[#132238]/65 hover:text-[#132238]'
                }`}
              >
                {viewMode === 'grid' && (
                  <motion.span
                    layoutId="gallery-view-mode"
                    transition={INDICATOR_TRANSITION}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#132238]/8"
                    aria-hidden="true"
                  />
                )}
                <LayoutGrid className="relative z-10 w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                <span className="relative z-10">{t.gallery.gridModeLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('slideshow')}
                aria-pressed={viewMode === 'slideshow'}
                className={`relative inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#132238] ${
                  viewMode === 'slideshow'
                    ? 'text-[#132238]'
                    : 'text-[#132238]/65 hover:text-[#132238]'
                }`}
              >
                {viewMode === 'slideshow' && (
                  <motion.span
                    layoutId="gallery-view-mode"
                    transition={INDICATOR_TRANSITION}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs border border-[#132238]/8"
                    aria-hidden="true"
                  />
                )}
                <GalleryHorizontalEnd
                  className="relative z-10 w-3.5 h-3.5 text-[#9E7B43]"
                  aria-hidden="true"
                />
                <span className="relative z-10">{t.gallery.slideshowModeLabel}</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key={`grid-${activeCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={VIEW_TRANSITION}
                className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5"
              >
                {filteredPhotos.map(({ photo, originalIndex }, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onPreviewPhoto?.(originalIndex)}
                    aria-label={t.gallery.zoomPhotoAria(idx + 1, filteredPhotos.length)}
                    className="group relative block w-full mb-4 sm:mb-5 break-inside-avoid overflow-hidden rounded-none border border-[#132238]/12 hover:border-[#9E7B43]/55 bg-[#EAE3D5] text-left cursor-pointer transition-[border-color,box-shadow] duration-300 hover:shadow-[0_18px_42px_rgba(19,34,56,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#132238]"
                  >
                    <ResilientImage
                      src={photo.image}
                      alt={photo.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto object-cover will-change-transform group-hover:scale-[1.045] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      fallbackTitle={photo.label}
                    />

                    {/* Hover & Focus Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09121F]/85 via-[#09121F]/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />

                    {/* Top-right Expand Affordance */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FAF8F4]/92 text-[#132238] shadow-sm flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>

                    {/* Bottom Gliding Caption */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2DACB]">
                        {t.gallery.categories[photo.category]}
                      </span>
                      <span className="block mt-1 font-serif text-lg sm:text-xl text-[#FAF8F4] leading-snug">
                        {photo.label}
                      </span>
                    </div>
                  </button>
                ))}
              </motion.div>
            ) : (
              currentSlide && (
                <motion.div
                  key={`slideshow-${activeCategory}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={VIEW_TRANSITION}
                  className="space-y-5"
                >
                  {/* Main Slideshow Stage */}
                  <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[68vh] overflow-hidden bg-[#0B1422] border border-[#132238]/12 shadow-[0_20px_56px_rgba(19,34,56,0.12)]">
                    <AnimatePresence mode="wait" custom={slideDirection}>
                      <motion.div
                        key={currentSlide.photo.id}
                        custom={slideDirection}
                        variants={SLIDE_VARIANTS}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={SLIDE_TRANSITION}
                        className="w-full h-full"
                      >
                        <button
                          type="button"
                          onClick={() => onPreviewPhoto?.(currentSlide.originalIndex)}
                          aria-label={t.gallery.zoomPhotoAria(
                            safeSlideIndex + 1,
                            filteredPhotos.length
                          )}
                          className="group relative block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <ResilientImage
                            src={currentSlide.photo.image}
                            alt={currentSlide.photo.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain bg-[#0B1422] group-hover:scale-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                            fallbackTitle={currentSlide.photo.label}
                          />

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#09121F]/88 via-[#09121F]/40 to-transparent"
                          />

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 text-left text-[#FAF8F4]">
                            <div>
                              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2DACB]">
                                {t.gallery.categories[currentSlide.photo.category]}
                              </span>
                              <p className="mt-1 font-serif text-xl sm:text-3xl font-normal text-balance">
                                {currentSlide.photo.label}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs sm:text-sm font-medium tabular-nums text-[#FAF8F4]/85">
                              {safeSlideIndex + 1} / {filteredPhotos.length}
                            </span>
                          </div>
                        </button>
                      </motion.div>
                    </AnimatePresence>

                    {filteredPhotos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleStepSlide(-1)}
                          aria-label={t.gallery.prevSlideAria}
                          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F4]/90 hover:bg-[#FAF8F4] text-[#132238] shadow-md flex items-center justify-center transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStepSlide(1)}
                          aria-label={t.gallery.nextSlideAria}
                          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FAF8F4]/90 hover:bg-[#FAF8F4] text-[#132238] shadow-md flex items-center justify-center transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                        >
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Slideshow Controls Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {filteredPhotos.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setIsPlaying((prev) => !prev)}
                          aria-label={isPlaying ? t.gallery.pauseAria : t.gallery.playAria}
                          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full bg-[#EFECE5] hover:bg-[#E2DACB] border border-[#132238]/12 text-xs font-semibold uppercase tracking-[0.14em] text-[#132238] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                        >
                          {isPlaying ? (
                            <Pause className="w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                          ) : (
                            <Play className="w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                          )}
                          <span>{isPlaying ? t.gallery.pauseAria : t.gallery.playAria}</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onPreviewPhoto?.(currentSlide.originalIndex)}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#EFECE5] hover:bg-[#E2DACB] border border-[#132238]/12 text-xs font-semibold uppercase tracking-[0.14em] text-[#132238] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                      <span>{t.gallery.openFullscreenLabel}</span>
                    </button>
                  </div>

                  {/* Thumbnail Rail */}
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1">
                    {filteredPhotos.map(({ photo }, idx) => {
                      const isSelected = idx === safeSlideIndex;
                      return (
                        <button
                          key={photo.id}
                          ref={(el) => {
                            thumbRefs.current[photo.id] = el;
                          }}
                          type="button"
                          onClick={() => handleJumpSlide(idx)}
                          aria-label={photo.label}
                          aria-current={isSelected ? 'true' : undefined}
                          className={`relative shrink-0 w-20 h-14 sm:w-24 sm:h-16 overflow-hidden bg-[#EAE3D5] cursor-pointer transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-[#132238] ${
                            isSelected ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                          }`}
                        >
                          <ResilientImage
                            src={photo.image}
                            alt={photo.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            fallbackTitle={photo.label}
                          />
                          {isSelected && (
                            <motion.span
                              layoutId="slideshow-active-thumb"
                              transition={INDICATOR_TRANSITION}
                              className="pointer-events-none absolute inset-0 border-2 border-[#9E7B43]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
});
