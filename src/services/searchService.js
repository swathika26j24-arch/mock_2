import { getAllSchemes, getCategoryById } from './schemeService';

/**
 * Reusable bilingual (English & Tamil) search service for Kisora schemes.
 */

export function normalizeSearchQuery(query) {
  return typeof query === 'string' ? query.trim().toLowerCase() : '';
}

export function buildSchemeSearchText(scheme, categoryResolver = getCategoryById) {
  const category = categoryResolver ? categoryResolver(scheme.categoryId) : null;
  const parts = [
    scheme.title?.en,
    scheme.title?.ta,
    scheme.shortTitle?.en,
    scheme.shortTitle?.ta,
    scheme.summary?.en,
    scheme.summary?.ta,
    scheme.benefit?.en,
    scheme.benefit?.ta,
    scheme.level?.en,
    scheme.level?.ta,
    scheme.authority?.en,
    scheme.authority?.ta,
    scheme.officialUrl,
    category?.label?.en,
    category?.label?.ta,
  ];

  return parts.filter(Boolean).join(' ').toLowerCase();
}

export function searchSchemes(
  query,
  schemes = getAllSchemes(),
  categoryResolver = getCategoryById
) {
  const normalized = normalizeSearchQuery(query);
  if (!normalized) return schemes;

  return schemes.filter((scheme) =>
    buildSchemeSearchText(scheme, categoryResolver).includes(normalized)
  );
}

export function getSearchSuggestions(
  query,
  language = 'en',
  limit = 5,
  schemes = getAllSchemes()
) {
  const normalized = normalizeSearchQuery(query);
  if (!normalized) return [];

  return searchSchemes(normalized, schemes)
    .slice(0, limit)
    .map((scheme) => ({
      id: scheme.id,
      title: scheme.title?.[language] || scheme.title?.en || scheme.id,
    }));
}
