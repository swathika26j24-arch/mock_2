import { getJsonItem, setJsonItem } from './localStorageService';

/**
 * Reusable bookmark service for saving, removing, toggling, and restoring
 * bookmarked scheme IDs in AsyncStorage.
 */

export const BOOKMARKS_STORAGE_KEY = '@kisora/saved_schemes';

export function sanitizeBookmarkIds(ids, validSchemeIds = null) {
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

export async function loadBookmarks(fallbackIds = [], validSchemeIds = null) {
  const stored = await getJsonItem(BOOKMARKS_STORAGE_KEY, null);
  // Distinguish "never saved" (null) from "explicitly cleared" ([])
  if (stored === null) {
    return sanitizeBookmarkIds(fallbackIds, validSchemeIds);
  }
  return sanitizeBookmarkIds(stored, validSchemeIds);
}

export async function saveBookmarks(ids, validSchemeIds = null) {
  const clean = sanitizeBookmarkIds(ids, validSchemeIds);
  return setJsonItem(BOOKMARKS_STORAGE_KEY, clean);
}

export function addBookmarkId(currentIds, schemeId, validSchemeIds = null) {
  if (!schemeId) return currentIds;
  if (currentIds.includes(schemeId)) return currentIds;
  return sanitizeBookmarkIds([schemeId, ...currentIds], validSchemeIds);
}

export function removeBookmarkId(currentIds, schemeId) {
  if (!schemeId) return currentIds;
  return currentIds.filter((id) => id !== schemeId);
}

export function toggleBookmarkId(currentIds, schemeId, validSchemeIds = null) {
  if (!schemeId) return currentIds;
  return currentIds.includes(schemeId)
    ? removeBookmarkId(currentIds, schemeId)
    : addBookmarkId(currentIds, schemeId, validSchemeIds);
}

export function isBookmarkId(currentIds, schemeId) {
  return Array.isArray(currentIds) && currentIds.includes(schemeId);
}
