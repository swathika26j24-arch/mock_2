import {
  BENEFIT_TYPE_FILTERS,
  COVERAGE_FILTERS,
  STATE_FILTERS,
  matchesStateFilter,
} from '../data';
import { getAllSchemes, getCategoryById } from './schemeService';
import { searchSchemes } from './searchService';

/**
 * Reusable multi-dimension filter service for category, state, benefit type,
 * government coverage, and text search.
 */

export const DEFAULT_SCHEME_FILTERS = {
  category: 'all',
  state: 'all',
  benefitType: 'all',
  coverage: 'all',
  query: '',
};

export function getFilterOptions() {
  return {
    states: STATE_FILTERS,
    benefitTypes: BENEFIT_TYPE_FILTERS,
    coverages: COVERAGE_FILTERS,
  };
}

export function matchesCategory(scheme, categoryId) {
  if (!categoryId || categoryId === 'all') return true;
  return scheme.categoryId === categoryId;
}

export function matchesState(scheme, stateId) {
  return matchesStateFilter(scheme, stateId);
}

export function matchesBenefitType(scheme, benefitType) {
  if (!benefitType || benefitType === 'all') return true;
  return scheme.benefitType === benefitType;
}

export function matchesCoverage(scheme, coverage) {
  if (!coverage || coverage === 'all') return true;
  return scheme.coverage === coverage;
}

export function countActiveFilters(filters = {}) {
  let count = 0;
  if (filters.category && filters.category !== 'all') count += 1;
  if (filters.state && filters.state !== 'all') count += 1;
  if (filters.benefitType && filters.benefitType !== 'all') count += 1;
  if (filters.coverage && filters.coverage !== 'all') count += 1;
  if (typeof filters.query === 'string' && filters.query.trim().length > 0) {
    count += 1;
  }
  return count;
}

export function hasActiveFilters(filters = {}) {
  return countActiveFilters(filters) > 0;
}

export function applySchemeFilters(
  filters = DEFAULT_SCHEME_FILTERS,
  schemes = getAllSchemes(),
  categoryResolver = getCategoryById
) {
  const {
    category = 'all',
    state = 'all',
    benefitType = 'all',
    coverage = 'all',
    query = '',
  } = filters;

  const attributeFiltered = schemes.filter(
    (scheme) =>
      matchesCategory(scheme, category) &&
      matchesState(scheme, state) &&
      matchesBenefitType(scheme, benefitType) &&
      matchesCoverage(scheme, coverage)
  );

  return searchSchemes(query, attributeFiltered, categoryResolver);
}
