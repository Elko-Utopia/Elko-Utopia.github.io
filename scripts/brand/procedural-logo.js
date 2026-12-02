import { createInkAnimator, isReducedMotion } from './ink-animator.js';

function evalCubic(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return [
    mt2 * mt * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t2 * t * p3[0],
    mt2 * mt * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t2 * t * p3[1],
  ];
}

function buildArmPolyline(segments) {
  const raw = [];
  for (const seg of segments) {
    if (seg.type === 'L') {
      const steps = seg.steps || 28;
      for (let i = 0; i <= steps; i++) {
        if (raw.length && i === 0) continue;
        const t = i / steps;
        raw.push([
          seg.p0[0] + (seg.p1[0] - seg.p0[0]) * t,
          seg.p0[1] + (seg.p1[1] - seg.p0[1]) * t,
        ]);
      }
    } else if (seg.type === 'C') {
      const steps = seg.steps || 48;
      for (let i = 0; i <= steps; i++) {
        if (raw.length && i === 0) continue;
        raw.push(evalCubic(seg.p0, seg.p1, seg.p2, seg.p3, i / steps));
      }
    }
  }

  const cum = new Float32Array(raw.length);
  let total = 0;
  for (let i = 1; i < raw.length; i++) {
    total += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
    cum[i] = total;
  }

  const N = 280;
  const xs = new Float32Array(N);
  const ys = new Float32Array(N);
  let cursor = 0;
  for (let i = 0; i < N; i++) {
    const targetS = (i / (N - 1)) * total;
    while (cursor < raw.length - 2 && cum[cursor + 1] < targetS) cursor++;
    const segLen = cum[cursor + 1] - cum[cursor] || 1;
    const frac = Math.max(0, Math.min(1, (targetS - cum[cursor]) / segLen));
    xs[i] = raw[cursor][0] + (raw[cursor + 1][0] - raw[cursor][0]) * frac;
    ys[i] = raw[cursor][1] + (raw[cursor + 1][1] - raw[cursor][1]) * frac;
  }

  return { xs, ys, count: N, totalLen: total };
}

// Extend each arm slightly past the exact midpoint (519.81, 512.66) so both inward comets
// fuse seamlessly across the center bar with ZERO blank gap in the middle.
const ARM_A = buildArmPolyline([
  { type: 'L', p0: [-340.00, 362.51], p1: [110.00, 204.94], steps: 26 },
  { type: 'L', p0: [110.00, 204.94], p1: [487.53, 72.75], steps: 22 },
  { type: 'C', p0: [487.53, 72.75], p1: [666.47, 10.11], p2: [858.77, 94.09], p3: [917.03, 260.34], steps: 42 },
  { type: 'C', p0: [917.03, 260.34], p1: [975.29, 426.59], p2: [877.46, 612.16], p3: [698.52, 674.81], steps: 42 },
  { type: 'L', p0: [698.52, 674.81], p1: [481.38, 750.83], steps: 16 },
  { type: 'C', p0: [481.38, 750.83], p1: [422.36, 771.50], p2: [358.93, 743.80], p3: [339.71, 688.96], steps: 26 },
  { type: 'C', p0: [339.71, 688.96], p1: [320.49, 634.12], p2: [352.76, 572.91], p3: [411.79, 552.24], steps: 26 },
  { type: 'L', p0: [411.79, 552.24], p1: [534.00, 507.46], steps: 14 },
]);

const ARM_B = buildArmPolyline([
  { type: 'L', p0: [1380.44, 661.67], p1: [930.42, 819.06], steps: 26 },
  { type: 'L', p0: [930.42, 819.06], p1: [552.85, 951.12], steps: 22 },
  { type: 'C', p0: [552.85, 951.12], p1: [373.91, 1013.77], p2: [181.61, 929.79], p3: [123.35, 763.54], steps: 42 },
  { type: 'C', p0: [123.35, 763.54], p1: [65.09, 597.29], p2: [162.92, 411.72], p3: [341.86, 349.07], steps: 42 },
  { type: 'L', p0: [341.86, 349.07], p1: [561.89, 274.49], steps: 16 },
  { type: 'C', p0: [561.89, 274.49], p1: [617.25, 253.82], p2: [680.68, 281.52], p3: [699.90, 336.36], steps: 26 },
  { type: 'C', p0: [699.90, 336.36], p1: [719.12, 391.20], p2: [686.85, 452.41], p3: [627.82, 473.08], steps: 26 },
  { type: 'L', p0: [627.82, 473.08], p1: [505.60, 517.86], steps: 14 },
]);

