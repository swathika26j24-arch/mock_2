import { en } from './locales/en';
import { ta } from './locales/ta';

export const LANGUAGES = {
  EN: 'en',
  TA: 'ta',
};

export const LANGUAGE_OPTIONS = [
  { code: LANGUAGES.EN, label: 'English', nativeLabel: 'English' },
  { code: LANGUAGES.TA, label: 'Tamil', nativeLabel: 'தமிழ்' },
];

export const TRANSLATIONS = {
  [LANGUAGES.EN]: en,
  [LANGUAGES.TA]: ta,
};
