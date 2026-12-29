const prefix = 'arcade.boss-rush.touhou.';
const stage = 'stage.v1';
const best = 'classic.best.v1';
const lifetime = 'lifetime.v1';
const route = 'menu.return.v1';
const slots = [7, 0, 2].map(mode => 'stage.resume.v2.' + mode);
const ids = [stage, best, lifetime, ...slots, ...slots.map(key => key + '.backup')];
for (let i = 0; i < 7; i++) ids.push('stage.stats.v1.' + i);
for (let i = 0; i <= 16; i++) {
  for (let j = 0; j < 4; j++) ids.push('challenge.v1.' + i + '.' + j);
}

export function validateBackup(file, runtime) {
  const rows = file?.records;
  if (file?.game !== 'boss-rush' || file.format !== 1 || !rows ||
      typeof rows !== 'object' || Array.isArray(rows) || !Object.keys(rows).length) throw Error('format');
  for (const [key, a] of Object.entries(rows)) {
    if (!ids.includes(key) || !Array.isArray(a) ||
        !a.every(n => Number.isInteger(n) && n >= 0 && n <= 2147483647)) throw Error('record');
    const slot = slots.find(id => key === id || key === id + '.backup');
    if (key !== stage && !slot) {
      if (a.length !== (key === lifetime ? 22 : 3)) throw Error('length');
      if (key.startsWith('challenge.') && a[1] > a[0]) throw Error('wins');
      continue;
    }
    const [v, level, lives, score, nextLife, routeSize, mode, n] = a;
    const typesEnd = 8 + n;
    const end = typesEnd + (v >= 2 ? 10 : 0);
    if (![1, 2, 3].includes(v) || (slot && slot !== 'stage.resume.v2.' + mode) || level < 2 || lives < 1 || nextLife <= score || routeSize !== 1 ||
        ![0, 2, 7].includes(mode) || a.length < 9 || a.length > 74 ||
        n < 1 || n > (mode === 0 ? 6 : mode === 2 ? 3 : 2) || end > a.length ||
        a.slice(typesEnd, end).some(weight => weight > (v === 2 ? 100 : 20)) ||
        a.slice(8, typesEnd).some(type => type > 9) ||
        (mode === 0 ? !runtime.canResumeRogue(a, end) : a.length !== end)) throw Error('checkpoint');
  }
  return rows;
}

export function makeBackup(runtime) {
  const records = {};
  for (const id of ids) {
    const a = runtime.storedRecord('touhou.' + id);
    if (a !== null) records[id] = a;
  }
  if (!Object.keys(records).length) return null;
  const file = { game: 'boss-rush', format: 1, savedAt: new Date().toISOString(), records };
  validateBackup(file, runtime);
  return file;
}

export function restoreBackup(file, runtime, storage) {
  const records = validateBackup(file, runtime);
  const changes = [];
  for (const id of [...ids, route]) {
    const key = prefix + id;
    const previous = storage.getItem(key);
    const value = Object.hasOwn(records, id) ? JSON.stringify(records[id]) : null;
    if (previous !== value) changes.push({ key, previous, value });
  }
  const set = (key, value) => value === null ? storage.removeItem(key) : storage.setItem(key, value);
  const applied = [];
  try {
    for (const item of changes) {
      set(item.key, item.value);
      applied.push(item);
    }
  } catch (err) {
    for (const item of applied.reverse()) set(item.key, item.previous);
    throw err;
  }
  runtime.reloadImportedRecords();
}

