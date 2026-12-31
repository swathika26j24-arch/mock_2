import {
  BOOKMARKS_STORAGE_KEY,
  loadBookmarks,
  sanitizeBookmarkIds,
  saveBookmarks,
} from './bookmarkService';
import { getJsonItem, setJsonItem } from './localStorageService';

export const SAVED_SCHEMES_STORAGE_KEY = BOOKMARKS_STORAGE_KEY;
export const HISTORY_STORAGE_KEY = '@kisora/decision_history';
export const MAX_HISTORY_ENTRIES = 60;

export const HISTORY_TYPES = {
  VIEWED: 'viewed',
  ELIGIBILITY: 'eligibility',
  COMPARISON: 'comparison',
  GUIDE: 'guide',
};

const VALID_HISTORY_TYPES = Object.values(HISTORY_TYPES);

// Re-export bookmark helpers under legacy names for backward compatibility
export const sanitizeSavedIds = sanitizeBookmarkIds;
export const loadSavedSchemes = loadBookmarks;
export const persistSavedSchemes = saveBookmarks;

export function sanitizeHistoryEntries(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .filter(
      (entry) =>
        entry &&
        typeof entry === 'object' &&
        typeof entry.id === 'string' &&
        VALID_HISTORY_TYPES.includes(entry.type) &&
        typeof entry.timestamp === 'string'
    )
    .slice(0, MAX_HISTORY_ENTRIES);
}

export function buildHistoryEntry({
  type,
  schemeId = null,
  schemeIds = null,
  meta = null,
}) {
  if (!VALID_HISTORY_TYPES.includes(type)) return null;
  return {
    id: `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    timestamp: new Date().toISOString(),
    ...(schemeId ? { schemeId } : {}),
    ...(Array.isArray(schemeIds) ? { schemeIds } : {}),
    ...(meta ? { meta } : {}),
  };
}

export async function loadHistory() {
  const parsed = await getJsonItem(HISTORY_STORAGE_KEY, []);
  return sanitizeHistoryEntries(parsed);
}

export async function persistHistory(entries) {
  const clean = sanitizeHistoryEntries(entries);
  return setJsonItem(HISTORY_STORAGE_KEY, clean);
}
