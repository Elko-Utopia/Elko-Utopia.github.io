import {
  activateModalTrap,
  deactivateModalTrap,
  getRuntimeConfig,
  lockBodyScroll,
  restorePrevActiveElement,
  savePrevActiveElement,
  uiIcon,
  unlockBodyScroll,
} from './shared.js';

let subscribeOverlay = null;
let toastContainer = null;
let eventsBound = false;

const subscribeUnsubscribeUrl = (() => {
  let raw = null;
  try {
    if (typeof document !== 'undefined' && document.documentElement?.dataset?.subscribeUser) {
      raw = document.documentElement.dataset.subscribeUser;
    }
  } catch (_) {
    raw = null;
  }
  const runtimeConfig = getRuntimeConfig();
  if (!raw && runtimeConfig.subscribeUser) {
    raw = runtimeConfig.subscribeUser;
  }
  if (typeof raw === 'string' && raw.trim().length > 0) {
    const user = raw.trim();
    return {
      manage: `https://buttondown.email/${user}`,
      manageWithEmail: (email) => {
        const base = `https://buttondown.email/${user}`;
        if (!email) return `${base}?unsubscribe=1`;
        return `${base}?email=${encodeURIComponent(email)}&unsubscribe=1`;
      },
    };
  }
  return null;
})();

function ensureToastContainer() {
  if (toastContainer) return toastContainer;
  if (typeof document === 'undefined') return null;
  toastContainer = document.createElement('div');
  toastContainer.className = 'pref-toast-container';
  document.body.appendChild(toastContainer);
  return toastContainer;
}

