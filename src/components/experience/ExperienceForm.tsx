import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquarePlus, Send, Star } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import type { ExperienceValidationErrors } from '../../utils/experience';

interface ExperienceFormProps {
  guestName: string;
  origin: string;
  stayTypeIndex: number;
  rating: number;
  comment: string;
  errors: ExperienceValidationErrors;
  justSubmitted: boolean;
  onGuestNameChange: (value: string) => void;
  onOriginChange: (value: string) => void;
  onStayTypeChange: (index: number) => void;
  onRatingChange: (value: number) => void;
  onCommentChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
}

const LABEL_CLASS =
  'block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#132238]/75 mb-1.5';
const INPUT_CLASS =
  'w-full h-11 px-3.5 rounded-xl text-sm bg-[#FAF8F4] border border-[#132238]/15 text-[#132238] focus:outline-none focus:border-[#132238]';

export function ExperienceForm({
  guestName,
  origin,
  stayTypeIndex,
  rating,
  comment,
  errors,
  justSubmitted,
  onGuestNameChange,
  onOriginChange,
  onStayTypeChange,
  onRatingChange,
  onCommentChange,
  onSubmit,
}: ExperienceFormProps) {
  const { t } = useLanguage();

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={t.experience.formAria}
      className="lg:col-span-5 rounded-3xl bg-white border border-[#132238]/12 shadow-[0_14px_40px_rgba(19,34,56,0.05)] p-6 sm:p-8 space-y-5"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#132238] pb-3 border-b border-[#132238]/10">
        <MessageSquarePlus className="w-4 h-4 text-[#9E7B43]" aria-hidden="true" />
        <span>{t.experience.formHeading}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="exp-name" className={LABEL_CLASS}>
            {t.experience.nameLabel}
          </label>
          <input
            id="exp-name"
            type="text"
            placeholder={t.experience.namePlaceholder}
            value={guestName}
            onChange={(e) => onGuestNameChange(e.target.value)}
            className={INPUT_CLASS}
          />
          {errors.guestName && (
            <p className="mt-1 text-xs text-[#9B2226]" role="alert">
              {t.experience.errors.guestName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="exp-origin" className={LABEL_CLASS}>
            {t.experience.originLabel}
          </label>
          <input
            id="exp-origin"
            type="text"
            placeholder={t.experience.originPlaceholder}
            value={origin}
            onChange={(e) => onOriginChange(e.target.value)}
            className={INPUT_CLASS}
          />
          {errors.origin && (
            <p className="mt-1 text-xs text-[#9B2226]" role="alert">
              {t.experience.errors.origin}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div>
          <label htmlFor="exp-stay-type" className={LABEL_CLASS}>
            {t.experience.typeLabel}
          </label>
          <select
            id="exp-stay-type"
            value={stayTypeIndex}
            onChange={(e) => onStayTypeChange(Number(e.target.value))}
            className={INPUT_CLASS}
          >
            {t.experience.stayOptions.map((optionLabel, optIdx) => (
              <option key={optIdx} value={optIdx}>
                {optionLabel}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className={LABEL_CLASS}>{t.experience.ratingLabel(rating)}</span>
          <div className="h-11 px-2.5 rounded-xl bg-[#FAF8F4] border border-[#132238]/15 flex items-center gap-0.5 sm:gap-1">
            {[1, 2, 3, 4, 5].map((starValue) => {
              const active = starValue <= rating;
              return (
                <button
                  key={starValue}
                  type="button"
                  onClick={() => onRatingChange(starValue)}
                  aria-label={t.experience.rateStarAria(starValue)}
                  className="w-9 h-9 rounded-full inline-flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#132238]"
                >
                  <Star
                    className={`w-4 h-4 transition-colors ${
                      active ? 'fill-[#9E7B43] text-[#9E7B43]' : 'text-[#132238]/25'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="exp-comment" className={LABEL_CLASS}>
          {t.experience.commentLabel}
        </label>
        <textarea
          id="exp-comment"
          rows={4}
          placeholder={t.experience.commentPlaceholder}
          value={comment}
          onChange={(e) => onCommentChange(e.target.value)}
          className="w-full p-3.5 rounded-xl text-sm bg-[#FAF8F4] border border-[#132238]/15 text-[#132238] placeholder:text-[#132238]/40 focus:outline-none focus:border-[#132238]"
        />
        {errors.comment && (
          <p className="mt-1 text-xs text-[#9B2226]" role="alert">
            {t.experience.errors.comment}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.18em] bg-[#E2DACB] hover:bg-[#D6CCB8] text-[#132238] border border-[#132238]/15 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.experience.submitButton}</span>
        </button>

        <AnimatePresence>
          {justSubmitted && (
            <motion.span
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-medium text-[#1B5E3F]"
            >
              {t.experience.submittedNotice}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
