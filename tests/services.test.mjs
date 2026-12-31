import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FARMER_SCHEMES,
  FARMER_SCHEMES_DATASET_META,
} from '../src/data/farmerSchemes.js';
import {
  BENEFIT_TYPE_FILTERS,
  COVERAGE_FILTERS,
  STATE_FILTERS,
  matchesStateFilter,
} from '../src/data/filters.js';
import { OFFICIAL_RESOURCES } from '../src/data/officialResources.js';
import {
  createMockAsyncStorage,
  loadModuleWithMocks,
} from './helpers/loadModule.mjs';

const mockAsyncStorage = createMockAsyncStorage();

const {
  SCHEME_CATEGORIES,
  SCHEMES,
  DEFAULT_SAVED_SCHEME_IDS,
  getCategoryById,
  getSchemeById,
} = loadModuleWithMocks('src/data/schemes.js', { FARMER_SCHEMES });

const localStorageSvc = loadModuleWithMocks(
  'src/services/localStorageService.js',
  { AsyncStorage: mockAsyncStorage }
);
const schemeSvc = loadModuleWithMocks('src/services/schemeService.js', {
  DEFAULT_SAVED_SCHEME_IDS,
  FARMER_SCHEMES,
  FARMER_SCHEMES_DATASET_META,
  OFFICIAL_RESOURCES,
  SCHEME_CATEGORIES,
  SCHEMES,
  findCategoryById: getCategoryById,
  findSchemeById: getSchemeById,
});
const searchSvc = loadModuleWithMocks('src/services/searchService.js', {
  getAllSchemes: schemeSvc.getAllSchemes,
  getCategoryById: schemeSvc.getCategoryById,
});
const filterSvc = loadModuleWithMocks('src/services/filterService.js', {
  BENEFIT_TYPE_FILTERS,
  COVERAGE_FILTERS,
  STATE_FILTERS,
  matchesStateFilter,
  getAllSchemes: schemeSvc.getAllSchemes,
  getCategoryById: schemeSvc.getCategoryById,
  searchSchemes: searchSvc.searchSchemes,
});
const bookmarkSvc = loadModuleWithMocks('src/services/bookmarkService.js', {
  getJsonItem: localStorageSvc.getJsonItem,
  setJsonItem: localStorageSvc.setJsonItem,
});
const comparisonSvc = loadModuleWithMocks('src/services/comparisonService.js', {
  getSchemeById: schemeSvc.getSchemeById,
});
const storageSvc = loadModuleWithMocks('src/services/storage.js', {
  BOOKMARKS_STORAGE_KEY: bookmarkSvc.BOOKMARKS_STORAGE_KEY,
  loadBookmarks: bookmarkSvc.loadBookmarks,
  sanitizeBookmarkIds: bookmarkSvc.sanitizeBookmarkIds,
  saveBookmarks: bookmarkSvc.saveBookmarks,
  getJsonItem: localStorageSvc.getJsonItem,
  setJsonItem: localStorageSvc.setJsonItem,
});
const offlineSvc = loadModuleWithMocks('src/services/offlineCacheService.js', {
  getJsonItem: localStorageSvc.getJsonItem,
  setJsonItem: localStorageSvc.setJsonItem,
  getAllSchemes: schemeSvc.getAllSchemes,
  getDatasetMeta: schemeSvc.getDatasetMeta,
});

test('localStorageService handles raw, JSON, corrupt JSON, multiGet, and multiRemove', async () => {
  mockAsyncStorage.clear();
  assert.equal(await localStorageSvc.getRawItem('missing', 'fallback'), 'fallback');
  await localStorageSvc.setRawItem('k1', 'kisora');
  assert.equal(await localStorageSvc.getRawItem('k1'), 'kisora');

  await localStorageSvc.setJsonItem('k2', { count: 2 });
  assert.deepEqual(await localStorageSvc.getJsonItem('k2'), { count: 2 });

  mockAsyncStorage.store.set('corrupt', '{invalid-json');
  assert.equal(await localStorageSvc.getJsonItem('corrupt', 'safe'), 'safe');

  const multi = await localStorageSvc.multiGetRaw(['k1', 'missing']);
  assert.equal(multi.k1, 'kisora');
  assert.equal(multi.missing, null);

  await localStorageSvc.removeStorageItems(['k1', 'k2', 'corrupt']);
  assert.equal(await localStorageSvc.getRawItem('k1'), null);
});

