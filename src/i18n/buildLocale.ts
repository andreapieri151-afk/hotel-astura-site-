import type {
  CoreLocaleJson,
  HospitalityLocaleJson,
  TerritoryLocaleJson,
  TranslationDictionary,
} from './types';

function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
}

export function buildLocaleDictionary(
  core: CoreLocaleJson,
  hospitality: HospitalityLocaleJson,
  territoryData: TerritoryLocaleJson
): TranslationDictionary {
  const {
    ratingLabelTemplate,
    rateStarAriaTemplate,
    deleteAriaTemplate,
    ...experienceBase
  } = core.experience;
  const { galleryAriaTemplate, galleryAriaFallback, ...lightboxBase } = core.lightbox;
  const { selectRoomAriaTemplate, zoomPhotoAriaTemplate: roomsZoomTpl, ...roomsBase } =
    hospitality.rooms;
  const { zoomPhotoAriaTemplate: acquavivaZoomTpl, ...acquavivaBase } = hospitality.acquaviva;
  const { zoomPhotoAriaTemplate: rooftopZoomTpl, ...rooftopBase } = hospitality.rooftop;
  const { zoomPhotoAriaTemplate: territoryZoomTpl, ...territoryBase } = territoryData.territory;

  return {
    metaTitle: core.metaTitle,
    nav: core.nav,
    heroes: core.heroes,
    home: core.home,
    experience: {
      ...experienceBase,
      ratingLabel: (rating) => formatTemplate(ratingLabelTemplate, { rating }),
      rateStarAria: (star) => formatTemplate(rateStarAriaTemplate, { star }),
      deleteAria: (name) => formatTemplate(deleteAriaTemplate, { name }),
    },
    gallery: {
      sectionAria: core.gallery.sectionAria,
      badge: core.gallery.badge,
      heading: core.gallery.heading,
      intro: core.gallery.intro,
      filterAria: core.gallery.filterAria,
      viewModeAria: core.gallery.viewModeAria,
      gridModeLabel: core.gallery.gridModeLabel,
      slideshowModeLabel: core.gallery.slideshowModeLabel,
      prevSlideAria: core.gallery.prevSlideAria,
      nextSlideAria: core.gallery.nextSlideAria,
      playAria: core.gallery.playAria,
      pauseAria: core.gallery.pauseAria,
      openFullscreenLabel: core.gallery.openFullscreenLabel,
      categories: core.gallery.categories,
      countLabel: (count) => formatTemplate(core.gallery.countTemplate, { count }),
      zoomPhotoAria: (index, total) =>
        formatTemplate(core.gallery.zoomPhotoAriaTemplate, { index, total }),
    },
    lightbox: {
      ...lightboxBase,
      galleryAria: (title) =>
        title ? formatTemplate(galleryAriaTemplate, { title }) : galleryAriaFallback,
    },
    rooms: {
      ...roomsBase,
      selectRoomAria: (name) => formatTemplate(selectRoomAriaTemplate, { name }),
      zoomPhotoAria: (name) => formatTemplate(roomsZoomTpl, { name }),
    },
    acquaviva: {
      ...acquavivaBase,
      zoomPhotoAria: (label) => formatTemplate(acquavivaZoomTpl, { label }),
    },
    rooftop: {
      ...rooftopBase,
      zoomPhotoAria: (label) => formatTemplate(rooftopZoomTpl, { label }),
    },
    territory: {
      ...territoryBase,
      zoomPhotoAria: (title) => formatTemplate(territoryZoomTpl, { title }),
    },
    footer: core.footer,
  };
}
