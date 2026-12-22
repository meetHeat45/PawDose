# Personal Planner 2027 — v16 QA & Regression Report

## Environment
- Headless Chromium (`412×915` primary + 7 viewport sweep), Node.js `node --check`, isolated single-file test (`/tmp/solo_v16_test/index.html` with no sibling `.css`/`.js` files).

## Verified Checks (PASS)
- **Syntax**: `index.html` inline scripts, `themes.js`, `sound.js`, and `sw.js` all passed `node --check`.
- **All 6 Immersive Themes + Midnight**: Rendered 7 Appearance Studio cards; switching updated `document.body` background color cleanly to 6 distinct palettes (`jungle`, `ocean`, `space`, `autumn`, `winter`, `zen`).
- **Data Safety**: `localStorage.getItem('planner_2027_v1')` remained **byte-for-byte identical** before and after switching through all themes.
- **Persistence**: Selected theme (`zen`) survived full browser refresh via separate key `planner_2027_appearance_v1`.
- **Mobile Bottom Navigation**: Verified `display: grid` on `412px`, `More` drawer opens and navigates to Settings cleanly.
- **Contextual Greeting**: Rendered time-aware eyebrow (`Winding down · Daily Snapshot`).
- **Analytics Comparison**: Displayed real-data `7-day avg completion` and `Habit consistency` (with honest prompt when prior-week history is absent).
- **Zero Horizontal Overflow across 7 Viewports**:
  - `320px`: `scrollWidth=314 <= clientWidth=314`
  - `360px`: `scrollWidth=354 <= clientWidth=354`
  - `390px`: `scrollWidth=384 <= clientWidth=384`
  - `430px`: `scrollWidth=424 <= clientWidth=424`
  - `768px`: `scrollWidth=762 <= clientWidth=762`
  - `1024px`: `scrollWidth=1018 <= clientWidth=1018`
  - `1440px`: `scrollWidth=1434 <= clientWidth=1434`
- **Runtime Errors**: `JS_ERRORS: 0` (excluding expected offline CDN/CORS `file://` sandbox warnings).

## Known Limitations (Honest Disclosure)
- **CDN dependencies on first load**: Tailwind CSS, Lucide icons, and Google Fonts (`DM Sans`, `Fraunces`, `Inter`) require one online load before the service worker caches them for offline use (system fonts fall back gracefully offline).
- **Web Audio Soundscapes**: Tested button bindings and UI state in headless Chromium; actual audible speaker playback and Android Chrome hardware audio focus were not tested inside the headless VM.
- **Real Android Device Install / Health Connect**: PWA service worker cache upgrade and manifest JSON are valid, but physical Android Chrome installation and Health Connect integration were not tested on hardware.
