import { motion } from 'motion/react';
import { HOTEL_IMAGES, type AppPage } from '../data/hotelData';
import { useLanguage } from '../i18n/LanguageContext';
import { PAGE_ANIMATE, PAGE_INITIAL, PAGE_TRANSITION } from '../utils/motion';
import { AcquavivaRooftopSection } from './AcquavivaRooftopSection';
import { AcquavivaSection } from './AcquavivaSection';
import { EditorialWelcomeSection } from './EditorialWelcomeSection';
import { ExperienceSection } from './ExperienceSection';
import { GallerySection } from './GallerySection';
import { HeroSection } from './HeroSection';
import { RoomsSection } from './RoomsSection';
import { TerritorySection } from './TerritorySection';

interface PageViewProps {
  activePage: AppPage;
  onPreviewHome: (index: number) => void;
  onPreviewTerritory: (index: number) => void;
  onPreviewRoom: (roomId: string) => void;
  onPreviewAcquaviva: (index: number) => void;
  onPreviewRooftop: (index: number) => void;
  onPreviewGallery: (index: number) => void;
  onOpenRooftop: () => void;
  onOpenAcquaviva: () => void;
}

export function PageView({
  activePage,
  onPreviewHome,
  onPreviewTerritory,
  onPreviewRoom,
  onPreviewAcquaviva,
  onPreviewRooftop,
  onPreviewGallery,
  onOpenRooftop,
  onOpenAcquaviva,
}: PageViewProps) {
  const { t } = useLanguage();

  if (activePage === 'home') {
    return (
      <motion.div
        key="page-home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={PAGE_TRANSITION}
      >
        <HeroSection
          imageSrc={HOTEL_IMAGES.hotelFacadeNight}
          objectPositionClass="object-[50%_46%]"
          title={t.heroes.home.title}
          imageAlt={t.heroes.home.imageAlt}
          isPrimaryHero
        />
        <EditorialWelcomeSection onPreviewPhoto={onPreviewHome} />
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`page-${activePage}`}
      initial={PAGE_INITIAL}
      animate={PAGE_ANIMATE}
      transition={PAGE_TRANSITION}
    >
      {activePage === 'territorio' && (
        <>
          <HeroSection
            imageSrc={HOTEL_IMAGES.torreAsturaSun}
            imageAlt={t.heroes.territorio.imageAlt}
            title={t.heroes.territorio.title}
          />
          <TerritorySection onPreviewPhoto={onPreviewTerritory} />
        </>
      )}

      {activePage === 'camere' && (
        <>
          <HeroSection
            imageSrc={HOTEL_IMAGES.roomClassic}
            imageAlt={t.heroes.camere.imageAlt}
            objectPositionClass="object-[50%_58%]"
            title={t.heroes.camere.title}
          />
          <RoomsSection onPreviewPhoto={onPreviewRoom} />
        </>
      )}

      {activePage === 'esperienza' && (
        <>
          <HeroSection
            imageSrc={HOTEL_IMAGES.hotelFacadeNight}
            imageAlt={t.heroes.esperienza.imageAlt}
            objectPositionClass="object-[50%_46%]"
            title={t.heroes.esperienza.title}
          />
          <ExperienceSection />
        </>
      )}

      {activePage === 'acquaviva' && (
        <>
          <HeroSection
            imageSrc={HOTEL_IMAGES.acquavivaHero}
            imageAlt={t.heroes.acquaviva.imageAlt}
            objectPositionClass="object-[50%_60%]"
            title={t.heroes.acquaviva.title}
          />
          <AcquavivaSection
            onOpenRooftop={onOpenRooftop}
            onPreviewPhoto={onPreviewAcquaviva}
          />
        </>
      )}

      {activePage === 'rooftop' && (
        <>
          <HeroSection
            imageSrc={HOTEL_IMAGES.rooftopHero}
            imageAlt={t.heroes.rooftop.imageAlt}
            objectPositionClass="object-[50%_54%]"
            title={t.heroes.rooftop.title}
          />
          <AcquavivaRooftopSection
            onOpenRestaurant={onOpenAcquaviva}
            onPreviewPhoto={onPreviewRooftop}
          />
        </>
      )}

      {activePage === 'gallery' && <GallerySection onPreviewPhoto={onPreviewGallery} />}
    </motion.div>
  );
}
