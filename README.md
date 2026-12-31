# Kisora

A bilingual (**English & Tamil**) React Native mobile app built with **Expo (SDK 58)** and pure **JavaScript** (no TypeScript, no Flutter/Dart, no web-only React) for discovering welfare and farmer schemes, checking potential eligibility, comparing benefits side by side, preparing documents, and managing local reminders offline.

> **Non-Government-Affiliation Disclaimer:** Kisora is an independent informational and educational mobile app. It is **NOT** affiliated with, endorsed by, sponsored by, or representing the Government of India, any State Government, ministry, or public authority. All scheme applications must be completed directly on official `.gov.in` / `.nic.in` portals or authorized service centres.
>
> **Sample Data Notice:** All bundled schemes, benefit amounts, eligibility rules, document lists, and verification dates are clearly labeled **`SAMPLE DATA`**. Always verify current requirements on official government portals before applying.

---

## Features & Screens (15 Total)

| Screen | Purpose |
| --- | --- |
| **Splash** | Animated green/white/cream launch screen that hydrates local storage |
| **Onboarding** | 3-slide intro (Discovery, Eligibility, Compare) with English / Tamil selector |
| **Home** | Hero header, live bilingual search, category chips, featured schemes, saved preview, guide shortcuts |
| **Schemes Directory** | `FlatList` catalog with search + **Category**, **State**, **Benefit Type**, and **Government Coverage** filters, offline banner, and empty state |
| **Scheme Details** | Hero summary, bookmark toggle, verification status & source badge, benefits, eligibility, required documents, application steps, and validated official links |
| **Eligibility Checker** | Scheme-specific indicative rules (age, state, occupation, land, optional income) with non-guarantee disclaimer |
| **Compare Schemes** | Side-by-side matrix comparing up to **4 schemes** across benefits, eligibility, documents, and application procedure |
| **Application Guide** | Step-by-step checklist with **Prepared / Pending / N/A** document statuses, per-scheme local progress bar, and optional task reminders |
| **Saved Schemes** | Bookmarks persisted with `AsyncStorage`, restored on restart, with remove/undo, compare shortcut, and clear all |
| **Decision History** | Logs viewed schemes, eligibility checks (aggregate counts only — no personal age/income stored), comparisons, and guide progress with filters and deletion |
| **Profile** | Snapshot stats (Saved / History / Reminders), language switch, default state selector, and quick links |
| **Settings** | Language, default state, notification permission status & reminders, offline cache refresh, local data management, and replay onboarding |
| **Help & Support** | Non-government disclaimer, privacy summary, official government portals, and links to FAQs & About |
| **FAQs** | Filterable expandable FAQ accordion (General, Eligibility, Privacy & Data, Reminders) |
| **About** | App version, platform stack, non-affiliation disclaimer, sample-data notice, local-only privacy policy, and official sources |

---

## Tech Stack

- **Framework:** React Native (`0.88.2`) + Expo (`~58.1.5`, blank JavaScript template)
- **Language:** JavaScript (ESM modules, no TypeScript)
- **Navigation:** React Navigation v7 (`@react-navigation/native-stack` + `@react-navigation/bottom-tabs`)
- **UI & Icons:** Green (`#1B6B4A`), white (`#FFFFFF`), and warm cream (`#F8F4EC`) theme system + `@expo/vector-icons` (`Ionicons`)
- **Local Persistence:** `@react-native-async-storage/async-storage`
- **Local Reminders:** `expo-notifications` (`~58.1.12`) with explicit on-demand permission handling

---

## Project Structure

```text
kisora/
├── App.js                         # Root providers & notification handler setup
├── app.json                       # Expo config (name, com.kisora.schemesapp, icons, permissions)
├── ARCHITECTURE.md                # App architecture & navigation hierarchy plan
├── eas.json                       # EAS build profiles (development, preview APK, prod APK, AAB)
├── index.js                       # Expo root entry registration
├── package.json
├── assets/                        # App icon, adaptive icons, splash screen, fonts/images folders
└── src/
    ├── components/common/         # Button, Card, CategoryChip, DocumentChecklist, FilterChip,
    │                              # Input, LanguageSelector, OfflineDataBanner, ReminderCard,
    │                              # SchemeCard, ScreenContainer, ScreenHeader, ScreenLinkCard, SectionHeader
    ├── constants/
    │   ├── config.js
    │   ├── documentStatus.js      # Prepared / Pending / Not Applicable helpers
    │   ├── translations.js        # Language registry
    │   └── locales/               # Modular JS dictionaries (en.js, ta.js)
    ├── context/AppContext.js      # Global hydrated state & AsyncStorage actions
    ├── data/                      # Sample farmerSchemes, schemes, filters, officialResources
    ├── hooks/useTranslation.js    # Translation hook with English fallback
    ├── navigation/                # routes.js, MainTabNavigator.js, AppNavigator.js
    ├── screens/                   # All 15 screens
    ├── services/                  # Modular services: api, bookmarkService, comparisonService,
    │                              # filterService, localStorageService, notifications,
    │                              # offlineCacheService, schemeService, searchService, storage
    ├── theme/                     # colors.js, spacing.js, typography.js, shadows.js
    └── utils/                     # eligibilityEngine.js, urlValidator.js
```

