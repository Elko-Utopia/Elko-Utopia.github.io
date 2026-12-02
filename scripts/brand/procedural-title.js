import { createInkAnimator, isReducedMotion } from './ink-animator.js';

function extractGlyphContours(alphaGrid, w, h, threshold = 128) {
  const TABLE = [
    [],
    [[3, 2]],
    [[2, 1]],
    [[3, 1]],
    [[1, 0]],
    [[3, 0], [1, 2]],
    [[2, 0]],
    [[3, 0]],
    [[0, 3]],
    [[0, 2]],
    [[0, 1], [2, 3]],
    [[0, 1]],
    [[1, 3]],
    [[1, 2]],
    [[2, 3]],
    [],
  ];

  function interp(v0, v1) {
    const d = v1 - v0;
    if (Math.abs(d) < 1e-4) return 0.5;
    return Math.max(0.05, Math.min(0.95, (threshold - v0) / d));
  }

  function edgePoint(edge, x, y, tl, tr, br, bl) {
    if (edge === 0) return [x + interp(tl, tr), y];
    if (edge === 1) return [x + 1, y + interp(tr, br)];
    if (edge === 2) return [x + interp(bl, br), y + 1];
    return [x, y + interp(tl, bl)];
  }

  const keyOf = (pt) => `${Math.round(pt[0] * 16)},${Math.round(pt[1] * 16)}`;
  const adj = new Map();

  for (let y = 0; y < h - 1; y++) {
    const row0 = y * w;
    const row1 = row0 + w;
    for (let x = 0; x < w - 1; x++) {
      const tl = alphaGrid[row0 + x];
      const tr = alphaGrid[row0 + x + 1];
      const br = alphaGrid[row1 + x + 1];
      const bl = alphaGrid[row1 + x];
      const code =
        (tl >= threshold ? 8 : 0) |
        (tr >= threshold ? 4 : 0) |
        (br >= threshold ? 2 : 0) |
        (bl >= threshold ? 1 : 0);
      const pairs = TABLE[code];
      if (!pairs.length) continue;

      for (let p = 0; p < pairs.length; p++) {
        const p0 = edgePoint(pairs[p][0], x, y, tl, tr, br, bl);
        const p1 = edgePoint(pairs[p][1], x, y, tl, tr, br, bl);
        const k0 = keyOf(p0);
        const k1 = keyOf(p1);
        if (k0 === k1) continue;
        let list = adj.get(k0);
        if (!list) {
          list = [];
          adj.set(k0, list);
        }
        list.push({ p0, p1, k1, used: false });
      }
    }
  }

  const loops = [];
  for (const [, edges] of adj) {
    for (let eIdx = 0; eIdx < edges.length; eIdx++) {
      const startEdge = edges[eIdx];
      if (startEdge.used) continue;
      startEdge.used = true;
      const pts = [startEdge.p0, startEdge.p1];
      let curKey = startEdge.k1;
      let guard = 0;
      while (guard++ < 12000) {
        const nextList = adj.get(curKey);
        if (!nextList) break;
        let picked = null;
        for (let k = 0; k < nextList.length; k++) {
          if (!nextList[k].used) {
            picked = nextList[k];
            break;
          }
        }
        if (!picked) break;
        picked.used = true;
        pts.push(picked.p1);
        curKey = picked.k1;
      }
      if (pts.length >= 10) loops.push(pts);
    }
  }

  const contours = [];
  for (const raw of loops) {
    const smooth = [];
    const n = raw.length;
    for (let i = 0; i < n; i++) {
      const a = raw[i];
      const b = raw[(i + 1) % n];
      smooth.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
      smooth.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }

    let bestIdx = 0;
    let bestScore = Infinity;
    for (let i = 0; i < smooth.length; i++) {
      const sc = smooth[i][0] * 0.35 + smooth[i][1];
      if (sc < bestScore) {
        bestScore = sc;
        bestIdx = i;
      }
    }
    const ordered = smooth.slice(bestIdx).concat(smooth.slice(0, bestIdx));

    const m = ordered.length;
    const cum = new Float32Array(m + 1);
    let sumX = 0;
    let minX = Infinity;
    let maxX = -Infinity;
    let total = 0;
    for (let i = 0; i < m; i++) {
      const ox = ordered[i][0];
      sumX += ox;
      if (ox < minX) minX = ox;
      if (ox > maxX) maxX = ox;
      const nx = ordered[(i + 1) % m];
      total += Math.hypot(nx[0] - ox, nx[1] - ordered[i][1]);
      cum[i + 1] = total;
    }
    if (total < 26) continue;

    const samples = Math.max(24, Math.min(240, Math.round(total * 0.55)));
    const xs = new Float32Array(samples);
    const ys = new Float32Array(samples);
    let cur = 0;
    for (let i = 0; i < samples; i++) {
      const targetS = (i / samples) * total;
      while (cur < m - 1 && cum[cur + 1] < targetS) cur++;
      const seg = cum[cur + 1] - cum[cur] || 1;
      const frac = Math.max(0, Math.min(1, (targetS - cum[cur]) / seg));
      const a = ordered[cur];
      const b = ordered[(cur + 1) % m];
      xs[i] = a[0] + (b[0] - a[0]) * frac;
      ys[i] = a[1] + (b[1] - a[1]) * frac;
    }

    contours.push({
      xs,
      ys,
      count: samples,
      totalLen: total,
      centerX: sumX / m,
      minX,
      maxX,
    });
  }

  return contours;
}

