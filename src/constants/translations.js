export const LANGUAGES = {
  EN: 'en',
  TA: 'ta',
};

export const LANGUAGE_OPTIONS = [
  { code: LANGUAGES.EN, label: 'English', nativeLabel: 'English' },
  { code: LANGUAGES.TA, label: 'Tamil', nativeLabel: 'தமிழ்' },
];

export const TRANSLATIONS = {
  en: {
    appName: 'Kisora',
    splash: {
      tagline: 'Government & Welfare Schemes Made Simple',
      loading: 'Preparing your experience...',
    },
    onboarding: {
      skip: 'Skip',
      next: 'Next',
      back: 'Back',
      getStarted: 'Get Started',
      languageLabel: 'Choose your language',
      slides: [
        {
          id: 'discovery',
          eyebrow: 'Scheme Discovery',
          title: 'Find schemes built for you',
          description:
            'Explore education, healthcare, housing, farming, and livelihood schemes from one clear, organized place.',
          highlights: [
            'Filter by category and location',
            'Clear benefit and deadline summaries',
          ],
        },
        {
          id: 'eligibility',
          eyebrow: 'Eligibility Checking',
          title: 'Know if you qualify in minutes',
          description:
            'Answer a few simple questions about your age, income, state, and occupation to see matched schemes instantly.',
          highlights: [
            'Quick guided profile questions',
            'Instant match results with clear criteria',
          ],
        },
        {
          id: 'compare',
          eyebrow: 'Benefit Comparison',
          title: 'Compare benefits side by side',
          description:
            'Weigh financial support, documents needed, and eligibility rules across schemes before you apply.',
          highlights: [
            'Compare multiple schemes at once',
            'Save favorites and open apply guides',
          ],
        },
      ],
    },
    home: {
      eyebrow: 'Welcome to',
      subtitle:
        'Discover schemes, verify eligibility, compare benefits, and follow step-by-step application guides.',
      searchPlaceholder: 'Search schemes by name or category...',
      checkEligibility: 'Check Eligibility',
      compare: 'Compare',
      categoriesTitle: 'Scheme Categories',
      seeAll: 'See all',
      featuredTitle: 'Featured Schemes',
      allSchemes: 'All schemes',
      openGuide: 'Open Application Guide',
      emptySearchTitle: 'No matching schemes',
      emptySearchSubtitle: 'Try another keyword or clear your search filter.',
      clearSearch: 'Clear Search',
      savedTitle: 'Saved Schemes',
      viewSaved: 'View all',
      emptySavedTitle: 'No saved schemes yet',
      emptySavedSubtitle: 'Tap the bookmark icon on any scheme to keep it handy here.',
      guidesTitle: 'Application Guide Shortcuts',
      guidesHint: 'Jump straight into document checklists and step-by-step filing instructions.',
      documentsSuffix: 'docs required',
      moreTitle: 'More Resources',
      historyTitle: 'History',
      historySubtitle: 'Review recently viewed schemes and checks',
      helpTitle: 'Help & Support',
      helpSubtitle: 'FAQs and guidance on using Kisora',
    },
    schemes: {
      allCategory: 'All',
      searchPlaceholder: 'Search schemes, benefits, or category...',
      filtersButton: 'Filters',
      hideFilters: 'Hide Filters',
      stateLabel: 'State',
      benefitTypeLabel: 'Benefit Type',
      coverageLabel: 'Government Coverage',
      doneAction: 'Done',
      resultsSingle: 'scheme',
      resultsPlural: 'schemes',
      resetFilters: 'Clear Filters',
      compareAction: 'Compare',
      openGuide: 'Open Application Guide',
      sampleNoticePrefix: 'SAMPLE DATA · Sample verification date:',
      emptyTitle: 'No schemes match your filters',
      emptySubtitle:
        'Try another search term, state, benefit type, or government coverage filter.',
      clearFilters: 'Clear Filters',
    },
    settings: {
      description:
        'Configure app language, notifications, theme preferences, cache management, and privacy controls.',
      languageSection: 'Language',
      languageHint: 'Switch the app language between English and Tamil.',
      onboardingSection: 'Onboarding',
      replayOnboarding: 'Replay Onboarding',
    },
  },
  ta: {
    appName: 'கிசோரா',
    splash: {
      tagline: 'அரசு மற்றும் நலத்திட்டங்கள் எளிதாக',
      loading: 'உங்கள் அனுபவத்தைத் தயார் செய்கிறது...',
    },
    onboarding: {
      skip: 'தவிர்',
      next: 'அடுத்து',
      back: 'பின்',
      getStarted: 'தொடங்கவும்',
      languageLabel: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      slides: [
        {
          id: 'discovery',
          eyebrow: 'திட்டங்களைக் கண்டறிதல்',
          title: 'உங்களுக்கான திட்டங்களை எளிதில் கண்டறியுங்கள்',
          description:
            'கல்வி, சுகாதாரம், வீட்டு வசதி, விவசாயம் மற்றும் வாழ்வாதாரத் திட்டங்களை ஒரே இடத்தில் தெளிவாகப் பாருங்கள்.',
          highlights: [
            'வகை மற்றும் இடத்தைப் பொறுத்து வடிகட்டுங்கள்',
            'பயன்கள் மற்றும் கடைசித் தேதி விவரங்கள்',
          ],
        },
        {
          id: 'eligibility',
          eyebrow: 'தகுதிச் சரிபார்ப்பு',
          title: 'சில நிமிடங்களில் உங்கள் தகுதியை அறியுங்கள்',
          description:
            'வயது, வருமானம், மாநிலம் மற்றும் தொழில் போன்ற எளிய கேள்விகளுக்குப் பதிலளித்து உங்களுக்குப் பொருந்தும் திட்டங்களை அறியுங்கள்.',
          highlights: [
            'எளிய வழிகாட்டும் கேள்விகள்',
            'தெளிவான தகுதி முடிவுகள் உடனடியாக',
          ],
        },
        {
          id: 'compare',
          eyebrow: 'பயன்கள் ஒப்பீடு',
          title: 'பயன்களை அருகருகே ஒப்பிடுங்கள்',
          description:
            'விண்ணப்பிக்கும் முன் நிதியுதவி, தேவையான ஆவணங்கள் மற்றும் விதிமுறைகளைப் பல திட்டங்களுக்கு இடையில் ஒப்பிடுங்கள்.',
          highlights: [
            'பல திட்டங்களை ஒரே நேரத்தில் ஒப்பிடுங்கள்',
            'பிடித்தவற்றைச் சேமித்து வழிகாட்டியைப் பாருங்கள்',
          ],
        },
      ],
    },
    home: {
      eyebrow: 'வரவேற்கிறோம்',
      subtitle:
        'திட்டங்களைக் கண்டறியுங்கள், தகுதியைச் சரிபாருங்கள், பயன்களை ஒப்பிடுங்கள், எளிய விண்ணப்ப வழிகாட்டியைப் பின்பற்றுங்கள்.',
      searchPlaceholder: 'திட்டத்தின் பெயர் அல்லது வகையைத் தேடுங்கள்...',
      checkEligibility: 'தகுதிச் சரிபார்ப்பு',
      compare: 'ஒப்பிடு',
      categoriesTitle: 'திட்ட வகைகள்',
      seeAll: 'அனைத்தும்',
      featuredTitle: 'சிறப்புத் திட்டங்கள்',
      allSchemes: 'அனைத்துத் திட்டங்கள்',
      openGuide: 'விண்ணப்ப வழிகாட்டியைத் திற',
      emptySearchTitle: 'பொருந்தும் திட்டங்கள் இல்லை',
      emptySearchSubtitle: 'வேறு சொல்லைத் தேடவும் அல்லது தேடலை நீக்கவும்.',
      clearSearch: 'தேடலை நீக்கு',
      savedTitle: 'சேமித்த திட்டங்கள்',
      viewSaved: 'அனைத்தும் பார்க்க',
      emptySavedTitle: 'சேமித்த திட்டங்கள் இல்லை',
      emptySavedSubtitle: 'எந்தவொரு திட்டத்திலும் புக்மார்க் குறியைத் தட்டி இங்கே சேமிக்கலாம்.',
      guidesTitle: 'விண்ணப்ப வழிகாட்டி குறுக்குவழிகள்',
      guidesHint: 'தேவையான ஆவணப் பட்டியல் மற்றும் படிப்படியான விண்ணப்ப வழிமுறைகளுக்கு நேரடியாகச் செல்லுங்கள்.',
      documentsSuffix: 'ஆவணங்கள் தேவை',
      moreTitle: 'மேலும் வளங்கள்',
      historyTitle: 'வரலாறு',
      historySubtitle: 'சமீபத்தில் பார்த்த திட்டங்கள் மற்றும் சரிபார்ப்புகள்',
      helpTitle: 'உதவி மற்றும் ஆதரவு',
      helpSubtitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள் மற்றும் வழிகாட்டுதல்',
    },
    schemes: {
      allCategory: 'அனைத்தும்',
      searchPlaceholder: 'திட்டம், பயன் அல்லது வகையைத் தேடுங்கள்...',
      filtersButton: 'வடிகட்டிகள்',
      hideFilters: 'மறைக்க',
      stateLabel: 'மாநிலம்',
      benefitTypeLabel: 'பயன் வகை',
      coverageLabel: 'அரசு வரம்பு',
      doneAction: 'முடிந்தது',
      resultsSingle: 'திட்டம்',
      resultsPlural: 'திட்டங்கள்',
      resetFilters: 'வடிகட்டிகளை நீக்கு',
      compareAction: 'ஒப்பிடு',
      openGuide: 'விண்ணப்ப வழிகாட்டியைத் திற',
      sampleNoticePrefix: 'மாதிரித் தரவு · மாதிரி சரிபார்ப்புத் தேதி:',
      emptyTitle: 'வடிகட்டிகளுக்குப் பொருந்தும் திட்டங்கள் இல்லை',
      emptySubtitle:
        'வேறு தேடல் சொல், மாநிலம், பயன் வகை அல்லது அரசு வரம்பை முயற்சிக்கவும்.',
      clearFilters: 'வடிகட்டிகளை நீக்கு',
    },
    settings: {
      description:
        'பயன்பாட்டு மொழி, அறிவிப்புகள், தீம் விருப்பங்கள் மற்றும் தனியுரிமை அமைப்புகளை மாற்றவும்.',
      languageSection: 'மொழி',
      languageHint: 'ஆங்கிலம் மற்றும் தமிழ் இடையே பயன்பாட்டு மொழியை மாற்றவும்.',
      onboardingSection: 'அறிமுக வழிகாட்டி',
      replayOnboarding: 'அறிமுகத்தை மீண்டும் பார்க்க',
    },
  },
};
