import { memo, useEffect, useRef, useState, type FormEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  validateExperienceForm,
  type ExperienceValidationErrors,
  type GuestExperience,
} from '../utils/experience';
import { EditorialHeader } from './shared/EditorialHeader';
import { ExperienceForm } from './experience/ExperienceForm';
import { ExperienceList } from './experience/ExperienceList';

const STORAGE_KEY = 'astura_guest_experiences_v1';

function isValidExperience(item: unknown): item is GuestExperience {
  if (!item || typeof item !== 'object') return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.guestName === 'string' &&
    typeof candidate.origin === 'string' &&
    typeof candidate.stayType === 'string' &&
    typeof candidate.rating === 'number' &&
    typeof candidate.comment === 'string' &&
    typeof candidate.createdAt === 'string'
  );
}

function loadSavedExperiences(): GuestExperience[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed.filter(isValidExperience);
    }
  } catch {
    // Ignore storage read issues
  }
  return [];
}

export const ExperienceSection = memo(function ExperienceSection() {
  const { locale, t } = useLanguage();
  const [experiences, setExperiences] = useState<GuestExperience[]>(loadSavedExperiences);
  const [guestName, setGuestName] = useState('');
  const [origin, setOrigin] = useState('');
  const [stayTypeIndex, setStayTypeIndex] = useState(0);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<ExperienceValidationErrors>({});
  const [justSubmitted, setJustSubmitted] = useState(false);

  const hasMountedRef = useRef(false);
  const submittedTimerRef = useRef<number | null>(null);
  const selectedStayType = t.experience.stayOptions[stayTypeIndex] ?? t.experience.stayOptions[0];

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(experiences));
    } catch {
      // Ignore storage write issues
    }
  }, [experiences]);

  useEffect(() => {
    return () => {
      if (submittedTimerRef.current !== null) {
        window.clearTimeout(submittedTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateExperienceForm({
      guestName,
      origin,
      stayType: selectedStayType,
      rating,
      comment,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const dateLocale =
      locale === 'en' ? 'en-GB' : locale === 'es' ? 'es-ES' : locale === 'ru' ? 'ru-RU' : 'it-IT';
    const newEntry: GuestExperience = {
      id: `exp-${Date.now()}`,
      guestName: guestName.trim(),
      origin: origin.trim(),
      stayType: selectedStayType,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toLocaleDateString(dateLocale, {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };
    setExperiences((prev) => [newEntry, ...prev]);
    setGuestName('');
    setOrigin('');
    setComment('');
    setRating(5);
    setJustSubmitted(true);
    if (submittedTimerRef.current !== null) window.clearTimeout(submittedTimerRef.current);
    submittedTimerRef.current = window.setTimeout(() => {
      submittedTimerRef.current = null;
      setJustSubmitted(false);
    }, 4000);
  };

  return (
    <section id="esperienza" className="py-20 lg:py-28 border-t border-[#132238]/10 bg-[#FAF8F4]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-6 sm:py-10">
          <EditorialHeader
            badge={t.experience.badge}
            badgeTextClassName="text-base"
            heading={t.experience.heading}
            headingSizeClamp="clamp(2.1rem, 3.8vw, 3.25rem)"
            intro={t.experience.intro}
            introClassName="mt-4 text-sm sm:text-base text-[#132238]/75 max-w-[54ch] mx-auto leading-[1.8]"
            containerClassName="max-w-3xl mx-auto text-center mb-12 lg:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <ExperienceForm
              guestName={guestName}
              origin={origin}
              stayTypeIndex={stayTypeIndex}
              rating={rating}
              comment={comment}
              errors={errors}
              justSubmitted={justSubmitted}
              onGuestNameChange={setGuestName}
              onOriginChange={setOrigin}
              onStayTypeChange={setStayTypeIndex}
              onRatingChange={setRating}
              onCommentChange={setComment}
              onSubmit={handleSubmit}
            />
            <ExperienceList
              experiences={experiences}
              onDelete={(id) => setExperiences((prev) => prev.filter((item) => item.id !== id))}
            />
          </div>
        </div>
      </div>
    </section>
  );
});
