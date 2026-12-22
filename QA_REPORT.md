# Personal Planner 2027 — v17 QA & Regression Report

## Verified Checks (PASS — Isolated Single-File Headless Chromium)
- **Glassmorphism Audit**: `0` occurrences of `backdrop-filter`, `backdrop-blur`, or `blur-2xl` in `index.html`. Computed `backdropFilter` verified `'none'` on both `.bento-card` and `header`.
- **Syntax**: `node --check` passed on extracted inline scripts and `sw.js` (`v17`).
- **Custom Habit Schedules**: Created `Strength training` on Mon/Wed/Fri; verified `scheduleDays: [1, 3, 5]` saved cleanly in `planner_2027_v1`.
- **Dashboard Widget Toggles**: Toggled `Reading` off in Settings and verified `[data-widget-id="reading"]` hidden on Today without data loss.
- **All 6 Solid Themes + Data Safety**: Verified 6 distinct solid `backgroundColor` values (`jungle`, `ocean`, `space`, `autumn`, `winter`, `zen`) and byte-for-byte identical `planner_2027_v1` before/after switching.
- **Expanded Analytics & Weekly Review**: Verified 7 bars each in Water/Sleep/Reading mini-charts, `Monthly comparison`, and saved Weekly Review persisted in `state.weeklyReviews`.
- **Android Back-Button**: Dispatched `popstate` with `More` drawer open and verified it closed cleanly.
- **Zero Horizontal Overflow**: Passed at `320, 360, 390, 430, 768, 1024, 1440px`.
- **Refresh Persistence & Runtime**: Selected theme (`zen`) survived full reload; `JS_ERRORS: 0`.

## Known Limitations
- Previously removed **Clear Your Head** (folded into Focus quick-add in `v7`) and **Move** card (removed in `v9`) remain excluded to honor your earlier requests.
- Physical Android Chrome PWA install, speaker playback of Web Audio soundscapes, first-load CDN caching (Tailwind/Lucide/fonts), and live screen-reader audit were not performed inside the headless VM.
