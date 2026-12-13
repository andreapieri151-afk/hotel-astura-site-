import { memo } from 'react';
import { HOTEL_IMAGES } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { SplitShowcaseBlock } from './shared/SplitShowcaseBlock';

interface EditorialWelcomeSectionProps {
  onPreviewPhoto: (imageIndex: number) => void;
}

const HEADLINE_STYLE = { fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)' };
const HEADLINE_CLASS = 'font-serif text-[#132238] font-normal leading-[1.2] text-balance';
const BODY_CLASS = 'text-sm sm:text-base text-[#132238]/80 leading-[1.85]';
const GRID_CLASS = 'relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center';

export const EditorialWelcomeSection = memo(function EditorialWelcomeSection({
  onPreviewPhoto,
}: EditorialWelcomeSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="benvenuto"
      className="relative py-16 lg:py-24 bg-[#FAF8F4] border-t border-[#132238]/10 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-6 sm:py-10 space-y-16 lg:space-y-24">
          <SplitShowcaseBlock
            imageSrc={HOTEL_IMAGES.hallLounge}
            imageAlt={t.home.split1PhotoAlt}
            fallbackTitle={t.home.split1PhotoFallback}
            ariaLabel={t.home.split1PhotoAria}
            onPreview={() => onPreviewPhoto(0)}
            gridClassName={GRID_CLASS}
            textSpacingClass="space-y-6"
          >
            <h2 className={HEADLINE_CLASS} style={HEADLINE_STYLE}>
              {t.home.split1Quote}
            </h2>
            <p className={BODY_CLASS}>{t.home.split1Body1}</p>
            <p className={BODY_CLASS}>{t.home.split1Body2}</p>
          </SplitShowcaseBlock>

          <SplitShowcaseBlock
            imageSrc={HOTEL_IMAGES.homeBreakfastMarinaShowcase}
            imageAlt={t.home.splitMiddlePhotoAlt}
            fallbackTitle={t.home.splitMiddlePhotoFallback}
            ariaLabel={t.home.splitMiddlePhotoAria}
            onPreview={() => onPreviewPhoto(1)}
            reverseOrder
            mobileImageFirstWhenReversed
            gridClassName={GRID_CLASS}
            textSpacingClass="space-y-6"
          >
            <h3 className={HEADLINE_CLASS} style={HEADLINE_STYLE}>
              {t.home.splitMiddleHeadline}
            </h3>
            <p className={BODY_CLASS}>{t.home.splitMiddleBody}</p>
          </SplitShowcaseBlock>

          <SplitShowcaseBlock
            imageSrc={HOTEL_IMAGES.patioGroundFloorEntrance}
            imageAlt={t.home.split2PhotoAlt}
            fallbackTitle={t.home.split2PhotoFallback}
            ariaLabel={t.home.split2PhotoAria}
            onPreview={() => onPreviewPhoto(2)}
            gridClassName={GRID_CLASS}
            textSpacingClass="space-y-6"
          >
            {t.home.split2Headline && (
              <p className={HEADLINE_CLASS} style={HEADLINE_STYLE}>
                {t.home.split2Headline}
              </p>
            )}
            <p className={BODY_CLASS}>{t.home.split2Body}</p>
          </SplitShowcaseBlock>
        </div>
      </div>
    </section>
  );
});
