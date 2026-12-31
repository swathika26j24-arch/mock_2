import assert from 'node:assert/strict';
import test from 'node:test';
import { FARMER_SCHEMES } from '../src/data/farmerSchemes.js';
import {
  ELIGIBILITY_STATUS,
  evaluateAllSchemes,
  evaluateSchemeEligibility,
} from '../src/utils/eligibilityEngine.js';
import { loadModuleWithMocks } from './helpers/loadModule.mjs';

const { SCHEMES, getSchemeById } = loadModuleWithMocks('src/data/schemes.js', {
  FARMER_SCHEMES,
});

test('all evaluations always set requiresDisclaimer = true', () => {
  const results = evaluateAllSchemes(SCHEMES, {
    age: 34,
    state: 'tamil-nadu',
    occupation: 'farmer',
    hasLand: true,
    annualIncome: 150000,
  });
  assert.equal(results.length, 10);
  assert.ok(results.every((r) => r.requiresDisclaimer === true));
});

test('landholding Tamil Nadu farmer matches all 6 farmer schemes and not student scholarship', () => {
  const results = evaluateAllSchemes(SCHEMES, {
    age: 34,
    state: 'tamil-nadu',
    occupation: 'farmer',
    hasLand: true,
    annualIncome: 150000,
  });
  const pmKisan = results.find((r) => r.scheme.id === 'pm-kisan');
  const scholarship = results.find((r) => r.scheme.id === 'post-matric-scholarship');

  assert.equal(pmKisan.status, ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE);
  assert.equal(scholarship.status, ELIGIBILITY_STATUS.UNLIKELY);

  const farmerMatches = results.filter(
    (r) =>
      r.scheme.categoryId === 'agriculture' &&
      r.status === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE
  );
  assert.equal(farmerMatches.length, 6);
});

test('landless Kerala farmer matches only non-landholding schemes available in Kerala', () => {
  const results = evaluateAllSchemes(FARMER_SCHEMES, {
    age: 30,
    state: 'kerala',
    occupation: 'farmer',
    hasLand: false,
    annualIncome: null,
  });
  const eligibleIds = results
    .filter((r) => r.status === ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE)
    .map((r) => r.scheme.id)
    .sort();
  assert.deepEqual(eligibleIds, ['kcc', 'pmfby']);
});

test('blank vs excessive income produces needs-review vs unlikely on income-capped schemes', () => {
  const ayushman = getSchemeById('ayushman-bharat');

  const blankIncome = evaluateSchemeEligibility(ayushman, {
    age: 30,
    state: 'tamil-nadu',
    occupation: 'other',
    hasLand: false,
    annualIncome: null,
  });
  assert.equal(blankIncome.status, ELIGIBILITY_STATUS.NEEDS_REVIEW);

  const highIncome = evaluateSchemeEligibility(ayushman, {
    age: 30,
    state: 'tamil-nadu',
    occupation: 'other',
    hasLand: false,
    annualIncome: 900000,
  });
  assert.equal(highIncome.status, ELIGIBILITY_STATUS.UNLIKELY);
});

test('age boundaries are enforced on schemes with minAge and maxAge', () => {
  const kcc = getSchemeById('kcc'); // 18-75

  const underAge = evaluateSchemeEligibility(kcc, {
    age: 16,
    state: 'tamil-nadu',
    occupation: 'farmer',
    hasLand: false,
    annualIncome: null,
  });
  assert.equal(underAge.status, ELIGIBILITY_STATUS.UNLIKELY);

  const overAge = evaluateSchemeEligibility(kcc, {
    age: 78,
    state: 'tamil-nadu',
    occupation: 'farmer',
    hasLand: false,
    annualIncome: null,
  });
  assert.equal(overAge.status, ELIGIBILITY_STATUS.UNLIKELY);

  const boundaryAge = evaluateSchemeEligibility(kcc, {
    age: 75,
    state: 'tamil-nadu',
    occupation: 'farmer',
    hasLand: false,
    annualIncome: null,
  });
  assert.equal(boundaryAge.status, ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE);
});

test('results are sorted with potentially eligible before needs-review and unlikely', () => {
  const results = evaluateAllSchemes(SCHEMES, {
    age: 22,
    state: 'tamil-nadu',
    occupation: 'student',
    hasLand: false,
    annualIncome: null,
  });
  const rank = {
    [ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE]: 0,
    [ELIGIBILITY_STATUS.NEEDS_REVIEW]: 1,
    [ELIGIBILITY_STATUS.UNLIKELY]: 2,
  };
  for (let i = 1; i < results.length; i += 1) {
    assert.ok(rank[results[i].status] >= rank[results[i - 1].status]);
  }
});
