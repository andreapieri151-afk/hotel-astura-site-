export type AppPage =
  | 'home'
  | 'territorio'
  | 'camere'
  | 'acquaviva'
  | 'rooftop'
  | 'gallery'
  | 'esperienza';

export interface HotelRoom {
  id: string;
  name: string;
  category: 'classic' | 'panoramic';
  categoryLabel: string;
  sizeSqm: number;
  maxGuests: number;
  bedType: string;
  baseRate: number;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface TerritoryPhoto {
  id: string;
  title: string;
  categoryLabel: string;
  distance: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface RooftopPhoto {
  id: string;
  label: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPositionClass?: string;
}

export interface RestaurantPhoto {
  id: string;
  label: string;
  courseLabel: string;
  caption: string;
  aspect: 'portrait' | 'landscape';
  image: string;
  imageAlt: string;
  objectPositionClass?: string;
}

export interface BreakfastPhoto {
  id: string;
  label: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory = 'hotel' | 'rooms' | 'restaurant' | 'rooftop' | 'territory';

export interface SiteGalleryPhoto {
  id: string;
  category: GalleryCategory;
  label: string;
  image: string;
  imageAlt: string;
}
