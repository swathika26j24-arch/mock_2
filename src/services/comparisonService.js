import { getSchemeById } from './schemeService';

/**
 * Reusable comparison service managing up to 4 selected schemes and building
 * structured comparison matrix rows.
 */

export const MAX_COMPARE_SCHEMES = 4;
export const DEFAULT_COMPARE_SCHEME_IDS = ['pm-kisan', 'pmfby'];

export function sanitizeComparisonIds(
  ids,
  resolver = getSchemeById,
  maxItems = MAX_COMPARE_SCHEMES
) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const result = [];

  for (const id of ids) {
    if (result.length >= maxItems) break;
    if (typeof id !== 'string' || seen.has(id)) continue;
    if (resolver && !resolver(id)) continue;
    seen.add(id);
    result.push(id);
  }

  return result;
}

export function buildComparisonKey(ids = []) {
  return [...ids].sort().join('|');
}

export function addComparisonId(
  currentIds,
  schemeId,
  resolver = getSchemeById,
  maxItems = MAX_COMPARE_SCHEMES
) {
  if (!schemeId || currentIds.includes(schemeId)) return currentIds;
  if (currentIds.length >= maxItems) return currentIds;
  return sanitizeComparisonIds([...currentIds, schemeId], resolver, maxItems);
}

export function removeComparisonId(currentIds, schemeId) {
  return currentIds.filter((id) => id !== schemeId);
}

export function buildComparisonSummary(schemes = []) {
  return schemes.map((scheme) => ({
    id: scheme.id,
    categoryId: scheme.categoryId,
    coverage: scheme.coverage,
    benefitsCount: Array.isArray(scheme.benefits) ? scheme.benefits.length : 0,
    documentsCount: Array.isArray(scheme.documents)
      ? scheme.documents.length
      : scheme.documentsCount || 0,
    stepsCount: Array.isArray(scheme.steps) ? scheme.steps.length : 0,
    applicationMode: scheme.applicationMode || null,
    verificationDate: scheme.verificationDate || null,
  }));
}
