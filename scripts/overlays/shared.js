// 弹窗共享工具、滚动锁定、主题/语言/BasePath 状态管理

export const THEME_KEY = 'theme-preference';
export const root = document.documentElement;

export function uiIcon(name) {
  return document.querySelector(`template[data-ui-icon="${name}"]`)?.innerHTML || '';
}

export function computeBasePath() {
  try {
    if (typeof window !== 'undefined' && window.__ASTRO_BASE_URL__) {
      try {
        const injected = String(window.__ASTRO_BASE_URL__);
        try {
          const u = new URL(injected);
          if (typeof location !== 'undefined' && location.hostname && u.hostname && location.hostname !== u.hostname) {
            if (typeof window.__ASTRO_BASE_PATH__ === 'string' && window.__ASTRO_BASE_PATH__) {
              const p = String(window.__ASTRO_BASE_PATH__);
              return p.endsWith('/') ? p : `${p}/`;
            }
            const p = u.pathname || '/';
            return p.endsWith('/') ? p : `${p}/`;
          }
        } catch (e) {}
        return injected.endsWith('/') ? injected : `${injected}/`;
      } catch (e) {}
    }

    if (typeof window !== 'undefined' && typeof window.__ASTRO_BASE_PATH__ === 'string' && window.__ASTRO_BASE_PATH__) {
      const p = String(window.__ASTRO_BASE_PATH__);
      return p.endsWith('/') ? p : `${p}/`;
    }

    const envBase = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '';
    if (envBase) return envBase.endsWith('/') ? envBase : `${envBase}/`;

    if (typeof document !== 'undefined') {
      try {
        const baseEl = document.querySelector('base');
        if (baseEl && baseEl.getAttribute) {
          const href = baseEl.getAttribute('href') || '/';
          return href.endsWith('/') ? href : `${href}/`;
        }
      } catch (e) {}
    }
    return '/';
  } catch (_) {
    return '/';
  }
}

export const basePath = computeBasePath();

export function astroNavigate(target) {
  if (typeof window.__astroNavigate === 'function') {
    window.__astroNavigate(target);
  } else {
    window.location.assign(target);
  }
}

export function getRuntimeConfig() {
  try {
    if (typeof window !== 'undefined' && window.__SITE_PREFS) {
      return window.__SITE_PREFS;
    }
  } catch (_) {}
  return {};
}

export function resolveWithBase(path) {
  if (!path || typeof path !== 'string') return path;
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('/')) {
    const rawBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
    try {
      const parsedBase = new URL(rawBase);
      const origin = parsedBase.origin;
      const basePathname = parsedBase.pathname.replace(/\/$/, '') || '';
      if (basePathname && (path === basePathname || path.startsWith(basePathname + '/'))) {
        return origin + path;
      }
      if (!basePathname || basePathname === '') return origin + path;
      return origin + basePathname + path;
    } catch (e) {
      const base = rawBase;
      try {
        if (base && base !== '/' && (path === base || path.startsWith(base + '/'))) {
          return path;
        }
      } catch (err) {}
      if (!base || base === '/') return path;
      return `${base}${path}`;
    }
  }
  return path;
}

