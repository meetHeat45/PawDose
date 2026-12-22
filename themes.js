/* =====================================================================
   PERSONAL PLANNER 2027 — APPEARANCE STUDIO CONTROLLER (v14)
   Stores preferences separately under planner_2027_appearance_v1
   Never modifies or clears planner_2027_v1 user data.
   ===================================================================== */

(function () {
  const APPEARANCE_KEY = 'planner_2027_appearance_v1';

  const THEMES = [
    {
      id: 'muji',
      name: 'Muji Grid',
      vibe: '5mm dot grid · graphite ink · terracotta dot',
      thumbBg: 'linear-gradient(155deg, #f7f6f2 0%, #efede6 100%)',
      thumbCard: '#fcfbf8',
      thumbPill: '#c2593f',
      swatches: ['#f7f6f2', '#e0ddd5', '#2f2e2b', '#c2593f']
    },
    {
      id: 'moleskine',
      name: 'Moleskine',
      vibe: 'Archival cream · brown ink · burgundy ribbon',
      thumbBg: 'linear-gradient(155deg, #f2eadc 0%, #e5dac7 100%)',
      thumbCard: '#f9f3e8',
      thumbPill: '#7a2e3a',
      swatches: ['#f2eadc', '#d6cbb8', '#2b2620', '#7a2e3a']
    },
    {
      id: 'swiss',
      name: 'Swiss Print',
      vibe: 'Crisp white · 0px grid · international orange',
      thumbBg: 'linear-gradient(155deg, #fcfcfb 0%, #efefec 100%)',
      thumbCard: '#ffffff',
      thumbPill: '#d94e1f',
      swatches: ['#ffffff', '#1a1a1a', '#555552', '#d94e1f']
    },
    {
      id: 'linen',
      name: 'Warm Linen',
      vibe: 'Evening walnut paper · ivory ink · brass accent',
      thumbBg: 'linear-gradient(155deg, #29251f 0%, #1f1c18 100%)',
      thumbCard: '#322c24',
      thumbPill: '#d4a359',
      swatches: ['#1f1c18', '#3c362e', '#eae3d5', '#d4a359']
    },
    {
      id: 'midori',
      name: 'Midori',
      vibe: 'Japanese stationery · MD cream grid · vermilion mark',
      thumbBg: 'linear-gradient(155deg, #faf8f3 0%, #f2eee4 100%)',
      thumbCard: '#fdfcf8',
      thumbPill: '#2f4858',
      swatches: ['#faf8f3', '#dcd7cb', '#2f4858', '#b84a39']
    },
    {
      id: 'jungle',
      name: 'Jungle',
      vibe: 'Rainforest · emerald glass · sunlit canopy',
      thumbBg: 'linear-gradient(155deg, #052e16 0%, #064e3b 55%, #04130d 100%)',
      thumbCard: 'rgba(16, 185, 129, 0.25)',
      thumbPill: '#34d399',
      swatches: ['#04130d', '#065f46', '#34d399', '#bef264']
    },
    {
      id: 'ocean',
      name: 'Ocean',
      vibe: 'Deep navy · aqua glass · underwater glow',
      thumbBg: 'linear-gradient(155deg, #082f49 0%, #0369a1 55%, #03111f 100%)',
      thumbCard: 'rgba(56, 189, 248, 0.26)',
      thumbPill: '#22d3ee',
      swatches: ['#03111f', '#075985', '#22d3ee', '#7dd3fc']
    },
    {
      id: 'space',
      name: 'Space',
      vibe: 'Nebula · midnight violet · twinkling stars',
      thumbBg: 'linear-gradient(155deg, #2e1065 0%, #0f172a 55%, #04020d 100%)',
      thumbCard: 'rgba(192, 132, 252, 0.26)',
      thumbPill: '#c084fc',
      swatches: ['#04020d', '#4c1d95', '#c084fc', '#38bdf8']
    },
    {
      id: 'autumn',
      name: 'Autumn',
      vibe: 'Warm forest · copper · falling leaves',
      thumbBg: 'linear-gradient(155deg, #7c2d12 0%, #451a03 55%, #160c07 100%)',
      thumbCard: 'rgba(251, 146, 60, 0.26)',
      thumbPill: '#f59e0b',
      swatches: ['#160c07', '#9a3412', '#f59e0b', '#fed7aa']
    },
    {
      id: 'winter',
      name: 'Winter',
      vibe: 'Frosted glass · icy blue · gentle snow',
      thumbBg: 'linear-gradient(155deg, #e0f2fe 0%, #f1f5f9 55%, #cbd5e1 100%)',
      thumbCard: 'rgba(255, 255, 255, 0.78)',
      thumbPill: '#0284c7',
      swatches: ['#f8fafc', '#bae6fd', '#0284c7', '#334155']
    },
    {
      id: 'zen',
      name: 'Paper (Zen)',
      vibe: 'Handmade cotton paper · ink · Notion calm',
      thumbBg: 'linear-gradient(155deg, #e6e3d8 0%, #d9dfd3 55%, #c9cec2 100%)',
      thumbCard: 'rgba(252, 250, 245, 0.85)',
      thumbPill: '#557153',
      swatches: ['#f3f1ea', '#c7d0c1', '#557153', '#2c352d']
    },
    {
      id: 'midnight',
      name: 'Midnight',
      vibe: 'Original dark obsidian & custom accents',
      thumbBg: 'linear-gradient(155deg, #1e1b4b 0%, #0f172a 55%, #070a12 100%)',
      thumbCard: 'rgba(141, 162, 251, 0.22)',
      thumbPill: '#8da2fb',
      swatches: ['#070a12', '#1e293b', '#8da2fb', '#fcd34d']
    }
  ];

  const VALID_IDS = new Set(THEMES.map(t => t.id));
  let prefs = { theme: 'midori', previousTheme: null, animations: true };
  let previewingTheme = null;

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(APPEARANCE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && VALID_IDS.has(parsed.theme)) prefs.theme = parsed.theme;
        if (parsed && VALID_IDS.has(parsed.previousTheme)) prefs.previousTheme = parsed.previousTheme;
        if (parsed && typeof parsed.animations === 'boolean') prefs.animations = parsed.animations;
      }
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(APPEARANCE_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function renderAtmosphere(themeId) {
    const host = document.getElementById('themeAtmosphere');
    if (!host) return;
    host.innerHTML = '';
    if (!prefs.animations || ['zen', 'midori', 'muji', 'moleskine', 'swiss', 'linen', 'midnight'].includes(themeId)) return;

    const add = (cls, styleObj) => {
      const el = document.createElement('div');
      el.className = `atmo-item ${cls}`;
      Object.assign(el.style, styleObj);
      host.appendChild(el);
    };

    if (themeId === 'jungle') {
      add('atmo-jungle-beam', {});
      for (let i = 0; i < 10; i++) {
        const sz = 4 + (i % 4) * 2;
        add('atmo-jungle-mote', {
          left: `${8 + (i * 9) % 86}%`,
          width: `${sz}px`,
          height: `${sz}px`,
          animationDuration: `${14 + (i % 5) * 3}s`,
          animationDelay: `-${i * 1.9}s`
        });
      }
    } else if (themeId === 'ocean') {
      add('atmo-ocean-light', {});
      for (let i = 0; i < 10; i++) {
        const sz = 5 + (i % 4) * 3;
        add('atmo-ocean-bubble', {
          left: `${6 + (i * 9.5) % 88}%`,
          width: `${sz}px`,
          height: `${sz}px`,
          animationDuration: `${13 + (i % 5) * 2.5}s`,
          animationDelay: `-${i * 1.7}s`
        });
      }
    } else if (themeId === 'space') {
      add('atmo-space-nebula', {});
      for (let i = 0; i < 16; i++) {
        const sz = 1.5 + (i % 3);
        add('atmo-space-star', {
          left: `${(i * 17.3 + 5) % 94}%`,
          top: `${(i * 23.7 + 4) % 90}%`,
          width: `${sz}px`,
          height: `${sz}px`,
          animationDuration: `${2.8 + (i % 4) * 1.2}s`,
          animationDelay: `-${i * 0.6}s`
        });
      }
    } else if (themeId === 'autumn') {
      const colors = ['#f59e0b', '#ea580c', '#dc2626', '#d97706', '#b45309'];
      for (let i = 0; i < 9; i++) {
        add('atmo-autumn-leaf', {
          left: `${6 + (i * 10.5) % 88}%`,
          backgroundColor: colors[i % colors.length],
          animationDuration: `${12 + (i % 4) * 3}s`,
          animationDelay: `-${i * 1.8}s`
        });
      }
    } else if (themeId === 'winter') {
      for (let i = 0; i < 16; i++) {
        const sz = 3 + (i % 4) * 1.5;
        add('atmo-winter-flake', {
          left: `${(i * 13.7 + 2) % 96}%`,
          width: `${sz}px`,
          height: `${sz}px`,
          animationDuration: `${10 + (i % 5) * 2.4}s`,
          animationDelay: `-${i * 1.1}s`
        });
      }
    }
  }

  function applyThemeDom(themeId) {
    const id = VALID_IDS.has(themeId) ? themeId : 'midnight';
    document.documentElement.setAttribute('data-app-theme', id);
    document.documentElement.setAttribute('data-theme-animations', prefs.animations ? 'on' : 'off');
    if (id === 'winter' || id === 'zen' || id === 'midori' || id === 'muji' || id === 'moleskine' || id === 'swiss') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    // Clear manual inline accent overrides when using an immersive theme
    if (id !== 'midnight') {
      document.documentElement.style.removeProperty('--planner-accent');
      document.documentElement.style.removeProperty('--planner-accent-deep');
    }
    renderAtmosphere(id);
  }

  function syncPreviewBar() {
    const bar = document.getElementById('themePreviewBar');
    const lbl = document.getElementById('themePreviewLabel');
    if (!bar) return;
    if (previewingTheme) {
      const meta = THEMES.find(t => t.id === previewingTheme);
      if (lbl) lbl.textContent = `Previewing ${meta ? meta.name : previewingTheme} theme`;
      bar.classList.remove('hidden');
    } else {
      bar.classList.add('hidden');
    }
  }

  function renderStudio() {
    const grid = document.getElementById('appearanceStudioGrid');
    const animBtn = document.getElementById('toggleAnimationsBtn');
    const prevBtn = document.getElementById('revertPrevThemeBtn');
    if (animBtn) {
      animBtn.textContent = prefs.animations ? 'Animations: On' : 'Animations: Off';
      animBtn.setAttribute('aria-pressed', String(prefs.animations));
    }
    if (prevBtn) {
      const canRevert = prefs.previousTheme && prefs.previousTheme !== prefs.theme;
      prevBtn.classList.toggle('hidden', !canRevert);
      if (canRevert) {
        const pm = THEMES.find(t => t.id === prefs.previousTheme);
        prevBtn.textContent = `Back to ${pm ? pm.name : prefs.previousTheme}`;
      }
    }
    if (!grid) return;

    grid.innerHTML = THEMES.map(t => {
      const isApplied = prefs.theme === t.id && !previewingTheme;
      const isPreview = previewingTheme === t.id;
      const dots = t.swatches.map(c => `<span class="w-3 h-3 rounded-full border border-white/25" style="background:${c}"></span>`).join('');
      return `
        <div class="studio-theme-card rounded-2xl p-3 flex flex-col gap-2.5 ${isApplied || isPreview ? 'is-active' : ''}">
          <div class="studio-thumb" style="background:${t.thumbBg}">
            <div class="studio-thumb-pill" style="background:${t.thumbPill}"></div>
            <div class="studio-thumb-card" style="background:${t.thumbCard}"></div>
          </div>
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="text-sm font-bold text-white leading-tight">${t.name}</p>
              <p class="text-[10px] text-slate-400 mt-0.5 leading-snug">${t.vibe}</p>
            </div>
            ${isApplied ? '<span class="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shrink-0">Active</span>' : ''}
          </div>
          <div class="flex items-center justify-between gap-2 pt-0.5">
            <div class="flex items-center gap-1">${dots}</div>
            <div class="flex items-center gap-1.5">
              <button type="button" data-preview-theme="${t.id}" class="glass-btn px-2.5 py-1 rounded-lg text-[10px] font-semibold">Preview</button>
              <button type="button" data-apply-theme="${t.id}" class="accent-btn px-2.5 py-1 rounded-lg text-[10px] font-bold">${isApplied ? 'Applied' : 'Apply'}</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-preview-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.previewTheme;
        if (!VALID_IDS.has(id)) return;
        previewingTheme = id;
        applyThemeDom(id);
        syncPreviewBar();
        renderStudio();
      });
    });

    grid.querySelectorAll('[data-apply-theme]').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.applyTheme));
    });
  }

  function applyTheme(id) {
    if (!VALID_IDS.has(id)) return;
    if (prefs.theme !== id) prefs.previousTheme = prefs.theme;
    prefs.theme = id;
    previewingTheme = null;
    savePrefs();
    applyThemeDom(id);
    syncPreviewBar();
    renderStudio();
    if (window.AmbientSound) window.AmbientSound.onThemeChange(id);
    if (typeof window.showToast === 'function') {
      const meta = THEMES.find(t => t.id === id);
      window.showToast(`${meta ? meta.name : id} theme applied`);
    }
  }

  function cancelPreview() {
    previewingTheme = null;
    applyThemeDom(prefs.theme);
    syncPreviewBar();
    renderStudio();
  }

  function init() {
    loadPrefs();
    applyThemeDom(prefs.theme);
    renderStudio();

    document.getElementById('toggleAnimationsBtn')?.addEventListener('click', () => {
      prefs.animations = !prefs.animations;
      savePrefs();
      applyThemeDom(previewingTheme || prefs.theme);
      renderStudio();
    });

    document.getElementById('revertPrevThemeBtn')?.addEventListener('click', () => {
      if (prefs.previousTheme && VALID_IDS.has(prefs.previousTheme)) {
        applyTheme(prefs.previousTheme);
      }
    });

    document.getElementById('previewApplyBtn')?.addEventListener('click', () => {
      if (previewingTheme) applyTheme(previewingTheme);
    });

    document.getElementById('previewCancelBtn')?.addEventListener('click', cancelPreview);
  }

  window.AppearanceStudio = { init, renderStudio, applyTheme, cancelPreview, getTheme: () => prefs.theme, THEMES };

  // Apply saved theme immediately before first paint to avoid flicker
  loadPrefs();
  applyThemeDom(prefs.theme);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