function showSubscribeToast(message, type = 'success') {
  const container = ensureToastContainer();
  if (!container) return () => {};

  const toast = document.createElement('div');
  toast.className = `pref-toast pref-toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });
  const lifetime = 8000;

  let removed = false;
  const remove = () => {
    if (removed) return;
    removed = true;
    toast.classList.remove('is-visible');
    setTimeout(() => {
      try { container.removeChild(toast); } catch (_) {}
    }, 280);
  };

  const timer = setTimeout(remove, lifetime);
  return () => {
    clearTimeout(timer);
    remove();
  };
}

function bindSubscribeEventsOnce() {
  if (eventsBound || typeof document === 'undefined') return;
  eventsBound = true;

  document.addEventListener('subscribe:success', (event) => {
    closeSubscribeOverlay();
    const email = event && event.detail && event.detail.email;
    const msg = email ? `Subscribed as ${email}. Please check your inbox.` : 'Subscribed successfully. Please check your inbox.';
    showSubscribeToast(msg, 'success');
  });

  document.addEventListener('subscribe:error', (event) => {
    const detail = (event && event.detail) || {};
    const message = detail.error || 'Subscription failed. Please try again later.';
    showSubscribeToast(message, 'error');
  });

  document.addEventListener('subscribe:external', (event) => {
    const detail = (event && event.detail) || {};
    const url = detail.url;
    const msg = url
      ? 'Please finish subscribing on Buttondown. If nothing opened, allow popups and try again.'
      : 'Please finish subscribing on Buttondown in the newly opened tab.';
    showSubscribeToast(msg, 'info');
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.matches('[data-subscribe-unsub]')) return;
    event.preventDefault();
    if (!subscribeUnsubscribeUrl) {
      showSubscribeToast('Unable to locate unsubscribe endpoint. Please use the unsubscribe link at the bottom of any newsletter email.', 'error');
      return;
    }

    closeSubscribeOverlay();
    const targetUrl = subscribeUnsubscribeUrl.manageWithEmail
      ? subscribeUnsubscribeUrl.manageWithEmail('')
      : subscribeUnsubscribeUrl.manage;
    window.open(targetUrl, '_blank', 'noopener');
    showSubscribeToast('Opened the Buttondown unsubscribe page in a new tab. If your browser blocks it, allow popups for this site.', 'info');
  });
}

function ensureSubscribeOverlay(i18n) {
  bindSubscribeEventsOnce();
  if (subscribeOverlay) return;
  const existingSub = typeof document !== 'undefined' ? document.querySelector('.pref-subscribe-overlay:not(.pref-prefs-overlay)') : null;
  if (existingSub) {
    subscribeOverlay = existingSub;
    return;
  }

  subscribeOverlay = document.createElement('div');
  subscribeOverlay.className = 'pref-subscribe-overlay';
  subscribeOverlay.innerHTML = `
    <style>
      .pref-subscribe-overlay .pref-subscribe-dialog {
        width: min(720px, calc(100% - 48px));
        background: var(--pref-dialog-bg);
        color: rgb(var(--black));
        border-radius: 12px;
        box-shadow: var(--pref-dialog-shadow);
        overflow: hidden;
        opacity: 0;
        transform: translateY(30px) scale(0.95);
        transition: opacity 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        will-change: transform, opacity;
      }
      .pref-subscribe-overlay.is-open .pref-subscribe-dialog {
        animation: dialogSlideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .pref-subscribe-overlay.is-closing .pref-subscribe-dialog {
        animation: dialogSlideDown 0.25s ease forwards;
      }
    </style>
    <div class="pref-subscribe-dialog" role="dialog" aria-modal="true" aria-labelledby="pref-subscribe-title">
      <div class="pref-subscribe-header">
        <h2 class="pref-subscribe-title" id="pref-subscribe-title">${i18n.subscribe.title}</h2>
        <button type="button" class="pref-subscribe-close" aria-label="${i18n.subscribe.closeLabel}">${uiIcon('close')}</button>
      </div>
      <hr class="pref-divider" />
      <div class="pref-subscribe-body">
        <p class="pref-subscribe-desc">${i18n.subscribe.desc}</p>
        <p class="pref-subscribe-desc pref-subscribe-desc-note">
          ${i18n.subscribe.note}
        </p>
        <div class="subscribe-form pref-subscribe-form">
          <div class="pref-subscribe-note">${i18n.subscribe.privacy}</div>
          <div class="sf-message" aria-live="polite" style="display:none"></div>
        </div>
        <div class="pref-subscribe-actions">
          <button type="button" class="pref-subscribe-cta" data-subscribe-open>${i18n.subscribe.button}</button>
          ${subscribeUnsubscribeUrl ? `<button type="button" class="pref-subscribe-unsub" data-subscribe-unsub>${i18n.subscribe.manageUnsub}</button>` : ''}
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(subscribeOverlay);

  const closeBtn = subscribeOverlay.querySelector('.pref-subscribe-close');
  closeBtn.addEventListener('click', closeSubscribeOverlay);

  subscribeOverlay.addEventListener('click', (event) => {
    if (event.target === subscribeOverlay) closeSubscribeOverlay();
  });

  try {
    const headerEl = document.querySelector && document.querySelector('header');
    const dialog = subscribeOverlay.querySelector('.pref-subscribe-dialog');
    if (headerEl && dialog && window.innerWidth <= 820) {
      const hdrRect = headerEl.getBoundingClientRect();
      dialog.style.marginTop = Math.max(8, Math.round(hdrRect.height)) + 'px';
    }
  } catch (e) {}

  if (typeof window.attachSubscribeForms === 'function') {
    window.attachSubscribeForms(subscribeOverlay);
  }
}

export function openSubscribeOverlay(i18n) {
  ensureSubscribeOverlay(i18n);
  if (subscribeOverlay.classList.contains('is-open')) return;
  savePrevActiveElement();
  lockBodyScroll();

  subscribeOverlay.classList.remove('is-closing');
  subscribeOverlay.classList.add('is-open');
  document.body.dataset.prefSubscribeLock = 'true';
  activateModalTrap(subscribeOverlay);

  requestAnimationFrame(() => {
    try {
      const dlg = subscribeOverlay.querySelector('.pref-subscribe-dialog');
      if (dlg) {
        dlg.style.opacity = '1';
        dlg.style.transform = 'translateY(0) scale(1)';
        dlg.style.display = 'flex';
        dlg.style.background = getComputedStyle(document.documentElement).getPropertyValue('--pref-dialog-bg') || '#fff';
        dlg.style.zIndex = '2147483647';
      }
      (subscribeOverlay.querySelector('.pref-subscribe-input') || subscribeOverlay.querySelector('[data-subscribe-open]') || subscribeOverlay.querySelector('.pref-subscribe-close'))?.focus();
    } catch (e) {}
  });
}

export function closeSubscribeOverlay() {
  if (!subscribeOverlay) return;
  subscribeOverlay.classList.add('is-closing');
  deactivateModalTrap();
  setTimeout(() => {
    if (!subscribeOverlay) return;
    subscribeOverlay.classList.remove('is-open', 'is-closing');
    try { subscribeOverlay.style.display = ''; } catch (e) {}
    try { subscribeOverlay.style.background = ''; } catch (e) {}
    try { subscribeOverlay.style.webkitBackdropFilter = ''; } catch (e) {}
    try { subscribeOverlay.style.backdropFilter = ''; } catch (e) {}
    try { subscribeOverlay.style.zIndex = ''; } catch (e) {}
    unlockBodyScroll();
    delete document.body.dataset.prefSubscribeLock;
    restorePrevActiveElement();
  }, 350);
}

export function resetSubscribeOverlayOnSwap() {
  subscribeOverlay = null;
  toastContainer = null;
  try { delete document.body.dataset.prefSubscribeLock; } catch (e) {}
}

export function refreshSubscribeOverlayForLang(i18n) {
  if (!subscribeOverlay) return;
  try {
    const t = subscribeOverlay.querySelector('#pref-subscribe-title');
    if (t) t.textContent = i18n.subscribe.title;
    const c = subscribeOverlay.querySelector('.pref-subscribe-close');
    if (c) c.setAttribute('aria-label', i18n.subscribe.closeLabel);
    const descs = subscribeOverlay.querySelectorAll('.pref-subscribe-desc');
    if (descs[0]) descs[0].textContent = i18n.subscribe.desc;
    if (descs[1]) descs[1].innerHTML = i18n.subscribe.note;
    const priv = subscribeOverlay.querySelector('.pref-subscribe-note');
    if (priv) priv.textContent = i18n.subscribe.privacy;
    const cta = subscribeOverlay.querySelector('[data-subscribe-open]');
    if (cta) cta.textContent = i18n.subscribe.button;
    const unsub = subscribeOverlay.querySelector('[data-subscribe-unsub]');
    if (unsub) unsub.textContent = i18n.subscribe.manageUnsub;
  } catch (e) {}
}