// 规范化目标路径，避免 base 路径片段重复拼接（例如多次出现的 subpath）
export function normalizeTarget(target, globalBase) {
  try {
    const normGlobal = (globalBase && globalBase !== '/') ? (globalBase.endsWith('/') ? globalBase : (globalBase + '/')) : '/';
    let basePathname = '/';
    try {
      const parsed = new URL(normGlobal, window.location.origin);
      basePathname = parsed.pathname || '/';
    } catch (e) {
      basePathname = normGlobal;
    }
    const baseParts = basePathname.split('/').filter(Boolean);

    let urlObj = null;
    try { urlObj = new URL(target, window.location.origin); } catch (e) { urlObj = null; }

    function removeBaseSequence(parts, seq) {
      if (!seq || seq.length === 0) return parts.slice();
      const res = [];
      for (let i = 0; i < parts.length;) {
        let match = true;
        for (let j = 0; j < seq.length; j++) {
          if (parts[i + j] !== seq[j]) { match = false; break; }
        }
        if (match) i += seq.length;
        else { res.push(parts[i]); i++; }
      }
      return res;
    }

    function buildPath(parts, prefixSeq) {
      const finalParts = prefixSeq && prefixSeq.length ? prefixSeq.concat(parts) : parts;
      return '/' + finalParts.join('/') + (finalParts.length ? '/' : '');
    }

    if (urlObj) {
      const parts = urlObj.pathname.split('/').filter(Boolean);
      const cleanedParts = removeBaseSequence(parts, baseParts);
      urlObj.pathname = buildPath(cleanedParts, baseParts);
      return urlObj.toString();
    } else if (typeof target === 'string' && target.startsWith('/')) {
      const parts = target.split('/').filter(Boolean);
      const cleanedParts = removeBaseSequence(parts, baseParts);
      return buildPath(cleanedParts, baseParts);
    }
  } catch (e) {}
  return target;
}

export function isCurrentPathZh() {
  try {
    if (document.documentElement?.dataset?.lang === 'zh') return true;
    if (document.documentElement?.dataset?.lang === 'en') return false;
    if (document.documentElement?.lang?.startsWith('zh')) return true;
  } catch (e) {}
  return false;
}

export function createI18n(isZhPage) {
  return {
    search: {
      title: isZhPage ? '搜索' : 'Search',
      closeLabel: isZhPage ? '关闭搜索' : 'Close search',
      placeholder: isZhPage ? '搜索此网站...' : 'Search this site...',
      hint: isZhPage ? '输入关键词并按回车在本站内搜索。按 Esc 关闭。' : 'Enter a keyword and press Enter to search this site. Press Esc to close.',
      browseTags: isZhPage ? '浏览标签' : 'Browse tags',
    },
    preferences: {
      title: isZhPage ? '偏好设置' : 'Preferences',
      closeLabel: isZhPage ? '关闭偏好设置' : 'Close preferences',
      theme: {
        title: isZhPage ? '主题' : 'Theme',
        light: isZhPage ? '亮色' : 'Light',
        dark: isZhPage ? '暗色' : 'Dark',
        ariaLabel: isZhPage ? '主题选择器' : 'Theme selector',
        ariaGroupLabel: isZhPage ? '主题' : 'Theme',
      },
      language: {
        title: isZhPage ? '语言' : 'Language',
        ariaLabel: isZhPage ? '语言选择器' : 'Language selector',
        ariaGroupLabel: isZhPage ? '语言' : 'Language',
      },
    },
    subscribe: {
      title: isZhPage ? '订阅' : 'Subscribe',
      closeLabel: isZhPage ? '关闭订阅' : 'Close subscribe',
      desc: isZhPage ? '订阅以获取新文章和作品集更新。绝无垃圾邮件。' : 'Get updates for new posts and portfolio additions. No spam.',
      note: isZhPage
        ? '订阅将在新标签页打开 Buttondown（我的邮件服务提供商），以便您直接确认请求。如果您不确定是否成功，请发邮件至 <a href="mailto:elkoutopia@gmail.com">elkoutopia@gmail.com</a>，我会帮您检查。'
        : 'Subscribing opens Buttondown (my email provider) in a new tab so you can confirm the request directly. If you are unsure whether it worked, just drop a note to <a href="mailto:elkoutopia@gmail.com">elkoutopia@gmail.com</a> and I will check it for you.',
      privacy: isZhPage ? '我尊重您的隐私。随时可以取消订阅。' : 'I respect your privacy. Unsubscribe anytime.',
      button: isZhPage ? '订阅' : 'Subscribe',
      manageUnsub: isZhPage ? '管理 / 取消订阅' : 'Manage / Unsubscribe',
    },
  };
}

let scrollbarCompensated = false;
let originalBodyPadding = '';
let prevActiveElement = null;
let inertedNodes = [];
let activeTrapHandler = null;

