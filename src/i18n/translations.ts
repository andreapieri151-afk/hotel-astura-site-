import itCore from './locales/it/core.json';
import itHospitality from './locales/it/hospitality.json';
import itTerritory from './locales/it/territory.json';
import enCore from './locales/en/core.json';
import enHospitality from './locales/en/hospitality.json';
import enTerritory from './locales/en/territory.json';
import esCore from './locales/es/core.json';
import esHospitality from './locales/es/hospitality.json';
import esTerritory from './locales/es/territory.json';
import ruCore from './locales/ru/core.json';
import ruHospitality from './locales/ru/hospitality.json';
import ruTerritory from './locales/ru/territory.json';
import { buildLocaleDictionary } from './buildLocale';
import type { CoreLocaleJson, Locale, TranslationDictionary } from './types';

export type { Locale, TranslationDictionary } from './types';

export const LOCALE_OPTIONS: { code: Locale; shortLabel: string; nativeLabel: string }[] = [
  { code: 'it', shortLabel: 'IT', nativeLabel: 'Italiano' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'es', shortLabel: 'ES', nativeLabel: 'Español' },
  { code: 'ru', shortLabel: 'RU', nativeLabel: 'Русский' },
];

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  it: buildLocaleDictionary(itCore as CoreLocaleJson, itHospitality, itTerritory),
  en: buildLocaleDictionary(enCore as CoreLocaleJson, enHospitality, enTerritory),
  es: buildLocaleDictionary(esCore as CoreLocaleJson, esHospitality, esTerritory),
  ru: buildLocaleDictionary(ruCore as CoreLocaleJson, ruHospitality, ruTerritory),
};
