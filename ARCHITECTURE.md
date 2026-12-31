# Kisora — Architecture & Navigation Overview

> **Stack:** React Native (`0.88.2`) · Expo (`SDK 58`) · JavaScript (ES Modules — no TypeScript, no Flutter/Dart)
> **Navigation:** React Navigation v7 (`@react-navigation/native-stack` + `@react-navigation/bottom-tabs`)
> **Persistence:** `@react-native-async-storage/async-storage` (`2.2.0`) · **Local Reminders:** `expo-notifications` (`~58.1.12`)

---

## 1. High-Level Layered Architecture

Kisora separates navigation, screens, reusable UI primitives, hydrated context state, modular domain services, static sample datasets, constants, theme tokens, and pure utilities.

```mermaid
flowchart TD
  Entry["index.js / App.js (SafeAreaProvider + AppProvider + Notification Handler)"] --> Nav["src/navigation (AppNavigator + MainTabNavigator)"]
  Nav --> Screens["src/screens (15 Screens)"]
  Screens --> Components["src/components/common (13 Shared UI Components)"]
  Screens --> Context["src/context/AppContext.js (Hydrated Global State)"]
  Screens --> Hooks["src/hooks/useTranslation.js (EN/TA Localization)"]
  Screens --> Services["src/services (10 Modular Service Modules)"]
  Context --> Services
  Services --> Data["src/data (Sample Schemes, Filters, Official Portals)"]
  Services --> Storage["AsyncStorage (@kisora/* keys)"]
  Services --> Notif["expo-notifications (On-Demand Permission)"]
  Screens --> Utils["src/utils (eligibilityEngine, urlValidator)"]
  Components --> Theme["src/theme (colors, spacing, typography, shadows)"]
```

### Layer Responsibilities

| Layer | Path | Implemented Modules |
| --- | --- | --- |
| **Root Entry** | `index.js`, `App.js` | Registers root component, configures `expo-notifications` foreground behavior, wraps `SafeAreaProvider` and `AppProvider`. |
| **Navigation** | `src/navigation/` | `routes.js` (16 route constants), `MainTabNavigator.js` (5 bottom tabs), `AppNavigator.js` (splash gate, onboarding gate, 8 pushed stack routes). |
| **Screens** | `src/screens/` | 15 screens: `Splash`, `Onboarding`, `Home`, `Schemes`, `Eligibility`, `SavedSchemes`, `Profile`, `SchemeDetails`, `Compare`, `ApplicationGuide`, `History`, `Settings`, `Help`, `Faqs`, `About`. |
| **Reusable UI** | `src/components/common/` | `Button`, `Card`, `CategoryChip`, `DocumentChecklist`, `FilterChip`, `Input`, `LanguageSelector`, `OfflineDataBanner`, `ReminderCard`, `SchemeCard`, `ScreenContainer`, `ScreenHeader`, `ScreenLinkCard`, `SectionHeader` (14 files incl. barrel `index.js`). |
| **Global State** | `src/context/AppContext.js` | Hydrates language, onboarding flag, default state, bookmarks, guide progress, decision history, reminders, and offline scheme snapshot; exposes connectivity probe. |
| **Hooks** | `src/hooks/useTranslation.js` | Provides `{ language, setLanguage, t, translate }` with dot-path resolution and English fallback. |
| **Services** | `src/services/` | `localStorageService`, `schemeService`, `searchService`, `filterService`, `bookmarkService`, `comparisonService`, `storage` (decision history + compatibility exports), `offlineCacheService`, `notifications`, `api`. |
| **Constants** | `src/constants/` | `config.js`, `documentStatus.js`, `translations.js`, `locales/en.js` (376 keys), `locales/ta.js` (376 keys). |
| **Data** | `src/data/` | `farmerSchemes.js` (6 sample farmer schemes), `schemes.js` (4 additional sample welfare schemes + 5 categories), `filters.js` (state, benefit type, coverage), `officialResources.js` (7 `.gov.in`/`.nic.in` portals). |
| **Utilities** | `src/utils/` | `eligibilityEngine.js` (scheme-specific indicative rules + disclaimer flag), `urlValidator.js` (HTTPS gov-domain allowlist). |
| **Design Tokens** | `src/theme/` | `colors.js` (green/white/cream), `spacing.js`, `typography.js`, `shadows.js`. |

---

## 2. Navigation Hierarchy (15 Screens)

