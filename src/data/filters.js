export const STATE_FILTERS = [
  { id: 'all', label: { en: 'All States', ta: 'அனைத்து மாநிலங்கள்' } },
  { id: 'tamil-nadu', label: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' } },
  { id: 'karnataka', label: { en: 'Karnataka', ta: 'கர்நாடகா' } },
  { id: 'kerala', label: { en: 'Kerala', ta: 'கேரளா' } },
  { id: 'andhra-pradesh', label: { en: 'Andhra Pradesh', ta: 'ஆந்திரப் பிரதேசம்' } },
  { id: 'maharashtra', label: { en: 'Maharashtra', ta: 'மகாராஷ்டிரா' } },
];

export const BENEFIT_TYPE_FILTERS = [
  { id: 'all', label: { en: 'All Benefits', ta: 'அனைத்துப் பயன்கள்' } },
  { id: 'income-support', label: { en: 'Income Support', ta: 'வருமான உதவி' } },
  { id: 'insurance', label: { en: 'Insurance', ta: 'காப்பீடு' } },
  { id: 'credit', label: { en: 'Credit / Loan', ta: 'கடன் வசதி' } },
  { id: 'subsidy', label: { en: 'Subsidy', ta: 'மானியம்' } },
  { id: 'advisory', label: { en: 'Advisory', ta: 'ஆலோசனை' } },
  { id: 'market-access', label: { en: 'Market Access', ta: 'சந்தை வாய்ப்பு' } },
  { id: 'scholarship', label: { en: 'Scholarship', ta: 'உதவித்தொகை' } },
  { id: 'training', label: { en: 'Training', ta: 'பயிற்சி' } },
];

export const COVERAGE_FILTERS = [
  { id: 'all', label: { en: 'All Coverage', ta: 'அனைத்து அரசு' } },
  { id: 'central', label: { en: 'Central Govt', ta: 'மத்திய அரசு' } },
  { id: 'state', label: { en: 'State Govt', ta: 'மாநில அரசு' } },
  { id: 'joint', label: { en: 'Central & State', ta: 'மத்திய & மாநில' } },
];

export function matchesStateFilter(scheme, stateId) {
  if (!stateId || stateId === 'all') return true;
  const states = scheme.applicableStates || ['all'];
  return states.includes('all') || states.includes(stateId);
}

export function filterSchemes(
  schemes,
  {
    category = 'all',
    state = 'all',
    benefitType = 'all',
    coverage = 'all',
    query = '',
  } = {},
  getCategoryById
) {
  const normalized = (query || '').trim().toLowerCase();

  return schemes.filter((scheme) => {
    if (category && category !== 'all' && scheme.categoryId !== category) {
      return false;
    }

    if (!matchesStateFilter(scheme, state)) {
      return false;
    }

    if (
      benefitType &&
      benefitType !== 'all' &&
      scheme.benefitType !== benefitType
    ) {
      return false;
    }

    if (coverage && coverage !== 'all' && scheme.coverage !== coverage) {
      return false;
    }

    if (!normalized) return true;

    const categoryObj = getCategoryById
      ? getCategoryById(scheme.categoryId)
      : null;

    const haystack = [
      scheme.title?.en || '',
      scheme.title?.ta || '',
      scheme.summary?.en || '',
      scheme.summary?.ta || '',
      scheme.benefit?.en || '',
      scheme.benefit?.ta || '',
      scheme.level?.en || '',
      scheme.level?.ta || '',
      scheme.authority?.en || '',
      scheme.authority?.ta || '',
      scheme.officialUrl || '',
      categoryObj?.label?.en || '',
      categoryObj?.label?.ta || '',
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}