function sampleLoop(loop, s) {
  const wrapped = ((s % loop.totalLen) + loop.totalLen) % loop.totalLen;
  const f = (wrapped / loop.totalLen) * loop.count;
  const i0 = Math.floor(f) % loop.count;
  const i1 = (i0 + 1) % loop.count;
  const frac = f - Math.floor(f);
  return [
    loop.xs[i0] + (loop.xs[i1] - loop.xs[i0]) * frac,
    loop.ys[i0] + (loop.ys[i1] - loop.ys[i0]) * frac,
  ];
}

export function mountProceduralTitle(root) {
  const canvas = root.querySelector('[data-site-title-canvas]');
  const fallback = root.querySelector('[data-site-title-fallback]');
  const readActiveLabel = () => {
    const isZh = document.documentElement.dataset.lang === 'zh';
    return (
      (isZh ? root.dataset.titleLabelZh : root.dataset.titleLabelEn) ||
      root.dataset.titleLabel ||
      ''
    ).trim();
  };
  let label = readActiveLabel();
  if (!canvas || !label || isReducedMotion()) return () => {};

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};

  let destroyed = false;
  let visible = true;
  let rafId = 0;
  const ink = createInkAnimator(360);
  let cachedRect = null;

  let w = 640;
  let h = 130;
  let dpr = 1;
  let contours = [];

  const pointer = {
    near: false,
    targetX: -9999,
    targetY: -9999,
    x: -9999,
    y: -9999,
    alpha: 0,
  };

  const glyphMaskCanvas = document.createElement('canvas');
  const glyphMaskCtx = glyphMaskCanvas.getContext('2d', { alpha: true });
  const bodyCanvas = document.createElement('canvas');
  const bodyCtx = bodyCanvas.getContext('2d', { alpha: true });
  const flowCanvas = document.createElement('canvas');
  const flowCtx = flowCanvas.getContext('2d', { alpha: true });

  function drawRestingSolid(now = performance.now()) {
    if (!ctx || !bodyCtx || !w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    bodyCtx.globalCompositeOperation = 'source-over';
    bodyCtx.clearRect(0, 0, w, h);
    bodyCtx.fillStyle = ink.css(now);
    bodyCtx.fillRect(0, 0, w, h);
    bodyCtx.globalCompositeOperation = 'destination-in';
    bodyCtx.drawImage(glyphMaskCanvas, 0, 0);
    bodyCtx.globalCompositeOperation = 'source-over';

    ctx.drawImage(bodyCanvas, 0, 0);
  }

  function buildGeometry() {
    if (destroyed) return;
    const cs = getComputedStyle(fallback || root);
    const fontFamily = cs.fontFamily || 'sans-serif';
    const fontWeight = cs.fontWeight || '900';
    const fontStyle = cs.fontStyle || 'normal';
    const canonicalSize = 112;
    const fontStr = `${fontStyle} ${fontWeight} ${canonicalSize}px ${fontFamily}`;

    const probe = document.createElement('canvas');
    const pctx = probe.getContext('2d');
    if (!pctx) return;
    pctx.font = fontStr;
    const m = pctx.measureText(label);
    const left = Math.ceil(Math.max(0, m.actualBoundingBoxLeft || 0)) + 16;
    const right = Math.ceil(m.actualBoundingBoxRight || m.width) + 20;
    const ascent = Math.ceil(m.actualBoundingBoxAscent || canonicalSize * 0.82) + 14;
    const descent = Math.ceil(m.actualBoundingBoxDescent || canonicalSize * 0.22) + 14;

    w = Math.max(80, left + right);
    h = Math.max(40, ascent + descent);

    glyphMaskCanvas.width = w;
    glyphMaskCanvas.height = h;
    if (!glyphMaskCtx) return;
    glyphMaskCtx.clearRect(0, 0, w, h);
    glyphMaskCtx.fillStyle = '#ffffff';
    glyphMaskCtx.font = fontStr;
    glyphMaskCtx.textBaseline = 'alphabetic';
    glyphMaskCtx.textAlign = 'left';
    glyphMaskCtx.fillText(label, left, ascent);

    const imgData = glyphMaskCtx.getImageData(0, 0, w, h).data;
    const alphaGrid = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) alphaGrid[i] = imgData[i * 4 + 3];

    contours = extractGlyphContours(alphaGrid, w, h, 128);
    bodyCanvas.width = w;
    bodyCanvas.height = h;
    flowCanvas.width = w;
    flowCanvas.height = h;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.display = 'block';
    canvas.style.height = '1.1em';
    canvas.style.width = 'auto';
    canvas.style.maxWidth = 'none';
    canvas.style.aspectRatio = `${w} / ${h}`;

    root.classList.add('is-canvas-ready');
    if (fallback) {
      fallback.style.position = 'absolute';
      fallback.style.width = '1px';
      fallback.style.height = '1px';
      fallback.style.overflow = 'hidden';
      fallback.style.clip = 'rect(0, 0, 0, 0)';
      fallback.style.clipPath = 'inset(50%)';
    }

    cachedRect = null;
    drawRestingSolid();

    requestAnimationFrame(() => {
      cachedRect = null;
      window.dispatchEvent(new CustomEvent('site-brand-resized'));
    });
  }

  function drawLoopComet(targetCtx, loop, headS, cometLen, baseStroke, inkCss) {
    const tailS = headS - cometLen;
    const steps = Math.max(14, Math.min(30, Math.round(cometLen / 6)));
    const stepS = cometLen / steps;
    targetCtx.strokeStyle = inkCss;

    for (let i = 0; i < steps; i++) {
      const s0 = tailS + i * stepS;
      const s1 = s0 + stepS;
      const u = (i + 0.5) / steps;
      const alpha = Math.pow(u, 2.05);
      if (alpha < 0.015) continue;

      const p0 = sampleLoop(loop, s0);
      const p1 = sampleLoop(loop, s1);
      targetCtx.globalAlpha = alpha;
      targetCtx.lineWidth = baseStroke * (0.65 + 0.35 * u);
      targetCtx.beginPath();
      targetCtx.moveTo(p0[0], p0[1]);
      targetCtx.lineTo(p1[0], p1[1]);
      targetCtx.stroke();
    }
    targetCtx.globalAlpha = 1;
  }

  let lastTs = performance.now();
  let flowTime = 0;

  function frame(now) {
    if (destroyed) return;
    if (!visible || document.hidden || !contours.length) {
      rafId = 0;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
    lastTs = now;
    flowTime += dt;

    const targetAlpha = pointer.near ? 1 : 0;
    pointer.alpha += (targetAlpha - pointer.alpha) * Math.min(1, dt * (pointer.near ? 9 : 6));
    if (pointer.near) {
      if (pointer.x < -5000) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      } else {
        const follow = Math.min(1, dt * 18);
        pointer.x += (pointer.targetX - pointer.x) * follow;
        pointer.y += (pointer.targetY - pointer.y) * follow;
      }
    }

    const inkCss = ink.css(now);

    if (!pointer.near && pointer.alpha < 0.004) {
      pointer.alpha = 0;
      pointer.x = -9999;
      pointer.y = -9999;
      drawRestingSolid(now);
      if (ink.isAnimating()) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = 0;
      }
      return;
    }

    const spotR = Math.max(125, h * 1.48);
    const sx = pointer.x;
    const sy = pointer.y;
    const sa = pointer.alpha;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (bodyCtx) {
      bodyCtx.globalCompositeOperation = 'source-over';
      bodyCtx.clearRect(0, 0, w, h);
      bodyCtx.fillStyle = inkCss;
      bodyCtx.fillRect(0, 0, w, h);

      const carve = bodyCtx.createRadialGradient(sx, sy, 0, sx, sy, spotR);
      carve.addColorStop(0, `rgba(0, 0, 0, ${(0.78 * sa).toFixed(3)})`);
      carve.addColorStop(0.45, `rgba(0, 0, 0, ${(0.48 * sa).toFixed(3)})`);
      carve.addColorStop(0.82, `rgba(0, 0, 0, ${(0.12 * sa).toFixed(3)})`);
      carve.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bodyCtx.globalCompositeOperation = 'destination-out';
      bodyCtx.fillStyle = carve;
      bodyCtx.fillRect(0, 0, w, h);

      bodyCtx.globalCompositeOperation = 'destination-in';
      bodyCtx.drawImage(glyphMaskCanvas, 0, 0);
      bodyCtx.globalCompositeOperation = 'source-over';

      ctx.drawImage(bodyCanvas, 0, 0);
    }

    if (flowCtx) {
      flowCtx.globalCompositeOperation = 'source-over';
      flowCtx.clearRect(0, 0, w, h);
      flowCtx.lineCap = 'round';
      flowCtx.lineJoin = 'round';

      const speed = 155;
      const baseStroke = 2.65;

      for (let c = 0; c < contours.length; c++) {
        const loop = contours[c];
        if (loop.maxX < sx - spotR || loop.minX > sx + spotR) continue;

        const L = loop.totalLen;
        const cometCount = L < 240 ? 1 : 2;
        const spacing = L / cometCount;
        const cometLen = Math.min(spacing * 0.72, 118);
        const phaseOffset = (loop.centerX / Math.max(1, w)) * spacing * 0.65;

        for (let k = 0; k < cometCount; k++) {
          const headS = flowTime * speed + phaseOffset + k * spacing;
          drawLoopComet(flowCtx, loop, headS, cometLen, baseStroke, inkCss);
        }
      }

      const reveal = flowCtx.createRadialGradient(sx, sy, 0, sx, sy, spotR);
      reveal.addColorStop(0, `rgba(0, 0, 0, ${(1.0 * sa).toFixed(3)})`);
      reveal.addColorStop(0.42, `rgba(0, 0, 0, ${(0.72 * sa).toFixed(3)})`);
      reveal.addColorStop(0.75, `rgba(0, 0, 0, ${(0.24 * sa).toFixed(3)})`);
      reveal.addColorStop(1, 'rgba(0, 0, 0, 0)');
      flowCtx.globalCompositeOperation = 'destination-in';
      flowCtx.fillStyle = reveal;
      flowCtx.fillRect(0, 0, w, h);
      flowCtx.globalCompositeOperation = 'source-over';

      ctx.drawImage(flowCanvas, 0, 0);
    }

    rafId = requestAnimationFrame(frame);
  }

  function wake() {
    if (destroyed || !visible || document.hidden || !contours.length) return;
    if (!rafId) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  const invalidateRect = () => { cachedRect = null; };

  function onWindowPointerMove(e) {
    if (destroyed || !visible || !contours.length) return;
    if (!cachedRect) cachedRect = canvas.getBoundingClientRect();
    const rect = cachedRect;
    if (!rect.width || !rect.height) return;

    const margin = 95;
    const insideProximity =
      e.clientX >= rect.left - margin &&
      e.clientX <= rect.right + margin &&
      e.clientY >= rect.top - margin &&
      e.clientY <= rect.bottom + margin;

    if (insideProximity) {
      pointer.targetX = ((e.clientX - rect.left) / rect.width) * w;
      pointer.targetY = ((e.clientY - rect.top) / rect.height) * h;
      pointer.near = true;
      wake();
    } else if (pointer.near) {
      pointer.near = false;
      wake();
    }
  }

  function onWindowPointerLeave() {
    if (pointer.near) {
      pointer.near = false;
      wake();
    }
  }

  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  window.addEventListener('scroll', invalidateRect, { passive: true });
  window.addEventListener('resize', invalidateRect, { passive: true });
  window.addEventListener('site-brand-resized', invalidateRect, { passive: true });
  document.addEventListener('pointerleave', onWindowPointerLeave, { passive: true });

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible) cachedRect = null;
        if (!visible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }, { threshold: 0 })
    : null;
  if (io) io.observe(root);

  const themeMo = new MutationObserver(() => {
    if (ink.updateTarget(performance.now()) && contours.length) {
      wake();
    }
  });
  themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const onLangChange = () => {
    const next = readActiveLabel();
    if (!next || next === label) return;
    label = next;
    const rebuild = () => {
      if (!destroyed) buildGeometry();
    };
    if (document.fonts && typeof document.fonts.load === 'function') {
      Promise.allSettled([
        document.fonts.load('700 48px "Instrument Serif"', label),
        document.fonts.load('700 48px "Noto Serif SC"', label),
      ]).then(rebuild, rebuild);
    } else {
      rebuild();
    }
  };
  window.addEventListener('langchange', onLangChange);

  const onVis = () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  document.addEventListener('visibilitychange', onVis);

  const boot = () => {
    if (destroyed) return;
    label = readActiveLabel() || label;
    buildGeometry();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(boot).catch(boot);
  } else {
    boot();
  }
  const delayed = setTimeout(() => {
    if (!destroyed && !contours.length) boot();
  }, 260);

  return () => {
    destroyed = true;
    clearTimeout(delayed);
    if (rafId) cancelAnimationFrame(rafId);
    if (io) io.disconnect();
    themeMo.disconnect();
    window.removeEventListener('langchange', onLangChange);
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('scroll', invalidateRect);
    window.removeEventListener('resize', invalidateRect);
    window.removeEventListener('site-brand-resized', invalidateRect);
    document.removeEventListener('pointerleave', onWindowPointerLeave);
  };
}
