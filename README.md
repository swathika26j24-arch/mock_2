# Kisora

React Native mobile app built with **Expo** and **JavaScript**.

## Tech Stack
- React Native
- Expo (SDK 58, blank JavaScript template)
- JavaScript (no TypeScript)
- React Navigation (native stack)

## Project Structure

```text
kisora/
├── App.js                        # Root app entry component
├── app.json                      # Expo configuration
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
    │       └── ScreenContainer.js
    ├── constants/                # App-wide constants and config
    │   └── config.js
    ├── context/                  # React Context state providers
    │   └── AppContext.js
    ├── hooks/                    # Custom React Native hooks
    ├── navigation/               # App navigators and route names
    │   ├── AppNavigator.js
    │   └── routes.js
    ├── screens/                  # Screen components
    │   └── HomeScreen.js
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
