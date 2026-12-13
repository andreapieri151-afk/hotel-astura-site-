import type { AppPage, GalleryCategory } from '../data/types';

export type Locale = 'it' | 'en' | 'es' | 'ru';

export interface LocalizedRoomCopy {
  name: string;
  categoryLabel: string;
  description: string;
  features: string[];
  imageAlt: string;
}

export interface LocalizedPhotoCopy {
  title: string;
  eyebrow?: string;
  subtitle: string;
  imageAlt: string;
}

export interface CoreLocaleJson {
  metaTitle: string;
  nav: {
    menuButton: string;
    openMenuAria: string;
    closeMenuAria: string;
    drawerAria: string;
    drawerNavAria: string;
    languageSwitcherAria: string;
    ratesButton: string;
    links: { page: AppPage; sectionId?: string; label: string }[];
  };
  heroes: Record<AppPage, { title: string; imageAlt: string }>;
  home: {
    split1PhotoAria: string;
    split1PhotoAlt: string;
    split1PhotoFallback: string;
    split1Quote: string;
    split1Body1: string;
    split1Body2: string;
    splitMiddleHeadline: string;
    splitMiddleBody: string;
    splitMiddlePhotoAria: string;
    splitMiddlePhotoAlt: string;
    splitMiddlePhotoFallback: string;
    split2Headline: string;
    split2Body: string;
    split2PhotoAria: string;
    split2PhotoAlt: string;
    split2PhotoFallback: string;
    lightboxItems: {
      id: string;
      label: string;
      title: string;
      subtitle: string;
      imageAlt: string;
    }[];
  };
  experience: {
    badge: string;
    heading: string;
    intro: string;
    formAria: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    originLabel: string;
    originPlaceholder: string;
    typeLabel: string;
    stayOptions: string[];
    ratingLabelTemplate: string;
    rateStarAriaTemplate: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitButton: string;
    submittedNotice: string;
    emptyHeading: string;
    emptyBody: string;
    deleteAriaTemplate: string;
    errors: { guestName: string; origin: string; comment: string };
  };
  gallery: {
    sectionAria: string;
    badge: string;
    heading: string;
    intro: string;
    countTemplate: string;
    zoomPhotoAriaTemplate: string;
    filterAria: string;
    viewModeAria: string;
    gridModeLabel: string;
    slideshowModeLabel: string;
    prevSlideAria: string;
    nextSlideAria: string;
    playAria: string;
    pauseAria: string;
    openFullscreenLabel: string;
    categories: Record<'all' | GalleryCategory, string>;
  };
  lightbox: {
    galleryAriaTemplate: string;
    galleryAriaFallback: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    prevMobile: string;
    nextMobile: string;
  };
  footer: {
    contactsHeading: string;
    telPrefix: string;
    exploreHeading: string;
    links: {
      hotel: string;
      rooms: string;
      territory: string;
      restaurant: string;
      rooftop: string;
      gallery: string;
      experience: string;
    };
    copyrightSuffix: string;
    receptionNote: string;
  };
}

export interface HospitalityLocaleJson {
  rooms: {
    sectionAria: string;
    badge: string;
    heading: string;
    intro: string;
    selectRoomLabel: string;
    selectRoomAriaTemplate: string;
    zoomPhotoAriaTemplate: string;
    byId: Record<string, LocalizedRoomCopy>;
  };
  acquaviva: {
    sectionAria: string;
    badge: string;
    intro: string;
    zoomPhotoAriaTemplate: string;
    ctaRooftop: string;
    byId: Record<string, LocalizedPhotoCopy>;
  };
  rooftop: {
    badge: string;
    heading: string;
    intro: string;
    seasonalNote: string;
    phoneCta: string;
    zoomPhotoAriaTemplate: string;
    ctaRestaurant: string;
    eyebrowPrefix: string;
    byId: Record<string, LocalizedPhotoCopy>;
  };
}

export interface TerritoryLocaleJson {
  territory: {
    sectionAria: string;
    badge: string;
    heading: string;
    intro: string;
    zoomPhotoAriaTemplate: string;
    byId: Record<string, LocalizedPhotoCopy>;
  };
}

export interface TranslationDictionary
  extends Omit<CoreLocaleJson, 'experience' | 'gallery' | 'lightbox'>,
    Omit<HospitalityLocaleJson, 'rooms' | 'acquaviva' | 'rooftop'>,
    Omit<TerritoryLocaleJson, 'territory'> {
  experience: Omit<
    CoreLocaleJson['experience'],
    'ratingLabelTemplate' | 'rateStarAriaTemplate' | 'deleteAriaTemplate'
  > & {
    ratingLabel: (rating: number) => string;
    rateStarAria: (star: number) => string;
    deleteAria: (name: string) => string;
  };
  gallery: Omit<CoreLocaleJson['gallery'], 'zoomPhotoAriaTemplate' | 'countTemplate'> & {
    zoomPhotoAria: (index: number, total: number) => string;
    countLabel: (count: number) => string;
  };
  lightbox: Omit<CoreLocaleJson['lightbox'], 'galleryAriaTemplate' | 'galleryAriaFallback'> & {
    galleryAria: (title: string) => string;
  };
  rooms: Omit<HospitalityLocaleJson['rooms'], 'selectRoomAriaTemplate' | 'zoomPhotoAriaTemplate'> & {
    selectRoomAria: (name: string) => string;
    zoomPhotoAria: (name: string) => string;
  };
  acquaviva: Omit<HospitalityLocaleJson['acquaviva'], 'zoomPhotoAriaTemplate'> & {
    zoomPhotoAria: (label: string) => string;
  };
  rooftop: Omit<HospitalityLocaleJson['rooftop'], 'zoomPhotoAriaTemplate'> & {
    zoomPhotoAria: (label: string) => string;
  };
  territory: Omit<TerritoryLocaleJson['territory'], 'zoomPhotoAriaTemplate'> & {
    zoomPhotoAria: (title: string) => string;
  };
}