const ARMS = [ARM_A, ARM_B];
const EXT_LEN = 476.8;
const CENTER_X = 520;
const CENTER_Y = 512;

function sampleArm(arm, s) {
  const u = Math.max(0, Math.min(1, s / arm.totalLen));
  const f = u * (arm.count - 1);
  const i0 = Math.floor(f);
  const i1 = Math.min(arm.count - 1, i0 + 1);
  const frac = f - i0;
  return [
    arm.xs[i0] + (arm.xs[i1] - arm.xs[i0]) * frac,
    arm.ys[i0] + (arm.ys[i1] - arm.ys[i0]) * frac,
  ];
}

export function mountProceduralLogo(root) {
  const canvas = root.querySelector('[data-site-logo-canvas]');
  const fallbackSvg = root.querySelector('.site-logo-fallback');
  if (!canvas || isReducedMotion()) return () => {};

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};

  const variant = root.dataset.logoVariant || 'inline';
  const isHero = variant === 'hero';
  const hoverTarget = root;

  let destroyed = false;
  let visible = true;
  let rafId = 0;
  const ink = createInkAnimator(360);

  let hoverTargetVal = 0;
  let hoverProgress = 0;
  let hoverVel = 0;

  let boxSize = 48;
  let canvasSize = 112;
  let dpr = 1;
  let scaleUnit = 1;

  canvas.style.position = 'absolute';
  canvas.style.left = '50%';
  canvas.style.top = '50%';
  canvas.style.transform = 'translate(-50%, -50%)';
  canvas.style.pointerEvents = 'none';
  canvas.style.display = 'block';
  canvas.style.maxWidth = 'none';

  function resize() {
    if (destroyed) return;
    const rect = root.getBoundingClientRect();
    const nextBox = Math.max(20, Math.round(rect.width || 32));
    const nextCanvas = Math.ceil(nextBox * (isHero ? 2.35 : 1.75));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    if (nextBox === boxSize && nextCanvas === canvasSize && nextDpr === dpr && canvas.width > 0) return;
    boxSize = nextBox;
    canvasSize = nextCanvas;
    dpr = nextDpr;
    canvas.width = Math.round(canvasSize * dpr);
    canvas.height = Math.round(canvasSize * dpr);
    canvas.style.width = `${canvasSize}px`;
    canvas.style.height = `${canvasSize}px`;
    scaleUnit = boxSize / 1120;
  }

  function drawComet(arm, headS, cometLen, sMin, baseStroke, inkCss) {
    const tailS = headS - cometLen;
    const visStart = Math.max(sMin, tailS);
    const visEnd = Math.min(arm.totalLen, headS);
    if (visEnd <= visStart + 1) return;

    const steps = isHero ? 44 : 26;
    const stepS = (visEnd - visStart) / steps;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = inkCss;

    for (let i = 0; i < steps; i++) {
      const s0 = visStart + i * stepS;
      const s1 = s0 + stepS;
      const sMid = (s0 + s1) * 0.5;
      const u = Math.max(0, Math.min(1, (sMid - tailS) / cometLen));
      const alpha = Math.pow(u, 2.05);
      if (alpha < 0.012) continue;

      const p0 = sampleArm(arm, s0);
      const p1 = sampleArm(arm, s1);
      const w = baseStroke * (0.70 + 0.30 * u);

      ctx.globalAlpha = alpha;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  const speed = 780;
  const cometLen = 920;
  const nextInterval = () => 0.35 + Math.random() * 0.85;
  const armComets = ARMS.map((arm) => {
    const list = [];
    let s = EXT_LEN + Math.random() * 280;
    while (s < arm.totalLen + cometLen * 0.6) {
      list.push({ headS: s });
      s += speed * nextInterval();
    }
    return list;
  });
  const spawnCountdown = ARMS.map(() => nextInterval() * 0.6);

  let lastTs = performance.now();

  function frame(now) {
    if (destroyed) return;
    if (!visible || document.hidden) {
      rafId = 0;
      return;
    }

    const elapsedMs = now - lastTs;
    const isIdleHeader = !isHero && hoverProgress < 0.005 && hoverTargetVal < 0.005 && Math.abs(hoverVel) < 0.01 && !ink.isAnimating();
    if (isIdleHeader && elapsedMs < 32) {
      rafId = requestAnimationFrame(frame);
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, elapsedMs * 0.001));
    lastTs = now;

    const stiffness = 120;
    const damping = 18;
    const force = (hoverTargetVal - hoverProgress) * stiffness;
    hoverVel += (force - hoverVel * damping) * dt;
    hoverProgress = Math.max(-0.02, Math.min(1.06, hoverProgress + hoverVel * dt));
    const h = Math.max(0, Math.min(1, hoverProgress));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    const angleRad = -(isHero ? 30 : 20) * (Math.PI / 180) * h;
    const scale = scaleUnit * (1 + (isHero ? 0.11 : 0.08) * h);

    ctx.save();
    ctx.translate(canvasSize * 0.5, canvasSize * 0.5);
    ctx.rotate(angleRad);
    ctx.scale(scale, scale);
    ctx.translate(-CENTER_X, -CENTER_Y);

    const extendFactor = isHero ? 1.0 : 0.52;
    const sMin = EXT_LEN * (1 - h * extendFactor);
    const baseStroke = 82;
    const inkCss = ink.css(now);

    for (let a = 0; a < ARMS.length; a++) {
      const arm = ARMS[a];
      const list = armComets[a];

      spawnCountdown[a] -= dt;
      if (spawnCountdown[a] <= 0) {
        list.push({ headS: sMin });
        spawnCountdown[a] = nextInterval();
      }

      for (let i = list.length - 1; i >= 0; i--) {
        const comet = list[i];
        comet.headS += speed * dt;
        if (comet.headS - cometLen > arm.totalLen) {
          list.splice(i, 1);
          continue;
        }
        drawComet(arm, comet.headS, cometLen, sMin, baseStroke, inkCss);
      }
    }

    ctx.restore();
    rafId = requestAnimationFrame(frame);
  }

  function ensureRunning() {
    if (destroyed || !visible || document.hidden) return;
    if (!rafId) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  const onEnter = () => { hoverTargetVal = 1; };
  const onLeave = () => { hoverTargetVal = 0; };
  const onResize = () => { requestAnimationFrame(resize); };
  hoverTarget.addEventListener('pointerenter', onEnter, { passive: true });
  hoverTarget.addEventListener('pointerleave', onLeave, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('site-brand-resized', onResize, { passive: true });

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
  if (ro) ro.observe(root);

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver((entries) => {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible) ensureRunning();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }, { threshold: 0 })
    : null;
  if (io) io.observe(root);

  const themeMo = new MutationObserver(() => {
    ink.updateTarget(performance.now());
    ensureRunning();
  });
  themeMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const onVis = () => {
    if (!document.hidden) ensureRunning();
    else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  document.addEventListener('visibilitychange', onVis);

  resize();
  root.classList.add('is-procedural-ready');
  if (fallbackSvg) {
    fallbackSvg.style.opacity = '0';
    fallbackSvg.style.visibility = 'hidden';
  }
  ensureRunning();

  return () => {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    themeMo.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('site-brand-resized', onResize);
    hoverTarget.removeEventListener('pointerenter', onEnter);
    hoverTarget.removeEventListener('pointerleave', onLeave);
  };
}
