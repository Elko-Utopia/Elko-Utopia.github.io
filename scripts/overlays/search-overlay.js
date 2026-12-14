import {
  activateModalTrap,
  astroNavigate,
  basePath,
  deactivateModalTrap,
  escapeHtml,
  isCurrentPathZh,
  lockBodyScroll,
  resolveWithBase,
  restorePrevActiveElement,
  savePrevActiveElement,
  uiIcon,
  unlockBodyScroll,
} from './shared.js';

let searchOverlay = null;
let searchInput = null;
let searchIndex = null;
let keydownBound = false;

function onGlobalKeydown(event) {
  if (event.key === 'Escape' && searchOverlay?.classList.contains('is-open')) {
    event.preventDefault();
    closeSearchOverlay();
  }
}

async function onSearchSubmit(event) {
  event.preventDefault();
  if (!searchInput) return;
  const query = searchInput.value.trim();
  if (!query) {
    closeSearchOverlay();
    return;
  }

  try {
    const base = basePath.endsWith('/') ? basePath : basePath + '/';
    const curLang = isCurrentPathZh() ? 'zh' : 'en';
    const rel = 'search';
    let target;
    try {
      let urlBase = base;
      try {
        if (!/^[a-zA-Z][a-zA-Z0-9+\-.]*:/.test(String(urlBase))) {
          if (typeof location !== 'undefined' && location.origin) {
            urlBase = location.origin.replace(/\/$/, '') + (String(urlBase).startsWith('/') ? '' : '/') + String(urlBase);
          }
        }
      } catch (_) {}
      target = new URL(rel, urlBase).toString();
    } catch (e) {
      target = (base.endsWith('/') ? base : base + '/') + rel;
      try { target = target.replace(/([^:]\/)\/+/g, '$1/'); } catch (err) {}
    }
    target += `?q=${encodeURIComponent(query)}`;
    try { target = target.replace(/([^:]\/)\/+/g, '$1/'); } catch (e) {}

    const normalizedPath = location.pathname.replace(/\/$/, '');
    const normalizedTargetPath = new URL(target, location.origin).pathname.replace(/\/$/, '');
    if (normalizedPath === normalizedTargetPath) {
      window.location.assign(target);
      return;
    }

    astroNavigate(target);
  } catch (e) {
    console.error('Redirect to search page failed, falling back to inline search', e);
    try {
      const resultsContainer = searchOverlay.querySelector('.pref-search-results');
      resultsContainer.innerHTML = '<div class="pref-search-loading">Searching…</div>';
      if (!searchIndex) {
        const res = await fetch(resolveWithBase('/search-index.json'));
        if (!res.ok) throw new Error('Failed to load index');
        const raw = await res.json();
        searchIndex = Array.isArray(raw) ? raw : (Array.isArray(raw?.items) ? raw.items : []);
      }
      const q = query.toLowerCase();
      const curLang = isCurrentPathZh() ? 'zh' : 'en';
      const matched = searchIndex.filter((item) => {
        const fields = item.en || item.zh ? [item.en, item.zh] : [item];
        return fields.some((loc) => loc && (
          (loc.title && String(loc.title).toLowerCase().includes(q)) ||
          (loc.description && String(loc.description).toLowerCase().includes(q)) ||
          (loc.excerpt && String(loc.excerpt).toLowerCase().includes(q))
        ));
      }).slice(0, 20);
      if (!matched.length) {
        resultsContainer.innerHTML = `<div class="pref-search-noresults">No results found for "${escapeHtml(query)}".</div>`;
      } else {
        resultsContainer.innerHTML = matched.map((it) => {
          const loc = (curLang === 'zh' ? it.zh : it.en) || it;
          const title = escapeHtml(loc.title || 'Untitled');
          const desc = escapeHtml(loc.description || loc.excerpt || '');
          const url = it.url || '#';
          return `\n          <a class="pref-search-item" href="${url}">\n            <div class="pref-search-item-title">${title}</div>\n            <div class="pref-search-item-desc">${desc}</div>\n          </a>`;
        }).join('\n');
      }
    } catch (err) {
      console.error('Fallback inline search also failed', err);
      closeSearchOverlay();
    }
  }
}

