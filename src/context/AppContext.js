import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DOCUMENT_STATUS, DOCUMENT_STATUS_VALUES, LANGUAGES } from '../constants';
import { DEFAULT_SAVED_SCHEME_IDS, SCHEMES, STATE_FILTERS } from '../data';
import {
  HISTORY_TYPES,
  MAX_HISTORY_ENTRIES,
  addBookmarkId,
  buildHistoryEntry,
  cancelTaskReminderAsync,
  hydrateOfflineCatalog,
  loadBookmarks,
  loadHistory,
  persistHistory,
  probeConnectivityAsync,
  removeBookmarkId,
  saveBookmarks,
  saveSchemesCacheSnapshot,
  toggleBookmarkId,
} from '../services';

const STORAGE_KEYS = {
  LANGUAGE: '@kisora/language',
  ONBOARDED: '@kisora/has_onboarded',
  GUIDE_PROGRESS: '@kisora/guide_progress',
  REMINDERS: '@kisora/reminders',
  USER_STATE: '@kisora/user_state',
};

const VALID_SCHEME_IDS = SCHEMES.map((scheme) => scheme.id);
const VALID_STATE_IDS = STATE_FILTERS.filter((s) => s.id !== 'all').map(
  (s) => s.id
);
const DEFAULT_USER_STATE = 'tamil-nadu';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isReady, setIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguageState] = useState(LANGUAGES.EN);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [savedSchemeIds, setSavedSchemeIds] = useState(DEFAULT_SAVED_SCHEME_IDS);
  const [guideProgress, setGuideProgress] = useState({});
  const [history, setHistory] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [selectedState, setSelectedStateValue] = useState(DEFAULT_USER_STATE);
  const [offlineCacheMeta, setOfflineCacheMeta] = useState({
    source: 'bundled',
    isOfflineReady: true,
    cachedAt: null,
    verificationDate: null,
    verificationStatus: 'sample-unverified',
    schemeCount: SCHEMES.length,
    version: '1.0.0-sample',
  });
  const [isOnline, setIsOnline] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const [
          storedLanguage,
          storedOnboarded,
          storedGuide,
          storedReminders,
          storedState,
        ] = await AsyncStorage.multiGet([
          STORAGE_KEYS.LANGUAGE,
          STORAGE_KEYS.ONBOARDED,
          STORAGE_KEYS.GUIDE_PROGRESS,
          STORAGE_KEYS.REMINDERS,
          STORAGE_KEYS.USER_STATE,
        ]);
        const [restoredSaved, restoredHistory, offlineCatalog] =
          await Promise.all([
            loadBookmarks(DEFAULT_SAVED_SCHEME_IDS, VALID_SCHEME_IDS),
            loadHistory(),
            hydrateOfflineCatalog(),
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
        if (offlineCatalog?.cacheMeta) {
          setOfflineCacheMeta(offlineCatalog.cacheMeta);
        }

        probeConnectivityAsync().then((res) => {
          if (isMounted) setIsOnline(res.isOnline);
        });

        if (storedGuide?.[1]) {
          const parsedGuide = JSON.parse(storedGuide[1]);
          if (parsedGuide && typeof parsedGuide === 'object') {
            setGuideProgress(parsedGuide);
          }
        }

        if (storedReminders?.[1]) {
          const parsedReminders = JSON.parse(storedReminders[1]);
          if (Array.isArray(parsedReminders)) {
            setReminders(parsedReminders);
          }
        }

        const stateVal = storedState?.[1];
        if (stateVal && VALID_STATE_IDS.includes(stateVal)) {
          setSelectedStateValue(stateVal);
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
      const next = addBookmarkId(prev, schemeId, VALID_SCHEME_IDS);
      if (next === prev) return prev;
      saveBookmarks(next, VALID_SCHEME_IDS);
      return next;
    });
  }, []);

  const removeSavedScheme = useCallback((schemeId) => {
    if (!schemeId) return;
    setSavedSchemeIds((prev) => {
      const next = removeBookmarkId(prev, schemeId);
      if (next.length === prev.length) return prev;
      saveBookmarks(next, VALID_SCHEME_IDS);
      return next;
    });
  }, []);

  const toggleSavedScheme = useCallback((schemeId) => {
    if (!schemeId || !VALID_SCHEME_IDS.includes(schemeId)) return;
    setSavedSchemeIds((prev) => {
      const next = toggleBookmarkId(prev, schemeId, VALID_SCHEME_IDS);
      saveBookmarks(next, VALID_SCHEME_IDS);
      return next;
    });
  }, []);

  const clearSavedSchemes = useCallback(() => {
    setSavedSchemeIds([]);
    saveBookmarks([]);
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

  const persistReminders = useCallback((nextReminders) => {
    AsyncStorage.setItem(
      STORAGE_KEYS.REMINDERS,
      JSON.stringify(nextReminders)
    ).catch(() => {});
  }, []);

  const addReminder = useCallback(
    (payload) => {
      const entry = {
        id: `rem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        ...payload,
      };
      setReminders((prev) => {
        const next = [entry, ...prev];
        persistReminders(next);
        return next;
      });
      return entry;
    },
    [persistReminders]
  );

  const removeReminder = useCallback(
    (reminderId) => {
      setReminders((prev) => {
        const target = prev.find((item) => item.id === reminderId);
        if (target?.notificationId) {
          cancelTaskReminderAsync(target.notificationId);
        }
        const next = prev.filter((item) => item.id !== reminderId);
        persistReminders(next);
        return next;
      });
    },
    [persistReminders]
  );

  const setSelectedState = useCallback(async (nextState) => {
    if (!VALID_STATE_IDS.includes(nextState)) return;
    setSelectedStateValue(nextState);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_STATE, nextState);
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const clearAllGuideProgress = useCallback(() => {
    setGuideProgress({});
    AsyncStorage.removeItem(STORAGE_KEYS.GUIDE_PROGRESS).catch(() => {});
  }, []);

  const clearAllReminders = useCallback(() => {
    setReminders((prev) => {
      prev.forEach((item) => {
        if (item.notificationId) {
          cancelTaskReminderAsync(item.notificationId);
        }
      });
      persistReminders([]);
      return [];
    });
  }, [persistReminders]);

  const clearAllLocalData = useCallback(() => {
    clearSavedSchemes();
    clearHistory();
    clearAllGuideProgress();
    clearAllReminders();
  }, [clearSavedSchemes, clearHistory, clearAllGuideProgress, clearAllReminders]);

  const refreshOfflineCache = useCallback(async () => {
    const saved = await saveSchemesCacheSnapshot();
    if (saved) {
      setOfflineCacheMeta({
        source: saved.source,
        isOfflineReady: true,
        cachedAt: saved.cachedAt,
        verificationDate: saved.verificationDate,
        verificationStatus: saved.verificationStatus,
        schemeCount: saved.schemeCount,
        version: saved.version,
      });
    }
    const connectivity = await probeConnectivityAsync();
    setIsOnline(connectivity.isOnline);
    return { saved, connectivity };
  }, []);

  const checkConnectivity = useCallback(async () => {
    const result = await probeConnectivityAsync();
    setIsOnline(result.isOnline);
    return result;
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
      selectedState,
      setSelectedState,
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
      clearAllGuideProgress,
      history,
      recordHistoryEvent,
      deleteHistoryItem,
      clearHistory,
      reminders,
      addReminder,
      removeReminder,
      clearAllReminders,
      clearAllLocalData,
      offlineCacheMeta,
      isOnline,
      refreshOfflineCache,
      checkConnectivity,
    }),
    [
      isReady,
      showSplash,
      finishSplash,
      language,
      setLanguage,
      selectedState,
      setSelectedState,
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
      clearAllGuideProgress,
      history,
      recordHistoryEvent,
      deleteHistoryItem,
      clearHistory,
      reminders,
      addReminder,
      removeReminder,
      clearAllReminders,
      clearAllLocalData,
      offlineCacheMeta,
      isOnline,
      refreshOfflineCache,
      checkConnectivity,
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