---

## Local Setup

### Prerequisites
- Node.js 18+ (tested on Node `v24.12.0`) and npm
- Expo Go app on Android/iOS (or an Android Emulator)

### Install & Run
```powershell
cd e:\mock_2\kisora
npm install
npm start
```

Run directly on a target:
```powershell
npm run android
npm run ios
```

---

## Security, Privacy & Accessibility

- **External Link Validation:** `src/utils/urlValidator.js` enforces **`https:` only**, rejects embedded credentials, `http:`, `javascript:`, and `data:` URLs, and restricts scheme/portal links to trusted Indian government domains (`*.gov.in`, `*.nic.in`).
- **HTTPS API Guard:** `src/services/api.js` blocks non-HTTPS API base URLs (allowing `http:` only on `localhost` / `127.0.0.1` for local development).
- **Privacy Minimization:**
  - No login, account, phone number, or cloud backend is required.
  - Eligibility `annualIncome` is never stored; Decision History stores only aggregate counts (`eligibleCount`, `reviewCount`, `unlikelyCount`) and omits personal age/state/occupation.
  - Android `app.json` explicitly blocks unused sensitive permissions (`CAMERA`, `RECORD_AUDIO`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `READ_CONTACTS`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`).
- **Accessibility:** Shared UI primitives (`Button`, `Card`, `Input`, `CategoryChip`, `ScreenLinkCard`, `ScreenHeader`, `SectionHeader`, `DocumentChecklist`, `OfflineDataBanner`) include explicit `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, and `accessibilityLiveRegion` support.

---

## Testing & Verification

Run offline bundle verification across Android and iOS:
```powershell
cd e:\mock_2\kisora
npx expo export --platform all --output-dir ./dist-check
```

Check resolved Expo configuration:
```powershell
npx expo config --type public
```

### Verified Results
- **Automated unit & static checks:** All pure datasets, search (English & Tamil), filters, bookmark persistence (`null` vs `[]`), 4-scheme comparison limits, history sanitization/60-item cap, offline cache hydration/corruption/version-mismatch handling, eligibility engine rules, document status math, 100% English/Tamil key parity, route wiring, and relative imports pass.
- **Security & privacy checks:** URL validator blocks insecure/phishing URLs; Decision History omits personal age/income/occupation.
- **Code audit:** `0` missing `onPress` handlers, `0` empty no-op handlers, `0` unused imports, `0` unused styles, `0` `console.log`/`TODO`/`FIXME` leftovers.
- **Cross-platform Metro bundle export:** Android and iOS Hermes bytecode bundles (`.hbc`) compile cleanly.

---

## Known Limitations

- **Sample Dataset Only:** The bundled 10 schemes (including 6 detailed farmer schemes) are sample demonstration records, not a live government feed.
- **No Live Backend Sync:** There is no server API connected; `offlineCacheService` caches the bundled dataset locally to demonstrate offline snapshot tracking and source distinction.
- **Indicative Eligibility Only:** Rule evaluation covers basic attributes (age, state, occupation, landholding, optional income) and cannot guarantee government approval or substitute for official document verification.
- **Local Reminders & Device Testing:** Automated checks run in Node with an in-memory `AsyncStorage` mock, and bundling is verified via Metro export. Physical device/emulator testing is recommended for touch gestures, animations, OS notification delivery, and permission prompts (especially on Android 13+).
- **Placeholder Brand Icons:** `assets/` currently contains default Expo icon/splash PNGs tinted to Kisora's green/cream theme; replace them with final custom artwork before public Play Store release.

---

## Building the Android APK (Expo & EAS)

Android package settings (`com.kisora.schemesapp`, `versionCode: 1`, least-privilege permissions) are configured in `app.json`, and build profiles are defined in `eas.json`.

1. Sign in to your Expo account and link the project once:
```powershell
cd e:\mock_2\kisora
npx eas-cli@latest login
npx eas-cli@latest init
```

2. Build an installable Android APK (internal distribution):
```powershell
npm run build:android:apk
```

3. Additional EAS build scripts:
- `npm run build:android:dev` — Development client APK
- `npm run build:android:prod-apk` — Production-mode direct APK
- `npm run build:android:aab` — Google Play Store App Bundle (`.aab`)
