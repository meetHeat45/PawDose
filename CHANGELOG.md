# Personal Planner 2027 — Changelog

## v17 (Zero-Glassmorphism Solid Editorial Redesign & Feature Completion)
- **Zero Glassmorphism**: Removed **100%** of `backdrop-filter`, `backdrop-blur-*`, and `blur-2xl` rules (`0` remaining across HTML/CSS). Replaced frosty translucent cards with solid, tactile matte/paper surfaces, crisp `1px` borders, and subtle elevation shadows across every theme, header, modal, bottom nav, and drawer.
- **6 Solid Immersive Themes + Midnight**: Rewrote `Jungle`, `Ocean`, `Space`, `Autumn`, `Winter`, and `Zen` as opaque editorial palettes (botanical slate-green, marine ink, matte obsidian-indigo, espresso-walnut copper, Scandinavian porcelain, warm archival linen).
- **Dashboard Layout Customizer**: Added `Settings → Dashboard layout` toggles to show/hide `Today's Focus`, `Water`, `Sleep`, `Habits`, `Reading`, and `Mood & Energy` (persisted in `state.widgetPrefs`, never deleting hidden data).
- **Custom Habit Schedules**: Added `M–S` day selector pills when creating habits, schedule badges on habit rows, and scheduled-day habit counts.
- **Expanded Real-Data Analytics**: Added 7-day mini trend charts for **Water**, **Sleep**, and **Reading**, **Monthly comparison** (this month vs last month), and **Goal progress breakdown** bars.
- **Guided Weekly Review**: Added `Weekly review` inside **Stats** with a live 7-day summary and 3 persisted prompts (`Biggest win`, `What slowed me down`, `Focus for next week`) saved under `state.weeklyReviews`.
- **Android Back-Button Support**: Added `history.pushState` / `popstate` routing so Back closes the `More` drawer or open modals first before stepping back through tabs.
- **Service Worker**: Bumped to `personal-planner-2027-v17`.
