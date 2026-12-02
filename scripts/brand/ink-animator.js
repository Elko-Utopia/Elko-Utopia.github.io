// 主题色读取与平滑颜色插值工具

export function isReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

export function readInkTuple() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--black').trim();
  const m = raw.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
  return isDark ? [245, 248, 255] : [15, 18, 25];
}

export function createInkAnimator(durationMs = 360) {
  const init = readInkTuple();
  let from = init.slice();
  let cur = init.slice();
  let to = init.slice();
  let startTs = 0;
  let animating = false;

  function updateTarget(now) {
    const next = readInkTuple();
    if (next[0] === to[0] && next[1] === to[1] && next[2] === to[2]) return false;
    sample(now);
    from = cur.slice();
    to = next;
    startTs = now;
    animating = true;
    return true;
  }

  function sample(now) {
    if (!animating) return cur;
    const rawT = Math.min(1, Math.max(0, (now - startTs) / durationMs));
    const t = 1 - Math.pow(1 - rawT, 3);
    cur[0] = Math.round(from[0] + (to[0] - from[0]) * t);
    cur[1] = Math.round(from[1] + (to[1] - from[1]) * t);
    cur[2] = Math.round(from[2] + (to[2] - from[2]) * t);
    if (rawT >= 1) {
      cur[0] = to[0];
      cur[1] = to[1];
      cur[2] = to[2];
      animating = false;
    }
    return cur;
  }

  return {
    updateTarget,
    sample,
    isAnimating: () => animating,
    css: (now) => {
      const c = sample(now);
      return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
    },
  };
}
