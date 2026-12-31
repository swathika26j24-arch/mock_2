import { LANGUAGES, TRANSLATIONS } from '../constants';
import { useApp } from '../context';

export function useTranslation() {
  const { language, setLanguage } = useApp();
  const strings = TRANSLATIONS[language] || TRANSLATIONS[LANGUAGES.EN];

  return {
    language,
    setLanguage,
    t: strings,
  };
}
