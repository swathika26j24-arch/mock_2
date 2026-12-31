import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES } from '../constants';

const STORAGE_KEYS = {
  LANGUAGE: '@kisora/language',
  ONBOARDED: '@kisora/has_onboarded',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguageState] = useState(LANGUAGES.EN);
  const [hasOnboarded, setHasOnboarded] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const [storedLanguage, storedOnboarded] = await AsyncStorage.multiGet([
          STORAGE_KEYS.LANGUAGE,
          STORAGE_KEYS.ONBOARDED,
        ]);

        if (!isMounted) return;

        const langValue = storedLanguage?.[1];
        if (langValue === LANGUAGES.EN || langValue === LANGUAGES.TA) {
          setLanguageState(langValue);
        }

        if (storedOnboarded?.[1] === 'true') {
          setHasOnboarded(true);
        }
      } catch {
        // Ignore storage read failures and proceed with defaults
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    }

    hydrate();

    return () => {
      isMounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (nextLanguage) => {
    if (nextLanguage !== LANGUAGES.EN && nextLanguage !== LANGUAGES.TA) return;
    setLanguageState(nextLanguage);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, nextLanguage);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const completeOnboarding = useCallback(async () => {
    setHasOnboarded(true);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const resetOnboarding = useCallback(async () => {
    setHasOnboarded(false);
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.ONBOARDED);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const finishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  const value = useMemo(
    () => ({
      isReady,
      showSplash,
      finishSplash,
      language,
      setLanguage,
      hasOnboarded,
      completeOnboarding,
      resetOnboarding,
    }),
    [
      isReady,
      showSplash,
      finishSplash,
      language,
      setLanguage,
      hasOnboarded,
      completeOnboarding,
      resetOnboarding,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