function getFocusableInModal(container) {
  if (!container) return [];
  const selectors = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll(selectors)).filter((el) => {
    if (!(el instanceof HTMLElement)) return false;
    if (el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
}

export function activateModalTrap(overlayEl) {
  deactivateModalTrap();
  if (!overlayEl || typeof document === 'undefined') return;
  document.querySelectorAll('body > header, body > main, body > footer').forEach((node) => {
    if (node instanceof HTMLElement && !node.hasAttribute('inert')) {
      node.inert = true;
      inertedNodes.push(node);
    }
  });
  activeTrapHandler = (ev) => {
    if (ev.key !== 'Tab') return;
    const focusables = getFocusableInModal(overlayEl);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (ev.shiftKey) {
      if (document.activeElement === first || !overlayEl.contains(document.activeElement)) {
        ev.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !overlayEl.contains(document.activeElement)) {
      ev.preventDefault();
      first.focus();
    }
  };
  document.addEventListener('keydown', activeTrapHandler);
}

export function deactivateModalTrap() {
  if (activeTrapHandler) {
    document.removeEventListener('keydown', activeTrapHandler);
    activeTrapHandler = null;
  }
  while (inertedNodes.length) {
    const node = inertedNodes.pop();
    try { node.inert = false; } catch (_) {}
  }
}

export function savePrevActiveElement() {
  prevActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
}

export function restorePrevActiveElement() {
  if (prevActiveElement) {
    try { prevActiveElement.focus(); } catch (_) {}
  }
}

export function lockBodyScroll() {
  if (!scrollbarCompensated) {
    originalBodyPadding = document.body.style.paddingRight || '';
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = scrollbarWidth + 'px';
    }
    scrollbarCompensated = true;
  }
  document.body.style.overflow = 'hidden';
}

export function unlockBodyScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = originalBodyPadding;
  scrollbarCompensated = false;
  originalBodyPadding = '';
}

export function resetBodyScrollState() {
  deactivateModalTrap();
  try { document.body.style.overflow = ''; } catch (e) {}
  try { document.body.style.paddingRight = ''; } catch (e) {}
  scrollbarCompensated = false;
  originalBodyPadding = '';
}

export function syncLangBadge() {
  try {
    const isZh = isCurrentPathZh();
    const txt = isZh ? '中' : 'EN';
    document.querySelectorAll('.lang-badge').forEach((badge) => {
      badge.textContent = txt;
    });
    try {
      document.querySelectorAll('[data-prefs-toggle]').forEach((btn) => {
        if (!btn.classList) return;
        btn.classList.remove('lang-en', 'lang-zh');
        btn.classList.add(isZh ? 'lang-zh' : 'lang-en');
      });
    } catch (e) {}
  } catch (e) {}
}

export function ensureSharedOverlayStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('pref-overlay-shared-keyframes')) return;
  const style = document.createElement('style');
  style.id = 'pref-overlay-shared-keyframes';
  style.textContent = `
@keyframes dialogSlideUp { from { opacity: 0; transform: translateY(30px) scale(0.95); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes dialogSlideDown { from { opacity: 1; transform: translateY(0) scale(1); } to { opacity: 0; transform: translateY(20px) scale(0.98); } }
`;
  document.head.appendChild(style);
}

export function readStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    if (value === 'light' || value === 'dark') return value;
  } catch (_) {}
  return null;
}

export function applyTheme(theme, { persist = true, animate = true, x, y, onApplied } = {}) {
  const prev = root.dataset.theme;
  const doApply = () => {
    root.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    }
    try {
      if (typeof window.__syncUrlState === 'function') window.__syncUrlState();
    } catch (_) {}
    try {
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    } catch (_) {}
    if (typeof onApplied === 'function') {
      try { onApplied(); } catch (_) {}
    }
  };

  if (animate && prev && prev !== theme && typeof window.__runCircularRipple === 'function') {
    window.__runCircularRipple(doApply, { x, y });
    return;
  }
  doApply();
}

export function syncThemeButtons(theme) {
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    button.setAttribute('data-theme-current', theme);
    const title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    button.setAttribute('title', title);
  });
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}
