# Kisora — Data Schema & Local Storage Reference

All bundled schemes are clearly marked **`SAMPLE DATA`** for demonstration and development. Live values must always be confirmed on official `.gov.in` / `.nic.in` portals.

---

## 1. Dataset Metadata (`FARMER_SCHEMES_DATASET_META`)

Defined in `src/data/farmerSchemes.js`:

| Field | Type | Example / Current Value |
| --- | --- | --- |
| `id` | `string` | `'kisora-farmer-schemes'` |
| `version` | `string` | `'1.0.0-sample'` |
| `isSampleData` | `boolean` | `true` |
| `dataLabel` | `string` | `'SAMPLE DATA'` |
| `verificationStatus` | `string` | `'sample-unverified'` |
| `sampleVerificationDate` | `string` (ISO date) | `'2026-12-31'` |
| `dataNotice` | `{ en, ta }` | Bilingual verification reminder |

---

## 2. Scheme Object Schema

### Common Fields (All 10 Schemes)

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique slug (e.g., `pm-kisan`, `pmfby`, `kcc`, `soil-health-card`, `enam`, `smam`) |
| `categoryId` | `string` | One of `education`, `healthcare`, `agriculture`, `housing`, `employment` |
| `coverage` | `string` | One of `central`, `state`, `joint` |
| `benefitType` | `string` | One of `income-support`, `insurance`, `credit`, `subsidy`, `advisory`, `market-access`, `scholarship`, `training` |
| `applicableStates` | `string[]` | `['all']` or state slugs (`tamil-nadu`, `karnataka`, `kerala`, `andhra-pradesh`, `maharashtra`) |
| `featured` | `boolean` | Controls display in the `HomeScreen` featured section |
| `isSampleData` | `boolean` | Always `true` in current bundled sample dataset |
| `dataLabel` | `string` | `'SAMPLE DATA'` |
| `verificationStatus` | `string` | `'sample-unverified'` |
| `verificationDate` | `string` | Sample ISO verification date (`'2026-12-31'`) |
| `documentsCount` | `number` | Number of documents (matches `documents.length` on farmer schemes) |
| `level` | `{ en, ta }` | Coverage badge label |
| `title` | `{ en, ta }` | Full localized scheme title |
| `summary` | `{ en, ta }` | Short localized description |
| `benefit` | `{ en, ta }` | Headline benefit badge string |
| `deadline` | `{ en, ta }` | Application window summary |
| `eligibility` | `object` | `{ minAge, maxAge, occupations, landholdingRequired, incomeLimitInr, criteria[] }` |

### Extended Fields (6 Farmer Schemes in `src/data/farmerSchemes.js`)

| Field | Type | Description |
| --- | --- | --- |
| `shortTitle` | `{ en, ta }` | Compact label used in comparison chips and history titles |
| `authority` | `{ en, ta }` | Responsible ministry/department |
| `verificationNote` | `{ en, ta }` | Scheme-specific reminder to confirm official guidelines |
| `benefits` | `{ label: {en,ta}, detail: {en,ta} }[]` | Detailed benefit breakdown items |
| `documents` | `{ id, name: {en,ta}, mandatory, note: {en,ta} }[]` | Document checklist entries |
| `steps` | `{ step, title: {en,ta}, description: {en,ta} }[]` | Numbered application guide steps |
| `applicationMode` | `'online' \| 'offline' \| 'both'` | Application channel |
| `officialUrl` | `string` | Validated `https://` `.gov.in` or `.nic.in` portal URL |
| `helpline` | `string` | Sample helpline reference (marked to verify officially) |

---

## 3. Categories, Filters & Official Resources

- **Categories (`SCHEME_CATEGORIES`, 5):** `education`, `healthcare`, `agriculture`, `housing`, `employment`
- **State Filters (`STATE_FILTERS`, 5 + All):** `all`, `tamil-nadu`, `karnataka`, `kerala`, `andhra-pradesh`, `maharashtra`
- **Benefit Type Filters (`BENEFIT_TYPE_FILTERS`, 8 + All):** `all`, `income-support`, `insurance`, `credit`, `subsidy`, `advisory`, `market-access`, `scholarship`, `training`
- **Coverage Filters (`COVERAGE_FILTERS`, 3 + All):** `all`, `central`, `state`, `joint`
- **Official Resources (`OFFICIAL_RESOURCES`, 7):** `myscheme.gov.in`, `india.gov.in`, `pmkisan.gov.in`, `pmfby.gov.in`, `soilhealth.dac.gov.in`, `enam.gov.in`, `agrimachinery.nic.in`

---

## 4. Document Checklist Status Model (`src/constants/documentStatus.js`)

| Constant | Stored Value | Included in Completion Denominator? |
| --- | --- | --- |
| `DOCUMENT_STATUS.PREPARED` | `'prepared'` | Yes (counts as complete) |
| `DOCUMENT_STATUS.PENDING` | `'pending'` | Yes (default, incomplete) |
| `DOCUMENT_STATUS.NOT_APPLICABLE` | `'not-applicable'` | No (excluded from `applicable` count) |

---

## 5. `AsyncStorage` Key Inventory

All keys are prefixed with `@kisora/` and remain strictly local on the user's device:

| Storage Key | Shape | Owner | Cleared by "Clear All Local Data"? |
| --- | --- | --- | --- |
| `@kisora/language` | `'en' \| 'ta'` | `AppContext.js` | No (preserved) |
| `@kisora/has_onboarded` | `'true'` | `AppContext.js` | No (reset via Replay Onboarding) |
| `@kisora/user_state` | State slug string | `AppContext.js` | No (preserved) |
| `@kisora/saved_schemes` | `string[]` of scheme IDs | `bookmarkService.js` | Yes |
| `@kisora/guide_progress` | `{ [schemeId]: { documents, documentStatuses, steps } }` | `AppContext.js` | Yes |
| `@kisora/decision_history` | `HistoryEntry[]` (capped at `60`) | `storage.js` | Yes |
| `@kisora/reminders` | `ReminderEntry[]` | `AppContext.js` | Yes (also cancels OS notifications) |
| `@kisora/schemes_cache` | `{ version, source, cachedAt, verificationDate, verificationStatus, isSampleData, schemeCount, schemes }` | `offlineCacheService.js` | Refreshed on demand / version mismatch |
