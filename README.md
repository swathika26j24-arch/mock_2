# Kisora

React Native mobile app built with **Expo** and **JavaScript**.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full architecture and navigation plan covering all 11 screens.

## Tech Stack
- React Native
- Expo (SDK 58, blank JavaScript template)
- JavaScript (no TypeScript)
- React Navigation (`@react-navigation/native-stack` + `@react-navigation/bottom-tabs`)
- `@expo/vector-icons` (`Ionicons`)

## UI Theme (Green, White & Cream)
Centralized tokens live in `src/theme/`:
- **Green:** `primary` (`#1B6B4A`), `primaryDark` (`#134D35`), `primaryLight` (`#E3F1EA`)
- **Cream:** `cream` (`#F8F4EC`), `creamDark` (`#EFE8DA`), `border` (`#E5DEC9`)
- **White:** `white` / `surface` (`#FFFFFF`)
- **Spacing & Layout:** consistent 4px grid (`spacing`, `radius`, `layout`), cross-platform `shadows`, and `typography` presets

Reusable components in `src/components/common/`:
- `Button` (`primary`, `secondary`, `outline`, `ghost`; `sm` / `md` / `lg`; icons & loading state)
- `Card` (`elevated`, `cream`, `outlined`, `accent`; optional `onPress`)
- `Input` (label, focus ring, icons, multiline, helper & error states)
- `ScreenHeader` (`plain`, `surface`, `green` variants; eyebrow, back button, right action)
- `SectionHeader` (section caption + optional action link)
- `ScreenLinkCard` (icon card row built on `Card`)
- `ScreenContainer` (warm cream safe-area layout container)

## Navigation Overview
- **Bottom Tabs (`MainTabNavigator`):** Home, Schemes, Eligibility, Saved Schemes, Profile
- **Root Stack (`AppNavigator`):** `MainTabs`, Scheme Details, Compare, Application Guide, History, Settings, Help

## Project Structure

```text
kisora/
├── App.js                        # Root app entry component
├── app.json                      # Expo configuration
├── ARCHITECTURE.md               # App architecture & navigation plan
├── index.js                      # Expo root registration
├── package.json
├── assets/                       # App icons, splash screen, images, fonts
│   ├── fonts/
│   ├── icons/
│   └── images/
└── src/
    ├── components/               # Reusable UI components
    │   └── common/
    │       ├── Button.js
    │       ├── Card.js
    │       ├── Input.js
    │       ├── ScreenContainer.js
    │       ├── ScreenHeader.js
    │       ├── ScreenLinkCard.js
    │       └── SectionHeader.js
    ├── constants/                # App-wide constants and config
    │   └── config.js
    ├── context/                  # React Context state providers
    │   └── AppContext.js
    ├── hooks/                    # Custom React Native hooks
    ├── navigation/               # App navigators and route names
    │   ├── AppNavigator.js
    │   ├── MainTabNavigator.js
    │   └── routes.js
    ├── screens/                  # 11 app screens
    │   ├── ApplicationGuideScreen.js
    │   ├── CompareScreen.js
    │   ├── EligibilityScreen.js
    │   ├── HelpScreen.js
    │   ├── HistoryScreen.js
    │   ├── HomeScreen.js
    │   ├── ProfileScreen.js
    │   ├── SavedSchemesScreen.js
    │   ├── SchemeDetailsScreen.js
    │   ├── SchemesScreen.js
    │   └── SettingsScreen.js
    ├── services/                 # API clients and external services
    │   └── api.js
    ├── theme/                    # Design tokens (colors, spacing, typography, shadows)
    │   ├── colors.js
    │   ├── index.js
    │   ├── shadows.js
    │   ├── spacing.js
    │   └── typography.js
    └── utils/                    # Shared helper utilities
```

## Getting Started

```bash
cd kisora
npm start
```

Run on a specific target:

```bash
npm run android
npm run ios
```

## Building the Android APK (Expo & EAS)

App identifiers and Android permissions are configured in `app.json` (`com.kisora.schemesapp`, `versionCode: 1`, least-privilege permissions with camera/location/contacts/storage blocked) and EAS profiles live in `eas.json`.

1. Sign in to Expo and link the project once:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

2. Build an installable Android APK:

```bash
npm run build:android:apk
```

Other profiles:
- `npm run build:android:dev` — Development client APK
- `npm run build:android:prod-apk` — Production-mode direct APK
- `npm run build:android:aab` — Play Store App Bundle (`.aab`)
