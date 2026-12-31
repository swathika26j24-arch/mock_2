# Kisora

React Native mobile app built with **Expo** and **JavaScript**.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full architecture and navigation plan covering all 11 screens.

## Tech Stack
- React Native
- Expo (SDK 58, blank JavaScript template)
- JavaScript (no TypeScript)
- React Navigation (`@react-navigation/native-stack` + `@react-navigation/bottom-tabs`)
- `@expo/vector-icons` (`Ionicons`)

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
    │       ├── ScreenContainer.js
    │       └── ScreenLinkCard.js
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
    ├── theme/                    # Design tokens (colors, spacing, typography)
    │   ├── colors.js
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
