/**
 * Kisora — Scheme-Specific Eligibility Rule Engine (Pure JavaScript)
 *
 * IMPORTANT: Results are indicative estimates based on SAMPLE DATA rules.
 * They NEVER guarantee government approval or scheme sanction.
 */

export const ELIGIBILITY_STATUS = {
  POTENTIALLY_ELIGIBLE: 'potentially-eligible',
  NEEDS_REVIEW: 'needs-review',
  UNLIKELY: 'unlikely',
};

const STATE_NAMES = {
  'tamil-nadu': { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
  karnataka: { en: 'Karnataka', ta: 'கர்நாடகா' },
  kerala: { en: 'Kerala', ta: 'கேரளா' },
  'andhra-pradesh': { en: 'Andhra Pradesh', ta: 'ஆந்திரப் பிரதேசம்' },
  maharashtra: { en: 'Maharashtra', ta: 'மகாராஷ்டிரா' },
};

const OCCUPATION_NAMES = {
  farmer: { en: 'Farmer', ta: 'விவசாயி' },
  student: { en: 'Student', ta: 'மாணவர்' },
  worker: { en: 'Job Seeker / Worker', ta: 'தொழிலாளர் / வேலை தேடுபவர்' },
  other: { en: 'Other', ta: 'மற்றவை' },
};

function formatStateList(stateIds) {
  return {
    en: stateIds.map((id) => STATE_NAMES[id]?.en || id).join(', '),
    ta: stateIds.map((id) => STATE_NAMES[id]?.ta || id).join(', '),
  };
}

function formatOccupationList(occupations) {
  return {
    en: occupations.map((o) => OCCUPATION_NAMES[o]?.en || o).join(', '),
    ta: occupations.map((o) => OCCUPATION_NAMES[o]?.ta || o).join(', '),
  };
}

function formatCurrencyInr(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function evaluateSchemeEligibility(scheme, profile) {
  const checks = [];
  const rules = scheme.eligibility || {};
  const age = Number(profile.age);
  const hasValidAge = Number.isFinite(age) && age > 0;
  const userIncome =
    profile.annualIncome !== null &&
    profile.annualIncome !== undefined &&
    profile.annualIncome !== ''
      ? Number(profile.annualIncome)
      : null;
  const hasValidIncome = Number.isFinite(userIncome) && userIncome >= 0;

  // 1. State / Coverage check
  const applicableStates = scheme.applicableStates || ['all'];
  if (applicableStates.includes('all')) {
    checks.push({
      id: 'state',
      result: 'pass',
      label: { en: 'State coverage', ta: 'மாநில வரம்பு' },
      detail: {
        en: 'Available across all states (verify local notification).',
        ta: 'அனைத்து மாநிலங்களிலும் பொருந்தும் (உள்ளூர் அறிவிப்பைச் சரிபார்க்கவும்).',
      },
    });
  } else if (profile.state && applicableStates.includes(profile.state)) {
    checks.push({
      id: 'state',
      result: 'pass',
      label: { en: 'State coverage', ta: 'மாநில வரம்பு' },
      detail: {
        en: `${STATE_NAMES[profile.state]?.en || profile.state} is listed in sample coverage.`,
        ta: `${STATE_NAMES[profile.state]?.ta || profile.state} மாதிரி வரம்பில் உள்ளது.`,
      },
    });
  } else if (profile.state) {
    const names = formatStateList(applicableStates);
    checks.push({
      id: 'state',
      result: 'fail',
      label: { en: 'State coverage', ta: 'மாநில வரம்பு' },
      detail: {
        en: `Listed in sample data for: ${names.en}.`,
        ta: `மாதிரித் தரவில் உள்ள மாநிலங்கள்: ${names.ta}.`,
      },
    });
  } else {
    checks.push({
      id: 'state',
      result: 'unknown',
      label: { en: 'State coverage', ta: 'மாநில வரம்பு' },
      detail: {
        en: 'Select a state to verify regional availability.',
        ta: 'பிராந்தியக் கிடைப்பைச் சரிபார்க்க மாநிலத்தைத் தேர்ந்தெடுக்கவும்.',
      },
    });
  }

  // 2. Age check
  const minAge = rules.minAge;
  const maxAge = rules.maxAge;
  if (minAge != null || maxAge != null) {
    if (!hasValidAge) {
      checks.push({
        id: 'age',
        result: 'unknown',
        label: { en: 'Age criteria', ta: 'வயது வரம்பு' },
        detail: {
          en: 'Enter age to check this rule.',
          ta: 'இவ்விதியைச் சரிபார்க்க வயதை உள்ளிடவும்.',
        },
      });
    } else {
      const belowMin = minAge != null && age < minAge;
      const aboveMax = maxAge != null && age > maxAge;
      const rangeText =
        minAge != null && maxAge != null
          ? `${minAge}–${maxAge}`
          : minAge != null
          ? `${minAge}+`
          : `≤ ${maxAge}`;

      checks.push({
        id: 'age',
        result: belowMin || aboveMax ? 'fail' : 'pass',
        label: { en: 'Age criteria', ta: 'வயது வரம்பு' },
        detail:
          belowMin || aboveMax
            ? {
                en: `Age ${age} is outside sample range (${rangeText} yrs).`,
                ta: `வயது ${age}, மாதிரி வரம்பிற்கு (${rangeText}) வெளியே உள்ளது.`,
              }
            : {
                en: `Age ${age} falls within sample range (${rangeText} yrs).`,
                ta: `வயது ${age}, மாதிரி வரம்பிற்கு (${rangeText}) உட்பட்டது.`,
              },
      });
    }
  }

  // 3. Occupation check
  const requiredOccupations = rules.occupations;
  if (
    Array.isArray(requiredOccupations) &&
    requiredOccupations.length > 0 &&
    !requiredOccupations.includes('all')
  ) {
    const names = formatOccupationList(requiredOccupations);
    const matched = profile.occupation && requiredOccupations.includes(profile.occupation);
    checks.push({
      id: 'occupation',
      result: !profile.occupation ? 'unknown' : matched ? 'pass' : 'fail',
      label: { en: 'Occupation fit', ta: 'தொழில் பொருத்தம்' },
      detail: matched
        ? {
            en: `Matches required group (${names.en}).`,
            ta: `தேவையான பிரிவுடன் பொருந்துகிறது (${names.ta}).`,
          }
        : {
            en: `Sample rule targets: ${names.en}.`,
            ta: `மாதிரி விதி இலக்குப் பிரிவு: ${names.ta}.`,
          },
    });
  }

  // 4. Landholding check
  if (typeof rules.landholdingRequired === 'boolean') {
    if (rules.landholdingRequired) {
      checks.push({
        id: 'landholding',
        result:
          profile.hasLand === true
            ? 'pass'
            : profile.hasLand === false
            ? 'fail'
            : 'unknown',
        label: { en: 'Landholding record', ta: 'நில உரிமைப் பதிவு' },
        detail:
          profile.hasLand === true
            ? {
                en: 'Cultivable landholding indicated (records verified at portal).',
                ta: 'சாகுபடி நிலம் உள்ளதாகக் குறிக்கப்பட்டுள்ளது.',
              }
            : {
                en: 'Sample rule requires cultivable land ownership records.',
                ta: 'மாதிரி விதியின்படி சாகுபடி நில உரிமை ஆவணம் தேவை.',
              },
      });
    } else {
      checks.push({
        id: 'landholding',
        result: 'pass',
        label: { en: 'Landholding record', ta: 'நில உரிமைப் பதிவு' },
        detail: {
          en: 'No land ownership required under this sample rule.',
          ta: 'இம்மாதிரி விதியின்படி நில உரிமை கட்டாயமில்லை.',
        },
      });
    }
  }

  // 5. Annual income ceiling check (sample indicative rule)
  if (rules.incomeLimitInr != null) {
    const capText = formatCurrencyInr(rules.incomeLimitInr);
    if (!hasValidIncome) {
      checks.push({
        id: 'income',
        result: 'unknown',
        label: { en: 'Income limit (sample)', ta: 'வருமான வரம்பு (மாதிரி)' },
        detail: {
          en: `Add annual income to check indicative cap (${capText}).`,
          ta: `மாதிரி வரம்பை (${capText}) சரிபார்க்க ஆண்டு வருமானத்தை உள்ளிடவும்.`,
        },
      });
    } else if (userIncome <= rules.incomeLimitInr) {
      checks.push({
        id: 'income',
        result: 'pass',
        label: { en: 'Income limit (sample)', ta: 'வருமான வரம்பு (மாதிரி)' },
        detail: {
          en: `${formatCurrencyInr(userIncome)} is within sample cap (${capText}).`,
          ta: `${formatCurrencyInr(userIncome)} மாதிரி வரம்பிற்கு (${capText}) உட்பட்டது.`,
        },
      });
    } else {
      checks.push({
        id: 'income',
        result: 'fail',
        label: { en: 'Income limit (sample)', ta: 'வருமான வரம்பு (மாதிரி)' },
        detail: {
          en: `${formatCurrencyInr(userIncome)} exceeds sample cap (${capText}).`,
          ta: `${formatCurrencyInr(userIncome)} மாதிரி வரம்பை (${capText}) விட அதிகம்.`,
        },
      });
    }
  }

  const failCount = checks.filter((c) => c.result === 'fail').length;
  const unknownCount = checks.filter((c) => c.result === 'unknown').length;
  const passCount = checks.filter((c) => c.result === 'pass').length;

  let status = ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE;
  if (failCount > 0) {
    status = ELIGIBILITY_STATUS.UNLIKELY;
  } else if (unknownCount > 0 || scheme.coverage === 'joint') {
    // Joint/state-specific schemes always advise confirming local rules
    status =
      unknownCount > 0
        ? ELIGIBILITY_STATUS.NEEDS_REVIEW
        : ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE;
  }

  return {
    scheme,
    status,
    checks,
    passCount,
    failCount,
    unknownCount,
    totalChecks: checks.length,
    requiresDisclaimer: true,
  };
}

const STATUS_ORDER = {
  [ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE]: 0,
  [ELIGIBILITY_STATUS.NEEDS_REVIEW]: 1,
  [ELIGIBILITY_STATUS.UNLIKELY]: 2,
};

export function evaluateAllSchemes(schemes, profile) {
  return schemes
    .map((scheme) => evaluateSchemeEligibility(scheme, profile))
    .sort((a, b) => {
      const orderDiff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
      if (orderDiff !== 0) return orderDiff;
      return b.passCount - a.passCount;
    });
}
