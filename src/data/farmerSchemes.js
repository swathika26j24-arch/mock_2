/**
 * Kisora — Farmer Schemes Structured Dataset (JavaScript)
 *
 * IMPORTANT — SAMPLE DATA NOTICE:
 * All records, benefit figures, eligibility rules, document lists, steps, and
 * verification dates in this file are clearly labeled SAMPLE DATA for app
 * development and demonstration. They must be independently verified against
 * the official government portals listed in each scheme's `officialUrl` before
 * relying on them for real-world applications.
 */

export const FARMER_SCHEMES_DATASET_META = {
  id: 'kisora-farmer-schemes',
  version: '1.0.0-sample',
  isSampleData: true,
  dataLabel: 'SAMPLE DATA',
  verificationStatus: 'sample-unverified',
  sampleVerificationDate: '2026-12-31',
  dataNotice: {
    en: 'SAMPLE DATA — For demo/development only. Always confirm current benefits, eligibility, deadlines, and documents on the official government website before applying.',
    ta: 'மாதிரித் தரவு — சோதனை மற்றும் மேம்பாட்டிற்காக மட்டுமே. விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அரசு இணையதளங்களில் தற்போதைய விவரங்களைச் சரிபார்க்கவும்.',
  },
};

export const FARMER_SCHEMES = [
  {
    id: 'pm-kisan',
    categoryId: 'agriculture',
    coverage: 'central',
    benefitType: 'income-support',
    applicableStates: ['all'],
    featured: true,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm latest guidelines on pmkisan.gov.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — சமீபத்திய விதிகளை pmkisan.gov.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central', ta: 'மத்திய அரசு' },
    authority: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      ta: 'வேளாண்மை மற்றும் விவசாயிகள் நல அமைச்சகம்',
    },
    title: {
      en: 'PM-KISAN Income Support',
      ta: 'பிஎம்-கிசான் வருமான உதவி',
    },
    shortTitle: { en: 'PM-KISAN', ta: 'பிஎம்-கிசான்' },
    summary: {
      en: 'Direct annual income support transferred in three equal installments to eligible landholding farmer families.',
      ta: 'தகுதியுள்ள நிலம் வைத்திருக்கும் விவசாயக் குடும்பங்களுக்கு மூன்று சம தவணைகளில் நேரடி வருமான உதவி.',
    },
    benefit: { en: '₹6,000 / year', ta: '₹6,000 / ஆண்டு' },
    benefits: [
      {
        label: { en: 'Annual Cash Support', ta: 'ஆண்டு நிதியுதவி' },
        detail: {
          en: '₹6,000 per year paid as ₹2,000 every four months directly to bank account (DBT).',
          ta: 'ஆண்டுக்கு ₹6,000, நான்கு மாதங்களுக்கு ஒருமுறை ₹2,000 என நேரடியாக வங்கிக் கணக்கில்.',
        },
      },
      {
        label: { en: 'Direct Benefit Transfer', ta: 'நேரடி பணப் பரிமாற்றம்' },
        detail: {
          en: 'No intermediary required once Aadhaar-seeded bank account and e-KYC are verified.',
          ta: 'ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு மற்றும் e-KYC சரிபார்க்கப்பட்டதும் நேரடியாகப் பணம் கிடைக்கும்.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['farmer'],
      landholdingRequired: true,
      incomeLimitInr: null,
      states: ['all'],
      criteria: [
        {
          en: 'Must be an Indian citizen belonging to a landholding farmer family with cultivable land.',
          ta: 'சாகுபடி நிலம் கொண்ட விவசாயக் குடும்பத்தைச் சேர்ந்த இந்தியக் குடிமகனாக இருக்க வேண்டும்.',
        },
        {
          en: 'Land records must be updated in the state/UT revenue database.',
          ta: 'மாநில வருவாய் ஆவணங்களில் நிலப் பதிவுகள் புதுப்பிக்கப்பட்டிருக்க வேண்டும்.',
        },
        {
          en: 'Institutional landholders and certain high-income/taxpaying categories are excluded (verify official rules).',
          ta: 'நிறுவன நில உரிமையாளர்கள் மற்றும் வருமான வரி செலுத்துவோர் போன்ற பிரிவுகள் விலக்கப்படும்.',
        },
      ],
    },
    documents: [
      {
        id: 'aadhaar',
        name: { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
        mandatory: true,
        note: {
          en: 'Required for identity and e-KYC verification.',
          ta: 'அடையாளம் மற்றும் e-KYC சரிபார்ப்பிற்கு அவசியம்.',
        },
      },
      {
        id: 'land-record',
        name: { en: 'Land Ownership Records (Patta / Chitta)', ta: 'நில உரிமை ஆவணம் (பட்டா / சிட்டா)' },
        mandatory: true,
        note: {
          en: 'Must reflect applicant or family landholding details.',
          ta: 'விண்ணப்பதாரர் அல்லது குடும்ப நில விவரங்களைக் கொண்டிருக்க வேண்டும்.',
        },
      },
      {
        id: 'bank-passbook',
        name: { en: 'Aadhaar-linked Bank Account Details', ta: 'ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு விவரங்கள்' },
        mandatory: true,
        note: {
          en: 'Account number and IFSC for DBT transfers.',
          ta: 'நேரடி பணப் பரிமாற்றத்திற்கு கணக்கு எண் மற்றும் IFSC.',
        },
      },
    ],
    documentsCount: 3,
    steps: [
      {
        step: 1,
        title: { en: 'Visit Official Portal', ta: 'அதிகாரப்பூர்வ இணையதளத்திற்குச் செல்லவும்' },
        description: {
          en: 'Open pmkisan.gov.in or visit a nearby Common Service Centre (CSC).',
          ta: 'pmkisan.gov.in தளத்தைத் திறக்கவும் அல்லது அருகிலுள்ள பொது சேவை மையத்தை (CSC) அணுகவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Complete Farmer Registration', ta: 'விவசாயிப் பதிவை நிறைவு செய்யவும்' },
        description: {
          en: 'Select "New Farmer Registration", enter Aadhaar, mobile number, and land details.',
          ta: '"புதிய விவசாயிப் பதிவு" என்பதைத் தேர்ந்தெடுத்து ஆதார், மொபைல் எண் மற்றும் நில விவரங்களை உள்ளிடவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Complete e-KYC Verification', ta: 'e-KYC சரிபார்ப்பை முடிக்கவும்' },
        description: {
          en: 'Verify via OTP on your Aadhaar-linked mobile number or biometric auth at CSC.',
          ta: 'ஆதார் இணைக்கப்பட்ட மொபைல் OTP அல்லது CSC மையத்தில் கைரேகை மூலம் சரிபார்க்கவும்.',
        },
      },
      {
        step: 4,
        title: { en: 'Track Beneficiary Status', ta: 'பயனாளி நிலையைக் கண்காணிக்கவும்' },
        description: {
          en: 'Use "Know Your Status" to confirm state approval and installment release.',
          ta: 'மாநில ஒப்புதல் மற்றும் தவணை விவரங்களை "Know Your Status" மூலம் பார்க்கவும்.',
        },
      },
    ],
    deadline: { en: 'Open all year', ta: 'ஆண்டு முழுவதும்' },
    applicationMode: 'both',
    officialUrl: 'https://pmkisan.gov.in',
    helpline: '155261 / 011-24300606 (Sample — verify officially)',
  },
  {
    id: 'pmfby',
    categoryId: 'agriculture',
    coverage: 'joint',
    benefitType: 'insurance',
    applicableStates: ['tamil-nadu', 'karnataka', 'maharashtra', 'andhra-pradesh', 'kerala'],
    featured: true,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm season cut-off dates on pmfby.gov.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — பருவக் கடைசித் தேதிகளை pmfby.gov.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central & State', ta: 'மத்திய & மாநில அரசு' },
    authority: {
      en: 'Ministry of Agriculture & Farmers Welfare',
      ta: 'வேளாண்மை மற்றும் விவசாயிகள் நல அமைச்சகம்',
    },
    title: {
      en: 'PM Fasal Bima Yojana (Crop Insurance)',
      ta: 'பிரதமர் பயிர் காப்பீட்டுத் திட்டம் (PMFBY)',
    },
    shortTitle: { en: 'PMFBY', ta: 'PMFBY' },
    summary: {
      en: 'Subsidized crop insurance protecting farmers against natural calamities, pests, and post-harvest losses.',
      ta: 'இயற்கைப் பேரிடர், பூச்சித் தாக்குதல் மற்றும் அறுவடைக்குப் பிந்தைய இழப்புகளிலிருந்து பாதுகாப்பு அளிக்கும் பயிர் காப்பீடு.',
    },
    benefit: { en: 'Low premium cover', ta: 'குறைந்த பிரீமியம் காப்பீடு' },
    benefits: [
      {
        label: { en: 'Subsidized Farmer Premium', ta: 'மானிய பிரீமியம்' },
        detail: {
          en: 'Uniform low sample rates: ~2% for Kharif, ~1.5% for Rabi, and ~5% for commercial/horticultural crops.',
          ta: 'மாதிரி விகிதம்: காரீப் ~2%, ரபி ~1.5%, வணிக/தோட்டக்கலைப் பயிர்கள் ~5%.',
        },
      },
      {
        label: { en: 'Comprehensive Loss Protection', ta: 'முழுமையான இழப்புப் பாதுகாப்பு' },
        detail: {
          en: 'Covers prevented sowing, standing crop loss, localized calamities, and post-harvest losses.',
          ta: 'விதைப்புத் தடை, பயிர் சேதம், உள்ளூர் பேரிடர் மற்றும் அறுவடைக்குப் பிந்தைய இழப்புகளுக்குக் காப்பீடு.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['farmer'],
      landholdingRequired: false,
      incomeLimitInr: null,
      states: ['participating-states'],
      criteria: [
        {
          en: 'Open to loanee and non-loanee farmers growing notified crops in notified areas.',
          ta: 'அறிவிக்கப்பட்ட பகுதிகளில் அறிவிக்கப்பட்ட பயிர்களைப் பயிரிடும் கடன்பெற்ற மற்றும் கடன்பெறாத விவசாயிகளுக்குப் பொருந்தும்.',
        },
        {
          en: 'Tenant farmers and sharecroppers may apply where state documentation rules permit.',
          ta: 'மாநில விதிகள் அனுமதிக்கும் இடங்களில் குத்தகை மற்றும் பங்கு விவசாயிகளும் விண்ணப்பிக்கலாம்.',
        },
      ],
    },
    documents: [
      {
        id: 'aadhaar',
        name: { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
        mandatory: true,
        note: { en: 'Mandatory for enrolment.', ta: 'பதிவு செய்ய அவசியம்.' },
      },
      {
        id: 'sowing-cert',
        name: { en: 'Crop Sowing Certificate / Adangal', ta: 'பயிர் சாகுபடி சான்றிதழ் / அடங்கல்' },
        mandatory: true,
        note: { en: 'Confirms crop type and area sown.', ta: 'பயிர் வகை மற்றும் பரப்பளவை உறுதிப்படுத்துகிறது.' },
      },
      {
        id: 'land-doc',
        name: { en: 'Land Record or Tenancy Agreement', ta: 'நில ஆவணம் அல்லது குத்தகை ஒப்பந்தம்' },
        mandatory: true,
        note: { en: 'Proof of cultivable interest.', ta: 'சாகுபடி உரிமைக்கான சான்று.' },
      },
      {
        id: 'bank-passbook',
        name: { en: 'Bank Passbook Front Page', ta: 'வங்கி கணக்குப் புத்தகம் முதல் பக்கம்' },
        mandatory: true,
        note: { en: 'Used for claim payouts.', ta: 'இழப்பீட்டுத் தொகை பெறப் பயன்படும்.' },
      },
    ],
    documentsCount: 4,
    steps: [
      {
        step: 1,
        title: { en: 'Check Crop Notification', ta: 'பயிர் அறிவிப்பைச் சரிபார்க்கவும்' },
        description: {
          en: 'Confirm your crop, district, and seasonal cut-off date on pmfby.gov.in.',
          ta: 'உங்கள் பயிர், மாவட்டம் மற்றும் கடைசித் தேதியை pmfby.gov.in இல் உறுதிப்படுத்தவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Submit Application', ta: 'விண்ணப்பத்தைச் சமர்ப்பிக்கவும்' },
        description: {
          en: 'Apply online via pmfby.gov.in, your bank branch, or a CSC centre.',
          ta: 'pmfby.gov.in, வங்கிக் கிளை அல்லது CSC மையம் மூலம் விண்ணப்பிக்கவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Pay Farmer Premium Share', ta: 'விவசாயி பிரீமியம் பங்கைச் செலுத்தவும்' },
        description: {
          en: 'Pay the subsidized premium and save your policy receipt number.',
          ta: 'மானிய பிரீமியம் செலுத்தி காப்பீட்டு ரசீது எண்ணைப் பாதுகாக்கவும்.',
        },
      },
      {
        step: 4,
        title: { en: 'Report Crop Loss Quickly', ta: 'பயிர் சேதத்தை உடனடியாகத் தெரிவிக்கவும்' },
        description: {
          en: 'If localized damage occurs, intimate within 72 hours via the portal, app, or insurer helpline.',
          ta: 'உள்ளூர் சேதம் ஏற்பட்டால் 72 மணி நேரத்திற்குள் இணையதளம் அல்லது உதவி எண் மூலம் தெரிவிக்கவும்.',
        },
      },
    ],
    deadline: { en: 'Seasonal cut-off', ta: 'பருவக் கடைசித் தேதி' },
    applicationMode: 'both',
    officialUrl: 'https://pmfby.gov.in',
    helpline: '14447 (Sample — verify officially)',
  },
  {
    id: 'kcc',
    categoryId: 'agriculture',
    coverage: 'central',
    benefitType: 'credit',
    applicableStates: ['all'],
    featured: false,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm interest subvention terms with your bank or myscheme.gov.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — வட்டிச் சலுகை விவரங்களை வங்கி அல்லது myscheme.gov.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central', ta: 'மத்திய அரசு' },
    authority: {
      en: 'Dept. of Agriculture & Participating Banks',
      ta: 'வேளாண்மைத் துறை மற்றும் வங்கிகள்',
    },
    title: {
      en: 'Kisan Credit Card (KCC)',
      ta: 'கிசான் கடன் அட்டை (KCC)',
    },
    shortTitle: { en: 'KCC', ta: 'KCC' },
    summary: {
      en: 'Timely, low-interest short-term credit for seeds, fertilizers, equipment needs, and allied activities.',
      ta: 'விதைகள், உரங்கள் மற்றும் விவசாயத் தேவைகளுக்கான குறைந்த வட்டி குறுகிய காலக் கடன் வசதி.',
    },
    benefit: { en: 'Low-interest farm credit', ta: 'குறைந்த வட்டி விவசாயக் கடன்' },
    benefits: [
      {
        label: { en: 'Flexible Revolving Credit', ta: 'நெகிழ்வான கடன் வரம்பு' },
        detail: {
          en: 'Covers cultivation expenses, post-harvest needs, and allied sectors such as dairy and fisheries.',
          ta: 'சாகுபடிச் செலவு, அறுவடைத் தேவைகள் மற்றும் பால்வளம்/மீன்வளத்திற்கும் கடன்.',
        },
      },
      {
        label: { en: 'Interest Subvention', ta: 'வட்டி மானியம்' },
        detail: {
          en: 'Prompt repayment qualifies eligible farmers for interest subsidy under current government guidelines.',
          ta: 'சரியான நேரத்தில் திருப்பிச் செலுத்தினால் அரசு விதிகளின்படி வட்டி மானியம் கிடைக்கும்.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: 75,
      occupations: ['farmer'],
      landholdingRequired: false,
      incomeLimitInr: null,
      states: ['all'],
      criteria: [
        {
          en: 'Owner cultivators, tenant farmers, oral lessees, and sharecroppers are eligible.',
          ta: 'நில உரிமையாளர்கள், குத்தகை விவசாயிகள் மற்றும் பங்கு விவசாயிகள் தகுதியுடையவர்கள்.',
        },
        {
          en: 'Self-Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers may also apply.',
          ta: 'சுயஉதவிக் குழுக்கள் (SHG) அல்லது கூட்டுப் பொறுப்புக் குழுக்கள் (JLG) விண்ணப்பிக்கலாம்.',
        },
      ],
    },
    documents: [
      {
        id: 'kyc-id',
        name: { en: 'ID & Address Proof (Aadhaar / Voter ID)', ta: 'அடையாள & முகவரிச் சான்று (ஆதார் / வாக்காளர் அட்டை)' },
        mandatory: true,
        note: { en: 'Required for bank KYC.', ta: 'வங்கி KYC சரிபார்ப்பிற்கு தேவை.' },
      },
      {
        id: 'land-doc',
        name: { en: 'Land Holding / Cultivation Proof', ta: 'நில உரிமை / சாகுபடிச் சான்று' },
        mandatory: true,
        note: { en: 'Patta, adangal, or tenancy certificate.', ta: 'பட்டா, அடங்கல் அல்லது குத்தகைச் சான்றிதழ்.' },
      },
      {
        id: 'photo',
        name: { en: 'Passport-size Photographs', ta: 'பாஸ்போர்ட் அளவு புகைப்படங்கள்' },
        mandatory: true,
        note: { en: 'Typically 2 recent photos.', ta: 'வழக்கமாக 2 சமீபத்திய புகைப்படங்கள்.' },
      },
    ],
    documentsCount: 3,
    steps: [
      {
        step: 1,
        title: { en: 'Choose a Participating Bank', ta: 'வங்கியைத் தேர்ந்தெடுக்கவும்' },
        description: {
          en: 'Approach your cooperative, regional rural, or commercial bank (or apply via PM-KISAN/CSC link).',
          ta: 'கூட்டுறவு, கிராமப்புற அல்லது வணிக வங்கியை அணுகவும் அல்லது CSC மூலம் விண்ணப்பிக்கவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Submit KCC Application Form', ta: 'KCC விண்ணப்பப் படிவத்தைச் சமர்ப்பிக்கவும்' },
        description: {
          en: 'Fill crop acreage and allied activity details along with KYC and land documents.',
          ta: 'பயிர் பரப்பு மற்றும் ஆவணங்களுடன் விண்ணப்பத்தைப் பூர்த்தி செய்யவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Verification & Card Issue', ta: 'சரிபார்ப்பு மற்றும் அட்டை வழங்குதல்' },
        description: {
          en: 'After bank appraisal, receive your credit limit sanction and KCC card/passbook.',
          ta: 'வங்கி சரிபார்ப்பிற்குப் பிறகு கடன் வரம்பு அனுமதி மற்றும் KCC அட்டை வழங்கப்படும்.',
        },
      },
    ],
    deadline: { en: 'Open all year', ta: 'ஆண்டு முழுவதும்' },
    applicationMode: 'both',
    officialUrl: 'https://www.myscheme.gov.in/schemes/kcc',
    helpline: 'Check issuing bank branch (Sample)',
  },
  {
    id: 'soil-health-card',
    categoryId: 'agriculture',
    coverage: 'joint',
    benefitType: 'advisory',
    applicableStates: ['all'],
    featured: false,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm local lab availability on soilhealth.dac.gov.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — உள்ளூர் ஆய்வக விவரங்களை soilhealth.dac.gov.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central & State', ta: 'மத்திய & மாநில அரசு' },
    authority: {
      en: 'Dept. of Agriculture & Farmers Welfare',
      ta: 'வேளாண்மை மற்றும் விவசாயிகள் நலத் துறை',
    },
    title: {
      en: 'Soil Health Card Scheme',
      ta: 'மண் வள அட்டைத் திட்டம்',
    },
    shortTitle: { en: 'Soil Health Card', ta: 'மண் வள அட்டை' },
    summary: {
      en: 'Periodic soil nutrient testing with crop-wise fertilizer recommendations to improve yield and lower input cost.',
      ta: 'விளைச்சலை அதிகரிக்கவும் உரச் செலவைக் குறைக்கவும் மண் பரிசோதனை மற்றும் பயிர் வாரியான உரப் பரிந்துரைகள்.',
    },
    benefit: { en: 'Soil report & advisory', ta: 'மண் பரிசோதனை & ஆலோசனை' },
    benefits: [
      {
        label: { en: 'Nutrient Status Report', ta: 'ஊட்டச்சத்து அறிக்கை' },
        detail: {
          en: 'Assesses macro-nutrients, micro-nutrients, pH, and soil organic carbon.',
          ta: 'முக்கிய மற்றும் நுண்ணூட்டச் சத்துக்கள், pH மற்றும் கரிம கார்பன் அளவைக் காட்டுகிறது.',
        },
      },
      {
        label: { en: 'Fertilizer Optimization', ta: 'சரியான உரப் பரிந்துரை' },
        detail: {
          en: 'Crop-specific dosage guidance helps avoid overuse and preserve soil fertility.',
          ta: 'அதிகப்படியான உரப் பயன்பாட்டைத் தவிர்த்து மண் வளத்தைப் பாதுகாக்க உதவுகிறது.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['farmer'],
      landholdingRequired: true,
      incomeLimitInr: null,
      states: ['all'],
      criteria: [
        {
          en: 'Any farmer cultivating agricultural land in India can request a soil sample test.',
          ta: 'இந்தியாவில் விவசாய நிலம் சாகுபடி செய்யும் எந்தவொரு விவசாயியும் மண் பரிசோதனை கோரலாம்.',
        },
      ],
    },
    documents: [
      {
        id: 'aadhaar',
        name: { en: 'Aadhaar Card / Farmer ID', ta: 'ஆதார் அட்டை / விவசாயி அடையாளம்' },
        mandatory: true,
        note: { en: 'For registration and card retrieval.', ta: 'பதிவு மற்றும் அட்டை பெறத் தேவை.' },
      },
      {
        id: 'land-info',
        name: { en: 'Land Parcel Survey Number', ta: 'நில சர்வே எண் விவரம்' },
        mandatory: true,
        note: { en: 'Identifies exact plot sampled.', ta: 'பரிசோதனை செய்யப்படும் நிலத்தை அடையாளம் காண.' },
      },
    ],
    documentsCount: 2,
    steps: [
      {
        step: 1,
        title: { en: 'Contact Local Agriculture Office', ta: 'உள்ளூர் வேளாண்மை அலுவலகத்தை அணுகவும்' },
        description: {
          en: 'Reach out to your Krishi Vigyan Kendra (KVK), village agriculture officer, or soil testing lab.',
          ta: 'கிராம வேளாண் அலுவலர் அல்லது மண் பரிசோதனை ஆய்வகத்தைத் தொடர்பு கொள்ளவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Submit Soil Sample', ta: 'மண் மாதிரியைச் சமர்ப்பிக்கவும்' },
        description: {
          en: 'Collect a representative soil sample with officer guidance for laboratory testing.',
          ta: 'அலுவலர் வழிகாட்டுதலின்படி மண் மாதிரியைச் சேகரித்து பரிசோதனைக்கு அளிக்கவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Download Your Soil Health Card', ta: 'மண் வள அட்டையைப் பதிவிறக்கவும்' },
        description: {
          en: 'Retrieve recommendations online at soilhealth.dac.gov.in once lab results are published.',
          ta: 'முடிவுகள் வெளியானதும் soilhealth.dac.gov.in தளத்தில் அட்டையைப் பெறவும்.',
        },
      },
    ],
    deadline: { en: 'Open all year', ta: 'ஆண்டு முழுவதும்' },
    applicationMode: 'both',
    officialUrl: 'https://soilhealth.dac.gov.in',
    helpline: 'Local KVK / Agriculture Extension Office (Sample)',
  },
  {
    id: 'enam',
    categoryId: 'agriculture',
    coverage: 'central',
    benefitType: 'market-access',
    applicableStates: ['tamil-nadu', 'karnataka', 'maharashtra', 'andhra-pradesh'],
    featured: false,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm participating mandis on enam.gov.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — இணைக்கப்பட்ட சந்தைகளை enam.gov.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central', ta: 'மத்திய அரசு' },
    authority: {
      en: 'Small Farmers Agribusiness Consortium (SFAC)',
      ta: 'சிறு விவசாயிகள் வேளாண் வணிகக் கூட்டமைப்பு (SFAC)',
    },
    title: {
      en: 'e-NAM National Agriculture Market',
      ta: 'இ-நாம் தேசிய வேளாண் சந்தை (e-NAM)',
    },
    shortTitle: { en: 'e-NAM', ta: 'இ-நாம்' },
    summary: {
      en: 'Pan-India electronic trading portal connecting APMC mandis for transparent price discovery and online payment.',
      ta: 'வெளிப்படையான விலை நிர்ணயம் மற்றும் இணையவழிப் பணப் பரிமாற்றத்திற்கான தேசிய மின்னணு வேளாண் சந்தை.',
    },
    benefit: { en: 'Wider market access', ta: 'விரிவான சந்தை வாய்ப்பு' },
    benefits: [
      {
        label: { en: 'Transparent Bidding', ta: 'வெளிப்படையான ஏலம்' },
        detail: {
          en: 'Allows farmers to compare buyer bids across connected mandis instead of relying on one local trader.',
          ta: 'ஒரே வியாபாரியை நம்பாமல் இணைக்கப்பட்ட பல சந்தைகளின் விலைகளை ஒப்பிட்டு விற்கலாம்.',
        },
      },
      {
        label: { en: 'Direct Online Settlement', ta: 'நேரடி இணையவழிப் பணம்' },
        detail: {
          en: 'Sale proceeds can be transferred directly to the registered bank account.',
          ta: 'விற்பனைத் தொகை பதிவு செய்யப்பட்ட வங்கிக் கணக்கிற்கு நேரடியாகச் செலுத்தப்படும்.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['farmer'],
      landholdingRequired: false,
      incomeLimitInr: null,
      states: ['participating-mandis'],
      criteria: [
        {
          en: 'Farmers bringing produce to an e-NAM integrated mandi with valid KYC and bank details.',
          ta: 'செல்லுபடியாகும் KYC மற்றும் வங்கி விவரங்களுடன் இ-நாம் இணைக்கப்பட்ட சந்தைக்கு விளைபொருட்களைக் கொண்டு வரும் விவசாயிகள்.',
        },
      ],
    },
    documents: [
      {
        id: 'id-proof',
        name: { en: 'Government ID Proof (Aadhaar / PAN / Voter ID)', ta: 'அரசு அடையாளச் சான்று (ஆதார் / பான்)' },
        mandatory: true,
        note: { en: 'Required for trader/farmer registration.', ta: 'பதிவிற்கு அவசியம்.' },
      },
      {
        id: 'bank-passbook',
        name: { en: 'Bank Passbook / Cancelled Cheque', ta: 'வங்கிப் புத்தகம் / ரத்து செய்யப்பட்ட காசோலை' },
        mandatory: true,
        note: { en: 'For direct payment settlement.', ta: 'நேரடி பணப் பரிமாற்றத்திற்கு.' },
      },
    ],
    documentsCount: 2,
    steps: [
      {
        step: 1,
        title: { en: 'Register on e-NAM', ta: 'இ-நாம் தளத்தில் பதிவு செய்யவும்' },
        description: {
          en: 'Create a farmer account at enam.gov.in or at your nearest e-NAM integrated mandi helpdesk.',
          ta: 'enam.gov.in தளத்தில் அல்லது அருகிலுள்ள இ-நாம் சந்தை உதவி மையத்தில் பதிவு செய்யவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Assaying & Lot Creation', ta: 'தரப் பரிசோதனை & விற்பனைப் பதிவு' },
        description: {
          en: 'Bring produce to the mandi gate for quality grading and lot listing.',
          ta: 'விளைபொருட்களைச் சந்தைக்குக் கொண்டு சென்று தரப் பரிசோதனை மற்றும் ஏலப் பட்டியலில் சேர்க்கவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Accept Best Bid & Receive Payment', ta: 'சிறந்த விலையை ஏற்றுப் பணம் பெறவும்' },
        description: {
          en: 'Approve the highest transparent bid and track payment directly to your bank account.',
          ta: 'சிறந்த ஏல விலையை ஏற்றுக்கொண்டு வங்கிக் கணக்கில் பணத்தைப் பெறவும்.',
        },
      },
    ],
    deadline: { en: 'Open all year', ta: 'ஆண்டு முழுவதும்' },
    applicationMode: 'both',
    officialUrl: 'https://enam.gov.in',
    helpline: '1800-270-0224 (Sample — verify officially)',
  },
  {
    id: 'smam',
    categoryId: 'agriculture',
    coverage: 'joint',
    benefitType: 'subsidy',
    applicableStates: ['all'],
    featured: false,
    isSampleData: true,
    dataLabel: 'SAMPLE DATA',
    verificationStatus: 'sample-unverified',
    verificationDate: '2026-12-31',
    verificationNote: {
      en: 'Sample verification date — confirm subsidy % and allocation on agrimachinery.nic.in.',
      ta: 'மாதிரி சரிபார்ப்புத் தேதி — மானிய விகிதத்தை agrimachinery.nic.in இல் சரிபார்க்கவும்.',
    },
    level: { en: 'Central & State', ta: 'மத்திய & மாநில அரசு' },
    authority: {
      en: 'Dept. of Agriculture & Farmers Welfare',
      ta: 'வேளாண்மை மற்றும் விவசாயிகள் நலத் துறை',
    },
    title: {
      en: 'Agricultural Mechanization Subsidy (SMAM)',
      ta: 'வேளாண் இயந்திரமயமாக்கல் மானியம் (SMAM)',
    },
    shortTitle: { en: 'SMAM', ta: 'SMAM' },
    summary: {
      en: 'Financial assistance for purchasing tractors, power tillers, sprayers, and custom hiring machinery.',
      ta: 'டிராக்டர், பவர் டில்லர், தெளிப்பான் போன்ற வேளாண் இயந்திரங்கள் வாங்க நிதி மானியம்.',
    },
    benefit: { en: 'Machinery subsidy', ta: 'இயந்திர மானியம்' },
    benefits: [
      {
        label: { en: 'Equipment Purchase Subsidy', ta: 'இயந்திரக் கொள்முதல் மானியம்' },
        detail: {
          en: 'Subsidy percentage varies by farmer category, state allocation, and machinery type (verify current slabs).',
          ta: 'விவசாயி வகை, மாநில ஒதுக்கீடு மற்றும் இயந்திர வகையைப் பொறுத்து மானிய விகிதம் மாறுபடும்.',
        },
      },
      {
        label: { en: 'Custom Hiring Centres', ta: 'வாடகை இயந்திர மையங்கள்' },
        detail: {
          en: 'Supports farmer groups and cooperatives setting up shared farm machinery banks.',
          ta: 'விவசாயக் குழுக்கள் கூட்டாக இயந்திர வங்கி அமைக்க ஆதரவு அளிக்கிறது.',
        },
      },
    ],
    eligibility: {
      minAge: 18,
      maxAge: null,
      occupations: ['farmer'],
      landholdingRequired: true,
      incomeLimitInr: null,
      states: ['all'],
      criteria: [
        {
          en: 'Individual farmers, FPOs, cooperatives, and SHGs subject to state-wise target availability.',
          ta: 'தனிப்பட்ட விவசாயிகள், FPO, கூட்டுறவு மற்றும் சுயஉதவிக் குழுக்கள் மாநில இலக்கின்படி தகுதி பெறுவர்.',
        },
      ],
    },
    documents: [
      {
        id: 'aadhaar',
        name: { en: 'Aadhaar Card', ta: 'ஆதார் அட்டை' },
        mandatory: true,
        note: { en: 'Applicant identity verification.', ta: 'அடையாளச் சரிபார்ப்பிற்கு.' },
      },
      {
        id: 'land-doc',
        name: { en: 'Land Record (Patta / RoR)', ta: 'நில ஆவணம் (பட்டா / RoR)' },
        mandatory: true,
        note: { en: 'Proof of agricultural land.', ta: 'விவசாய நிலச் சான்று.' },
      },
      {
        id: 'bank-passbook',
        name: { en: 'Bank Passbook Copy', ta: 'வங்கிக் கணக்குப் புத்தகம் நகல்' },
        mandatory: true,
        note: { en: 'For DBT subsidy credit.', ta: 'மானியத் தொகை நேரடியாகப் பெற.' },
      },
      {
        id: 'caste-cert',
        name: { en: 'Community Certificate (if applicable)', ta: 'சாதிச் சான்றிதழ் (தேவைப்படின்)' },
        mandatory: false,
        note: { en: 'Needed if claiming category-specific subsidy.', ta: 'சிறப்பு மானியப் பிரிவிற்குத் தேவை.' },
      },
    ],
    documentsCount: 4,
    steps: [
      {
        step: 1,
        title: { en: 'Register on DBT Portal', ta: 'DBT இணையதளத்தில் பதிவு செய்யவும்' },
        description: {
          en: 'Sign up at agrimachinery.nic.in or your state agriculture mechanization portal.',
          ta: 'agrimachinery.nic.in அல்லது மாநில வேளாண் இயந்திரமயமாக்கல் தளத்தில் பதிவு செய்யவும்.',
        },
      },
      {
        step: 2,
        title: { en: 'Choose Approved Machinery & Dealer', ta: 'அங்கீகரிக்கப்பட்ட இயந்திரத்தைத் தேர்ந்தெடுக்கவும்' },
        description: {
          en: 'Submit your equipment application and quotation from an empaneled manufacturer/dealer.',
          ta: 'அங்கீகரிக்கப்பட்ட விற்பனையாளரிடம் இருந்து இயந்திர விலைப் பட்டியலுடன் விண்ணப்பிக்கவும்.',
        },
      },
      {
        step: 3,
        title: { en: 'Inspection & Subsidy Release', ta: 'ஆய்வு மற்றும் மானிய விடுவிப்பு' },
        description: {
          en: 'After approval and physical verification of the purchased machine, the subsidy is credited via DBT.',
          ta: 'ஒப்புதல் மற்றும் இயந்திர நேரடி ஆய்வுக்குப் பிறகு மானியம் வங்கிக் கணக்கில் செலுத்தப்படும்.',
        },
      },
    ],
    deadline: { en: 'Annual target window', ta: 'ஆண்டு இலக்குக் காலம்' },
    applicationMode: 'online',
    officialUrl: 'https://agrimachinery.nic.in',
    helpline: 'State Agriculture Engineering Dept. (Sample)',
  },
];

export function getFarmerSchemeById(schemeId) {
  return FARMER_SCHEMES.find((scheme) => scheme.id === schemeId) || null;
}

export function getFeaturedFarmerSchemes() {
  return FARMER_SCHEMES.filter((scheme) => scheme.featured);
}

export function getFarmerSchemesByMode(mode) {
  return FARMER_SCHEMES.filter(
    (scheme) => scheme.applicationMode === mode || scheme.applicationMode === 'both'
  );
}

export function searchFarmerSchemes(query, language = 'en') {
  const normalized = (query || '').trim().toLowerCase();
  if (!normalized) return FARMER_SCHEMES;

  return FARMER_SCHEMES.filter((scheme) => {
    const title = scheme.title[language] || scheme.title.en;
    const summary = scheme.summary[language] || scheme.summary.en;
    const benefit = scheme.benefit[language] || scheme.benefit.en;
    return [
      title,
      summary,
      benefit,
      scheme.title.en,
      scheme.title.ta,
      scheme.officialUrl,
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });
}
