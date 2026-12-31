import { FARMER_SCHEMES } from './farmerSchemes';

export const SCHEME_CATEGORIES = [
  {
    id: 'education',
    icon: 'school-outline',
    label: { en: 'Education', ta: 'கல்வி' },
  },
  {
    id: 'healthcare',
    icon: 'medkit-outline',
    label: { en: 'Healthcare', ta: 'சுகாதாரம்' },
  },
  {
    id: 'agriculture',
    icon: 'leaf-outline',
    label: { en: 'Agriculture', ta: 'விவசாயம்' },
  },
  {
    id: 'housing',
    icon: 'home-outline',
    label: { en: 'Housing', ta: 'வீட்டு வசதி' },
  },
  {
    id: 'employment',
    icon: 'briefcase-outline',
    label: { en: 'Employment', ta: 'வேலைவாய்ப்பு' },
  },
];

// Additional non-farmer sample schemes kept alongside FARMER_SCHEMES
const OTHER_SAMPLE_SCHEMES = [
  {
    id: 'ayushman-bharat',
    categoryId: 'healthcare',
    coverage: 'central',
    benefitType: 'insurance',
    applicableStates: ['all'],
    featured: true,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    documentsCount: 3,
    level: { en: 'Central', ta: 'மத்திய அரசு' },
    title: {
      en: 'Ayushman Bharat Health Cover',
      ta: 'ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீடு',
    },
    summary: {
      en: 'Cashless secondary and tertiary hospital care coverage for eligible households.',
      ta: 'தகுதியுள்ள குடும்பங்களுக்குக் கட்டணமில்லா மருத்துவமனை சிகிச்சை காப்பீடு.',
    },
    benefit: { en: 'Up to ₹5 Lakh / year', ta: '₹5 லட்சம் வரை / ஆண்டு' },
    deadline: { en: 'Open all year', ta: 'ஆண்டு முழுவதும்' },
    eligibility: {
      minAge: 0,
      maxAge: null,
      occupations: ['all'],
      landholdingRequired: null,
      incomeLimitInr: 250000,
      criteria: [
        {
          en: 'Intended for eligible low-income families listed under official SECC/state health criteria (sample income cap shown).',
          ta: 'அரசு வருமான/குடும்பப் பட்டியலில் உள்ள தகுதியான குடும்பங்களுக்குப் பொருந்தும் (மாதிரி வருமான வரம்பு).',
        },
      ],
    },
  },
  {
    id: 'post-matric-scholarship',
    categoryId: 'education',
    coverage: 'joint',
    benefitType: 'scholarship',
    applicableStates: ['all'],
    featured: true,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    documentsCount: 5,
    level: { en: 'State & Central', ta: 'மாநில & மத்திய' },
    title: {
      en: 'Post-Matric Scholarship',
      ta: 'பள்ளி மேற்படிப்பு உதவித்தொகை',
    },
    summary: {
      en: 'Tuition fee reimbursement and maintenance grant for students after class 10.',
      ta: '10-ஆம் வகுப்புக்குப் பிறகு பயிலும் மாணவர்களுக்கான கல்வி உதவித்தொகை.',
    },
    benefit: { en: 'Tuition + Allowance', ta: 'கட்டணம் + உதவித்தொகை' },
    deadline: { en: 'Annual cycle', ta: 'ஆண்டுத் தோறும்' },
    eligibility: {
      minAge: 15,
      maxAge: 35,
      occupations: ['student'],
      landholdingRequired: null,
      incomeLimitInr: 250000,
      criteria: [
        {
          en: 'Open to eligible post-matric students meeting category and family income thresholds (sample cap shown).',
          ta: 'குறிப்பிட்ட பிரிவு மற்றும் குடும்ப வருமான வரம்பிற்குட்பட்ட மாணவர்களுக்குப் பொருந்தும்.',
        },
      ],
    },
  },
  {
    id: 'pm-awas-housing',
    categoryId: 'housing',
    coverage: 'central',
    benefitType: 'subsidy',
    applicableStates: ['all'],
    featured: true,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    documentsCount: 4,
    level: { en: 'Central', ta: 'மத்திய அரசு' },
    title: {
      en: 'PM Awas Housing Assistance',
      ta: 'பிரதமர் வீட்டு வசதித் திட்டம்',
    },
    summary: {
      en: 'Financial support and interest subsidy for building or upgrading permanent homes.',
      ta: 'நிரந்தர வீடு கட்ட அல்லது மேம்படுத்த நிதியுதவி மற்றும் வட்டி மானியம்.',
    },
    benefit: { en: 'Subsidy up to ₹2.5L', ta: '₹2.5 லட்சம் வரை மானியம்' },
    deadline: { en: 'Check local portal', ta: 'உள்ளூர் இணையதளம் பார்க்க' },
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['all'],
      landholdingRequired: null,
      incomeLimitInr: 600000,
      criteria: [
        {
          en: 'For eligible households without a permanent pucca house meeting current income slab guidelines (sample cap shown).',
          ta: 'நிரந்தர வீடு இல்லாத மற்றும் வருமான வரம்பிற்குட்பட்ட குடும்பங்களுக்குப் பொருந்தும்.',
        },
      ],
    },
  },
  {
    id: 'youth-skill-mission',
    categoryId: 'employment',
    coverage: 'state',
    benefitType: 'training',
    applicableStates: ['tamil-nadu'],
    featured: false,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    documentsCount: 3,
    level: { en: 'State', ta: 'மாநில அரசு' },
    title: {
      en: 'Youth Skill Development Grant',
      ta: 'இளைஞர் திறன் மேம்பாட்டுத் திட்டம்',
    },
    summary: {
      en: 'Free vocational training, certification, and placement support for job seekers.',
      ta: 'இலவசத் தொழிற்பயிற்சி, சான்றிதழ் மற்றும் வேலைவாய்ப்பு வழிகாட்டுதல்.',
    },
    benefit: { en: 'Free training + Stipend', ta: 'இலவசப் பயிற்சி + உதவி' },
    deadline: { en: 'Rolling batches', ta: 'தொடர் அணிகள்' },
    eligibility: {
      minAge: 18,
      maxAge: 35,
      occupations: ['student', 'worker'],
      landholdingRequired: null,
      incomeLimitInr: null,
      criteria: [
        {
          en: 'Targets youth job seekers and students aged 18–35 within participating state batches.',
          ta: '18–35 வயதுடைய இளைஞர்கள் மற்றும் வேலை தேடுபவர்களுக்குப் பொருந்தும்.',
        },
      ],
    },
  },
];

export const SCHEMES = [...FARMER_SCHEMES, ...OTHER_SAMPLE_SCHEMES];

export const DEFAULT_SAVED_SCHEME_IDS = ['pm-kisan', 'post-matric-scholarship'];

export function getCategoryById(categoryId) {
  return SCHEME_CATEGORIES.find((cat) => cat.id === categoryId) || null;
}

export function getSchemeById(schemeId) {
  return SCHEMES.find((scheme) => scheme.id === schemeId) || null;
}
