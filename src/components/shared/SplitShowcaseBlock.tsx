import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  REVEAL_ANIMATE,
  REVEAL_INITIAL,
  REVEAL_TRANSITION,
  TEXT_TRANSITION,
  VIEWPORT_ONCE,
} from '../../utils/motion';
import { ResilientImage } from '../ResilientImage';

interface SplitShowcaseBlockProps {
  imageSrc: string;
  imageAlt: string;
  fallbackTitle: string;
  ariaLabel: string;
  onPreview: () => void;
  reverseOrder?: boolean;
  mobileImageFirstWhenReversed?: boolean;
  roundedClass?: string;
  objectPositionClass?: string;
  textSpacingClass?: string;
  gridClassName?: string;
  children: ReactNode;
}

export function SplitShowcaseBlock({
  imageSrc,
  imageAlt,
  fallbackTitle,
  ariaLabel,
  onPreview,
  reverseOrder = false,
  mobileImageFirstWhenReversed = false,
  roundedClass = 'rounded-none',
  objectPositionClass = 'object-center',
  textSpacingClass = 'space-y-5',
  gridClassName = 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center',
  children,
}: SplitShowcaseBlockProps) {
  const imageOrderClass = reverseOrder
    ? mobileImageFirstWhenReversed
      ? 'order-1 lg:order-2'
      : 'lg:order-2'
    : '';
  const textOrderClass = reverseOrder
    ? mobileImageFirstWhenReversed
      ? 'order-2 lg:order-1'
      : 'lg:order-1'
    : '';

  return (
    <div className={gridClassName}>
      <motion.button
        type="button"
        onClick={onPreview}
        initial={REVEAL_INITIAL}
        whileInView={REVEAL_ANIMATE}
        viewport={VIEWPORT_ONCE}
        transition={REVEAL_TRANSITION}
        aria-label={ariaLabel}
        className={`lg:col-span-6 group block w-full overflow-hidden ${roundedClass} border border-[#132238]/12 bg-[#EAE3D5] shadow-[0_18px_48px_rgba(19,34,56,0.10)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#132238] ${imageOrderClass}`}
      >
        <div className="aspect-square w-full overflow-hidden">
          <ResilientImage
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover ${objectPositionClass} group-hover:scale-105 transition-transform duration-500 ease-out`}
            fallbackTitle={fallbackTitle}
          />
        </div>
      </motion.button>

      <motion.div
        initial={REVEAL_INITIAL}
        whileInView={REVEAL_ANIMATE}
        viewport={VIEWPORT_ONCE}
        transition={TEXT_TRANSITION}
        className={`lg:col-span-6 text-center max-w-[52ch] mx-auto ${textSpacingClass} px-2 sm:px-6 ${textOrderClass}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
