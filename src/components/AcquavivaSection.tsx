import { memo } from 'react';
import { RESTAURANT_PHOTOS } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialHeader } from './shared/EditorialHeader';
import { SplitShowcaseBlock } from './shared/SplitShowcaseBlock';

interface AcquavivaSectionProps {
  onOpenRooftop?: () => void;
  onPreviewPhoto?: (index: number) => void;
}

export const AcquavivaSection = memo(function AcquavivaSection({
  onPreviewPhoto,
}: AcquavivaSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="acquaviva"
      aria-label={t.acquaviva.sectionAria}
      className="relative py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#132238]/10 text-[#132238]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-8 sm:py-12 space-y-16 lg:space-y-24">
          <EditorialHeader badge={t.acquaviva.badge} intro={t.acquaviva.intro} />

          {RESTAURANT_PHOTOS.map((photo, index) => {
            const copy = t.acquaviva.byId[photo.id];
            const title = copy?.title ?? photo.label;
            const subtitle = copy?.subtitle ?? photo.caption;
            const imageAlt = copy?.imageAlt ?? photo.imageAlt;
            const accessibleLabel = title || photo.label;

            return (
              <SplitShowcaseBlock
                key={photo.id}
                imageSrc={photo.image}
                imageAlt={imageAlt}
                fallbackTitle={accessibleLabel}
                ariaLabel={t.acquaviva.zoomPhotoAria(accessibleLabel)}
                onPreview={() => onPreviewPhoto?.(index)}
                reverseOrder={index % 2 === 1}
                objectPositionClass={photo.objectPositionClass ?? 'object-center'}
              >
                {title && (
                  <h3
                    className={`font-serif text-[#132238] font-normal text-balance ${
                      title.length > 70 ? 'leading-[1.28]' : 'leading-[1.15]'
                    }`}
                    style={{
                      fontSize:
                        title.length > 70
                          ? 'clamp(1.45rem, 2.2vw, 2.05rem)'
                          : 'clamp(1.85rem, 3vw, 2.65rem)',
                    }}
                  >
                    {title}
                  </h3>
                )}

                {subtitle && (
                  <p className="text-sm sm:text-base text-[#132238]/80 leading-[1.85]">
                    {subtitle}
                  </p>
                )}
              </SplitShowcaseBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
});
