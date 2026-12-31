import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DOCUMENT_STATUS, DOCUMENT_STATUS_VALUES, LANGUAGES } from '../constants';
import { DEFAULT_SAVED_SCHEME_IDS, SCHEMES } from '../data';
import {
  loadSavedSchemes,
  persistSavedSchemes,
  sanitizeSavedIds,
} from '../services';

const STORAGE_KEYS = {
  LANGUAGE: '@kisora/language',
  ONBOARDED: '@kisora/has_onboarded',
  GUIDE_PROGRESS: '@kisora/guide_progress',
};

const VALID_SCHEME_IDS = SCHEMES.map((scheme) => scheme.id);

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
        const [storedLanguage, storedOnboarded, storedGuide] =
          await AsyncStorage.multiGet([
            STORAGE_KEYS.LANGUAGE,
            STORAGE_KEYS.ONBOARDED,
            STORAGE_KEYS.GUIDE_PROGRESS,
          ]);
        const restoredSaved = await loadSavedSchemes(
          DEFAULT_SAVED_SCHEME_IDS,
          VALID_SCHEME_IDS
        );

        if (!isMounted) return;

        const langValue = storedLanguage?.[1];
        if (langValue === LANGUAGES.EN || langValue === LANGUAGES.TA) {
          setLanguageState(langValue);
        }

        if (storedOnboarded?.[1] === 'true') {
          setHasOnboarded(true);
        }

        setSavedSchemeIds(restoredSaved);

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

  const saveScheme = useCallback((schemeId) => {
    if (!schemeId || !VALID_SCHEME_IDS.includes(schemeId)) return;
    setSavedSchemeIds((prev) => {
      if (prev.includes(schemeId)) return prev;
      const next = sanitizeSavedIds([schemeId, ...prev], VALID_SCHEME_IDS);
      persistSavedSchemes(next);
      return next;
    });
  }, []);

  const removeSavedScheme = useCallback((schemeId) => {
    if (!schemeId) return;
    setSavedSchemeIds((prev) => {
      if (!prev.includes(schemeId)) return prev;
      const next = prev.filter((id) => id !== schemeId);
      persistSavedSchemes(next);
      return next;
    });
  }, []);

  const toggleSavedScheme = useCallback((schemeId) => {
    if (!schemeId || !VALID_SCHEME_IDS.includes(schemeId)) return;
    setSavedSchemeIds((prev) => {
      const next = prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [schemeId, ...prev];
      persistSavedSchemes(next);
      return next;
    });
  }, []);

  const clearSavedSchemes = useCallback(() => {
    setSavedSchemeIds([]);
    persistSavedSchemes([]);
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
        const currentScheme = prev[schemeId] || {
          documents: [],
          documentStatuses: {},
          steps: [],
        };
        const currentList = currentScheme[bucket] || [];
        const nextList = currentList.includes(itemId)
          ? currentList.filter((id) => id !== itemId)
          : [...currentList, itemId];

        const nextScheme = {
          ...currentScheme,
          [bucket]: nextList,
        };

        if (bucket === 'documents') {
          const nextStatuses = { ...(currentScheme.documentStatuses || {}) };
          nextStatuses[itemId] = nextList.includes(itemId)
            ? DOCUMENT_STATUS.PREPARED
            : DOCUMENT_STATUS.PENDING;
          nextScheme.documentStatuses = nextStatuses;
        }

        const next = {
          ...prev,
          [schemeId]: nextScheme,
        };
        persistGuideProgress(next);
        return next;
      });
    },
    [persistGuideProgress]
  );

  const setDocumentStatus = useCallback(
    (schemeId, docId, status) => {
      if (!schemeId || !docId || !DOCUMENT_STATUS_VALUES.includes(status)) return;
      setGuideProgress((prev) => {
        const currentScheme = prev[schemeId] || {
          documents: [],
          documentStatuses: {},
          steps: [],
        };
        const nextStatuses = {
          ...(currentScheme.documentStatuses || {}),
          [docId]: status,
        };
        const nextDocs = Object.keys(nextStatuses).filter(
          (id) => nextStatuses[id] === DOCUMENT_STATUS.PREPARED
        );

        const next = {
          ...prev,
          [schemeId]: {
            ...currentScheme,
            documents: nextDocs,
            documentStatuses: nextStatuses,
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
    (schemeId) => {
      const entry = guideProgress[schemeId];
      if (!entry) {
        return { documents: [], documentStatuses: {}, steps: [] };
      }

      // Migrate legacy checked documents array into documentStatuses seamlessly
      const mergedStatuses = { ...(entry.documentStatuses || {}) };
      if (Array.isArray(entry.documents)) {
        for (const docId of entry.documents) {
          if (!mergedStatuses[docId]) {
            mergedStatuses[docId] = DOCUMENT_STATUS.PREPARED;
          }
        }
      }

      return {
        documents: entry.documents || [],
        documentStatuses: mergedStatuses,
        steps: entry.steps || [],
      };
    },
    [guideProgress]
  );

  const getDocumentStatus = useCallback(
    (schemeId, docId) => {
      const progress = getGuideProgress(schemeId);
      return progress.documentStatuses[docId] || DOCUMENT_STATUS.PENDING;
    },
    [getGuideProgress]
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
      saveScheme,
      removeSavedScheme,
      toggleSavedScheme,
      clearSavedSchemes,
      isSchemeSaved,
      guideProgress,
      getGuideProgress,
      getDocumentStatus,
      setDocumentStatus,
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
      saveScheme,
      removeSavedScheme,
      toggleSavedScheme,
      clearSavedSchemes,
      isSchemeSaved,
      guideProgress,
      getGuideProgress,
      getDocumentStatus,
      setDocumentStatus,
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
