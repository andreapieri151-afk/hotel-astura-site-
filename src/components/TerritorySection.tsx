import { memo } from 'react';
import { TERRITORY_PHOTOS } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { EditorialHeader } from './shared/EditorialHeader';
import { SplitShowcaseBlock } from './shared/SplitShowcaseBlock';

interface TerritorySectionProps {
  onPreviewPhoto?: (index: number) => void;
}

export const TerritorySection = memo(function TerritorySection({
  onPreviewPhoto,
}: TerritorySectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="territorio"
      aria-label={t.territory.sectionAria}
      className="relative py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#132238]/10 text-[#132238]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-8 sm:py-12 space-y-16 lg:space-y-24">
          <EditorialHeader
            badge={t.territory.badge}
            heading={t.territory.heading}
            intro={t.territory.intro}
          />

          {TERRITORY_PHOTOS.map((photo, index) => {
            const copy = t.territory.byId[photo.id];
            const title = copy?.title ?? photo.title;
            const subtitle = copy?.subtitle ?? photo.description;
            const imageAlt = copy?.imageAlt ?? photo.imageAlt;

            return (
              <SplitShowcaseBlock
                key={photo.id}
                imageSrc={photo.image}
                imageAlt={imageAlt}
                fallbackTitle={title}
                ariaLabel={t.territory.zoomPhotoAria(title)}
                onPreview={() => onPreviewPhoto?.(index)}
                reverseOrder={index % 2 === 1}
              >
                <h3
                  className="font-serif text-[#132238] font-normal leading-[1.15] text-balance"
                  style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
                >
                  {title}
                </h3>

                <p className="text-sm sm:text-base text-[#132238]/80 leading-[1.85]">
                  {subtitle}
                </p>
              </SplitShowcaseBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
});
