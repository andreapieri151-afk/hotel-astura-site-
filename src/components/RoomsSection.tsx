import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { getEricsoftBookingUrl, HOTEL_ROOMS } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { SplitShowcaseBlock } from './shared/SplitShowcaseBlock';

interface RoomsSectionProps {
  onPreviewPhoto?: (roomId: string) => void;
}

export const RoomsSection = memo(function RoomsSection({ onPreviewPhoto }: RoomsSectionProps) {
  const { locale, t } = useLanguage();
  const bookingUrl = getEricsoftBookingUrl(locale);

  return (
    <section
      id="camere"
      aria-label={t.rooms.sectionAria}
      className="relative py-20 lg:py-28 bg-[#FAF8F4] border-t border-[#132238]/10 text-[#132238]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="border-x border-[#132238]/10 px-4 sm:px-8 lg:px-14 py-8 sm:py-12 space-y-16 lg:space-y-24">
          {HOTEL_ROOMS.map((room, index) => {
            const copy = t.rooms.byId[room.id];
            const roomName = copy?.name ?? room.name;
            const description = copy?.description ?? room.description;
            const imageAlt = copy?.imageAlt ?? room.imageAlt;

            return (
              <SplitShowcaseBlock
                key={room.id}
                imageSrc={room.image}
                imageAlt={imageAlt}
                fallbackTitle={roomName}
                ariaLabel={t.rooms.zoomPhotoAria(roomName)}
                onPreview={() => onPreviewPhoto?.(room.id)}
                reverseOrder={index % 2 === 1}
              >
                <h3
                  className="font-serif text-[#132238] font-normal leading-[1.15] text-balance"
                  style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
                >
                  {roomName}
                </h3>

                <p className="text-sm sm:text-base text-[#132238]/80 leading-[1.85]">
                  {description}
                </p>

                <div className="pt-5 border-t border-[#132238]/12 flex items-center justify-center">
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.rooms.selectRoomAria(roomName)}
                    className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.16em] bg-[#EFECE5] hover:bg-[#E2DACB] text-[#132238] border border-[#132238]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#132238]"
                  >
                    <span>{t.rooms.selectRoomLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#9E7B43] group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </SplitShowcaseBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
});
