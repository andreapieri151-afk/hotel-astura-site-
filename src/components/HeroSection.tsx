import { memo } from 'react';
import { motion } from 'motion/react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { TEXT_TRANSITION } from '../utils/motion';
import { ResilientImage } from './ResilientImage';

export interface HeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  objectPositionClass?: string;
  title?: string;
  isPrimaryHero?: boolean;
}

const TITLE_TRANSITION = TEXT_TRANSITION;

export const HeroSection = memo(function HeroSection({
  imageSrc = HOTEL_IMAGES.torreAsturaDusk,
  imageAlt = 'Torre Astura al tramonto sul mare con il ponte ad archi lungo la costa di Nettuno',
  objectPositionClass = 'object-center',
  title,
  isPrimaryHero = false,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-[#09121F] flex items-center"
    >
      {/* Full-Screen Hero Photograph */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={imageSrc}
          alt={imageAlt}
          priority={isPrimaryHero}
          loading={isPrimaryHero ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={isPrimaryHero ? 'high' : undefined}
          className={`w-full h-full object-cover ${objectPositionClass}`}
          fallbackTitle="Astura Palace Hotel · Nettuno"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#09121F]/35 to-transparent pointer-events-none"
        />
        {title && (
          <>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#09121F]/36 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#09121F]/48 via-[#09121F]/16 to-transparent pointer-events-none"
            />
          </>
        )}
      </div>

      {title && (
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-14 py-24 text-left">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={TITLE_TRANSITION}
            className="max-w-xl sm:max-w-2xl"
          >
            <h1
              className="font-serif text-[#FAF8F4] font-normal tracking-[-0.015em] leading-[1.08] text-balance drop-shadow-[0_6px_24px_rgba(9,18,31,0.75)]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 4rem)' }}
            >
              {title}
            </h1>
          </motion.div>
        </div>
      )}
    </section>
  );
});
