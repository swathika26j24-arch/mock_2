# Kisora — Privacy, Security & Disclaimers

## 1. Non-Government-Affiliation Disclaimer

Kisora is an **independent informational and educational mobile app**. It is **not** affiliated with, endorsed by, sponsored by, authorized by, or representing the Government of India, any State Government, ministry, or public agency. Official applications must be submitted only via official `.gov.in` / `.nic.in` portals or authorized service centres.

---

## 2. Privacy by Design & Data Minimization

- **No accounts or cloud backend:** Kisora requires no login, email, phone number, Aadhaar number, or server account.
- **Local-only storage:** Bookmarks, checklists, reminders, decision history, default state, language choice, and offline scheme snapshots stay strictly on the device in `AsyncStorage`.
- **Sensitive fields minimized:**
  - `annualIncome` entered in `EligibilityScreen` is used strictly in memory and **never persisted** to storage.
  - `recordHistoryEvent` for eligibility checks persists **only aggregate counts** (`eligibleCount`, `reviewCount`, `unlikelyCount`) — never personal `age`, `stateId`, or `occupation`.
- **User control over data:** Users can remove individual bookmarks (with Undo), delete single history records, reset individual scheme checklists, cancel reminders, clear individual stores, or execute **Clear All Local Data** in `SettingsScreen`.

---

## 3. External URL Validation (`src/utils/urlValidator.js`)

All external portal links in `SchemeDetailsScreen`, `ApplicationGuideScreen`, `HelpScreen`, and `AboutScreen` pass through `openSafeExternalUrl()` before calling `Linking.openURL()`:

| Check | Rule | Blocked Example |
| --- | --- | --- |
| Type & empty check | Must be a non-empty string | `null`, `""` |
| URL parsing | Must parse via `new URL()` | `not a url` |
| Protocol | Strictly `https:` only | `http://pmkisan.gov.in`, `javascript:alert(1)`, `data:text/html,...` |
| Credentials | Rejects embedded username/password | `https://user:pass@pmkisan.gov.in` |
| Domain allowlist | Hostname must equal or end with `.gov.in` or `.nic.in` | `https://evil.example.com`, `https://gov.in.evil.com`, `https://fakegov.in` |

---

## 4. API Transport Guard (`src/services/api.js`)

Although Kisora currently operates offline using bundled sample data, `apiRequest()` enforces HTTPS for all remote endpoints and allows plain HTTP only for `localhost` / `127.0.0.1` loopback development hosts.

---

## 5. Android Permissions (`app.json`)

### Allowed (Minimal Required Set — 4 Permissions)
- `android.permission.INTERNET` — Opening official `.gov.in` portals and optional connectivity check (`HEAD https://www.india.gov.in`).
- `android.permission.POST_NOTIFICATIONS` — Optional local task reminders (requested on demand only when scheduling a reminder).
- `android.permission.RECEIVE_BOOT_COMPLETED` — Restoring scheduled local reminders after device reboot.
- `android.permission.VIBRATE` — Reminder notification alert feedback.

### Explicitly Blocked (7 Sensitive Permissions)
- `android.permission.CAMERA`
- `android.permission.RECORD_AUDIO`
- `android.permission.ACCESS_FINE_LOCATION`
- `android.permission.ACCESS_COARSE_LOCATION`
- `android.permission.READ_CONTACTS`
- `android.permission.READ_EXTERNAL_STORAGE`
- `android.permission.WRITE_EXTERNAL_STORAGE`

---

## 6. Safe Notification Permission Flow (`src/services/notifications.js`)

1. Notification permission is **never** requested on app launch.
2. Permission is requested only when the user taps **Set Local Reminder** or **Enable Notifications**.
3. All states are handled gracefully: `granted`, `denied` (can re-prompt later), `blocked` (`canAskAgain: false` → shows **Open Device Settings** via `Linking.openSettings()`), and `unavailable`.
4. Removing or clearing reminders also cancels the underlying scheduled OS notification.
