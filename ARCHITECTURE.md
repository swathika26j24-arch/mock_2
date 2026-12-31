# Kisora — App Architecture & Navigation Plan

> **Stack:** React Native · Expo (SDK 58) · JavaScript (no TypeScript, no Flutter/Dart, no web-only React)
> **Navigation:** React Navigation v7 (`@react-navigation/native-stack` + `@react-navigation/bottom-tabs`)

---

## 1. High-Level Architecture

Kisora follows a clean, layered, mobile-first JavaScript architecture with strict separation between navigation, UI screens, reusable components, shared state, domain services, and design tokens.

```mermaid
flowchart TD
  App["App.js (Root Providers)"] --> Nav["src/navigation (AppNavigator + MainTabNavigator)"]
  Nav --> Screens["src/screens (11 App Screens)"]
  Screens --> Components["src/components (Shared UI Components)"]
  Screens --> Context["src/context (AppContext / Future Domain Contexts)"]
  Screens --> Hooks["src/hooks (Custom React Native Hooks)"]
  Context --> Services["src/services (API, Storage, Scheme Engine)"]
  Screens --> Constants["src/constants (Routes, Config)"]
  Components --> Theme["src/theme (Colors, Spacing, Typography)"]
  Services --> Utils["src/utils (Formatters, Eligibility Rules)"]
```

### Layer Responsibilities

| Directory | Responsibility |
| --- | --- |
| `src/navigation/` | Route constants (`routes.js`), bottom tab navigator (`MainTabNavigator.js`), and root native stack navigator (`AppNavigator.js`). |
| `src/screens/` | Screen-level containers for all 11 routes (keep business logic delegated to hooks/services). |
| `src/components/` | Pure, reusable mobile UI primitives (`ScreenContainer`, `Button`, `ScreenLinkCard`, future scheme cards/filters/badges). |
| `src/context/` | Global state providers (app readiness now; planned: `SchemesContext`, `SavedContext`, `ProfileContext`, `HistoryContext`, `SettingsContext`). |
| `src/hooks/` | Reusable hooks for search, filtering, eligibility matching, bookmarks, and navigation helpers. |
| `src/services/` | API client (`api.js`) and future local persistence (`AsyncStorage`), offline cache, and scheme data providers. |
| `src/constants/` | App config (`config.js`) and static domain constants. |
| `src/theme/` | Centralized design tokens (`colors.js`, `spacing.js`, `typography.js`). |
| `src/utils/` | Pure helper functions (formatting, validation, eligibility scoring, comparison diffing). |

---

## 2. Navigation Hierarchy

Mobile UX best practice keeps bottom tabs to **5 primary destinations** and pushes secondary, detail, and utility views onto a **Native Stack Navigator** so every nested screen gets native back navigation and transitions.

```mermaid
flowchart LR
  Root["Root Native Stack (AppNavigator)"]
  Root --> Tabs["MainTabs (Bottom Tab Navigator)"]
  Root --> Details["SchemeDetails"]
  Root --> Compare["Compare"]
  Root --> Guide["ApplicationGuide"]
  Root --> History["History"]
  Root --> Settings["Settings"]
  Root --> Help["Help"]

  Tabs --> Home["Home"]
  Tabs --> Schemes["Schemes"]
  Tabs --> Eligibility["Eligibility"]
  Tabs --> Saved["SavedSchemes"]
  Tabs --> Profile["Profile"]

  Home -.-> Details
  Home -.-> Compare
  Home -.-> History
  Home -.-> Help
  Schemes -.-> Details
  Schemes -.-> Compare
  Eligibility -.-> Details
  Saved -.-> Details
  Saved -.-> Compare
  Details -.-> Compare
  Details -.-> Guide
  Profile -.-> History
  Profile -.-> Settings
  Profile -.-> Help
```

### Route Registry (`src/navigation/routes.js`)

