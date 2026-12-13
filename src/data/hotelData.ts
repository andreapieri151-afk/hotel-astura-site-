import hotelConfig from './hotelConfig.json';
import hotelImages from './hotelImages.json';
import roomsData from './rooms.json';
import territoryData from './territory.json';
import diningData from './dining.json';
import type { Locale } from '../i18n/types';
import type {
  BreakfastPhoto,
  HotelRoom,
  RestaurantPhoto,
  RooftopPhoto,
  SiteGalleryPhoto,
  TerritoryPhoto,
} from './types';

export type {
  AppPage,
  BreakfastPhoto,
  GalleryCategory,
  HotelRoom,
  RestaurantPhoto,
  RooftopPhoto,
  SiteGalleryPhoto,
  TerritoryPhoto,
} from './types';

export const HOTEL_INFO = hotelConfig.hotelInfo;
export const ERICSOFT_BOOKING_URL = hotelConfig.ericsoftBookingUrl;

export function getEricsoftBookingUrl(locale: Locale = 'it'): string {
  const url = new URL(ERICSOFT_BOOKING_URL);
  url.pathname = `/${locale}/BookingEngine/Book`;
  return url.toString();
}

export const HOTEL_IMAGES = hotelImages;
export const HOTEL_ROOMS = roomsData as HotelRoom[];
export const TERRITORY_PHOTOS = territoryData as TerritoryPhoto[];
export const RESTAURANT_PHOTOS = diningData.restaurantPhotos as RestaurantPhoto[];
export const ROOFTOP_PHOTOS = diningData.rooftopPhotos as RooftopPhoto[];
export const BREAKFAST_PHOTOS = diningData.breakfastPhotos as BreakfastPhoto[];

export function buildSiteGalleryPhotos(): SiteGalleryPhoto[] {
  const candidates: SiteGalleryPhoto[] = [
    {
      id: 'gallery-facade-night',
      category: 'hotel',
      label: 'Facciata sul Lungomare',
      image: HOTEL_IMAGES.hotelFacadeNight,
      imageAlt: 'Facciata illuminata all’imbrunire dell’Astura Palace Hotel sul lungomare di Nettuno',
    },
    {
      id: 'gallery-hall-lounge',
      category: 'hotel',
      label: 'Hall & Reception',
      image: HOTEL_IMAGES.hallLounge,
      imageAlt: 'Hall luminosa dell’Astura Palace Hotel con salottini in pelle terracotta e reception',
    },
    {
      id: 'gallery-breakfast-marina-window',
      category: 'hotel',
      label: 'Sala Colazioni Vista Porto',
      image: HOTEL_IMAGES.homeBreakfastMarina,
      imageAlt: 'Tavoli apparecchiati con tazzine in porcellana e fiori freschi nella sala colazioni davanti alle vetrate sul porto turistico di Nettuno',
    },
    {
      id: 'gallery-patio-entrance',
      category: 'hotel',
      label: 'Patio & Ingresso',
      image: HOTEL_IMAGES.patioGroundFloorEntrance,
      imageAlt: 'Salottino nel patio al piano terra davanti all’ingresso dell’Astura Palace Hotel',
    },
    {
      id: 'gallery-camere-hero',
      category: 'rooms',
      label: 'Camere & Comfort',
      image: HOTEL_IMAGES.roomClassic,
      imageAlt: 'Dettaglio camera dell’Astura Palace Hotel con testata in legno caldo, cuscini terracotta e luci soffuse a parete',
    },
    ...HOTEL_ROOMS.map((room) => ({
      id: `gallery-room-${room.id}`,
      category: 'rooms' as const,
      label: room.name,
      image: room.image,
      imageAlt: room.imageAlt,
    })),
    ...BREAKFAST_PHOTOS.map((photo) => ({
      id: `gallery-breakfast-${photo.id}`,
      category: 'hotel' as const,
      label: photo.label,
      image: photo.image,
      imageAlt: photo.imageAlt,
    })),
    ...RESTAURANT_PHOTOS.map((photo) => ({
      id: `gallery-restaurant-${photo.id}`,
      category: 'restaurant' as const,
      label: photo.label,
      image: photo.image,
      imageAlt: photo.imageAlt,
    })),
    {
      id: 'gallery-rooftop-hero',
      category: 'rooftop',
      label: 'Acquaviva Rooftop',
      image: HOTEL_IMAGES.rooftopHeroCalici,
      imageAlt: 'Calici di vino bianco e calamari sul parapetto di Acquaviva Rooftop vista porto di Nettuno',
    },
    ...ROOFTOP_PHOTOS.map((photo) => ({
      id: `gallery-rooftop-${photo.id}`,
      category: 'rooftop' as const,
      label: photo.label,
      image: photo.image,
      imageAlt: photo.imageAlt,
    })),
    ...TERRITORY_PHOTOS.map((photo) => ({
      id: `gallery-territory-${photo.id}`,
      category: 'territory' as const,
      label: photo.title,
      image: photo.image,
      imageAlt: photo.imageAlt,
    })),
  ];

  const seen = new Set<string>();
  return candidates.filter((item) => {
    if (seen.has(item.image)) return false;
    seen.add(item.image);
    return true;
  });
}

export const SITE_GALLERY_PHOTOS: SiteGalleryPhoto[] = buildSiteGalleryPhotos();
