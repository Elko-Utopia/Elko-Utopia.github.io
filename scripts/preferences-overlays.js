/*
  preferences-overlays.js — 偏好设置 / 搜索 / 订阅弹窗协调入口
  仅在用户首次点击按钮时由 preferences.js 按需动态加载。
*/

import {
  activateModalTrap,
  applyTheme,
  createI18n,
  deactivateModalTrap,
  ensureSharedOverlayStyles,
  isCurrentPathZh,
  lockBodyScroll,
  resetBodyScrollState,
  restorePrevActiveElement,
  root,
  savePrevActiveElement,
  syncLangBadge,
  syncThemeButtons,
  uiIcon,
  unlockBodyScroll,
} from './overlays/shared.js';
import {
  closeSearchOverlay,
  openSearchOverlay as openSearchImpl,
  refreshSearchOverlayForLang,
  resetSearchOverlayOnSwap,
} from './overlays/search-overlay.js';
import {
  closeSubscribeOverlay,
  openSubscribeOverlay as openSubscribeImpl,
  refreshSubscribeOverlayForLang,
  resetSubscribeOverlayOnSwap,
} from './overlays/subscribe-overlay.js';

let isZhPage = isCurrentPathZh();
let i18n = createI18n(isZhPage);
let prefsOverlay = null;
let prefsKeydownHandler = null;

ensureSharedOverlayStyles();

function setThemeSwitchState() {
  if (!prefsOverlay) return;
  const seg = prefsOverlay.querySelector('.pref-seg-theme');
  if (!seg) return;
  const cur = root.dataset.theme === 'dark' ? 'dark' : 'light';
  seg.dataset.activeIndex = cur === 'dark' ? '1' : '0';
  seg.querySelectorAll('[data-theme-option]').forEach((btn) => {
    const active = btn.getAttribute('data-theme-option') === cur;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });
}

function setLangSwitchState() {
  if (!prefsOverlay) return;
  const seg = prefsOverlay.querySelector('.pref-seg-lang');
  if (!seg) return;
  const current = isCurrentPathZh() ? 'zh' : 'en';
  seg.dataset.activeIndex = current === 'zh' ? '1' : '0';
  seg.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === current;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });
}

