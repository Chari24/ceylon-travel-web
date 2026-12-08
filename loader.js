(function () {
  'use strict';

  const STORAGE_KEY = 'ceylon_loader_enabled_v1';

  function isLoaderEnabled() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === null ? true : val === 'true';
    } catch (_) {
      return true;
    }
  }

  function setLoaderEnabled(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
    } catch (_) {}
  }

  function injectLoaderStyles() {
    if (document.getElementById('ceylonLoaderStyles')) return;
    const style = document.createElement('style');
    style.id = 'ceylonLoaderStyles';
    style.textContent = `
      body.is-loading-locked {
        overflow: hidden !important;
      }

      .ceylon-loader {
        position: fixed;
        inset: 0;
        z-index: 9000;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 28px;
        background:
          radial-gradient(circle at 22% 24%, rgba(243, 148, 25, 0.22) 0%, transparent 45%),
          radial-gradient(circle at 80% 78%, rgba(247, 217, 198, 0.26) 0%, transparent 50%),
          linear-gradient(155deg, #211619 0%, #3a262b 48%, #593b39 100%);
        color: #fdf0e7;
        overflow: hidden;
        transition:
          transform 0.95s cubic-bezier(0.76, 0, 0.24, 1),
          opacity 0.65s ease;
        will-change: transform, opacity;
      }

      .ceylon-loader.is-leaving {
        transform: translateY(-102%);
        opacity: 0.96;
        pointer-events: none;
      }

      .ceylon-loader-aura {
        position: absolute;
        width: min(72vw, 560px);
        height: min(72vw, 560px);
        border-radius: 50%;
        background: radial-gradient(circle, rgba(247, 217, 198, 0.14) 0%, rgba(243, 148, 25, 0.06) 45%, transparent 72%);
        filter: blur(22px);
        animation: loaderAuraPulse 4s ease-in-out infinite alternate;
        pointer-events: none;
      }

      @keyframes loaderAuraPulse {
        0% { transform: scale(0.92); opacity: 0.7; }
        100% { transform: scale(1.08); opacity: 1; }
      }

      .ceylon-loader-center {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        max-width: 440px;
        width: 100%;
      }

      .ceylon-compass {
        position: relative;
        width: 128px;
        height: 128px;
        margin-bottom: 26px;
      }

      .ceylon-compass svg {
        width: 100%;
        height: 100%;
        overflow: visible;
      }

      .compass-ring-outer {
        transform-origin: 64px 64px;
        animation: compassSpinCW 16s linear infinite;
      }

      .compass-ring-inner {
        transform-origin: 64px 64px;
        animation: compassSpinCCW 11s linear infinite;
      }

      .compass-sun {
        transform-origin: 64px 64px;
        animation: sunBreath 2.6s ease-in-out infinite alternate;
      }

      @keyframes compassSpinCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      @keyframes compassSpinCCW {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }

      @keyframes sunBreath {
        0% { transform: scale(0.94); opacity: 0.85; }
        100% { transform: scale(1.05); opacity: 1; }
      }

      .ceylon-loader-kicker {
        font-family: 'Urbanist', sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.28em;
        text-transform: uppercase;
        color: #f7d9c6;
        opacity: 0.82;
        margin-bottom: 10px;
      }

      .ceylon-loader-title {
        font-family: 'Gilda Display', Georgia, serif;
        font-weight: 400;
        font-size: clamp(32px, 5vw, 48px);
        letter-spacing: 0.04em;
        line-height: 1.05;
        margin-bottom: 12px;
        background: linear-gradient(180deg, #ffffff 0%, #f7d9c6 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .ceylon-loader-phrase {
        font-family: 'Urbanist', sans-serif;
        font-size: 14px;
        font-weight: 400;
        color: rgba(253, 240, 231, 0.78);
        min-height: 22px;
        margin-bottom: 28px;
        transition: opacity 0.3s ease, transform 0.3s ease;
      }

      .ceylon-loader-phrase.is-swapping {
        opacity: 0;
        transform: translateY(4px);
      }

      .ceylon-progress-row {
        width: min(290px, 80vw);
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .ceylon-progress-track {
        flex: 1;
        height: 2px;
        background: rgba(255, 255, 255, 0.16);
        border-radius: 99px;
        overflow: hidden;
      }

      .ceylon-progress-fill {
        width: 0%;
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, #f39419 0%, #f7d9c6 100%);
        box-shadow: 0 0 12px rgba(243, 148, 25, 0.65);
        transition: width 0.12s linear;
      }

      .ceylon-progress-pct {
        font-family: 'Urbanist', sans-serif;
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: #f7d9c6;
        min-width: 38px;
        text-align: right;
      }

      .ceylon-loader-skip {
        position: absolute;
        right: clamp(20px, 5vw, 48px);
        bottom: clamp(20px, 5vh, 42px);
        z-index: 3;
        padding: 8px 18px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #fdf0e7;
        font-family: 'Urbanist', sans-serif;
        font-size: 12.5px;
        font-weight: 600;
        letter-spacing: 0.04em;
        transition: background-color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
      }

      .ceylon-loader-skip:hover {
        background: rgba(243, 148, 25, 0.28);
        border-color: rgba(243, 148, 25, 0.75);
        transform: translateY(-1px);
      }

      .loader-menu-group {
        margin-top: 6px;
        padding-top: 6px;
        border-top: 1px solid rgba(29, 26, 28, 0.08);
        display: grid;
        gap: 2px;
      }

      .loader-menu-pill {
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        background: rgba(243, 148, 25, 0.16);
        color: #b76704;
      }

      .loader-menu-pill.is-off {
        background: rgba(29, 26, 28, 0.08);
        color: #8a7f83;
      }
    `;
    document.head.appendChild(style);
  }

  const PHRASES = [
    'Awakening misty highland valleys…',
    'Tracing sunlit southern shores…',
    'Preparing your Sri Lankan sanctuary…'
  ];

  let activeOverlay = null;
  let rafId = null;
  let phraseTimer = null;
  let safetyTimer = null;

  function cleanupLoader(overlay) {
    if (rafId) cancelAnimationFrame(rafId);
    if (phraseTimer) clearInterval(phraseTimer);
    if (safetyTimer) clearTimeout(safetyTimer);
    rafId = null;
    phraseTimer = null;
    safetyTimer = null;

    if (!overlay || overlay.dataset.closed === '1') return;
    overlay.dataset.closed = '1';

    const pctEl = overlay.querySelector('.ceylon-progress-pct');
    const fillEl = overlay.querySelector('.ceylon-progress-fill');
    const arcEl = overlay.querySelector('#compassProgressArc');
    if (pctEl) pctEl.textContent = '100%';
    if (fillEl) fillEl.style.width = '100%';
    if (arcEl) arcEl.style.strokeDashoffset = '0';

    setTimeout(() => {
      overlay.classList.add('is-leaving');
      document.body.classList.remove('is-loading-locked');
      setTimeout(() => {
        if (overlay.parentNode) overlay.remove();
        if (activeOverlay === overlay) activeOverlay = null;
      }, 980);
    }, 170);
  }

  function startLoader(forcePlay) {
    if (!forcePlay && !isLoaderEnabled()) return;
    if (activeOverlay) return;

    injectLoaderStyles();

    const overlay = document.createElement('div');
    overlay.className = 'ceylon-loader';
    overlay.id = 'ceylonLoader';
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.setAttribute('aria-label', 'Loading Ceylon Travel');

    const circumference = 2 * Math.PI * 52;

    overlay.innerHTML = `
      <div class="ceylon-loader-aura" aria-hidden="true"></div>
      <div class="ceylon-loader-center">
        <div class="ceylon-compass" aria-hidden="true">
          <svg viewBox="0 0 128 128" fill="none">
            <g class="compass-ring-outer">
              <circle cx="64" cy="64" r="59" stroke="rgba(247,217,198,0.28)" stroke-width="1" stroke-dasharray="3 6" />
              <path d="M64 1v6M64 121v6M1 64h6M121 64h6" stroke="#f7d9c6" stroke-width="1.4" stroke-linecap="round" />
            </g>
            <circle cx="64" cy="64" r="52" stroke="rgba(255,255,255,0.12)" stroke-width="2" />
            <circle id="compassProgressArc" cx="64" cy="64" r="52"
              stroke="url(#loaderGoldGrad)" stroke-width="2.2" stroke-linecap="round"
              stroke-dasharray="${circumference.toFixed(2)}"
              stroke-dashoffset="${circumference.toFixed(2)}"
              transform="rotate(-90 64 64)" />
            <g class="compass-ring-inner">
              <circle cx="64" cy="64" r="40" stroke="rgba(247,217,198,0.34)" stroke-width="1" stroke-dasharray="1.5 5" />
            </g>
            <g class="compass-sun">
              <circle cx="64" cy="64" r="14" fill="url(#loaderSunGrad)" />
              <path d="M36 74c9-6 18-9 28-9s19 3 28 9" stroke="#f7d9c6" stroke-width="1.5" stroke-linecap="round" opacity="0.9" />
              <path d="M44 82c7-3.5 13-5 20-5s13 1.5 20 5" stroke="rgba(247,217,198,0.6)" stroke-width="1.2" stroke-linecap="round" />
            </g>
            <defs>
              <linearGradient id="loaderGoldGrad" x1="0" y1="0" x2="128" y2="128" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#f39419" />
                <stop offset="100%" stop-color="#f7d9c6" />
              </linearGradient>
              <radialGradient id="loaderSunGrad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(64 64) rotate(90) scale(16)">
                <stop offset="0%" stop-color="#fff4e6" />
                <stop offset="55%" stop-color="#f7c325" />
                <stop offset="100%" stop-color="#f39419" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div class="ceylon-loader-kicker">Welcome to the Island</div>
        <div class="ceylon-loader-title">CEYLON TRAVEL</div>
        <div class="ceylon-loader-phrase" id="ceylonLoaderPhrase">${PHRASES[0]}</div>

        <div class="ceylon-progress-row">
          <div class="ceylon-progress-track">
            <div class="ceylon-progress-fill"></div>
          </div>
          <div class="ceylon-progress-pct">0%</div>
        </div>
      </div>

      <button type="button" class="ceylon-loader-skip clickable" id="ceylonLoaderSkip">Skip Intro</button>
    `;

    document.body.classList.add('is-loading-locked');
    document.body.appendChild(overlay);
    activeOverlay = overlay;

    const pctEl = overlay.querySelector('.ceylon-progress-pct');
    const fillEl = overlay.querySelector('.ceylon-progress-fill');
    const arcEl = overlay.querySelector('#compassProgressArc');
    const phraseEl = overlay.querySelector('#ceylonLoaderPhrase');
    const skipBtn = overlay.querySelector('#ceylonLoaderSkip');

    skipBtn.addEventListener('click', () => cleanupLoader(overlay));

    let phraseIdx = 0;
    phraseTimer = setInterval(() => {
      phraseIdx = (phraseIdx + 1) % PHRASES.length;
      phraseEl.classList.add('is-swapping');
      setTimeout(() => {
        phraseEl.textContent = PHRASES[phraseIdx];
        phraseEl.classList.remove('is-swapping');
      }, 240);
    }, 850);

    const startTime = performance.now();
    const minDuration = 1450;
    let pageLoaded = forcePlay || document.readyState === 'complete';

    if (!pageLoaded) {
      window.addEventListener('load', () => {
        pageLoaded = true;
      }, { once: true });
    }

    function tick(now) {
      if (overlay.dataset.closed === '1') return;
      const elapsed = now - startTime;
      const baseRatio = Math.min(1, elapsed / minDuration);
      const eased = 1 - Math.pow(1 - baseRatio, 2.4);
      const targetPct = pageLoaded ? Math.round(eased * 100) : Math.min(92, Math.round(eased * 92));

      pctEl.textContent = `${targetPct}%`;
      fillEl.style.width = `${targetPct}%`;
      arcEl.style.strokeDashoffset = (circumference * (1 - targetPct / 100)).toFixed(2);

      if (pageLoaded && elapsed >= minDuration) {
        cleanupLoader(overlay);
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    // Fallback cap so slow external resources never block the page
    safetyTimer = setTimeout(() => {
      pageLoaded = true;
      cleanupLoader(overlay);
    }, 3200);
  }

  function wireMenuControls() {
    const popover = document.getElementById('navMenuPopover');
    if (!popover || popover.querySelector('.loader-menu-group')) return;

    const group = document.createElement('div');
    group.className = 'loader-menu-group';

    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'nav-menu-item clickable';
    replayBtn.innerHTML = '<span>Replay Intro Loader</span><span>&#8635;</span>';
    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popover.classList.remove('is-open');
      startLoader(true);
    });

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'nav-menu-item clickable';

    function syncToggleLabel() {
      const enabled = isLoaderEnabled();
      toggleBtn.innerHTML = `
        <span>Page Loader</span>
        <span class="loader-menu-pill ${enabled ? '' : 'is-off'}">${enabled ? 'On' : 'Off'}</span>
      `;
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLoaderEnabled(!isLoaderEnabled());
      syncToggleLabel();
    });

    syncToggleLabel();
    group.appendChild(replayBtn);
    group.appendChild(toggleBtn);
    popover.appendChild(group);
  }

  window.CeylonLoader = {
    replay: () => startLoader(true),
    isEnabled: isLoaderEnabled,
    setEnabled: setLoaderEnabled
  };

  // Start immediately on body parse before page paints
  startLoader(false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireMenuControls);
  } else {
    wireMenuControls();
  }
})();
