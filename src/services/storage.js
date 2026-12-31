import AsyncStorage from '@react-native-async-storage/async-storage';

export const SAVED_SCHEMES_STORAGE_KEY = '@kisora/saved_schemes';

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