test('searchService supports English, Tamil, whitespace, and suggestions', () => {
  assert.equal(searchSvc.searchSchemes('').length, 10);
  assert.equal(searchSvc.searchSchemes('   ').length, 10);
  assert.ok(searchSvc.searchSchemes('kisan').length >= 1);
  assert.ok(searchSvc.searchSchemes('விவசாய').length >= 1);
  assert.equal(searchSvc.searchSchemes('no-such-term-xyz').length, 0);

  const suggestions = searchSvc.getSearchSuggestions('pm', 'en', 3);
  assert.ok(suggestions.length > 0 && suggestions.length <= 3);
  assert.equal(searchSvc.getSearchSuggestions('', 'en').length, 0);
});

test('filterService filters by category, state, benefitType, coverage, and query', () => {
  assert.equal(filterSvc.applySchemeFilters({}).length, 10);
  assert.equal(filterSvc.applySchemeFilters({ category: 'agriculture' }).length, 6);
  assert.equal(filterSvc.applySchemeFilters({ coverage: 'central' }).length, 5);
  assert.equal(filterSvc.applySchemeFilters({ coverage: 'state' }).length, 1);
  assert.equal(filterSvc.applySchemeFilters({ coverage: 'joint' }).length, 4);
  assert.equal(filterSvc.applySchemeFilters({ state: 'kerala', category: 'employment' }).length, 0);
  assert.equal(filterSvc.applySchemeFilters({ state: 'tamil-nadu', category: 'employment' }).length, 1);
  assert.equal(filterSvc.applySchemeFilters({ benefitType: 'insurance' }).length, 2);
  assert.equal(filterSvc.applySchemeFilters({ benefitType: 'insurance', query: 'crop' }).length, 1);
  assert.equal(
    filterSvc.countActiveFilters({ category: 'agriculture', state: 'kerala', query: 'pm' }),
    3
  );
  assert.equal(filterSvc.hasActiveFilters({ category: 'all', state: 'all', query: '  ' }), false);
});

test('bookmarkService distinguishes never-stored defaults from cleared list and restores on restart', async () => {
  mockAsyncStorage.clear();
  const validIds = schemeSvc.getValidSchemeIds();

  // First launch -> defaults
  const initial = await bookmarkSvc.loadBookmarks(DEFAULT_SAVED_SCHEME_IDS, validIds);
  assert.deepEqual(initial, DEFAULT_SAVED_SCHEME_IDS);

  // Add, dedupe, invalid filter, toggle
  let list = bookmarkSvc.addBookmarkId([], 'pm-kisan', validIds);
  list = bookmarkSvc.addBookmarkId(list, 'pm-kisan', validIds);
  list = bookmarkSvc.addBookmarkId(list, 'invalid-id', validIds);
  assert.deepEqual(list, ['pm-kisan']);
  list = bookmarkSvc.toggleBookmarkId(list, 'pmfby', validIds);
  assert.deepEqual(list, ['pmfby', 'pm-kisan']);

  await bookmarkSvc.saveBookmarks(list, validIds);
  const restored = await bookmarkSvc.loadBookmarks(DEFAULT_SAVED_SCHEME_IDS, validIds);
  assert.deepEqual(restored, ['pmfby', 'pm-kisan']);

  // Cleared list stays empty after restart
  await bookmarkSvc.saveBookmarks([], validIds);
  const afterClear = await bookmarkSvc.loadBookmarks(DEFAULT_SAVED_SCHEME_IDS, validIds);
  assert.deepEqual(afterClear, []);
});

