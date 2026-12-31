import {
  DEFAULT_SAVED_SCHEME_IDS,
  FARMER_SCHEMES,
  FARMER_SCHEMES_DATASET_META,
  OFFICIAL_RESOURCES,
  SCHEME_CATEGORIES,
  SCHEMES,
  getCategoryById as findCategoryById,
  getSchemeById as findSchemeById,
} from '../data';

/**
 * Reusable service layer for accessing Kisora scheme catalog, categories,
 * metadata, and official government portal references.
 */

export function getAllSchemes() {
  return SCHEMES;
}

export function getValidSchemeIds() {
  return SCHEMES.map((scheme) => scheme.id);
}

export function getFarmerSchemes() {
  return FARMER_SCHEMES;
}

export function getFeaturedSchemes() {
  return SCHEMES.filter((scheme) => Boolean(scheme.featured));
}

export function getSchemeById(schemeId) {
  return schemeId ? findSchemeById(schemeId) : null;
}

export function getSchemesByIds(ids = []) {
  if (!Array.isArray(ids)) return [];
  return ids.map((id) => findSchemeById(id)).filter(Boolean);
}

export function getSchemesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return SCHEMES;
  return SCHEMES.filter((scheme) => scheme.categoryId === categoryId);
}

export function getAllCategories() {
  return SCHEME_CATEGORIES;
}

export function getCategoryById(categoryId) {
  return categoryId ? findCategoryById(categoryId) : null;
}

export function getDatasetMeta() {
  return FARMER_SCHEMES_DATASET_META;
}

export function getDefaultSavedSchemeIds() {
  return DEFAULT_SAVED_SCHEME_IDS;
}

export function getOfficialResources() {
  return OFFICIAL_RESOURCES;
}