function ensureSearchOverlay(i18n, isZhPage) {
  if (searchOverlay) return;
  const existingSearch = typeof document !== 'undefined' ? document.querySelector('.pref-search-overlay:not(.pref-prefs-overlay)') : null;
  if (existingSearch) {
    searchOverlay = existingSearch;
    return;
  }

  searchOverlay = document.createElement('div');
  searchOverlay.className = 'pref-search-overlay';
  searchOverlay.innerHTML = `
    <style>
      .pref-search-overlay .pref-search-dialog {
        width: min(720px, calc(100% - 48px));
        background: var(--pref-dialog-bg);
        color: rgb(var(--black));
        border-radius: 12px;
        box-shadow: var(--pref-dialog-shadow);
        overflow: hidden;
        opacity: 0;
        transform: translateY(30px) scale(0.95);
        transition: opacity 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .pref-search-overlay.is-open .pref-search-dialog {
        animation: dialogSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .pref-search-overlay.is-closing .pref-search-dialog {
        animation: dialogSlideDown 0.25s ease forwards;
      }
    </style>
    <div class="pref-search-dialog" role="dialog" aria-modal="true" aria-labelledby="pref-search-title">
      <div class="pref-search-header">
        <h2 class="pref-search-title" id="pref-search-title">${i18n.search.title}</h2>
        <button type="button" class="pref-search-close" aria-label="${i18n.search.closeLabel}">${uiIcon('close')}</button>
      </div>
      <hr class="pref-divider" />
      <form class="pref-search-form">
        <input type="search" class="pref-search-input" name="q" placeholder="${i18n.search.placeholder}" autocomplete="off" />
      </form>
      <p class="pref-search-hint">${i18n.search.hint}</p>
      <div style="margin:0.6rem 0 0.8rem; text-align:center">
        <button type="button" class="pref-browse-tags" aria-label="${i18n.search.browseTags}">
          <span class="sr-only">${i18n.search.browseTags}</span>
          ${uiIcon('tag')}
          <span style="font-weight:600">${i18n.search.browseTags}</span>
        </button>
      </div>
      <div class="pref-search-results" aria-live="polite"></div>
    </div>
  `;

  document.body.appendChild(searchOverlay);

  const closeBtn = searchOverlay.querySelector('.pref-search-close');
  const form = searchOverlay.querySelector('.pref-search-form');
  searchInput = searchOverlay.querySelector('.pref-search-input');

  try {
    if (form && searchInput) {
      searchInput.style.paddingRight = '44px';
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'pref-search-input-clear';
      clearBtn.setAttribute('aria-label', isZhPage ? '清除搜索' : 'Clear search');
      clearBtn.innerHTML = uiIcon('close');
      clearBtn.style.display = 'none';

      clearBtn.addEventListener('click', (ev) => {
        ev.preventDefault();
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
          clearBtn.style.display = 'none';
          try { searchInput.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
        }
      });

      searchInput.addEventListener('input', () => {
        if (!searchInput) return;
        clearBtn.style.display = (searchInput.value && searchInput.value.length) ? 'inline-flex' : 'none';
      });

      if (searchInput.value && searchInput.value.length) clearBtn.style.display = 'inline-flex';
      form.appendChild(clearBtn);
    }
  } catch (e) {
    console.warn('failed to create custom clear button', e);
  }

  closeBtn.addEventListener('click', closeSearchOverlay);
  searchOverlay.addEventListener('click', (event) => {
    if (event.target === searchOverlay) closeSearchOverlay();
  });
  form.addEventListener('submit', onSearchSubmit);
  try {
    const browseBtn = searchOverlay.querySelector('.pref-browse-tags');
    if (browseBtn) {
      browseBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const rel = 'search';
        let target;
        try {
          target = resolveWithBase('/' + rel) || ('/' + rel);
        } catch (err) {
          target = '/' + rel;
        }
        closeSearchOverlay();
        astroNavigate(target);
      });
    }
  } catch (e) {}

  if (!keydownBound) {
    document.addEventListener('keydown', onGlobalKeydown);
    keydownBound = true;
  }
}

export function openSearchOverlay(i18n, isZhPage) {
  ensureSearchOverlay(i18n, isZhPage);
  if (searchOverlay.classList.contains('is-open')) return;

  savePrevActiveElement();
  lockBodyScroll();

  searchOverlay.classList.remove('is-closing');
  searchOverlay.classList.add('is-open');
  document.body.dataset.prefSearchLock = 'true';
  activateModalTrap(searchOverlay);

  requestAnimationFrame(() => {
    try {
      const dlg = searchOverlay.querySelector('.pref-search-dialog');
      if (dlg) {
        dlg.style.opacity = '1';
        dlg.style.transform = 'translateY(0) scale(1)';
        dlg.style.display = 'flex';
        dlg.style.background = getComputedStyle(document.documentElement).getPropertyValue('--pref-dialog-bg') || '#fff';
        dlg.style.zIndex = '2147483647';
      }
    } catch (e) {}
    try { searchInput?.focus(); } catch (e) {}
    try { searchInput?.select(); } catch (e) {}
  });
}

export function closeSearchOverlay() {
  if (!searchOverlay) return;
  searchOverlay.classList.add('is-closing');
  deactivateModalTrap();
  setTimeout(() => {
    searchOverlay?.classList.remove('is-open', 'is-closing');
    unlockBodyScroll();
    delete document.body.dataset.prefSearchLock;
    restorePrevActiveElement();
  }, 300);
}

export function resetSearchOverlayOnSwap() {
  searchOverlay = null;
  searchInput = null;
  try { delete document.body.dataset.prefSearchLock; } catch (e) {}
}

export function refreshSearchOverlayForLang(i18n, isZhPage) {
  if (!searchOverlay) return;
  try {
    const t = searchOverlay.querySelector('#pref-search-title');
    if (t) t.textContent = i18n.search.title;
    const c = searchOverlay.querySelector('.pref-search-close');
    if (c) c.setAttribute('aria-label', i18n.search.closeLabel);
    const inp = searchOverlay.querySelector('.pref-search-input');
    if (inp) inp.setAttribute('placeholder', i18n.search.placeholder);
    const hint = searchOverlay.querySelector('.pref-search-hint');
    if (hint) hint.textContent = i18n.search.hint;
    const browse = searchOverlay.querySelector('.pref-browse-tags');
    if (browse) {
      browse.setAttribute('aria-label', i18n.search.browseTags);
      const sr = browse.querySelector('.sr-only');
      if (sr) sr.textContent = i18n.search.browseTags;
      const spans = browse.querySelectorAll('span');
      if (spans.length > 1) spans[spans.length - 1].textContent = i18n.search.browseTags;
    }
    const clr = searchOverlay.querySelector('.pref-search-input-clear');
    if (clr) clr.setAttribute('aria-label', isZhPage ? '清除搜索' : 'Clear search');
  } catch (e) {}
}