```mermaid
flowchart LR
  Splash["SplashScreen"] --> Gate{"hasOnboarded?"}
  Gate -->|No| Onboarding["OnboardingScreen"]
  Onboarding --> Tabs["MainTabs (Bottom Tab Navigator)"]
  Gate -->|Yes| Tabs

  subgraph MainTabs["MainTabNavigator (5 Tabs)"]
    Home["Home"]
    Schemes["Schemes"]
    Eligibility["Eligibility"]
    Saved["SavedSchemes"]
    Profile["Profile"]
  end

  subgraph Stack["AppNavigator (8 Pushed Routes)"]
    Details["SchemeDetails"]
    Compare["Compare"]
    Guide["ApplicationGuide"]
    History["History"]
    Settings["Settings"]
    Help["Help"]
    Faqs["Faqs"]
    About["About"]
  end

  Home -.-> Details
  Home -.-> Compare
  Home -.-> History
  Home -.-> Help
  Schemes -.-> Details
  Schemes -.-> Compare
  Schemes -.-> Guide
  Eligibility -.-> Details
  Eligibility -.-> Guide
  Saved -.-> Details
  Saved -.-> Compare
  Saved -.-> Guide
  Details -.-> Compare
  Details -.-> Guide
  History -.-> Details
  History -.-> Guide
  History -.-> Compare
  Profile -.-> History
  Profile -.-> Settings
  Profile -.-> Help
  Profile -.-> About
  Help -.-> Faqs
  Help -.-> About
```

### Complete Route Registry (`src/navigation/routes.js`)

| Route Constant | Route Name | Navigator | Params |
| --- | --- | --- | --- |
| `ROUTES.SPLASH` | `Splash` | Pre-navigation gate | None |
| `ROUTES.ONBOARDING` | `Onboarding` | Root Stack (when `!hasOnboarded`) | None |
| `ROUTES.MAIN_TABS` | `MainTabs` | Root Stack | `{ screen? }` |
| `ROUTES.HOME` | `Home` | Bottom Tab | None |
| `ROUTES.SCHEMES` | `Schemes` | Bottom Tab | `{ category?, query? }` |
| `ROUTES.ELIGIBILITY` | `Eligibility` | Bottom Tab | None |
| `ROUTES.SAVED_SCHEMES` | `SavedSchemes` | Bottom Tab | None |
| `ROUTES.PROFILE` | `Profile` | Bottom Tab | None |
| `ROUTES.SCHEME_DETAILS` | `SchemeDetails` | Root Stack | `{ schemeId }` |
| `ROUTES.COMPARE` | `Compare` | Root Stack | `{ schemeIds? }` |
| `ROUTES.APPLICATION_GUIDE` | `ApplicationGuide` | Root Stack | `{ schemeId }` |
| `ROUTES.HISTORY` | `History` | Root Stack | None |
| `ROUTES.SETTINGS` | `Settings` | Root Stack | None |
| `ROUTES.HELP` | `Help` | Root Stack | None |
| `ROUTES.FAQS` | `Faqs` | Root Stack | None |
| `ROUTES.ABOUT` | `About` | Root Stack | None |

---

## 3. State Persistence Architecture

All user data and preferences persist locally via `AsyncStorage` — there is no login or cloud backend:

| Domain | Service / Owner | Storage Key |
| --- | --- | --- |
| Language (`en` / `ta`) | `AppContext.js` | `@kisora/language` |
| Onboarding completion | `AppContext.js` | `@kisora/has_onboarded` |
| Default state preference | `AppContext.js` | `@kisora/user_state` |
| Saved schemes (bookmarks) | `bookmarkService.js` | `@kisora/saved_schemes` |
| Document statuses & step progress | `AppContext.js` | `@kisora/guide_progress` |
| Decision history (max 60, aggregate eligibility) | `storage.js` | `@kisora/decision_history` |
| Scheduled local reminders | `AppContext.js` + `notifications.js` | `@kisora/reminders` |
| Offline scheme snapshot | `offlineCacheService.js` | `@kisora/schemes_cache` |

---

## 4. Deep Linking Readiness & Future Extension

- App URL scheme `kisora://` is already configured in `app.json`.
- Adding React Navigation `linking` config (e.g., `kisora://schemes/:schemeId`, `kisora://guide/:schemeId`, `kisora://compare`) requires no structural refactor because all routes are centralized in `src/navigation/routes.js`.
- Live HTTPS backend sync can plug into `src/services/api.js` (which already blocks insecure non-HTTPS remote URLs) and `offlineCacheService.js` without changing screen components.
