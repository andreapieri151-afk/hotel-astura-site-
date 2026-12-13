import { AnimatePresence, motion } from 'motion/react';
import { Trash2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { GuestExperience } from '../../utils/experience';
import { EASE_OUT_EXPO } from '../../utils/motion';

interface ExperienceListProps {
  experiences: GuestExperience[];
  onDelete: (id: string) => void;
}

const CARD_TRANSITION = { duration: 0.28, ease: EASE_OUT_EXPO };

export function ExperienceList({ experiences, onDelete }: ExperienceListProps) {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-7">
      {experiences.length === 0 ? (
        <div className="p-10 sm:p-14 rounded-3xl bg-white border border-[#132238]/12 shadow-[0_14px_40px_rgba(19,34,56,0.05)] text-center">
          <p className="font-serif text-2xl sm:text-3xl font-normal text-[#132238]">
            {t.experience.emptyHeading}
          </p>
          <p className="mt-3 text-sm text-[#132238]/70 max-w-md mx-auto leading-[1.8]">
            {t.experience.emptyBody}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {experiences.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={CARD_TRANSITION}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-[#132238]/12 shadow-[0_10px_28px_rgba(19,34,56,0.04)]"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#132238]/65">
                    <span className="font-semibold text-[#9E7B43] tabular-nums">
                      {item.rating} / 5
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.stayType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.createdAt}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={t.experience.deleteAria(item.guestName)}
                    className="p-2 rounded-full text-[#132238]/45 hover:text-[#9B2226] hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="font-serif text-xl sm:text-2xl font-normal text-[#132238] leading-snug">
                  “{item.comment}”
                </p>

                <div className="mt-4 text-sm text-[#132238]/75">
                  <span className="font-semibold text-[#132238]">{item.guestName}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{item.origin}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
