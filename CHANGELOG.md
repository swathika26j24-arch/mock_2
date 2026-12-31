# Changelog — Kisora

All notable milestones in the development of **Kisora** (React Native · Expo SDK 58 · JavaScript).

## [1.0.0] — 2026-12-31

### Added
- **Project Setup & Theme:** Expo SDK 58 blank JavaScript template with a reusable green (`#1B6B4A`), white (`#FFFFFF`), and cream (`#F8F4EC`) theme system (`src/theme/`) and 14 reusable UI components (`src/components/common/`).
- **15-Screen Navigation:** `Splash`, `Onboarding`, 5-tab `MainTabNavigator` (`Home`, `Schemes`, `Eligibility`, `SavedSchemes`, `Profile`), and 8 native-stack routes (`SchemeDetails`, `Compare`, `ApplicationGuide`, `History`, `Settings`, `Help`, `Faqs`, `About`).
- **Bilingual English & Tamil Localization:** Modular JS dictionaries (`en.js`, `ta.js`, **376 keys each**) with `useTranslation` hook and local persistence (`@kisora/language`).
- **Sample Schemes Dataset:** 6 structured farmer schemes (`PM-KISAN`, `PMFBY`, `KCC`, `Soil Health Card`, `e-NAM`, `SMAM`) plus 4 welfare schemes across 5 categories, all clearly labeled `SAMPLE DATA` with sample verification date (`2026-12-31`).
- **Search & Multi-Dimension Filters:** `FlatList` directory supporting live EN/TA search and filters for **Category**, **State**, **Benefit Type**, and **Government Coverage** with active tags, clear button, and empty state.
- **Scheme Details & Official References:** Full breakdown of benefits, eligibility, mandatory/optional documents, steps, verification status, source banner, and validated `.gov.in`/`.nic.in` HTTPS links.
- **Eligibility Checker:** Scheme-specific indicative rules returning `potentially-eligible`, `needs-review`, or `unlikely` with clear non-guarantee disclaimers.
- **Side-by-Side Comparison:** Matrix comparing up to **4 schemes** across category/coverage, benefits, eligibility, documents, and application procedure.
- **Application Guide & Document Checklists:** Per-scheme `Prepared` / `Pending` / `Not Applicable` document statuses, numbered step checkboxes, and local progress persistence (`@kisora/guide_progress`).
- **Saved Schemes & Decision History:** `AsyncStorage` bookmarks with undo and restart restoration (`@kisora/saved_schemes`), plus a 60-entry activity log (`@kisora/decision_history`) with aggregate-only eligibility records and deletion.
- **Optional Local Reminders:** `expo-notifications` (`~58.1.12`) with on-demand permission flow (`granted` / `denied` / `blocked` / `unavailable`), Android channel `kisora-reminders`, and settings controls.
- **Offline Caching & Source Distinction:** `offlineCacheService` snapshots bundled schemes under `@kisora/schemes_cache`, shows `Bundled Data` vs `Cached Locally`, and supports manual refresh.
- **Security, Privacy & Accessibility:** `urlValidator.js` enforces HTTPS gov domains, `api.js` enforces HTTPS (loopback allowed in dev), `app.json` blocks 7 unused sensitive Android permissions, and shared UI primitives carry explicit screen-reader roles/labels/states.
- **Documentation & Automated Tests:** Complete 22-section `README.md`, synced `ARCHITECTURE.md`, 4 guides under `docs/`, and runnable `node:test` suites under `tests/`.

### Android Build
- Linked to EAS project `fde6ee4c-15d6-4ea1-9ae1-f0844dbf8ad2` (`@swathika_m/kisora`, package `com.kisora.schemesapp`).
- Completed EAS `preview` APK build `54f703db-4005-401a-a3ec-c77f49ea37d7` (downloaded locally as `Kisora.apk`, `80,528,082` bytes).
