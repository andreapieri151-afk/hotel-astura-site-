import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  REVEAL_ANIMATE,
  REVEAL_INITIAL,
  REVEAL_TRANSITION,
  VIEWPORT_ONCE,
} from '../../utils/motion';

interface EditorialHeaderProps {
  badge: string;
  badgeTextClassName?: string;
  heading?: string;
  headingId?: string;
  headingSizeClamp?: string;
  intro: string;
  introClassName?: string;
  containerClassName?: string;
  children?: ReactNode;
}

export function EditorialHeader({
  badge,
  badgeTextClassName = 'text-lg',
  heading,
  headingId,
  headingSizeClamp = 'clamp(2.25rem, 4.2vw, 3.7rem)',
  intro,
  introClassName,
  containerClassName = 'max-w-3xl mx-auto text-center',
  children,
}: EditorialHeaderProps) {
  const defaultIntroClass = `${heading ? 'mt-5 ' : ''}text-sm sm:text-base text-[#132238]/80 leading-[1.85] max-w-[56ch] mx-auto`;

  return (
    <motion.div
      initial={REVEAL_INITIAL}
      whileInView={REVEAL_ANIMATE}
      viewport={VIEWPORT_ONCE}
      transition={REVEAL_TRANSITION}
      className={containerClassName}
    >
      <div className="inline-flex items-center justify-center gap-3 mb-4">
        <span aria-hidden="true" className="h-px w-8 bg-[#9E7B43]/60" />
        <span className={`font-serif italic ${badgeTextClassName} text-[#9E7B43]`}>{badge}</span>
        <span aria-hidden="true" className="h-px w-8 bg-[#9E7B43]/60" />
      </div>

      {heading && (
        <h2
          id={headingId}
          className="font-serif text-[#132238] font-normal tracking-[-0.015em] leading-[1.08] text-balance"
          style={{ fontSize: headingSizeClamp }}
        >
          {heading}
        </h2>
      )}

      <p className={introClassName ?? defaultIntroClass}>{intro}</p>

      {children}
    </motion.div>
  );
}
