/* =====================================================================
   PERSONAL PLANNER 2027 — OPTIONAL AMBIENT SOUNDSCAPE ENGINE (v16)
   100% Offline • Pure Web Audio API • Zero External Audio Files
   Never autoplays; always user-initiated with play/pause, volume & mute.
   ===================================================================== */

(function () {
  let ctx = null;
  let masterGain = null;
  let activeNodes = [];
  let isPlaying = false;
  let isMuted = false;
  let volume = 0.25;
  let currentSoundTheme = 'jungle';

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : volume;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function stopNodes() {
    activeNodes.forEach(node => {
      try { if (typeof node.stop === 'function') node.stop(); } catch (_) {}
      try { node.disconnect(); } catch (_) {}
    });
    activeNodes = [];
  }

  function createNoiseBuffer(audioCtx, type) {
    const bufferSize = audioCtx.sampleRate * 3;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'brown') {
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.0;
      } else {
        data[i] = (lastOut + 0.08 * white) / 1.08;
        lastOut = data[i];
        data[i] *= 1.8;
      }
    }
    return buffer;
  }

  function buildSoundscape(themeId) {
    const audioCtx = ensureContext();
    if (!audioCtx || !masterGain) return;
    stopNodes();

    const mode = themeId || (window.AppearanceStudio ? window.AppearanceStudio.getTheme() : 'jungle');
    currentSoundTheme = mode;

    if (mode === 'space' || mode === 'zen') {
      // Soft harmonic drone
      const freqs = mode === 'space' ? [65.41, 98.0, 130.81] : [174.61, 261.63];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        gain.gain.value = idx === 0 ? 0.14 : 0.06;
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        activeNodes.push(osc, gain);
      });
    } else {
      // Filtered natural noise (rain/breeze/waves/winter air)
      const src = audioCtx.createBufferSource();
      src.buffer = createNoiseBuffer(audioCtx, mode === 'ocean' ? 'brown' : 'pink');
      src.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = mode === 'jungle' ? 950 : mode === 'ocean' ? 420 : mode === 'autumn' ? 680 : 520;

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = mode === 'ocean' ? 0.12 : mode === 'winter' ? 0.09 : 0.18;
      lfoGain.gain.value = mode === 'ocean' ? 240 : 140;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const g = audioCtx.createGain();
      g.gain.value = 0.55;

      src.connect(filter);
      filter.connect(g);
      g.connect(masterGain);

      src.start();
      lfo.start();
      activeNodes.push(src, filter, lfo, lfoGain, g);
    }
  }

  function syncUI() {
    const playBtn = document.getElementById('soundPlayBtn');
    const muteBtn = document.getElementById('soundMuteBtn');
    const label = document.getElementById('soundStatusLabel');
    const slider = document.getElementById('soundVolumeSlider');
    if (playBtn) {
      playBtn.textContent = isPlaying ? 'Pause' : 'Play ambience';
      playBtn.setAttribute('aria-pressed', String(isPlaying));
    }
    if (muteBtn) {
      muteBtn.textContent = isMuted ? 'Unmute' : 'Mute';
      muteBtn.setAttribute('aria-pressed', String(isMuted));
    }
    if (label) {
      const names = { jungle: 'Rainforest breeze', ocean: 'Ocean waves', space: 'Cosmic hum', autumn: 'Forest wind', winter: 'Winter air', midori: 'Quiet room', zen: 'Calm harmonic', midnight: 'Soft rain' };
      const t = window.AppearanceStudio ? window.AppearanceStudio.getTheme() : currentSoundTheme;
      label.textContent = isPlaying ? `Playing: ${names[t] || 'Ambience'}` : `Optional soundscape: ${names[t] || 'Ambience'}`;
    }
    if (slider) {
      slider.value = String(Math.round(volume * 100));
    }
  }

  function togglePlay() {
    if (isPlaying) {
      stopNodes();
      isPlaying = false;
    } else {
      buildSoundscape();
      isPlaying = true;
    }
    syncUI();
  }

  function toggleMute() {
    isMuted = !isMuted;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : volume, ctx.currentTime, 0.08);
    }
    syncUI();
  }

  function setVolume(pct) {
    volume = Math.max(0, Math.min(1, Number(pct) / 100));
    if (masterGain && ctx && !isMuted) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
    }
    syncUI();
  }

  function onThemeChange(themeId) {
    currentSoundTheme = themeId;
    if (isPlaying) buildSoundscape(themeId);
    syncUI();
  }

  function init() {
    document.getElementById('soundPlayBtn')?.addEventListener('click', togglePlay);
    document.getElementById('soundMuteBtn')?.addEventListener('click', toggleMute);
    document.getElementById('soundVolumeSlider')?.addEventListener('input', e => setVolume(e.target.value));
    syncUI();
  }

  window.AmbientSound = { init, togglePlay, toggleMute, setVolume, onThemeChange, syncUI, isPlaying: () => isPlaying };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
