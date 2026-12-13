import {
  HOTEL_IMAGES,
  HOTEL_ROOMS,
  RESTAURANT_PHOTOS,
  ROOFTOP_PHOTOS,
  SITE_GALLERY_PHOTOS,
  TERRITORY_PHOTOS,
} from '../data/hotelData';
import type { TranslationDictionary } from '../i18n/translations';
import type { LightboxItem } from '../components/LightboxModal';

export function buildHomeLightboxItems(t: TranslationDictionary): LightboxItem[] {
  return [
    { ...t.home.lightboxItems[0], image: HOTEL_IMAGES.hallLounge },
    { ...t.home.lightboxItems[1], image: HOTEL_IMAGES.homeBreakfastMarinaShowcase },
    { ...t.home.lightboxItems[2], image: HOTEL_IMAGES.patioGroundFloorEntrance },
  ];
}

export function buildTerritoryLightboxItems(t: TranslationDictionary): LightboxItem[] {
  return TERRITORY_PHOTOS.map((p) => {
    const copy = t.territory.byId[p.id];
    return {
      id: p.id,
      label: copy?.eyebrow ?? `${p.categoryLabel} · ${p.distance}`,
      title: copy?.title ?? p.title,
      subtitle: copy?.subtitle ?? p.description,
      image: p.image,
      imageAlt: copy?.imageAlt ?? p.imageAlt,
    };
  });
}

export function buildRoomsLightboxItems(t: TranslationDictionary): LightboxItem[] {
  return HOTEL_ROOMS.map((r) => {
    const copy = t.rooms.byId[r.id];
    return {
      id: r.id,
      label: `${copy?.categoryLabel ?? r.categoryLabel} · ${r.sizeSqm} m²`,
      title: copy?.name ?? r.name,
      subtitle: copy?.description ?? r.description,
      image: r.image,
      imageAlt: copy?.imageAlt ?? r.imageAlt,
    };
  });
}

export function buildAcquavivaLightboxItems(t: TranslationDictionary): LightboxItem[] {
  return RESTAURANT_PHOTOS.map((p) => {
    const copy = t.acquaviva.byId[p.id];
    return {
      id: p.id,
      label: copy?.eyebrow ?? p.courseLabel,
      title: copy?.title ?? p.label,
      subtitle: copy?.subtitle ?? p.caption,
      image: p.image,
      imageAlt: copy?.imageAlt ?? p.imageAlt,
    };
  });
}

export function buildRooftopLightboxItems(t: TranslationDictionary): LightboxItem[] {
  return ROOFTOP_PHOTOS.map((p) => {
    const copy = t.rooftop.byId[p.id];
    return {
      id: p.id,
      label: t.rooftop.eyebrowPrefix,
      title: copy?.title ?? p.label,
      subtitle: copy?.subtitle ?? p.caption,
      image: p.image,
      imageAlt: copy?.imageAlt ?? p.imageAlt,
    };
  });
}

export const GALLERY_LIGHTBOX_ITEMS: LightboxItem[] = SITE_GALLERY_PHOTOS.map((p) => ({
  id: p.id,
  label: '',
  title: p.label,
  subtitle: '',
  image: p.image,
  imageAlt: p.imageAlt,
}));
