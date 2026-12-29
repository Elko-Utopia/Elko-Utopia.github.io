// Runs inside the simulator so the native targets keep their input handlers.
export function installArcadeLayout(group, labels, hostOrigin, savedLayout, onSave) {
  if (group.querySelector('.arcade-layout-edit')) return;
  const player = group.closest('.game-player');
  const actions = player.querySelector('.game-button-svg');
  const directions = player.querySelector('.game-joystick');
  const keys = ['a', 'b'].map(name => {
    const circle = actions.querySelector('.button-' + name);
    const label = actions.querySelector('.label-' + name);
    return { name, circle, label, x: circle.cx.baseVal.value, y: circle.cy.baseVal.value };
  });
  const defaultPositions = keys.map((_, index) => [keys[1 - index].x, keys[1 - index].y]);

  const clonePos = obj => {
    const copy = {};
    if (!obj || typeof obj !== 'object') return copy;
    for (const k of ['a', 'b', 'directions']) {
      if (Array.isArray(obj[k]) && obj[k].length === 2 && Number.isFinite(obj[k][0]) && Number.isFinite(obj[k][1])) {
        copy[k] = [obj[k][0], obj[k][1]];
      }
    }
    if (obj.sizes) {
      copy.sizes = {};
      for (const name of ['a', 'b', 'directions']) {
        const value = obj.sizes[name];
        if (Number.isFinite(value)) copy.sizes[name] = Math.max(70, Math.min(150, value));
      }
    }
    return copy;
  };

  let positions = clonePos(savedLayout?.positions);
  if (savedLayout?.version === 2 && savedLayout.modes) {
    const mode = window.matchMedia('(min-aspect-ratio: 135/100) and (min-width: 640px)').matches ? 'wide' : 'stacked';
    const other = mode === 'wide' ? 'stacked' : 'wide';
    const fallback = clonePos(savedLayout.modes[other]);
    const preferred = clonePos(savedLayout.modes[mode]);
    positions = { ...fallback, ...preferred, sizes: { ...fallback.sizes, ...preferred.sizes } };
  }
  let editing = false;
  let snapshot = null;
  let confirmTimer = null;
  let drag;

  const notify = data => {
    if (typeof onSave === 'function') onSave(data);
    else parent.postMessage(data, hostOrigin);
  };
  function button(label, action, extraClass) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'game-sys-button no-select' + (extraClass ? ' ' + extraClass : '');
    control.textContent = label;
    control.onclick = action;
    return control;
  }

  function disarmReset() {
    if (confirmTimer) {
      clearTimeout(confirmTimer);
      confirmTimer = null;
    }
    resetBtn.dataset.confirm = '0';
    resetBtn.textContent = labels.resetLayout;
  }

  function save() {
    notify({ type: 'portfolio-arcade:layout', layout: { version: 3, positions: clonePos(positions) } });
  }

  function setEditing(next) {
    editing = Boolean(next);
    disarmReset();
    if (!editing && drag) {
      if (player.hasPointerCapture(drag.id)) player.releasePointerCapture(drag.id);
      drag = undefined;
    }
    edit.setAttribute('aria-expanded', String(editing));
    editBar.hidden = !editing;
    sizePanel.hidden = true;
    player.classList.toggle('arcade-editing', editing);
    apply();
  }

  const edit = button('', () => {
    if (editing) return;
    snapshot = clonePos(positions);
    setEditing(true);
  }, 'arcade-layout-edit');
  edit.title = labels.editLayout;
  edit.setAttribute('aria-label', labels.editLayout);
  edit.setAttribute('aria-expanded', 'false');

  const editBar = document.createElement('div');
  editBar.className = 'arcade-edit-bar';
  editBar.hidden = true;
  editBar.setAttribute('role', 'region');
  editBar.setAttribute('aria-label', labels.editLayout);

  const doneBtn = button('✓ ' + labels.doneLayout, () => {
    snapshot = null;
    save();
    setEditing(false);
  }, 'arcade-edit-done');

  const cancelBtn = button(labels.cancelLayout, () => {
    if (snapshot) {
      positions = clonePos(snapshot);
      apply();
    }
    snapshot = null;
    setEditing(false);
  }, 'arcade-edit-cancel');

  const sep = document.createElement('span');
  sep.className = 'arcade-edit-sep';
  sep.setAttribute('aria-hidden', 'true');

  const resetBtn = button(labels.resetLayout, () => {
    if (resetBtn.dataset.confirm !== '1') {
      resetBtn.dataset.confirm = '1';
      resetBtn.textContent = labels.confirmResetLayout;
      if (confirmTimer) clearTimeout(confirmTimer);
      confirmTimer = setTimeout(disarmReset, 3500);
      return;
    }
    disarmReset();
    positions = {};
    sizePanel.hidden = true;
    apply();
  }, 'arcade-edit-reset');
  resetBtn.dataset.confirm = '0';

  editBar.append(doneBtn, cancelBtn, sep, resetBtn);
  group.append(edit, editBar);

  const sizePanel = document.createElement('label');
  sizePanel.className = 'arcade-size-panel';
  sizePanel.hidden = true;
  const caption = document.createElement('span');
  const slider = document.createElement('input');
  Object.assign(slider, { type: 'range', min: '70', max: '150', step: '5' });
  const percent = document.createElement('output');
  sizePanel.append(caption, slider, percent);
  player.append(sizePanel);
  let selected;
  const sizeOf = name => positions.sizes?.[name] ?? 100;
  function selectControl(name) {
    selected = name;
    const title = name === 'directions' ? labels.joystick : name.toUpperCase();
    caption.textContent = title + ' ' + labels.controlSize;
    slider.setAttribute('aria-label', caption.textContent);
    slider.value = String(sizeOf(name));
    percent.value = slider.value + '%';
    sizePanel.hidden = false;
    sizePanel.style.top = (group.getBoundingClientRect().bottom - player.getBoundingClientRect().top + 10) + 'px';
  }
  slider.addEventListener('input', () => {
    disarmReset();
    positions.sizes ??= {};
    positions.sizes[selected] = slider.valueAsNumber;
    percent.value = slider.value + '%';
    apply();
  });

  // Catch near misses outside the SVG, including after a custom layout move.
  const assisted = new Map();
  function nearestAction(x, y) {
    let best = null;
    for (const { circle } of keys) {
      const rect = circle.getBoundingClientRect();
      const radius = rect.width / 2;
      if (!radius) continue;
      const cx = rect.left + radius, cy = rect.top + rect.height / 2;
      const gap = Math.hypot(cx - x, cy - y) - radius;
      if (gap <= Math.min(20, Math.max(10, radius * .45)) && (!best || gap < best.gap)) {
        best = { circle, cx, cy, gap };
      }
    }
    return best;
  }

  // MakeCode checks coordinates on the SVG. Native listens on each circle.
  function forward(event, hit, type) {
    hit.circle.dispatchEvent(new PointerEvent(type, {
      bubbles: true, pointerId: event.pointerId, pointerType: event.pointerType,
      clientX: hit.cx, clientY: hit.cy, buttons: event.buttons,
    }));
  }
  player.addEventListener('pointerdown', event => {
    if (editing || event.button !== 0 || actions.contains(event.target) ||
        group.contains(event.target) || directions.contains(event.target)) return;
    const hit = nearestAction(event.clientX, event.clientY);
    if (!hit) return;
    event.preventDefault();
    event.stopPropagation();
    hit.circle.setPointerCapture(event.pointerId);
    assisted.set(event.pointerId, hit);
    forward(event, hit, 'pointerdown');
  }, true);

  player.addEventListener('pointermove', event => {
    const hit = assisted.get(event.pointerId);
    if (!hit || !event.isTrusted) return;
    const next = nearestAction(event.clientX, event.clientY);
    if (next) {
      event.stopPropagation();
      forward(event, next, 'pointermove');
    }
  }, true);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    player.addEventListener(type, event => {
      const hit = assisted.get(event.pointerId);
      if (!hit) return;
      assisted.delete(event.pointerId);
      if (type !== 'pointerup') forward(event, hit, 'pointerup');
    }, true);
  }

  const embed = player.querySelector('.game-embed');
  function apply() {
    const joyScale = sizeOf('directions') / 100;
    directions.style.scale = String(joyScale);
    player.style.setProperty('--joy-scale', String(Math.max(1, joyScale)));
    const radius = key => key.circle.r.baseVal.value * sizeOf(key.name) / 100;
    const extra = Math.max(0, radius(keys[0]) + radius(keys[1]) - 19);
    player.style.setProperty('--pad-scale', String(Math.max(1, joyScale, (16 + 2 * extra + radius(keys[0]) + radius(keys[1])) / 40)));
    const frame = player.getBoundingClientRect();
    const inverse = actions.getScreenCTM()?.inverse();
    if (!inverse) return;
    if (!frame.width || !frame.height) return;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const targetPoint = position => new DOMPoint(
      frame.left + position[0] * frame.width,
      frame.top + position[1] * frame.height,
    );
    keys.forEach((key, index) => {
      const position = positions[key.name];
      const point = position && targetPoint(position).matrixTransform(inverse);
      const scale = sizeOf(key.name) / 100;
      const r = radius(key) + 1;
      const [baseX, baseY] = defaultPositions[index];
      // Separate enlarged defaults vertically while keeping the two outer edges in the pad.

      const x = point ? point.x : Math.max(r, Math.min(40 - r, baseX));
      const y = point ? point.y : clamp(baseY + (index ? -extra : extra),
        frame.top * inverse.d + inverse.f + r, frame.bottom * inverse.d + inverse.f - r);
      const transform = `translate(${x} ${y}) scale(${scale}) translate(${-key.x} ${-key.y})`;
      key.circle.setAttribute('transform', transform);
      key.label.setAttribute('transform', transform);
    });
    directions.style.translate = '';
    const bounds = directions.getBoundingClientRect();
    const half = bounds.width / 2;
    if (!positions.directions) return;
    const target = targetPoint(positions.directions);
    directions.style.translate = `${target.x - bounds.left - half}px ${target.y - bounds.top - bounds.height / 2}px`;
  }

  player.addEventListener('pointerdown', event => {
    if (!editing || drag || event.button !== 0) return;
    const key = keys.find(control => event.target === control.circle || event.target === control.label);
    const target = key?.circle ?? (directions.contains(event.target) ? directions : null);
    if (!target) return;
    disarmReset();
    event.preventDefault();
    event.stopImmediatePropagation();
    selectControl(key?.name ?? 'directions');
    const bounds = target.getBoundingClientRect();
    drag = {
      id: event.pointerId, name: key?.name ?? 'directions',
      x: event.clientX - (bounds.left + bounds.width / 2),
      y: event.clientY - (bounds.top + bounds.height / 2),
    };
    player.setPointerCapture(drag.id);
  }, true);
  player.addEventListener('pointermove', event => {
    if (!editing || event.pointerId !== drag?.id) return;
    event.stopImmediatePropagation();
    const frame = player.getBoundingClientRect();
    if (!frame.width || !frame.height) return;
    const x = Math.min(frame.width, Math.max(0, event.clientX - drag.x - frame.left));
    const y = Math.min(frame.height, Math.max(0, event.clientY - drag.y - frame.top));
    positions[drag.name] = [x / frame.width, y / frame.height];
    apply();
  }, true);
  const endDrag = event => {
    if (event.pointerId !== drag?.id) return;
    event.stopImmediatePropagation();
    drag = undefined;
  };
  player.addEventListener('pointerup', endDrag, true);
  player.addEventListener('pointercancel', endDrag, true);

  window.addEventListener('keydown', event => {
    if (!editing) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      cancelBtn.click();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      doneBtn.click();
    }
  });

  if (embed) new ResizeObserver(apply).observe(embed);
  document.addEventListener('fullscreenchange', apply);
  window.addEventListener('resize', apply);
  apply();
  if (savedLayout?.version === 2) save();
}
