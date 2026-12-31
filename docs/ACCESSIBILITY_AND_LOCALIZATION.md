# Kisora — Accessibility & Localization Guide

## 1. Bilingual Localization Architecture (English & Tamil)

Kisora implements zero-dependency localization using modular JavaScript dictionaries:

- `src/constants/locales/en.js` — **376** English dictionary keys
- `src/constants/locales/ta.js` — **376** Tamil dictionary keys (100% key parity verified by automated tests)
- `src/constants/translations.js` — Exports `LANGUAGES`, `LANGUAGE_OPTIONS`, and `TRANSLATIONS`
- `src/hooks/useTranslation.js` — Provides `{ language, setLanguage, t, translate }` with dot-path lookup and automatic English fallback

### Persisted Language Selection
- Stored under `@kisora/language` in `AsyncStorage` via `AppContext.js`.
- Switchable live from **Onboarding**, **Profile**, and **Settings**.
- Updates all 15 screens, bottom tab labels, stack header titles, scheme content, checklist statuses, FAQs, and disclaimers immediately without requiring an app restart.

### Bilingual Scheme Content
Scheme datasets (`src/data/farmerSchemes.js`, `src/data/schemes.js`, `src/data/filters.js`, `src/data/officialResources.js`) embed `{ en, ta }` objects for titles, summaries, benefits, eligibility criteria, documents, steps, authorities, and verification notes.

---

## 2. Adding or Updating Translation Keys

1. Add the key to **both** `src/constants/locales/en.js` and `src/constants/locales/ta.js`.
2. Keep array lengths identical (`onboarding.slides`, `faqs.items`, `help.faqs`).
3. Run `npm test` — `tests/security-i18n-nav.test.mjs` fails immediately if any key is missing in either language or if any `t.<section>.<key>` reference in `src/` is broken.

---

## 3. Screen-Reader & Accessibility Standards

Shared UI primitives in `src/components/common/` enforce consistent accessibility semantics:

| Component | Accessibility Attributes |
| --- | --- |
| `Button.js` | `accessibilityRole="button"`, `accessibilityLabel` (defaults to `title`), `accessibilityHint`, `accessibilityState={{ disabled, busy }}` |
| `Card.js` | Interactive cards expose `accessibilityRole="button"`, `accessibilityLabel`, and `accessibilityHint` |
| `Input.js` | `accessibilityLabel` fallback (`label` or `placeholder`), clear/right-icon button role & label, error text with `accessibilityRole="alert"` and `accessibilityLiveRegion="polite"` |
| `CategoryChip.js` | `accessibilityRole="button"`, `accessibilityLabel`, `accessibilityState={{ selected: active }}` |
| `FilterChip.js` | `accessibilityRole="button"`, `accessibilityState={{ selected: active }}` |
| `LanguageSelector.js` | `accessibilityRole="button"`, `accessibilityState={{ selected: isActive }}` |
| `ScreenLinkCard.js` | Combined `title. subtitle` `accessibilityLabel` |
| `ScreenHeader.js` | `accessibilityRole="header"` on title, `"Go back"` label on back button |
| `SectionHeader.js` | `accessibilityRole="header"` on section caption, button role/label on action link |
| `DocumentChecklist.js` | Per-status button labels combining document name and status (`Prepared` / `Pending` / `N/A`) |
| `OfflineDataBanner.js` | Grouped `accessible={true}` banner announcing source (`Bundled Data` / `Cached Locally`), offline status, and sample verification date |
| `SchemesScreen.js` | Filter toggle button reports `accessibilityState={{ expanded: showFilters }}` |

---

## 4. Visual Contrast & Layout

- Primary text uses deep green-tinted charcoal (`#172B22`) on crisp white (`#FFFFFF`) and warm cream (`#F8F4EC`) surfaces.
- Interactive touch targets default to `minHeight: 48` for buttons and inputs (`layout.buttonHeight`, `layout.inputHeight`), with `hitSlop` on compact icon actions.
- Android uses `softwareKeyboardLayoutMode: "resize"` in `app.json` so search and eligibility inputs remain visible when the keyboard opens.