| Route Constant | Route Name | Navigator | Entry Points | Expected Params |
| --- | --- | --- | --- | --- |
| `ROUTES.MAIN_TABS` | `MainTabs` | Root Stack | App root | None |
| `ROUTES.HOME` | `Home` | Bottom Tab | Default tab | None |
| `ROUTES.SCHEMES` | `Schemes` | Bottom Tab | Tab bar, Home | `{ category?, query? }` |
| `ROUTES.ELIGIBILITY` | `Eligibility` | Bottom Tab | Tab bar, Home | `{ presetCategory? }` |
| `ROUTES.SAVED_SCHEMES` | `SavedSchemes` | Bottom Tab | Tab bar, Home | None |
| `ROUTES.PROFILE` | `Profile` | Bottom Tab | Tab bar | None |
| `ROUTES.SCHEME_DETAILS` | `SchemeDetails` | Root Stack | Home, Schemes, Eligibility, Saved, History | `{ schemeId }` |
| `ROUTES.COMPARE` | `Compare` | Root Stack | Home, Schemes, Saved, Details | `{ schemeIds? }` |
| `ROUTES.APPLICATION_GUIDE` | `ApplicationGuide` | Root Stack | SchemeDetails, Saved, History | `{ schemeId }` |
| `ROUTES.HISTORY` | `History` | Root Stack | Home, Profile | None |
| `ROUTES.SETTINGS` | `Settings` | Root Stack | Profile | None |
| `ROUTES.HELP` | `Help` | Root Stack | Home, Profile | None |

---

## 3. Screen Scope Summary (11 Screens)

1. **Home** (`HomeScreen`) — Personalized greeting, quick actions (Check Eligibility, Compare, Saved, History, Help), featured/recommended schemes.
2. **Schemes** (`SchemesScreen`) — Searchable, filterable catalog of schemes by category/benefit/location; opens `SchemeDetails` or adds to `Compare`.
3. **Scheme Details** (`SchemeDetailsScreen`) — Full overview, benefits, eligibility summary, required documents, save toggle, compare button, and CTA to `ApplicationGuide`.
4. **Eligibility** (`EligibilityScreen`) — Guided questionnaire (age, state, income, category, occupation) producing matched schemes with link to `SchemeDetails`.
5. **Compare** (`CompareScreen`) — Side-by-side matrix comparing selected schemes across benefits, eligibility, deadline, and documents required.
6. **Application Guide** (`ApplicationGuideScreen`) — Step-by-step application checklist, document prep list, deadlines, and official portal instructions.
7. **Saved Schemes** (`SavedSchemesScreen`) — Bookmarked schemes with quick remove, compare selection, and direct navigation to `SchemeDetails` / `ApplicationGuide`.
8. **History** (`HistoryScreen`) — Chronological log of viewed schemes, past eligibility checks, and opened application guides.
9. **Profile** (`ProfileScreen`) — User profile details used to pre-fill eligibility checks, plus menu links to `History`, `Settings`, and `Help`.
10. **Settings** (`SettingsScreen`) — Language, notifications, theme preferences, data/cache management, and privacy controls.
11. **Help** (`HelpScreen`) — FAQs, glossary of scheme terms, troubleshooting, and support/feedback options.

---

## 4. Planned State & Data Flow

| Domain | State / Context (Planned) | Persistence (Planned) |
| --- | --- | --- |
| Schemes catalog & filters | `SchemesContext` / service cache | Local seed JSON + API sync |
| Bookmarks & compare list | `SavedContext` | `@react-native-async-storage/async-storage` |
| Activity & viewed items | `HistoryContext` | `@react-native-async-storage/async-storage` |
| User profile & eligibility inputs | `ProfileContext` | `@react-native-async-storage/async-storage` |
| Language & app preferences | `SettingsContext` | `@react-native-async-storage/async-storage` |

---

## 5. Planned Deep Linking & Scalability

- App URL scheme already configured in `app.json`: `kisora://`
- Ready for React Navigation `linking` config (e.g. `kisora://schemes/:schemeId`, `kisora://guide/:schemeId`, `kisora://compare`).
- Keeping `src/screens/*` mapped to `src/navigation/routes.js` allows adding future modal flows (e.g., onboarding, document scanner, notification center) without restructuring tabs.
