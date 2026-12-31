import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DOCUMENT_STATUS,
  summarizeDocumentStatuses,
} from '../src/constants/documentStatus.js';
import {
  FARMER_SCHEMES,
  FARMER_SCHEMES_DATASET_META,
  getFarmerSchemeById,
  getFarmerSchemesByMode,
  getFeaturedFarmerSchemes,
  searchFarmerSchemes,
} from '../src/data/farmerSchemes.js';
import {
  BENEFIT_TYPE_FILTERS,
  COVERAGE_FILTERS,
  STATE_FILTERS,
  filterSchemes,
} from '../src/data/filters.js';
import { OFFICIAL_RESOURCES } from '../src/data/officialResources.js';
import { loadModuleWithMocks } from './helpers/loadModule.mjs';

const {
  SCHEME_CATEGORIES,
  SCHEMES,
  DEFAULT_SAVED_SCHEME_IDS,
  getCategoryById,
  getSchemeById,
} = loadModuleWithMocks('src/data/schemes.js', { FARMER_SCHEMES });

test('farmer schemes metadata and records are clearly labeled as sample data', () => {
  assert.equal(FARMER_SCHEMES_DATASET_META.isSampleData, true);
  assert.equal(FARMER_SCHEMES_DATASET_META.dataLabel, 'SAMPLE DATA');
  assert.equal(FARMER_SCHEMES_DATASET_META.sampleVerificationDate, '2026-12-31');
  assert.equal(FARMER_SCHEMES.length, 6);

  for (const scheme of FARMER_SCHEMES) {
    assert.equal(scheme.isSampleData, true, `${scheme.id} must be labeled sample`);
    assert.equal(scheme.dataLabel, 'SAMPLE DATA');
    assert.ok(scheme.verificationDate, `${scheme.id} missing verificationDate`);
    assert.ok(scheme.officialUrl.startsWith('https://'), `${scheme.id} URL must be HTTPS`);
    assert.equal(scheme.documentsCount, scheme.documents.length, `${scheme.id} documentsCount mismatch`);
    assert.ok(scheme.benefits.length > 0);
    assert.ok(scheme.eligibility.criteria.length > 0);
    assert.ok(scheme.steps.length > 0);
    assert.ok(scheme.title.en && scheme.title.ta);
    assert.ok(scheme.summary.en && scheme.summary.ta);
  }
});

test('farmer scheme helpers return expected records', () => {
  assert.equal(getFeaturedFarmerSchemes().length, 2);
  assert.equal(getFarmerSchemeById('pm-kisan')?.shortTitle.en, 'PM-KISAN');
  assert.equal(getFarmerSchemeById('unknown-scheme'), null);
  assert.equal(getFarmerSchemesByMode('online').length, 6);
  assert.equal(searchFarmerSchemes('insurance').length, 1);
  assert.equal(searchFarmerSchemes('விவசாய', 'ta').length >= 1, true);
});

test('combined catalog has unique IDs, valid categories, and filter attributes', () => {
  assert.equal(SCHEMES.length, 10);
  const uniqueIds = new Set(SCHEMES.map((s) => s.id));
  assert.equal(uniqueIds.size, SCHEMES.length);
  assert.equal(SCHEME_CATEGORIES.length, 5);
  assert.deepEqual(DEFAULT_SAVED_SCHEME_IDS, ['pm-kisan', 'post-matric-scholarship']);

  for (const scheme of SCHEMES) {
    assert.ok(getCategoryById(scheme.categoryId), `unknown category on ${scheme.id}`);
    assert.ok(scheme.coverage, `missing coverage on ${scheme.id}`);
    assert.ok(scheme.benefitType, `missing benefitType on ${scheme.id}`);
    assert.ok(Array.isArray(scheme.applicableStates), `missing applicableStates on ${scheme.id}`);
    assert.ok(scheme.eligibility, `missing eligibility on ${scheme.id}`);
    assert.ok(getSchemeById(scheme.id));
  }
});

test('filter option catalogs and filterSchemes work cleanly', () => {
  assert.equal(STATE_FILTERS[0].id, 'all');
  assert.equal(BENEFIT_TYPE_FILTERS[0].id, 'all');
  assert.equal(COVERAGE_FILTERS[0].id, 'all');
  assert.equal(
    filterSchemes(SCHEMES, { category: 'agriculture', coverage: 'joint' }, getCategoryById).length,
    3
  );
});

test('official resources list contains 7 valid HTTPS government portals', () => {
  assert.equal(OFFICIAL_RESOURCES.length, 7);
  for (const resource of OFFICIAL_RESOURCES) {
    assert.ok(resource.url.startsWith('https://'));
    assert.ok(resource.url.includes('.gov.in') || resource.url.includes('.nic.in'));
    assert.ok(resource.title.en && resource.title.ta);
  }
});

test('document status summary calculates prepared, pending, N/A, and applicable counts', () => {
  const docs = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
  const summary = summarizeDocumentStatuses(docs, {
    a: DOCUMENT_STATUS.PREPARED,
    b: DOCUMENT_STATUS.PREPARED,
    c: DOCUMENT_STATUS.NOT_APPLICABLE,
  });
  assert.deepEqual(summary, {
    total: 4,
    prepared: 2,
    pending: 1,
    notApplicable: 1,
    applicable: 3,
  });
  assert.deepEqual(summarizeDocumentStatuses([], {}), {
    total: 0,
    prepared: 0,
    pending: 0,
    notApplicable: 0,
    applicable: 0,
  });
});