function ensurePrefsOverlay() {
  if (prefsOverlay) return;
  const existingPrefs = typeof document !== 'undefined' ? document.querySelector('.pref-prefs-overlay') : null;
  if (existingPrefs) {
    prefsOverlay = existingPrefs;
    return;
  }
  prefsOverlay = document.createElement('div');
  prefsOverlay.className = 'pref-prefs-overlay';
  prefsOverlay.innerHTML = `
    <style>
      .pref-prefs-overlay { position: fixed; inset: 0; display:none; align-items:center; justify-content:center; overscroll-behavior: contain; z-index:2147483647; background: var(--pref-overlay-bg-transparent); transition: background-color 0.25s ease; will-change: opacity; }
      .pref-prefs-overlay.is-open { display:flex; background: var(--pref-overlay-bg); }
      .pref-prefs-overlay.is-closing { background: var(--pref-overlay-bg-transparent); }
      .pref-prefs-overlay .pref-dialog { width: min(460px, calc(100% - 32px)); background: var(--pref-dialog-bg); color: rgb(var(--black)); border: 1px solid var(--border-hairline, rgba(0,0,0,0.1)); border-radius: var(--radius-lg, 14px); box-shadow: var(--pref-dialog-shadow); overflow: hidden; font-family: var(--font-body, "Inter", "Noto Sans SC", sans-serif); opacity: 0; transform: translateY(30px) scale(0.95); transition: opacity 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1); will-change: transform, opacity; }
      .pref-prefs-overlay.is-open .pref-dialog { animation: dialogSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      .pref-prefs-overlay.is-closing .pref-dialog { animation: dialogSlideDown 0.25s ease forwards; }
      html[data-theme="dark"] .pref-prefs-overlay .pref-dialog { background: var(--surface); color: rgb(var(--black)); }
      .pref-prefs-overlay .pref-header { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 20px; border-bottom: 1px solid var(--border-hairline, rgba(0,0,0,0.08)); }
      .pref-prefs-overlay .pref-title { margin:0; font-family: var(--font-body, "Inter", "Noto Sans SC", sans-serif); font-size:1.05rem; font-weight:600; letter-spacing:0; line-height:1.3; color: rgb(var(--black)); }
      .pref-prefs-overlay .pref-close { background:transparent;border:0;font-size:1.25rem;line-height:1;cursor:pointer;padding:6px;border-radius:var(--radius-sm, 6px); color: rgb(var(--black)); display:inline-flex; align-items:center; justify-content:center; }
      .pref-prefs-overlay .pref-close:hover { background: rgba(0,0,0,0.05); }
      html[data-theme="dark"] .pref-prefs-overlay .pref-close { color: rgb(var(--gray-dark)); }
      html[data-theme="dark"] .pref-prefs-overlay .pref-close:hover { background: rgba(255,255,255,0.06); }
      .pref-prefs-overlay .pref-body { padding:16px 20px 20px; }
      .pref-prefs-overlay .pref-grid { display:grid; grid-template-columns: 1fr; gap:10px; }
      .pref-prefs-overlay .pref-card { background: var(--surface-soft); border: 1px solid var(--border-hairline); padding:12px 14px; border-radius:var(--radius-md, 10px); display:flex; flex-direction:column; gap:8px; }
      .pref-prefs-overlay .pref-card .card-top { display:flex; justify-content:space-between; gap:16px; align-items:center; width:100%; }
      @media (max-width: 400px) { .pref-prefs-overlay .pref-card .card-top { flex-direction:column; align-items:flex-start; gap:10px; } }
      .pref-prefs-overlay .pref-card .card-title { font-family: var(--font-body, "Inter", "Noto Sans SC", sans-serif); font-weight:600; font-size:0.95rem; line-height:1.3; white-space:nowrap; flex-shrink:0; color: rgb(var(--black)); }
      .pref-prefs-overlay .pref-card .card-desc { font-size:0.84rem; color: rgba(var(--gray-dark), 0.85); }
      .pref-prefs-overlay .pref-actions { margin-left:auto; display:flex; gap:8px; align-items:center; flex-shrink:0; }
      @media (max-width: 400px) { .pref-prefs-overlay .pref-actions { margin-left:0; } }
      .pref-prefs-overlay .pref-btn { display:inline-flex; align-items:center; gap:8px; padding:8px 12px; border-radius:var(--radius-sm, 6px); border:1px solid var(--border-hairline, rgba(0,0,0,0.08)); background:transparent; cursor:pointer; font-weight:600; }
      .pref-prefs-overlay .pref-btn:hover { background: rgba(0,0,0,0.04); }
      html[data-theme="dark"] .pref-prefs-overlay .pref-btn:hover { background: rgba(255,255,255,0.04); }
      .pref-prefs-overlay .segmented { position: relative; display:grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: 204px; background: var(--surface); border:1px solid var(--border-hairline, rgba(var(--gray),0.14)); border-radius:999px; padding:4px; gap:0; box-sizing:border-box; }
      .pref-prefs-overlay .segmented::before { content: ''; position: absolute; top: 4px; left: 4px; width: calc(50% - 4px); height: calc(100% - 8px); background: var(--accent-solid, var(--accent)); border-radius: 999px; box-shadow: 0 3px 10px rgba(0,0,0,0.14); transform: translate3d(0, 0, 0); transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; z-index: 0; pointer-events: none; }
      .pref-prefs-overlay .segmented[data-active-index="1"]::before { transform: translate3d(100%, 0, 0); }
      .pref-prefs-overlay .segmented.is-instant::before { transition: none; }
      .pref-prefs-overlay .segmented .seg-btn { position: relative; z-index: 1; appearance:none; border:0; background:transparent; width:100%; padding:7px 8px; border-radius:999px; cursor:pointer; font-family: var(--font-body, "Inter", "Noto Sans SC", sans-serif); font-size:0.88rem; font-weight:600; white-space:nowrap; color: rgb(var(--gray-dark)); display:inline-flex; align-items:center; justify-content:center; gap:6px; transition: color 200ms ease; }
      .pref-prefs-overlay .segmented .seg-btn.is-active { background: transparent; color: #fff; box-shadow: none; }
      .pref-prefs-overlay .segmented .seg-btn:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
      .pref-prefs-overlay .pref-card small { opacity:0.9; }
    </style>

    <div class="pref-dialog" role="dialog" aria-modal="true" aria-labelledby="pref-prefs-title">
      <div class="pref-header">
        <h2 class="pref-title" id="pref-prefs-title">${i18n.preferences.title}</h2>
        <div>
          <button type="button" class="pref-close" aria-label="${i18n.preferences.closeLabel}">${uiIcon('close')}</button>
        </div>
      </div>
      <div class="pref-body">
        <div class="pref-grid">
          <div class="pref-card" data-pref-card="theme" role="group" aria-label="${i18n.preferences.theme.ariaGroupLabel}">
            <div class="card-top">
              <div style="flex:1">
                <div class="card-title">${i18n.preferences.theme.title}</div>
              </div>
              <div class="pref-actions">
                <div class="segmented pref-seg-theme" role="tablist" aria-label="${i18n.preferences.theme.ariaLabel}">
                  <button type="button" class="seg-btn" data-theme-option="light" aria-pressed="false" title="${i18n.preferences.theme.light}">${uiIcon('sun')} <span class="seg-label" style="margin-left:6px">${i18n.preferences.theme.light}</span></button>
                  <button type="button" class="seg-btn" data-theme-option="dark" aria-pressed="false" title="${i18n.preferences.theme.dark}">${uiIcon('moon')} <span class="seg-label" style="margin-left:6px">${i18n.preferences.theme.dark}</span></button>
                </div>
              </div>
            </div>
          </div>

          <div class="pref-card" data-pref-card="language" role="group" aria-label="${i18n.preferences.language.ariaGroupLabel}">
            <div class="card-top">
              <div style="flex:1">
                <div class="card-title">${i18n.preferences.language.title}</div>
              </div>
              <div class="pref-actions">
                <div class="segmented pref-seg-lang" role="tablist" aria-label="${i18n.preferences.language.ariaLabel}">
                  <button type="button" class="seg-btn" data-lang="en" aria-pressed="false" title="English">EN</button>
                  <button type="button" class="seg-btn" data-lang="zh" aria-pressed="false" title="中文">中文</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(prefsOverlay);
  const closeBtn = prefsOverlay.querySelector('.pref-close');
  closeBtn.addEventListener('click', closePrefsOverlay);
  prefsOverlay.addEventListener('click', (ev) => { if (ev.target === prefsOverlay) closePrefsOverlay(); });

  prefsKeydownHandler = (ev) => {
    if (ev.key === 'Escape' || ev.key === 'Esc') {
      if (prefsOverlay && prefsOverlay.classList.contains('is-open')) {
        ev.preventDefault();
        closePrefsOverlay();
      }
    }
  };
  document.addEventListener('keydown', prefsKeydownHandler);

  prefsOverlay.querySelectorAll('.pref-seg-theme [data-theme-option]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      const v = ev.currentTarget && ev.currentTarget.getAttribute('data-theme-option');
      if (!v) return;
      const rect = ev.currentTarget.getBoundingClientRect();
      const cx = (ev.clientX || (rect.left + rect.width / 2));
      const cy = (ev.clientY || (rect.top + rect.height / 2));
      applyTheme(v, {
        x: cx,
        y: cy,
        onApplied: () => {
          syncThemeButtons(v);
          try { setThemeSwitchState(); } catch (e) {}
        },
      });
    });
  });

  prefsOverlay.querySelectorAll('.pref-seg-lang [data-lang]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      const v = ev.currentTarget && ev.currentTarget.getAttribute('data-lang');
      if (v !== 'en' && v !== 'zh') return;
      const rect = ev.currentTarget.getBoundingClientRect();
      const cx = (ev.clientX || (rect.left + rect.width / 2));
      const cy = (ev.clientY || (rect.top + rect.height / 2));
      if (typeof window.__applySiteLang === 'function') {
        window.__applySiteLang(v, { persist: true, x: cx, y: cy });
      } else {
        root.dataset.lang = v;
        root.lang = v;
        try { localStorage.setItem('lang-preference', v); } catch (_) {}
        try { window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: v } })); } catch (_) {}
      }
    });
  });

  const segs = prefsOverlay.querySelectorAll('.segmented');
  segs.forEach((s) => s.classList.add('is-instant'));
  setThemeSwitchState();
  setLangSwitchState();
  requestAnimationFrame(() => segs.forEach((s) => s.classList.remove('is-instant')));
}

function openPrefsOverlay() {
  ensurePrefsOverlay();
  if (prefsOverlay.classList.contains('is-open')) return;
  savePrevActiveElement();
  lockBodyScroll();

  const segs = prefsOverlay.querySelectorAll('.segmented');
  segs.forEach((s) => s.classList.add('is-instant'));
  setThemeSwitchState();
  setLangSwitchState();

  prefsOverlay.classList.remove('is-closing');
  prefsOverlay.classList.add('is-open');
  activateModalTrap(prefsOverlay);
  requestAnimationFrame(() => {
    segs.forEach((s) => s.classList.remove('is-instant'));
    try { (prefsOverlay.querySelector('.seg-btn.is-active') || prefsOverlay.querySelector('.pref-close'))?.focus(); } catch (e) {}
  });
  document.body.dataset.prefSearchLock = 'true';
}

function closePrefsOverlay() {
  if (!prefsOverlay) return;
  prefsOverlay.classList.add('is-closing');
  deactivateModalTrap();
  setTimeout(() => {
    try {
      if (prefsOverlay._resizeHandler) {
        window.removeEventListener('resize', prefsOverlay._resizeHandler);
        delete prefsOverlay._resizeHandler;
      }
    } catch (e) {}
    try { prefsOverlay.classList.remove('is-open', 'is-closing'); } catch (e) {}
    try { unlockBodyScroll(); } catch (e) {}
    try { delete document.body.dataset.prefSearchLock; } catch (e) {}
    try { if (prefsKeydownHandler) document.removeEventListener('keydown', prefsKeydownHandler); } catch (e) {}
    try { if (prefsOverlay.parentNode) prefsOverlay.parentNode.removeChild(prefsOverlay); } catch (e) {}
    prefsOverlay = null;
    restorePrevActiveElement();
    try { window.setTimeout(() => window.dispatchEvent(new Event('resize')), 80); } catch (e) {}
  }, 300);
}

function openSearchOverlay() {
  openSearchImpl(i18n, isZhPage);
}

function openSubscribeOverlay() {
  openSubscribeImpl(i18n);
}

function resetOverlaysOnSwap() {
  isZhPage = isCurrentPathZh();
  i18n = createI18n(isZhPage);
  ensureSharedOverlayStyles();
  resetSearchOverlayOnSwap();
  resetSubscribeOverlayOnSwap();
  prefsOverlay = null;
  resetBodyScrollState();
}

function refreshOverlaysForLang() {
  isZhPage = isCurrentPathZh();
  i18n = createI18n(isZhPage);
  try { syncLangBadge(); } catch (e) {}

  if (prefsOverlay) {
    try {
      const titleEl = prefsOverlay.querySelector('#pref-prefs-title');
      if (titleEl) titleEl.textContent = i18n.preferences.title;
      const closeBtn = prefsOverlay.querySelector('.pref-close');
      if (closeBtn) closeBtn.setAttribute('aria-label', i18n.preferences.closeLabel);

      const themeCard = prefsOverlay.querySelector('[data-pref-card="theme"]');
      if (themeCard) {
        themeCard.setAttribute('aria-label', i18n.preferences.theme.ariaGroupLabel);
        const ct = themeCard.querySelector('.card-title');
        if (ct) ct.textContent = i18n.preferences.theme.title;
        const seg = themeCard.querySelector('.pref-seg-theme');
        if (seg) seg.setAttribute('aria-label', i18n.preferences.theme.ariaLabel);
        const lightBtn = themeCard.querySelector('[data-theme-option="light"]');
        if (lightBtn) {
          lightBtn.setAttribute('title', i18n.preferences.theme.light);
          const lbl = lightBtn.querySelector('.seg-label');
          if (lbl) lbl.textContent = i18n.preferences.theme.light;
        }
        const darkBtn = themeCard.querySelector('[data-theme-option="dark"]');
        if (darkBtn) {
          darkBtn.setAttribute('title', i18n.preferences.theme.dark);
          const lbl = darkBtn.querySelector('.seg-label');
          if (lbl) lbl.textContent = i18n.preferences.theme.dark;
        }
      }

      const langCard = prefsOverlay.querySelector('[data-pref-card="language"]');
      if (langCard) {
        langCard.setAttribute('aria-label', i18n.preferences.language.ariaGroupLabel);
        const ct = langCard.querySelector('.card-title');
        if (ct) ct.textContent = i18n.preferences.language.title;
        const seg = langCard.querySelector('.pref-seg-lang');
        if (seg) seg.setAttribute('aria-label', i18n.preferences.language.ariaLabel);
      }

      setThemeSwitchState();
      setLangSwitchState();
    } catch (e) {}
  }

  refreshSearchOverlayForLang(i18n, isZhPage);
  refreshSubscribeOverlayForLang(i18n);
}

export {
  openSearchOverlay,
  closeSearchOverlay,
  openPrefsOverlay,
  closePrefsOverlay,
  openSubscribeOverlay,
  closeSubscribeOverlay,
  resetOverlaysOnSwap,
  refreshOverlaysForLang,
};