export function bindBossSaves(screen, runtime, signal, resetUI) {
  const host = screen.closest('arcade-player');
  const actions = host.querySelector('[data-save-controls]');
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (cn, en) => zh ? cn : en;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.dataset.saves = '';
  trigger.textContent = t('存档', 'Saves');
  trigger.setAttribute('aria-haspopup', 'dialog');
  actions.append(trigger);
  const dialog = document.createElement('dialog');
  dialog.className = 'boss-saves';
  dialog.setAttribute('aria-labelledby', 'boss-save-title');
  dialog.innerHTML = `
    <header><h2 id="boss-save-title">${t('游戏存档', 'Game saves')}</h2>
    <button type="button" data-close aria-label="${t('关闭', 'Close')}">×</button></header>
    <p data-summary></p>
    <p>${t('仅保存在这个浏览器。导出包含最近的关卡起点、最高分和统计记录，不包含当前战斗画面。', 'Stored in this browser. Backups include the latest stage checkpoint, high score and records. Live combat is not saved.')}</p>
    <div class="save-actions"><button type="button" data-export>${t('导出存档','Export save')}</button>
    <button type="button" data-import>${t('导入存档','Import save')}</button></div>
    <input type="file" accept=".json,application/json" hidden>
    <p data-message role="status"></p>
    <button type="button" data-apply hidden>${t('确认覆盖并重启游戏', 'Replace saves and restart')}</button>`;
  host.append(dialog);
  const get = selector => dialog.querySelector(selector);
  const picker = get('input'), apply = get('[data-apply]'), download = get('[data-export]');
  let paused, pending, revision = 0;
  const describe = file => {
    if (!file) return t('本机暂无存档', 'No local save yet');
    const checkpoints = slots.map(id => file.records[id] ?? file.records[id + '.backup']).filter(Boolean);
    if (file.records[stage]) checkpoints.push(file.records[stage]);
    const summary = checkpoints.map(a => {
      const mode = ({0:t('肉鸽','Rogue'),2:t('首领','Boss'),7:t('经典','Classic')})[a[6]];
      return mode + t(' · 第 ' + a[1] + ' 关', ' · Stage ' + a[1]);
    }).join(' / ');
    return (summary || t('仅有记录','Records only')) +
      t('　经典最高分 ', ' · Classic best ') + (file.records[best]?.[0] ?? 0);
  };
  const message = value => { get('[data-message]').textContent = value; };
  function clearPending() {
    revision++;
    picker.value = '';
    pending = null;
    apply.hidden = true;
    message('');
  }
  trigger.onclick = () => {
    clearPending();
    paused = runtime.isPaused();
    runtime.clearAllInputs();
    runtime.setPaused(true);
    try {
      const file = makeBackup(runtime);
      get('[data-summary]').textContent = describe(file);
      download.disabled = !file;
    } catch {
      get('[data-summary]').textContent = t('本机存档异常，无法导出。','Local records cannot be exported.');
      download.disabled = true;
    }
    dialog.showModal();
  };
  get('[data-close]').onclick = () => dialog.close();
  dialog.onclose = () => {
    clearPending();
    runtime.clearAllInputs();
    runtime.setPaused(paused);
    trigger.focus();
  };
  download.onclick = () => {
    try {
      const file = makeBackup(runtime);
      if (!file) throw Error('empty');
      const url = URL.createObjectURL(new Blob([JSON.stringify(file)], {type:'application/json'}));
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Boss-Rush-' + file.savedAt.slice(0,19).replaceAll(':','-') + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch { message(t('导出失败，请检查本机记录。','Export failed. Check local records.')); }
  };
  get('[data-import]').onclick = () => { clearPending(); picker.click(); };
  picker.onchange = async () => {
    const file = picker.files[0], token = ++revision;
    if (!file) return;
    try {
      if (file.size > 65536) throw Error('size');
      const data = JSON.parse(await file.text());
      if (token !== revision || !dialog.open) return;
      validateBackup(data, runtime);
      pending = data;
      message(t('文件内容　','File · ') + describe(data) + '\n' +
        t('将替换本机全部游戏记录并结束当前对局。建议先导出原存档。', 'This replaces all local Boss Rush records and ends this run. Export your current save first.'));
      apply.hidden = false;
    } catch {
      if (token !== revision) return;
      clearPending();
      message(t('文件无效或版本不兼容。本机存档未改动。','Invalid or incompatible save. Nothing was changed.'));
    }
  };
  apply.onclick = () => {
    if (!pending) return;
    try {
      restoreBackup(pending, runtime, window.localStorage);
      paused = false;
      resetUI();
      dialog.close();
    } catch { message(t('导入失败，请检查浏览器存储权限和剩余空间。','Import failed. Check browser storage permissions and space.')); }
  };
  const dispose = () => {
    dialog.onclose = null;
    dialog.remove();
    trigger.remove();
  };
  signal.addEventListener('abort', dispose, {once:true});
  return dispose;
}
