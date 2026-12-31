import AsyncStorage from '@react-native-async-storage/async-storage';

export const SAVED_SCHEMES_STORAGE_KEY = '@kisora/saved_schemes';
export const HISTORY_STORAGE_KEY = '@kisora/decision_history';
export const MAX_HISTORY_ENTRIES = 60;

export const HISTORY_TYPES = {
  VIEWED: 'viewed',
  ELIGIBILITY: 'eligibility',
  COMPARISON: 'comparison',
  GUIDE: 'guide',
};

const VALID_HISTORY_TYPES = Object.values(HISTORY_TYPES);

export function sanitizeSavedIds(ids, validSchemeIds = null) {
  if (!Array.isArray(ids)) return [];
  const validSet = validSchemeIds ? new Set(validSchemeIds) : null;
  const seen = new Set();
  const result = [];

  for (const id of ids) {
    if (typeof id !== 'string' || !id.trim() || seen.has(id)) continue;
    if (validSet && !validSet.has(id)) continue;
    seen.add(id);
    result.push(id);
  }

  return result;
}

export async function loadSavedSchemes(fallbackIds = [], validSchemeIds = null) {
  try {
    const raw = await AsyncStorage.getItem(SAVED_SCHEMES_STORAGE_KEY);
    // Distinguish "never stored" (null) from "user cleared all" ('[]')
    if (raw === null) {
      return sanitizeSavedIds(fallbackIds, validSchemeIds);
    }
    const parsed = JSON.parse(raw);
    return sanitizeSavedIds(parsed, validSchemeIds);
  } catch {
    return sanitizeSavedIds(fallbackIds, validSchemeIds);
  }
}

export async function persistSavedSchemes(ids) {
  try {
    const clean = sanitizeSavedIds(ids);
    await AsyncStorage.setItem(
      SAVED_SCHEMES_STORAGE_KEY,
      JSON.stringify(clean)
    );
    return true;
  } catch {
    return false;
  }
}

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
  try {
    const raw = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return sanitizeHistoryEntries(parsed);
  } catch {
    return [];
  }
}

export async function persistHistory(entries) {
  try {
    const clean = sanitizeHistoryEntries(entries);
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(clean));
    return true;
  } catch {
    return false;
  }
}
