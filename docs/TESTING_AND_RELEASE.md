# Kisora — Testing & Android APK Release Guide

## 1. Automated Verification Commands

```powershell
# Run the full Node test suite (built-in node:test, zero extra dependencies)
npm test

# Validate resolved Expo public config
npx expo config --type public

# Verify Android and iOS Metro bundle exports cleanly
npx expo export --platform all --output-dir ./dist-check
```

### Test Suites (`tests/`)

| File | What It Verifies |
| --- | --- |
| `tests/data.test.mjs` | Farmer dataset metadata & sample labels, unique 10-scheme catalog, 5 categories, 7 HTTPS official portals, filter definitions, `documentStatus` summary math |
| `tests/services.test.mjs` | `localStorageService`, `schemeService`, bilingual `searchService`, multi-dimension `filterService`, `bookmarkService` (`null` vs `[]`), 4-scheme `comparisonService`, history sanitization/60-item cap, `offlineCacheService` |
| `tests/eligibility.test.mjs` | `eligibilityEngine` branches (`potentially-eligible`, `needs-review`, `unlikely`), boundary ages, landless farmer rules, blank vs capped income, sorting, and `requiresDisclaimer: true` |
| `tests/security-i18n-nav.test.mjs` | `urlValidator` HTTPS & `.gov.in`/`.nic.in` allowlist, `EligibilityScreen` privacy minimization, EN/TA 100% key parity, zero broken `t.*` refs, all 15 screens & routes wired, no deprecated RN v7 header options, no TS/Dart files, relative import resolution, and static button/code-hygiene checks |

---

## 2. Manual QA Checklist (Physical Android Device / `Kisora.apk`)

Automated checks run in Node with an in-memory `AsyncStorage` mock; verify the following interactively on an Android device:

- [ ] Launch app: `SplashScreen` animates smoothly and transitions to `OnboardingScreen` on first run.
- [ ] Switch **English ↔ தமிழ்** on Onboarding, Profile, and Settings; confirm all tab labels, headers, and cards update and persist after force-closing and reopening.
- [ ] Complete or skip Onboarding; confirm reopening skips directly to `HomeScreen`.
- [ ] Search in English and Tamil on `Home` and `Schemes`; test combined **Category**, **State**, **Benefit Type**, and **Coverage** filters plus **Clear Filters** and empty state.
- [ ] Open `SchemeDetails`; confirm `SAMPLE DATA`, verification date, source badge, and that tapping official URLs opens your browser cleanly.
- [ ] Run `EligibilityScreen` with blank vs entered income; verify non-guarantee disclaimer and `needs-review` status.
- [ ] Compare up to 4 schemes on `CompareScreen`; confirm 5th scheme is disabled and horizontal scrolling works smoothly.
- [ ] Mark documents **Prepared / Pending / N/A** and check steps on `ApplicationGuideScreen`; restart app and verify progress restores.
- [ ] Test optional local reminder scheduling, permission denial handling, and cancellation (especially Android 13+).
- [ ] Save and remove bookmarks on `SavedSchemesScreen`; test **Undo**, restart persistence, and **Clear All**.
- [ ] Verify `HistoryScreen` records views, aggregate-only eligibility checks, comparisons, and guide updates; test delete & clear all.
- [ ] Enable Airplane Mode; confirm bundled schemes, details, bookmarks, checklists, and history remain usable.
- [ ] Test Android TalkBack navigation across `Home`, `Schemes`, `SchemeDetails`, and `ApplicationGuide`.

---

## 3. EAS Build Profiles (`eas.json`)

| Profile | Distribution | Output | Command |
| --- | --- | --- | --- |
| `development` | `internal` | Dev-client APK | `npm run build:android:dev` |
| `preview` | `internal` | Installable Android APK | `npm run build:android:apk` |
| `production-apk` | `internal` | Production-mode APK | `npm run build:android:prod-apk` |
| `production` | store | Play Store App Bundle (`.aab`) | `npm run build:android:aab` |

---

## 4. Verified Preview APK Artifact (`Kisora.apk`)

- **EAS Build ID:** `54f703db-4005-401a-a3ec-c77f49ea37d7`
- **Source Commit:** `04a6f9e6fe60d65e3fa090c829f7f4b6b26efb9e`
- **Archive URL:** https://expo.dev/artifacts/eas/Zv9QiyZHtSvRWufFsrBIpivZC6n7EcGAAx7FJD7X0bM.apk
- **Build Logs:** https://expo.dev/accounts/swathika_m/projects/kisora/builds/54f703db-4005-401a-a3ec-c77f49ea37d7
- **Local Path:** `E:\mock_2\kisora\Kisora.apk` (`80,528,082` bytes)
- **SHA-256:** `A438D956FFCA05F7B51B74914B0067D67DAC99C3154D2E4D322DFF2F0285EE68`

### Local APK Verification Commands (PowerShell)

```powershell
# Verify file size and SHA-256
Get-Item Kisora.apk | Select-Object Name, Length
Get-FileHash Kisora.apk -Algorithm SHA256

# Verify ZIP structure & embedded Android manifest/bundle
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead("E:\mock_2\kisora\Kisora.apk")
$entries = $zip.Entries | Select-Object -ExpandProperty FullName
@("AndroidManifest.xml", "classes.dex", "resources.arsc", "assets/index.android.bundle") |
  ForEach-Object { "$_ : $($entries -contains $_)" }
$zip.Dispose()
```

> **Note:** Modern AGP/EAS APKs use APK Signature Scheme v2/v3 (`APK Sig Block 42`), so `jarsigner -verify` (which only checks JAR v1 signatures) prints `"jar is unsigned."` even on validly signed APKs. Check for the `APK Sig Block 42` magic before the ZIP Central Directory offset or use Android SDK `apksigner verify Kisora.apk`.
