// site-brand-procedural.js
// Dedicated procedural 60-120fps HiDPI Canvas renderer entry for SiteLogo and SiteTitle.

import { mountProceduralLogo } from './brand/procedural-logo.js';
import { mountProceduralTitle } from './brand/procedural-title.js';

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (typeof window.__SITE_BRAND_PROC_TEARDOWN__ === 'function') {
    try { window.__SITE_BRAND_PROC_TEARDOWN__(); } catch {}
  }

  const cleanups = [];

  function teardown() {
    while (cleanups.length) {
      const fn = cleanups.pop();
      try { fn(); } catch {}
    }
  }

  function initAll() {
    teardown();
    document.querySelectorAll('[data-site-logo]').forEach((el) => {
      cleanups.push(mountProceduralLogo(el));
    });
    document.querySelectorAll('[data-site-title][data-title-procedural="true"]').forEach((el) => {
      cleanups.push(mountProceduralTitle(el));
    });
  }

  const onPageLoad = () => initAll();
  const onBeforeSwap = () => teardown();
  document.addEventListener('astro:page-load', onPageLoad);
  document.addEventListener('astro:before-swap', onBeforeSwap);

  window.__SITE_BRAND_PROC_TEARDOWN__ = () => {
    teardown();
    document.removeEventListener('astro:page-load', onPageLoad);
    document.removeEventListener('astro:before-swap', onBeforeSwap);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll, { once: true });
  } else {
    initAll();
  }
}
