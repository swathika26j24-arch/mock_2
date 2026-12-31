# 1. KISORA

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.88.2-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Localization](https://img.shields.io/badge/Languages-English%20%7C%20Tamil-1B6B4A)](#14-technologies-used)
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-3DDC84?logo=android&logoColor=white)](#18-apk-build-and-installation)

> **Non-Government-Affiliation Disclaimer:** Kisora is an independent informational and educational mobile application. It is **NOT** affiliated with, endorsed by, sponsored by, authorized by, or representing the Government of India, any State Government, ministry, or public authority. All official scheme applications must be completed directly on official `.gov.in` / `.nic.in` portals or authorized service centres.
>
> **Sample Data Notice:** All bundled schemes, benefit summaries, eligibility thresholds, document lists, and verification dates (`2026-12-31`) in this version are clearly labeled **`SAMPLE DATA`**. Always verify current requirements, deadlines, and amounts on official government portals before applying.

---

## 2. App Name and APK File Name

| Attribute | Value |
| --- | --- |
| **App Name** | Kisora (`கிசோரா` in Tamil) |
| **APK File Name** | `Kisora.apk` |
| **Expo Slug / Scheme** | `kisora` / `kisora://` |
| **Android Package ID** | `com.kisora.schemesapp` |
| **iOS Bundle Identifier** | `com.kisora.schemesapp` |
| **Version / Version Code** | `1.0.0` / `1` |
| **EAS Project ID** | `fde6ee4c-15d6-4ea1-9ae1-f0844dbf8ad2` |
| **EAS Owner** | `swathika_m` |

---

## 3. Tagline

**"Discover farmer and welfare schemes, check potential eligibility, and prepare to apply — in English and Tamil."**

---

## 4. Project Overview

**Kisora** is a bilingual (**English & Tamil**) mobile application built with **React Native**, **Expo (SDK 58)**, and pure **JavaScript** (no TypeScript, no Flutter/Dart, no web-only React). It helps farmers and citizens organize government scheme discovery, review indicative scheme-specific eligibility rules, compare up to **4 schemes** side by side, track document preparation and application steps locally, save bookmarks, review decision history, and schedule optional on-device task reminders — all working offline with local persistence via `AsyncStorage`.

---

## 5. Problem Statement

Farmers and citizens seeking government agricultural and welfare benefits frequently face several practical hurdles:

1. **Fragmented information:** Scheme details, benefit amounts, and application portals are scattered across multiple government websites and PDFs.
2. **Language barriers:** Many citizens are more comfortable reading eligibility criteria, documents, and instructions in **Tamil** rather than English.
3. **Unclear eligibility rules:** Applicants often do not know which basic criteria (age, state, occupation, landholding, income limits) apply to a scheme before investing time.
4. **Hard-to-compare options:** Comparing benefits, document requirements, and application modes across multiple schemes manually is error-prone.
5. **Missed documents and steps:** Applicants frequently lack a reusable offline checklist to track which documents are **Prepared**, **Pending**, or **Not Applicable**.
6. **Connectivity constraints:** Users in rural areas need access to scheme reference details and saved checklists even with limited or no internet connectivity.

---

## 6. Proposed Solution

Kisora brings scheme discovery, indicative eligibility screening, comparison, document checklists, saved bookmarks, activity history, and optional local reminders into a single **offline-ready, privacy-first mobile app**:

- **Structured bilingual catalog:** Bundles 10 sample schemes — including **6 detailed farmer schemes** (`PM-KISAN`, `PMFBY`, `KCC`, `Soil Health Card`, `e-NAM`, `SMAM`) and **4 additional welfare schemes** — across 5 categories, with English & Tamil fields and explicit `SAMPLE DATA` + verification-date labeling.
- **Multi-dimension search & filtering:** Searches across titles, summaries, benefits, authorities, URLs, and categories in both English and Tamil, combined with filters for **Category**, **State**, **Benefit Type**, and **Government Coverage**.
- **Transparent indicative eligibility checker:** Evaluates scheme-specific sample rules and displays rule-by-rule pass/warning/fail reasons alongside a prominent non-guarantee disclaimer.
- **Side-by-side comparison:** Lets users compare up to **4 schemes** simultaneously across overview, benefits, eligibility, documents, and application procedure.
- **Local-only checklists & persistence:** Stores bookmarks, per-scheme document statuses (`Prepared` / `Pending` / `N/A`), completed steps, decision history (aggregate-only for eligibility checks), language, default state, reminders, and offline scheme snapshots strictly on the device using `AsyncStorage`.
- **Validated official references:** Links users exclusively to verified `https://` Indian government portals (`*.gov.in`, `*.nic.in`).

---

## 7. Objectives

- Provide a simple, mobile-first, bilingual (**English & Tamil**) interface using a calm **green, white, and cream** design system.
- Help users discover and filter agricultural and welfare schemes even when offline.
- Clearly distinguish **sample data**, **bundled vs cached data**, and **verification dates**, without claiming government affiliation or guaranteed approval.
- Enable side-by-side comparison of up to **4 schemes** and step-by-step document preparation with saved local progress.
- Protect user privacy by avoiding accounts/cloud uploads, minimizing stored history fields, validating external URLs, and blocking unused sensitive Android permissions.
- Ship an installable Android APK built cleanly with **Expo** and **EAS Build**.

---

## 8. Key Features

Only features **actually implemented and verified** in the Kisora codebase are listed below:

| Feature | Implementation Details |
| --- | --- |
| **Splash & Onboarding** | Animated launch screen (`SplashScreen.js`) that hydrates `AsyncStorage`, followed by a 3-slide `OnboardingScreen.js` (Discovery, Eligibility, Compare) with live English/Tamil selector and skip/replay support. |
| **Bilingual UI (English & Tamil)** | Modular JavaScript dictionaries (`src/constants/locales/en.js`, `src/constants/locales/ta.js`) with **376 matching keys each**, dot-path lookup with English fallback (`useTranslation.js`), live switching across all screens & navigator headers, and local persistence (`@kisora/language`). |
| **Home Dashboard** | Hero header, live bilingual search bar, quick **Check Eligibility** & **Compare** CTAs, horizontal category chips, featured `SchemeCard` list, saved schemes preview, and application guide shortcuts (`HomeScreen.js`). |
| **Scheme Directory (`FlatList`)** | Searchable catalog with expandable multi-filter panel for **Category** (5 + All), **State** (5 + All), **Benefit Type** (8 + All), and **Government Coverage** (`Central`, `State`, `Central & State`), removable active filter tags, empty state, and `OfflineDataBanner` (`SchemesScreen.js`). |
| **Farmer Schemes Dataset** | 6 structured farmer schemes (`farmerSchemes.js`): `PM-KISAN`, `PMFBY`, `KCC`, `Soil Health Card`, `e-NAM`, and `SMAM`, each with bilingual benefits, machine-checkable eligibility rules, mandatory/optional documents, numbered steps, official HTTPS URL, helpline, and sample verification date. |
| **Scheme Details** | Hero summary, bookmark toggle, `OfflineDataBanner`, verification status card (`SAMPLE DATA` + sample date), structured benefits, eligibility pills & criteria, required documents, numbered steps, and validated official portal links (`SchemeDetailsScreen.js`). |
| **Eligibility Checker** | Interactive form (age 1–120, state pre-filled from saved default, occupation, landholding Yes/No, optional annual income ₹), rule-by-rule breakdown (`potentially-eligible`, `needs-review`, `unlikely`), summary tiles, status filter chips, and non-guarantee disclaimer (`EligibilityScreen.js`). |
| **4-Scheme Comparison** | Selector capped at **4 schemes** with add picker, removable chips, and horizontally scrollable comparison matrix covering Category & Coverage, Benefits, Eligibility Rules, Required Documents, Application Procedure, and Sample Verification (`CompareScreen.js`). |
| **Application Guide & Checklists** | Per-scheme progress bar (excluding `N/A` items from denominator), **Prepared / Pending / N/A** 3-status `DocumentChecklist`, numbered step checkboxes, reset confirmation, validated portal button, and local persistence (`@kisora/guide_progress`). |
| **Saved Schemes (Bookmarks)** | `AsyncStorage`-backed bookmarks (`@kisora/saved_schemes`), distinguishes never-stored (`null`, seeds defaults) from user-cleared (`[]`), remove with one-tap **Undo**, **Compare Saved** shortcut, and **Clear All** (`SavedSchemesScreen.js`). |
| **Decision History** | Persists up to **60** deduplicated entries (`@kisora/decision_history`) for viewed schemes, eligibility checks (aggregate counts only — no personal age/income/occupation), comparisons, and guide progress updates, with type filter chips and per-item/bulk deletion (`HistoryScreen.js`). |
| **Optional Local Reminders** | Uses `expo-notifications` (`~58.1.12`) with on-demand permission requests (`granted` / `denied` / `blocked` / `unavailable`), Android channel `kisora-reminders`, 4 presets (`1h`, `tomorrow`, `3d`, `1w`), `Open Device Settings` fallback when blocked, and cancellation on removal (`ReminderCard.js`, `notifications.js`). |
| **Profile & Settings** | Snapshot counts (Saved / History / Reminders), language switch, persisted default state (`@kisora/user_state`), notification permission status & reminder management, offline cache refresh, per-store local data clearing, **Clear All Local Data**, and **Replay Onboarding** (`ProfileScreen.js`, `SettingsScreen.js`). |
| **Help, FAQs & About** | Non-government-affiliation disclaimer, privacy summary, 7 verified official `.gov.in` / `.nic.in` portals (`officialResources.js`), 10 filterable accordion FAQs (`FaqsScreen.js`), app metadata, and sample-data notice (`HelpScreen.js`, `AboutScreen.js`). |
| **Offline Support & Source Badges** | Hydrates bundled schemes into `@kisora/schemes_cache`, distinguishes **`Bundled Data`** vs **`Cached Locally`**, shows sample verification date and cache timestamp, probes connectivity with a lightweight `HEAD` request to `https://www.india.gov.in`, and supports manual cache refresh (`offlineCacheService.js`, `OfflineDataBanner.js`). |
| **Security & Accessibility** | `urlValidator.js` enforces `https:` and trusted `.gov.in`/`.nic.in` hostnames; `api.js` enforces HTTPS (loopback allowed in dev); `app.json` blocks 7 unused sensitive Android permissions; shared UI components expose `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, and `accessibilityLiveRegion`. |

---

## 9. Target Users

- **Farmers** (small, marginal, tenant, and landholding cultivators) exploring crop insurance, income support, agricultural credit, soil testing, market access, and farm machinery subsidies.
- **Rural & Tamil-speaking citizens** who prefer reading scheme summaries, document lists, and step-by-step instructions in **Tamil** or switching seamlessly between English and Tamil.
- **Families, students, and job seekers** checking bundled sample schemes in Healthcare (`Ayushman Bharat`), Education (`Post-Matric Scholarship`), Housing (`PM Awas`), and Employment (`Youth Skill Development Grant`).
- **Community volunteers and CSC helpers** who assist applicants in comparing schemes and preparing required document checklists before visiting official portals.

---

## 10. User Roles and Use Cases

Kisora is intentionally **local-only with no login or multi-role server backend**. All app features are available to a single local user role (**Citizen / Farmer**), with the following core use cases:

| User Flow / Use Case | Primary Screens | Outcome |
| --- | --- | --- |
| First-time setup & language choice | `Splash` → `Onboarding` | Chooses English or Tamil and completes/skips intro; saved locally |
| Discover & filter schemes | `Home` → `Schemes` | Searches keywords (EN/TA) and filters by category, state, benefit type, and coverage |
| Review official info & verification | `Schemes` → `SchemeDetails` | Inspects benefits, eligibility, docs, steps, verification date, and opens official HTTPS portal |
| Check potential eligibility | `Eligibility` | Enters profile inputs, views indicative rule-by-rule status with non-guarantee disclaimer |
| Compare up to 4 schemes | `Compare` | Side-by-side matrix comparing benefits, eligibility, docs, and procedures |
| Prepare documents & track steps | `ApplicationGuide` | Marks each document `Prepared` / `Pending` / `N/A`, checks off steps, optionally sets reminder |
| Bookmark & revisit schemes | `SavedSchemes` / `History` | Saves favorites with undo, reviews/filters/deletes past activity |
| Manage preferences & privacy | `Profile` / `Settings` | Switches language, sets default state, manages notifications, refreshes cache, clears local data |
| Verify sources & disclaimers | `Help` / `FAQs` / `About` | Reads FAQs, local privacy policy, non-government disclaimer, and opens official portals |

---

## 11. UI Layouts and Screenshots

> **Note:** No runtime UI screenshots are currently committed in this repository, so none are fabricated or embedded here.

### Design System (Green, White & Cream)

| Token | Hex | Usage |
| --- | --- | --- |
| `colors.primary` | `#1B6B4A` | Hero headers, primary buttons, active tabs/chips, splash background |
| `colors.primaryDark` | `#134D35` | Pressed states, icon badge text, category/benefit highlights |
| `colors.primaryLight` | `#E3F1EA` | Accent cards, category pills, icon containers, Android adaptive icon background |
| `colors.cream` / `background` | `#F8F4EC` | Main screen background, subtle nested panels |
| `colors.creamDark` | `#EFE8DA` | Secondary pills, inactive chip tracks, cream cards |
| `colors.white` / `surface` | `#FFFFFF` | Elevated cards, inputs, headers, bottom tab bar |
| `colors.border` / `borderStrong` | `#E5DEC9` / `#CFC5AC` | Warm neutral borders and dividers |
| `colors.warningLight` / `warning` | `#FBF1DD` / `#B87A14` | Sample-data, offline, and non-guarantee disclaimer banners |
| `colors.error` / `success` | `#B83B32` / `#1F7A4C` | Validation/unlikely vs eligible/prepared indicators |

### Committed Visual Assets (`assets/`)

| Asset | File | Purpose |
| --- | --- | --- |
| App Icon | [assets/icon.png](./assets/icon.png) | Launcher icon (default Expo template PNG; replace with custom Kisora brand art for store release) |
| Adaptive Foreground | [assets/android-icon-foreground.png](./assets/android-icon-foreground.png) | Android adaptive icon foreground |
| Adaptive Background | [assets/android-icon-background.png](./assets/android-icon-background.png) | Android adaptive icon background |
| Adaptive Monochrome | [assets/android-icon-monochrome.png](./assets/android-icon-monochrome.png) | Android themed icon & notification icon |
| Splash Icon | [assets/splash-icon.png](./assets/splash-icon.png) | Splash graphic on `#1B6B4A` background |

---

## 12. Technical Architecture

Kisora uses a **layered, modular JavaScript architecture** with strict separation between navigation, screens, reusable UI primitives, global state, services, datasets, constants, theme tokens, and pure utilities.

| Layer | Directory / File | Responsibility |
| --- | --- | --- |
| **Entry & Providers** | `index.js`, `App.js` | Registers root component, configures notification handler, wraps `SafeAreaProvider` and `AppProvider` |
| **Navigation** | `src/navigation/` | `routes.js` (16 route constants), `MainTabNavigator.js` (5 bottom tabs), `AppNavigator.js` (root native stack with 8 pushed routes + onboarding gate + splash) |
| **Screens** | `src/screens/` | **15 screens** wired to `AppContext` and modular services |
| **Reusable UI** | `src/components/common/` | **13 UI components** with unified green/white/cream styling and accessibility props |
| **State & Persistence** | `src/context/AppContext.js` | Hydrates language, onboarding, state, bookmarks, guide progress, history, reminders, and offline cache |
| **Hooks** | `src/hooks/useTranslation.js` | Exposes `{ language, setLanguage, t, translate }` with English fallback |
| **Services** | `src/services/` | `localStorageService`, `schemeService`, `searchService`, `filterService`, `bookmarkService`, `comparisonService`, `storage`, `offlineCacheService`, `notifications`, `api` |
| **Data & Constants** | `src/data/`, `src/constants/` | Sample farmer/welfare schemes, filter definitions, official `.gov.in`/`.nic.in` portals, `documentStatus`, EN/TA locale dictionaries |
| **Pure Utilities** | `src/utils/` | `eligibilityEngine.js` (indicative rule evaluation) and `urlValidator.js` (HTTPS gov-domain enforcement) |
| **Theme Tokens** | `src/theme/` | `colors.js`, `spacing.js`, `typography.js`, `shadows.js` |

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the updated detailed architecture document and [docs/DATA_SCHEMA.md](./docs/DATA_SCHEMA.md) for dataset and storage schemas.

---

## 13. Technical Flow

### App Architecture Flow

```mermaid
flowchart TD
  App["App.js (SafeAreaProvider + AppProvider)"] --> Splash["SplashScreen (Hydrate Local Storage)"]
  Splash --> Gate{"hasOnboarded?"}
  Gate -->|No| Onboard["OnboardingScreen (EN/TA + 3 Slides)"]
  Onboard --> Tabs["MainTabNavigator (5 Bottom Tabs)"]
  Gate -->|Yes| Tabs

  Tabs --> Home["HomeScreen"]
  Tabs --> Schemes["SchemesScreen (FlatList + Filters)"]
  Tabs --> Elig["EligibilityScreen"]
  Tabs --> Saved["SavedSchemesScreen"]
  Tabs --> Profile["ProfileScreen"]

  Root["AppNavigator (Native Stack)"] --> Details["SchemeDetailsScreen"]
  Root --> Compare["CompareScreen (Up to 4 Schemes)"]
  Root --> Guide["ApplicationGuideScreen (Checklist + Reminders)"]
  Root --> History["HistoryScreen"]
  Root --> Settings["SettingsScreen"]
  Root --> Help["HelpScreen"]
  Root --> Faqs["FaqsScreen"]
  Root --> About["AboutScreen"]

  Home --> Details
  Schemes --> Details
  Details --> Guide
  Details --> Compare
  Saved --> Details
  Help --> Faqs
  Help --> About
  Profile --> History
  Profile --> Settings
  Profile --> Help
  Profile --> About
```

### Data, Persistence & Offline Flow

```mermaid
flowchart LR
  UI["15 Screens & Components"] --> Ctx["AppContext"]
  UI --> Services["Modular Services"]
  Services --> Data["Bundled Sample Data (src/data/)"]
  Services --> Utils["eligibilityEngine & urlValidator"]
  Ctx --> AS["AsyncStorage (@kisora/* keys)"]
  Ctx --> Cache["offlineCacheService (@kisora/schemes_cache)"]
  Ctx --> Notif["expo-notifications (On-Demand Permission)"]
  Utils --> Browser["Device Browser (HTTPS *.gov.in / *.nic.in Only)"]
```

### Navigation Map (15 Screens)

| Navigator | Routes |
| --- | --- |
| **Launch Gate** | `SplashScreen` → `OnboardingScreen` (until completed) |
| **Bottom Tabs (`MainTabNavigator`)** | `Home`, `Schemes`, `Eligibility`, `SavedSchemes`, `Profile` |
| **Root Stack (`AppNavigator`)** | `MainTabs`, `SchemeDetails`, `Compare`, `ApplicationGuide`, `History`, `Settings`, `Help`, `Faqs`, `About` |

---

## 14. Technologies Used

Verified directly from `package.json` and `app.json` (no Flutter, no Dart, no TypeScript, no web-only React):

| Technology / Package | Version | Purpose |
| --- | --- | --- |
| **React** | `19.3.0` | Component runtime |
| **React Native** | `0.88.2` | Native Android & iOS mobile framework |
| **Expo** | `~58.1.5` | Managed SDK, bundling, config plugins, and EAS integration |
| **JavaScript** | ES Modules | Sole implementation language across all 72 JS source files (no `.ts`/`.tsx`/`.dart`) |
| **`@react-navigation/native`** | `^7.5.5` | Navigation container & core routing |
| **`@react-navigation/native-stack`** | `^7.22.0` | Native stack transitions and headers |
| **`@react-navigation/bottom-tabs`** | `^7.24.0` | 5-tab primary bottom navigation |
| **`@react-native-async-storage/async-storage`** | `2.2.0` | Local on-device persistence for bookmarks, checklists, history, reminders, cache, and preferences |
| **`expo-notifications`** | `~58.1.12` | Optional scheduled local task reminders and runtime permission handling |
| **`expo-status-bar`** | `~58.0.6` | Cross-platform status bar theming |
| **`@expo/vector-icons`** | `^15.0.2` | `Ionicons` vector icon set |
| **`react-native-safe-area-context`** | `~5.11.1` | Safe-area insets for notches and system bars |
| **`react-native-screens`** | `~4.31.0` | Native screen containers for React Navigation |
| **EAS Build** | `eas.json` (`cli >= 16.0.0`) | Cloud Android APK and AAB builds |

---

## 15. Actual Project Folder Structure

```text
kisora/
├── App.js                                 # Root providers & notification handler
├── app.json                               # Expo config (name, package ID, icons, permissions, EAS project)
├── ARCHITECTURE.md                        # Detailed 15-screen architecture documentation
├── CHANGELOG.md                           # Project release & milestone changelog
├── eas.json                               # EAS build profiles (development, preview, production-apk, production)
├── index.js                               # Expo root entry registration
├── Kisora.apk                             # Downloaded local Android preview APK (git-ignored binary)
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
├── assets/
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   ├── splash-icon.png
│   ├── fonts/.gitkeep
│   ├── icons/.gitkeep
│   └── images/.gitkeep
├── docs/
│   ├── ACCESSIBILITY_AND_LOCALIZATION.md  # EN/TA dictionary & screen-reader guide
│   ├── DATA_SCHEMA.md                     # Scheme dataset & AsyncStorage schema reference
│   ├── PRIVACY_AND_SECURITY.md            # Security rules, permissions & privacy policy
│   └── TESTING_AND_RELEASE.md             # Test suite, manual checklist & EAS APK guide
├── tests/
│   ├── helpers/loadModule.mjs             # Lightweight Node loader helper for pure JS modules
│   ├── data.test.mjs                      # Dataset integrity, filters & documentStatus tests
│   ├── eligibility.test.mjs               # Eligibility rule-engine branch tests
│   ├── security-i18n-nav.test.mjs         # URL validator, privacy, EN/TA parity, route & hygiene tests
│   └── services.test.mjs                  # Search, filter, bookmark, compare, history & offline cache tests
└── src/
    ├── components/
    │   ├── index.js
    │   └── common/
    │       ├── Button.js
    │       ├── Card.js
    │       ├── CategoryChip.js
    │       ├── DocumentChecklist.js
    │       ├── FilterChip.js
    │       ├── index.js
    │       ├── Input.js
    │       ├── LanguageSelector.js
    │       ├── OfflineDataBanner.js
    │       ├── ReminderCard.js
    │       ├── SchemeCard.js
    │       ├── ScreenContainer.js
    │       ├── ScreenHeader.js
    │       ├── ScreenLinkCard.js
    │       └── SectionHeader.js
    ├── constants/
    │   ├── config.js
    │   ├── documentStatus.js
    │   ├── index.js
    │   ├── translations.js
    │   └── locales/
    │       ├── en.js                      # 376 English keys
    │       └── ta.js                      # 376 Tamil keys
    ├── context/
    │   ├── AppContext.js
    │   └── index.js
    ├── data/
    │   ├── farmerSchemes.js               # 6 structured sample farmer schemes
    │   ├── filters.js                     # State, Benefit Type & Coverage filter definitions
    │   ├── index.js
    │   ├── officialResources.js           # 7 verified .gov.in / .nic.in portals
    │   └── schemes.js                     # Combined 10-scheme catalog & 5 categories
    ├── hooks/
    │   ├── index.js
    │   └── useTranslation.js
    ├── navigation/
    │   ├── AppNavigator.js
    │   ├── index.js
    │   ├── MainTabNavigator.js
    │   └── routes.js
    ├── screens/
    │   ├── AboutScreen.js
    │   ├── ApplicationGuideScreen.js
    │   ├── CompareScreen.js
    │   ├── EligibilityScreen.js
    │   ├── FaqsScreen.js
    │   ├── HelpScreen.js
    │   ├── HistoryScreen.js
    │   ├── HomeScreen.js
    │   ├── index.js
    │   ├── OnboardingScreen.js
    │   ├── ProfileScreen.js
    │   ├── SavedSchemesScreen.js
    │   ├── SchemeDetailsScreen.js
    │   ├── SchemesScreen.js
    │   ├── SettingsScreen.js
    │   └── SplashScreen.js
    ├── services/
    │   ├── api.js
    │   ├── bookmarkService.js
    │   ├── comparisonService.js
    │   ├── filterService.js
    │   ├── index.js
    │   ├── localStorageService.js
    │   ├── notifications.js
    │   ├── offlineCacheService.js
    │   ├── schemeService.js
    │   ├── searchService.js
    │   └── storage.js
    ├── theme/
    │   ├── colors.js
    │   ├── index.js
    │   ├── shadows.js
    │   ├── spacing.js
    │   └── typography.js
    └── utils/
        ├── eligibilityEngine.js
        ├── index.js
        └── urlValidator.js
```

---

## 16. Installation and Setup

### Prerequisites
- **Node.js** 18+ (verified on Node `v24.12.0`) and **npm**
- **Expo Go** on Android/iOS (for live dev testing) or an Android Emulator
- An Expo account (only required for cloud **EAS Build**)

### Clone & Install
```powershell
git clone https://github.com/swathika26j24-arch/mock_2.git
cd mock_2
npm install
```

*(Local workspace path: `e:\mock_2\kisora`)*

---

## 17. How to Run the Application

Start the Metro bundler:
```powershell
npm start
```

Launch on a connected device or emulator:
```powershell
npm run android
npm run ios
```

Inspect resolved Expo configuration:
```powershell
npx expo config --type public
```

Run cross-platform bundle export check:
```powershell
npx expo export --platform all --output-dir ./dist-check
```

---

## 18. APK Build and Installation

### Verified Android APK Build (EAS Cloud Build — `preview` Profile)

| Field | Verified Value |
| --- | --- |
| **EAS Build ID** | `54f703db-4005-401a-a3ec-c77f49ea37d7` |
| **Status** | `finished` |
| **Profile / Distribution** | `preview` / `internal` (APK) |
| **Expo SDK / App Version** | `58.0.0` / `1.0.0` (`versionCode: 1`) |
| **Package ID** | `com.kisora.schemesapp` |
| **Source Commit Built** | `04a6f9e6fe60d65e3fa090c829f7f4b6b26efb9e` |
| **Build Window (IST)** | `31/12/2026, 1:30:23 pm` – `1:38:04 pm` |
| **Direct APK Download URL** | https://expo.dev/artifacts/eas/Zv9QiyZHtSvRWufFsrBIpivZC6n7EcGAAx7FJD7X0bM.apk |
| **Build Logs URL** | https://expo.dev/accounts/swathika_m/projects/kisora/builds/54f703db-4005-401a-a3ec-c77f49ea37d7 |
| **Local Verified File** | `E:\mock_2\kisora\Kisora.apk` (`80,528,082` bytes / ~76.8 MB) |
| **SHA-256 Checksum** | `A438D956FFCA05F7B51B74914B0067D67DAC99C3154D2E4D322DFF2F0285EE68` |
| **APK Verification** | Valid ZIP (`1324` entries), `AndroidManifest.xml`, `classes.dex`, `resources.arsc`, `assets/index.android.bundle`, embedded `assets/app.config` (`com.kisora.schemesapp`), **APK Sig Block 42** (v2/v3 signing block present) |

> **Note:** `Kisora.apk` is kept locally in the project root and excluded from Git via `.gitignore` (`*.apk`) to avoid committing an 80.5 MB binary into repository history. Download it anytime from the EAS artifact URL above.

### Rebuild Commands (`eas.json`)

```powershell
# 1. Authenticate (already linked via projectId in app.json)
npx eas-cli@latest login

# 2. Build an internal installable Android APK (preview profile)
npm run build:android:apk

# Other profiles
npm run build:android:dev       # Development client APK
npm run build:android:prod-apk  # Production-mode direct APK
npm run build:android:aab       # Google Play App Bundle (.aab)
```

### Android Permissions Policy (`app.json`)

- **Allowed (4 minimal permissions):** `INTERNET`, `POST_NOTIFICATIONS`, `RECEIVE_BOOT_COMPLETED`, `VIBRATE`
- **Explicitly blocked (7 sensitive permissions):** `CAMERA`, `RECORD_AUDIO`, `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `READ_CONTACTS`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`

### Installing `Kisora.apk` on Android
1. Copy `Kisora.apk` to your Android phone (or download from the EAS artifact URL above).
2. Tap the APK file in **Files / Downloads**.
3. If prompted, allow **"Install unknown apps"** for your browser or file manager.
4. Complete installation and open **Kisora**.

---

## 19. Testing and Validation

### Automated Test Suite
Kisora includes runnable tests using Node's built-in `node:test` and `node:assert/strict` (zero extra test dependencies):

```powershell
npm test
```

### Coverage Areas
- **Datasets & Filters (`tests/data.test.mjs`):** Validates all 6 farmer schemes (`isSampleData: true`, `verificationDate`, HTTPS `.gov.in`/`.nic.in` URLs, `documentsCount`), 10-scheme catalog uniqueness, 5 categories, 7 official portals, and `documentStatus` calculations.
- **Services & Local Storage (`tests/services.test.mjs`):** Tests `localStorageService`, `schemeService`, bilingual `searchService` (EN/TA), multi-dimension `filterService`, `bookmarkService` (`null` defaults vs `[]` cleared), `comparisonService` (4-scheme cap), decision history sanitization & 60-item cap, and `offlineCacheService` (hydration, caching, corrupt fallback, version invalidation).
- **Eligibility Engine (`tests/eligibility.test.mjs`):** Tests farmer, landless farmer, student, blank income (`needs-review`), high income (`unlikely`), boundary ages, sorting, and `requiresDisclaimer: true`.
- **Security, Privacy, i18n, Navigation & Hygiene (`tests/security-i18n-nav.test.mjs`):** Tests `urlValidator` blocking insecure/spoofed URLs, `EligibilityScreen` history privacy minimization, 100% English/Tamil key parity (`376/376`), zero broken `t.<section>.<key>` references, route wiring for all 15 screens, no deprecated RN v7 header option, no TS/Dart files, relative import resolution, and static button/handler checks.

### Testing Limitations
- Automated tests execute in Node with an in-memory `AsyncStorage` mock, and bundle compilation is verified with `npx expo export --platform all`.
- Full interactive UI testing (touch gestures, animations, OS notification delivery, Android 13+ permission dialogs, and `Linking.openURL` handoff to the device browser) should be performed on a physical Android device using `Kisora.apk`.

See [docs/TESTING_AND_RELEASE.md](./docs/TESTING_AND_RELEASE.md) for the manual QA checklist.

---

## 20. Future Enhancements

- Connect a verified backend API (HTTPS only) to sync live government notifications, updated deadlines, and scheme revisions instead of bundled sample data.
- Expand scheme coverage across more Indian states and additional regional languages beyond English and Tamil.
- Add React Navigation deep-linking handlers (`kisora://schemes/:schemeId`, `kisora://guide/:schemeId`, `kisora://compare`).
- Replace placeholder Expo template icons in `assets/` with custom Kisora brand artwork before public store release.
- Add component/E2E testing (e.g., on-device Maestro or React Native Testing Library) for automated UI interaction coverage.

---

## 21. Project Benefits

- **Accessibility & Inclusion:** Native English and Tamil interface lowers language barriers for rural and regional users, paired with screen-reader labels across core components.
- **Clarity & Trust:** Transparent **`SAMPLE DATA`** labels, verification dates, bundled-vs-cached source indicators, non-guarantee disclaimers, and verified HTTPS government portal links help users make informed decisions safely.
- **Offline Usability:** Scheme details, saved bookmarks, document checklists, and activity history work without active internet connectivity.
- **Privacy by Design:** Zero login requirement, aggregate-only eligibility history, minimal Android permissions, and one-tap local data deletion.
- **Maintainable Modular Code:** Pure JavaScript with clean separation between UI, context, services, datasets, localization dictionaries, and utilities — easy to extend and test.

---

## 22. Conclusion

**Kisora** delivers a clean, bilingual (**English & Tamil**), offline-ready **React Native + Expo (JavaScript)** mobile application tailored for discovering, evaluating, comparing, and preparing to apply for farmer and welfare schemes. With **15 wired screens**, a reusable **green, white, and cream** UI system, modular services, validated official government links, privacy-minimized local storage, automated tests, and a verified **EAS Android preview APK (`Kisora.apk`)**, the project is ready for installation, testing, and future integration with verified live scheme feeds.

---

## License

See [LICENSE](./LICENSE).
