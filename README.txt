PERSONAL PLANNER 2027 — PATCHED PWA BUILD

Files
- index.html: updated planner application
- manifest.webmanifest: install metadata
- sw.js: versioned service worker and offline cache
- icon-192.png / icon-512.png: app icons

Deploy
1. Keep all five files in the same directory in your GitHub Pages repository.
2. Publish the directory over HTTPS.
3. Open the published index.html once while online.
4. In Chrome on Android, use the browser menu > Add to Home screen / Install app.

Data safety
- The existing localStorage key planner_2027_v1 is retained.
- Existing data is normalised in place when loaded; no storage-clearing step is used.
- Export a JSON backup before replacing an existing live deployment.
- Data remains local to the browser/device. This build does not sync between devices.

Validation performed
- JavaScript syntax checked with Node.js.
- Service-worker JavaScript syntax checked with Node.js.
- Manifest JSON parsed successfully.
- HTML IDs referenced by getElementById were checked against the document.

Important
- A real-device test is still recommended for installation, offline behaviour, import/export,
  and rollover at local midnight. External CDN assets are cached opportunistically; offline
  appearance may depend on those assets having been cached during an earlier online visit.
