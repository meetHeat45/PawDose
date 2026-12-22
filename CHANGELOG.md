# Personal Planner 2027 — Changelog

## v16 (Premium Redesign & Mobile-First Upgrade)
- **Editorial Design System (`design-system.css`)**: Added DM Sans + Fraunces typography with graceful offline fallbacks, tabular numerals across all metrics/timers/charts, serif Diary composer/entries, refined multi-level surface discipline, smooth SVG ring/bar transitions, tactile button press feedback, and consistent focus rings.
- **Android Mobile-First Navigation**: Added fixed safe-area bottom navigation bar (`Today`, `Goals`, `Diary`, `Stats`, `More`) on `< 768px` with a slide-up drawer for `Calendar`, `2027 Roadmap`, `Streaks`, and `Settings & Themes`.
- **Optional Offline Ambient Soundscapes (`sound.js`)**: Pure Web Audio API synthesized ambient environments (Jungle, Ocean, Space, Autumn, Winter, Zen) with Play/Pause, Volume slider, and Mute controls inside Appearance Studio. Never autoplays.
- **Contextual Greeting**: Dynamic time-of-day greeting (`Good morning`, `Good afternoon`, `Good evening`, `Winding down`, `Quiet night`) in Daily Snapshot.
- **Analytics Upgrade**: Updated heading to `Last 7 calendar days` and added `7-day avg completion`, prior-week comparison (computed only from real saved records), and `Habit consistency`.
- **Self-Contained `index.html`**: `themes.css`, `design-system.css`, `themes.js`, and `sound.js` are all inlined inside `index.html` so it works cleanly in standalone Canvas previews and single-file deploys while modular copies remain in the ZIP.
- **Service Worker**: Bumped to `personal-planner-2027-v16` with updated `APP_SHELL`.

## v15
- Fixed external `./themes.css` and `./themes.js` failure in standalone `index.html` previews by inlining both files.
- Fixed CSS rule that overrode `position: fixed` on modals, `#toast`, and `#themePreviewBar`.
- Extended nested slate surface/border tinting to all six immersive themes.

## v14
- Added complete **Theme & Appearance Studio** (`Jungle`, `Ocean`, `Space`, `Autumn`, `Winter`, `Zen`, plus `Midnight`) with live preview bar, revert to previous theme, and animations toggle.
- Fixed true 7-calendar-day analytics with dashed `"No data"` gap bars and replaced `Avg. movement` with `Avg. reading`.
- Added Goal & Milestone editing preserving completion state for unchanged milestones.
- Added valid `YYYY-MM-DD` `isoDate` fields to starter diary entries.
