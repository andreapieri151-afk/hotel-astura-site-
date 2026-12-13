import { memo } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { HOTEL_INFO, ROOFTOP_PHOTOS } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { REVEAL_ANIMATE, REVEAL_INITIAL, REVEAL_TRANSITION, VIEWPORT_ONCE } from '../utils/motion';
import { ResilientImage } from './ResilientImage';
import { EditorialHeader } from './shared/EditorialHeader';
import { SplitShowcaseBlock } from './shared/SplitShowcaseBlock';

interface AcquavivaRooftopSectionProps {
  onOpenRestaurant?: () => void;
  onPreviewPhoto?: (index: number) => void;
}

export const AcquavivaRooftopSection = memo(function AcquavivaRooftopSection({
  onPreviewPhoto,
}: AcquavivaRooftopSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="rooftop"
      aria-labelledby="rooftop-heading"
      className="relative py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#132238]/10 text-[#132238]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-8 sm:py-12 space-y-16 lg:space-y-24">
          <EditorialHeader
            badge={t.rooftop.badge}
            heading={t.rooftop.heading}
            headingId="rooftop-heading"
            intro={t.rooftop.intro}
          >
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] bg-[#EFECE5] hover:bg-[#E2DACB] text-[#132238] border border-[#132238]/12 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                <span>{t.rooftop.phoneCta} · {HOTEL_INFO.phoneRaw}</span>
              </a>

              <a
                href={HOTEL_INFO.rooftopWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.14em] bg-[#EFECE5] hover:bg-[#E2DACB] text-[#132238] border border-[#132238]/12 transition-colors tabular-nums"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#9E7B43]" aria-hidden="true" />
                <span>WhatsApp · {HOTEL_INFO.rooftopWhatsappRaw}</span>
              </a>
            </div>
          </EditorialHeader>

          {ROOFTOP_PHOTOS.map((photo, index) => {
            const copy = t.rooftop.byId[photo.id];
            const title = copy?.title ?? photo.label;
            const subtitle = copy?.subtitle ?? photo.caption;
            const imageAlt = copy?.imageAlt ?? photo.imageAlt;
            const accessibleLabel = title || photo.label;

            if (!title && !subtitle) {
              return (
                <div key={photo.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  <motion.button
                    type="button"
                    onClick={() => onPreviewPhoto?.(index)}
                    initial={REVEAL_INITIAL}
                    whileInView={REVEAL_ANIMATE}
                    viewport={VIEWPORT_ONCE}
                    transition={REVEAL_TRANSITION}
                    aria-label={t.rooftop.zoomPhotoAria(accessibleLabel)}
                    className="lg:col-span-6 lg:col-start-4 group block w-full overflow-hidden rounded-none border border-[#132238]/12 bg-[#EAE3D5] shadow-[0_18px_48px_rgba(19,34,56,0.10)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#132238]"
                  >
                    <div className="aspect-square w-full overflow-hidden">
                      <ResilientImage
                        src={photo.image}
                        alt={imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${photo.objectPositionClass ?? 'object-center'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                        fallbackTitle={accessibleLabel}
                      />
                    </div>
                  </motion.button>
                </div>
              );
            }

            return (
              <SplitShowcaseBlock
                key={photo.id}
                imageSrc={photo.image}
                imageAlt={imageAlt}
                fallbackTitle={accessibleLabel}
                ariaLabel={t.rooftop.zoomPhotoAria(accessibleLabel)}
                onPreview={() => onPreviewPhoto?.(index)}
                reverseOrder={index % 2 === 1}
                objectPositionClass={photo.objectPositionClass ?? 'object-center'}
              >
                {title && (
                  <h3
                    className="font-serif text-[#132238] font-normal leading-[1.15] text-balance"
                    style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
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
