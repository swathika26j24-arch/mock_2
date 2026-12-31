import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DOCUMENT_STATUS, DOCUMENT_STATUS_VALUES, LANGUAGES } from '../constants';
import { DEFAULT_SAVED_SCHEME_IDS, SCHEMES } from '../data';
import {
  HISTORY_TYPES,
  MAX_HISTORY_ENTRIES,
  buildHistoryEntry,
  loadHistory,
  loadSavedSchemes,
  persistHistory,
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
  const [history, setHistory] = useState([]);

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
        const [restoredSaved, restoredHistory] = await Promise.all([
          loadSavedSchemes(DEFAULT_SAVED_SCHEME_IDS, VALID_SCHEME_IDS),
          loadHistory(),
        ]);

        if (!isMounted) return;

        const langValue = storedLanguage?.[1];
        if (langValue === LANGUAGES.EN || langValue === LANGUAGES.TA) {
          setLanguageState(langValue);
        }

        if (storedOnboarded?.[1] === 'true') {
          setHasOnboarded(true);
        }

        setSavedSchemeIds(restoredSaved);
        setHistory(restoredHistory);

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

  const recordHistoryEvent = useCallback((payload) => {
    const entry = buildHistoryEntry(payload);
    if (!entry) return;

    setHistory((prev) => {
      // Dedupe matching viewed/guide/comparison entries so recent updates float cleanly to the top
      const filtered = prev.filter((item) => {
        if (item.type !== entry.type) return true;
        if (
          (entry.type === HISTORY_TYPES.VIEWED ||
            entry.type === HISTORY_TYPES.GUIDE) &&
          item.schemeId === entry.schemeId
        ) {
          return false;
        }
        if (
          entry.type === HISTORY_TYPES.COMPARISON &&
          Array.isArray(item.schemeIds) &&
          Array.isArray(entry.schemeIds) &&
          [...item.schemeIds].sort().join('|') ===
            [...entry.schemeIds].sort().join('|')
        ) {
          return false;
        }
        return true;
      });

      const next = [entry, ...filtered].slice(0, MAX_HISTORY_ENTRIES);
      persistHistory(next);
      return next;
    });
  }, []);

  const deleteHistoryItem = useCallback((entryId) => {
    if (!entryId) return;
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== entryId);
      persistHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    persistHistory([]);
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
      history,
      recordHistoryEvent,
      deleteHistoryItem,
      clearHistory,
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
      history,
      recordHistoryEvent,
      deleteHistoryItem,
      clearHistory,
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