test('comparisonService caps at 4 unique valid schemes and builds stable comparison keys', () => {
  const clean = comparisonSvc.sanitizeComparisonIds([
    'pm-kisan',
    'pm-kisan',
    'invalid',
    'pmfby',
    'kcc',
    'enam',
    'smam',
  ]);
  assert.deepEqual(clean, ['pm-kisan', 'pmfby', 'kcc', 'enam']);
  assert.equal(comparisonSvc.addComparisonId(clean, 'smam').length, 4);
  assert.equal(comparisonSvc.removeComparisonId(clean, 'pmfby').length, 3);
  assert.equal(
    comparisonSvc.buildComparisonKey(['pmfby', 'pm-kisan']),
    comparisonSvc.buildComparisonKey(['pm-kisan', 'pmfby'])
  );

  const summary = comparisonSvc.buildComparisonSummary(
    schemeSvc.getSchemesByIds(['pm-kisan', 'pmfby'])
  );
  assert.equal(summary.length, 2);
  assert.equal(summary[0].documentsCount, 3);
});

test('decision history storage validates entries and caps at 60 items', async () => {
  mockAsyncStorage.clear();
  const valid = storageSvc.buildHistoryEntry({
    type: storageSvc.HISTORY_TYPES.VIEWED,
    schemeId: 'pm-kisan',
  });
  assert.ok(valid && valid.id && valid.timestamp);
  assert.equal(storageSvc.buildHistoryEntry({ type: 'unknown' }), null);

  const overflow = Array.from({ length: 75 }, (_, i) => ({
    id: `viewed-${i}`,
    type: storageSvc.HISTORY_TYPES.VIEWED,
    timestamp: new Date().toISOString(),
    schemeId: 'pm-kisan',
  }));
  await storageSvc.persistHistory(overflow);
  assert.equal((await storageSvc.loadHistory()).length, 60);
  assert.equal(
    storageSvc.sanitizeHistoryEntries([null, { id: 'x', type: 'bad' }, valid]).length,
    1
  );
});

test('offlineCacheService hydrates bundled data, restores cache, and refreshes on corruption or version drift', async () => {
  mockAsyncStorage.clear();

  const first = await offlineSvc.hydrateOfflineCatalog();
  assert.equal(first.cacheMeta.source, offlineSvc.DATA_SOURCE.BUNDLED);
  assert.equal(first.cacheMeta.isOfflineReady, true);
  assert.equal(first.schemes.length, 10);

  const second = await offlineSvc.hydrateOfflineCatalog();
  assert.equal(second.cacheMeta.source, offlineSvc.DATA_SOURCE.CACHED);
  assert.equal(second.cacheMeta.schemeCount, 10);
  assert.equal(second.cacheMeta.verificationDate, '2026-12-31');

  mockAsyncStorage.store.set(offlineSvc.SCHEMES_CACHE_KEY, '{"broken":true}');
  const afterCorrupt = await offlineSvc.hydrateOfflineCatalog();
  assert.equal(afterCorrupt.cacheMeta.source, offlineSvc.DATA_SOURCE.BUNDLED);
  assert.equal(afterCorrupt.schemes.length, 10);

  mockAsyncStorage.store.set(
    offlineSvc.SCHEMES_CACHE_KEY,
    JSON.stringify({
      version: '0.9.0-old',
      schemeCount: 10,
      cachedAt: '2026-01-01T00:00:00.000Z',
      schemes: schemeSvc.getAllSchemes(),
    })
  );
  const afterVersionDrift = await offlineSvc.hydrateOfflineCatalog();
  assert.equal(afterVersionDrift.cacheMeta.source, offlineSvc.DATA_SOURCE.BUNDLED);
  assert.equal(afterVersionDrift.cacheMeta.version, '1.0.0-sample');
});
