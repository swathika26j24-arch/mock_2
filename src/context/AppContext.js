import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { LANGUAGES } from '../constants';
import { DEFAULT_SAVED_SCHEME_IDS } from '../data';

const STORAGE_KEYS = {
  LANGUAGE: '@kisora/language',
  ONBOARDED: '@kisora/has_onboarded',
  SAVED_SCHEMES: '@kisora/saved_schemes',
  GUIDE_PROGRESS: '@kisora/guide_progress',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguageState] = useState(LANGUAGES.EN);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [savedSchemeIds, setSavedSchemeIds] = useState(DEFAULT_SAVED_SCHEME_IDS);
  const [guideProgress, setGuideProgress] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const [storedLanguage, storedOnboarded, storedSaved, storedGuide] =
          await AsyncStorage.multiGet([
            STORAGE_KEYS.LANGUAGE,
            STORAGE_KEYS.ONBOARDED,
            STORAGE_KEYS.SAVED_SCHEMES,
            STORAGE_KEYS.GUIDE_PROGRESS,
          ]);

        if (!isMounted) return;

        const langValue = storedLanguage?.[1];
        if (langValue === LANGUAGES.EN || langValue === LANGUAGES.TA) {
          setLanguageState(langValue);
        }

        if (storedOnboarded?.[1] === 'true') {
          setHasOnboarded(true);
        }

        if (storedSaved?.[1]) {
          const parsed = JSON.parse(storedSaved[1]);
          if (Array.isArray(parsed)) {
            setSavedSchemeIds(parsed);
          }
        }

        if (storedGuide?.[1]) {
          const parsedGuide = JSON.parse(storedGuide[1]);
          if (parsedGuide && typeof parsedGuide === 'object') {
            setGuideProgress(parsedGuide);
          }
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

  const toggleSavedScheme = useCallback((schemeId) => {
    setSavedSchemeIds((prev) => {
      const next = prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [schemeId, ...prev];

      AsyncStorage.setItem(STORAGE_KEYS.SAVED_SCHEMES, JSON.stringify(next)).catch(
        () => {}
      );
      return next;
    });
  }, []);

  const isSchemeSaved = useCallback(
    (schemeId) => savedSchemeIds.includes(schemeId),
    [savedSchemeIds]
  );

  const persistGuideProgress = useCallback((nextProgress) => {
    AsyncStorage.setItem(
      STORAGE_KEYS.GUIDE_PROGRESS,
      JSON.stringify(nextProgress)
    ).catch(() => {});
  }, []);

  const toggleGuideItem = useCallback(
    (schemeId, bucket, itemId) => {
      if (!schemeId) return;
      setGuideProgress((prev) => {
        const currentScheme = prev[schemeId] || { documents: [], steps: [] };
        const currentList = currentScheme[bucket] || [];
        const nextList = currentList.includes(itemId)
          ? currentList.filter((id) => id !== itemId)
          : [...currentList, itemId];

        const next = {
          ...prev,
          [schemeId]: {
            ...currentScheme,
            [bucket]: nextList,
          },
        };
        persistGuideProgress(next);
        return next;
      });
    },
    [persistGuideProgress]
  );

  const toggleGuideDocument = useCallback(
    (schemeId, docId) => toggleGuideItem(schemeId, 'documents', docId),
    [toggleGuideItem]
  );

  const toggleGuideStep = useCallback(
    (schemeId, stepNumber) => toggleGuideItem(schemeId, 'steps', stepNumber),
    [toggleGuideItem]
  );

  const resetGuideProgress = useCallback(
    (schemeId) => {
      if (!schemeId) return;
      setGuideProgress((prev) => {
        const next = { ...prev };
        delete next[schemeId];
        persistGuideProgress(next);
        return next;
      });
    },
    [persistGuideProgress]
  );

  const getGuideProgress = useCallback(
    (schemeId) => guideProgress[schemeId] || { documents: [], steps: [] },
    [guideProgress]
  );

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
      savedSchemeIds,
      toggleSavedScheme,
      isSchemeSaved,
      guideProgress,
      getGuideProgress,
      toggleGuideDocument,
      toggleGuideStep,
      resetGuideProgress,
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
      savedSchemeIds,
      toggleSavedScheme,
      isSchemeSaved,
      guideProgress,
      getGuideProgress,
      toggleGuideDocument,
      toggleGuideStep,
      resetGuideProgress,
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
