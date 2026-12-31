import { useCallback } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../constants';
import { useApp } from '../context';

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, obj);
}

export function useTranslation() {
  const { language, setLanguage } = useApp();
  const strings = TRANSLATIONS[language] || TRANSLATIONS[LANGUAGES.EN];

  const translate = useCallback(
    (key, fallback = '') => {
      const value = resolvePath(strings, key);
      if (value !== undefined) return value;
      const defaultValue = resolvePath(TRANSLATIONS[LANGUAGES.EN], key);
      return defaultValue !== undefined ? defaultValue : fallback || key;
    },
    [strings]
  );

  return {
    language,
    setLanguage,
    t: strings,
    translate,
  };
}
