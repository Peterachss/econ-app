// Backup and restore of everything this app saves in the browser, in one file, and "Save slides offline"
// for a whole subject (stored in its own cache, which the service worker serves when there is no connection).
(function () {
  const PREFIX = /^(econ-|ess-und$|rv-qstate-v1$)/;
  const OFFLINE_CACHE = 'econ-slides-offline';
  const MB_PER_SLIDE = { econ: 0.14, biz: 0.18, ess: 0.24 };
  const SUBJ = { econ: ['Economics', 'ECON_SLIDES', 'econslides'], biz: ['Business', 'BIZ_SLIDES', 'bizslides'], ess: ['ESS', 'ESS_SLIDES', 'essslides'] };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = m => { if (window.toast) toast(m); };
  const lang = el => { if (el && window.applyLang) applyLang(el); };
  const crumb = () => { try { return typeof refCrumb !== 'undefined' ? refCrumb : ''; } catch (e) { return ''; } };

  // ---- Backup ----
  function savedKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && PREFIX.test(k)) out.push(k); } } catch (e) { /* storage blocked */ } return out.sort(); }
  const LABELS = { 'econ-done': 'Studied topics', 'econ-quiz': 'Self-test results', 'econ-srs-v1': 'Due today (spaced repetition)', 'econ-mistakes-v1': 'Mistakes notebook', 'econ-slide-notes-v1': 'Slide notes', 'econ-slide-flags-v1': 'Flagged slides', 'econ-confidence-v1': 'Confidence', 'econ-bizund-v1': 'Business checklist', 'ess-und': 'ESS checklist', 'econ-cards-v1': 'Your flashcards', 'econ-concepts-v1': 'Concept plans', 'econ-level-v1': 'Level filter', 'econ-theme-v1': 'Theme', 'econ-mode': 'Subject', 'econ-lang': 'Language', 'econ-fc-v1': 'Flashcard progress', 'rv-qstate-v1': 'Question bank progress', 'econ-visits-v1': 'Study tracker', 'econ-papers-v1': 'Exam paper marks', 'econ-plan-v1': 'Exam dates and daily plan' };
  const ICO = {
    down: '<path d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/>',
    up: '<path d="M12 20V9m0 0-4 4m4-4 4 4M5 5h14"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.6-8 6 6 0 0 1 11.4 1.5A3.5 3.5 0 0 1 17.5 18z"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>'
  };
  const ico = k => '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[k] + '</svg>';
  const SHOWN = ['econ-confidence-v1', 'econ-done', 'econ-lang', 'econ-level-v1', 'econ-mode', 'econ-slide-notes-v1', 'econ-theme-v1', 'econ-quiz', 'econ-srs-v1', 'econ-mistakes-v1', 'econ-slide-flags-v1', 'econ-cards-v1', 'econ-bizund-v1', 'ess-und', 'econ-concepts-v1', 'econ-fc-v1', 'rv-qstate-v1', 'econ-visits-v1', 'econ-papers-v1', 'econ-plan-v1'];
  function itemCount(k) {
    let raw = null; try { raw = localStorage.getItem(k); } catch (e) { return 0; }
    try { const v = JSON.parse(raw); if (Array.isArray(v)) return v.length; if (v && typeof v === 'object') return Object.keys(v).length; } catch (e) { /* plain value */ }
    return raw ? 1 : 0;
  }
  function lastBackup() { try { const t = +localStorage.getItem('econ-backup-at'); return t > 0 ? new Date(t) : null; } catch (e) { return null; } }
  const fmtDate = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  function backupCard() {
    const keys = savedKeys().filter(k => k !== 'econ-backup-at'), lb = lastBackup();
    const shown = SHOWN.filter(k => keys.includes(k)), other = keys.length - shown.length;
    const chips = shown.map(k => { const n = itemCount(k), multi = !/econ-(lang|mode|theme-v1|level-v1)$/.test(k); return '<span class="ui-chip is-static">' + esc(LABELS[k]) + (multi ? '<b class="ui-count">' + n + '</b>' : '') + '</span>'; }).join('')
      + (other > 0 ? '<span class="ui-chip is-static">Other settings<b class="ui-count">' + other + '</b></span>' : '');
    return '<section class="ui-card bk-card" aria-labelledby="bk-h1"><div class="bk-hd"><span class="bk-ic">' + ico('down') + '</span><div><h2 id="bk-h1">Back up your progress</h2><p>One file with everything this browser has saved.</p></div></div>'
      + (keys.length ? '<div class="bk-sum"><p class="bk-sum-k">' + keys.length + ' saved item' + (keys.length === 1 ? '' : 's') + '</p><div class="ui-chips">' + chips + '</div></div>' : '<p class="bk-empty">Nothing is saved in this browser yet.</p>')
      + '<div class="bk-foot"><button type="button" class="ui-btn ui-btn-pri" data-bk="save"' + (keys.length ? '' : ' disabled') + '>' + ico('down') + 'Download backup</button><p class="bk-meta" id="bk-last">' + (lb ? 'Last backup ' + esc(fmtDate(lb)) : 'No backup downloaded yet') + '</p></div></section>';
  }
  function restoreCard() {
    return '<section class="ui-card bk-card" aria-labelledby="bk-h2"><div class="bk-hd"><span class="bk-ic">' + ico('up') + '</span><div><h2 id="bk-h2">Restore from a file</h2><p>Bring your progress back from a backup file.</p></div></div>'
      + '<label class="bk-drop" data-bk-drop><input type="file" accept=".json,application/json" data-bk="file" class="vh"><span class="bk-drop-ic">' + ico('file') + '</span><span class="bk-drop-t"><b>Drop your backup file</b> or <u>browse</u></span><span class="bk-drop-s">A .json file downloaded from this app</span></label>'
      + '<div class="bk-pending" id="bk-pending" hidden></div></section>';
  }
  function backupPage() {
    return '<div class="bk-page">' + backupCard() + restoreCard() + offlineSection() + '</div>';
  }
  // Each saved key has a known shape; a backup value of the wrong shape is skipped so no page breaks.
  const PLAIN = { 'econ-mode': /^(econ|biz|ess)$/, 'econ-lang': /^(en|vi)$/, 'econ-last': /^[\w-]{1,40}$/, 'econ-theme-v1': /^(light|dark)$/, 'econ-slide-view-v1': /^(grid|player)$/ };
  const OBJ_OF_OBJ = /^(econ-bizund-v1|econ-concepts-v1|econ-srs-v1|econ-mistakes-v1|ess-und|rv-qstate-v1|econ-visits-v1|econ-papers-v1)$/;
  // Keys the app reads as one object of small values (studied topics, confidence, flashcard marks, flagged slides,
  // last slide per subject): a bare "true" or number would break the page that loads them.
  const OBJ = /^(econ-done|econ-confidence-v1|econ-fc-v1|econ-slide-flags-v1|econ-slide-last-v1)$/;
  const fin = x => typeof x === 'number' && Number.isFinite(x);
  const optBool = (o, f) => !Object.prototype.hasOwnProperty.call(o, f) || typeof o[f] === 'boolean';
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  function shapeOK(k, raw) {
    if (typeof raw !== 'string' || raw.length > 5e6) return false;
    if (Object.prototype.hasOwnProperty.call(PLAIN, k)) return PLAIN[k].test(raw);
    let v; try { v = JSON.parse(raw); } catch (e) { return false; }
    if (k === 'econ-cards-v1') return Array.isArray(v) && v.every(isObj);
    // Command palette history: a short list of small objects with text fields only.
    if (k === 'econ-recent-search-v1') return Array.isArray(v) && v.length <= 20 && v.every(x => isObj(x) && Object.keys(x).length <= 12 && Object.values(x).every(f => typeof f === 'string' && f.length <= 400));
    if (k === 'econ-level-v1') return v === 'all' || v === 'sl' || v === 'hl';
    if (k === 'econ-cloze-v1') return isObj(v) && (v.right === undefined || fin(v.right)) && (v.total === undefined || fin(v.total));
    if (OBJ_OF_OBJ.test(k) && !(isObj(v) && Object.values(v).every(isObj))) return false;
    if (OBJ.test(k) && !isObj(v)) return false;
    if (k === 'econ-mistakes-v1') return Object.values(v).every(x => fin(x.s));
    if (k === 'econ-visits-v1') return Object.values(v).every(x => fin(x.n) && /^\d{4}-\d{2}-\d{2}$/.test(x.l));
    if (k === 'econ-papers-v1') return Object.values(v).every(x => fin(x.s) && fin(x.m) && x.m > 0);
    if (k === 'rv-qstate-v1') return Object.values(v).every(x => optBool(x, 'd') && optBool(x, 'm'));
    if (OBJ_OF_OBJ.test(k)) return true;
    if (k === 'econ-slide-notes-v1' || k === 'econ-quiz') return isObj(v) && Object.values(v).every(x => typeof x === 'string');
    if (isObj(v)) return Object.values(v).every(x => x === null || ['string', 'number', 'boolean'].includes(typeof x) || isObj(x));
    return ['string', 'number', 'boolean'].includes(typeof v);
  }
  function makeBackup() {
    const data = {}; savedKeys().filter(k => k !== 'econ-backup-at').forEach(k => { try { data[k] = localStorage.getItem(k); } catch (e) { /* skip */ } });
    const name = 'revision-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    const txt = JSON.stringify({ app: 'econ-app', version: 1, saved: new Date().toISOString(), data }, null, 1);
    if (typeof downloadText !== 'function') { say('Download is not available here.'); return; }
    if (!downloadText(name, txt, 'application/json')) return;
    try { localStorage.setItem('econ-backup-at', String(Date.now())); } catch (e) { /* storage full */ }
    const el = document.getElementById('bk-last'); if (el) { const d = lastBackup(); el.textContent = d ? 'Last backup ' + fmtDate(d) : ''; }
    say('Backup downloaded: ' + name);
  }
  let pending = null;
  function readBackup(file) {
    if (!file) return;
    const box = document.getElementById('bk-pending');
    const fail = msg => { pending = null; if (box) { box.hidden = false; box.innerHTML = '<div class="ui-banner is-error" role="alert"><b>Cannot use this file.</b> ' + esc(msg) + '</div>'; lang(box); } say(msg); };
    if (file.size > 20 * 1024 * 1024) { fail('That file is too large to be a backup from this app.'); return; }
    const rd = new FileReader();
    rd.onerror = () => fail('Could not read that file.');
    rd.onload = () => {
      let obj; try { obj = JSON.parse(rd.result); } catch (e) { fail('That file is not a valid backup.'); return; }
      if (!obj || obj.app !== 'econ-app' || !obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data)) { fail('That file is not a backup from this app.'); return; }
      const keys = Object.keys(obj.data).filter(k => PREFIX.test(k) && k !== 'econ-backup-at' && shapeOK(k, obj.data[k]));
      if (!keys.length) { fail('That backup is empty.'); return; }
      const when = typeof obj.saved === 'string' && !isNaN(Date.parse(obj.saved)) ? fmtDate(new Date(obj.saved)) : 'an unknown date';
      pending = { obj, keys };
      if (!box) return;
      box.hidden = false;
      box.innerHTML = '<div class="bk-file"><span class="bk-ic">' + ico('file') + '</span><div><b>' + esc(file.name) + '</b><span>' + keys.length + ' items, saved ' + esc(when) + '</span></div></div>'
        + '<div class="ui-banner is-warning" role="status"><b>Restoring replaces your current data.</b> Download a backup of this browser first if you want to keep it.</div>'
        + '<div class="bk-acts"><button type="button" class="ui-btn ui-btn-pri" data-bk="confirm">Confirm restore</button><button type="button" class="ui-btn ui-btn-sec" data-bk="cancel">Cancel</button></div>';
      lang(box);
      const c = box.querySelector('[data-bk="confirm"]'); if (c) c.focus();
    };
    rd.readAsText(file);
  }
  function applyRestore() {
    if (!pending) return;
    const { obj, keys } = pending; pending = null;
    const before = {}; savedKeys().forEach(k => { before[k] = localStorage.getItem(k); });
    // Older backups have no question-bank progress (rv-qstate-v1): keep the current copy instead of wiping it.
    try { Object.keys(before).filter(k => k !== 'rv-qstate-v1' || keys.includes(k)).forEach(k => localStorage.removeItem(k)); keys.forEach(k => localStorage.setItem(k, obj.data[k])); }
    catch (e) {
      // Put back exactly what was there, so a full storage never leaves a half-restored app.
      try { savedKeys().forEach(k => localStorage.removeItem(k)); Object.keys(before).forEach(k => localStorage.setItem(k, before[k])); } catch (x) { /* nothing more can be done */ }
      say('Could not restore: this browser is out of space. Nothing was changed.'); return;
    }
    say('Backup restored. Reloading.'); setTimeout(() => location.reload(), 700);
  }

  // ---- Offline slides ----
  const canCache = () => 'caches' in window && 'serviceWorker' in navigator && location.protocol !== 'file:';
  function slideUrls(sb) {
    const decks = window[SUBJ[sb][1]] || {}, out = [];
    Object.keys(decks).forEach(tid => { const d = decks[tid]; if (!d || !Array.isArray(d.slides)) return; d.slides.forEach(s => { if (typeof slidePath === 'function') { const p = slidePath(tid, s[0], sb); out.push(p, p.replace(/\.webp$/, '.m.webp'), p.replace(/\.webp$/, '.t.webp')); } }); });
    return out;
  }
  const FILES_PER_SLIDE = 3; // full, 640px grid copy, 320px thumbnail
  const count = sb => slideUrls(sb).length / FILES_PER_SLIDE;
  const mbOf = sb => Math.round(count(sb) * MB_PER_SLIDE[sb]);
  const DOT = { econ: 'is-econ', biz: 'is-biz', ess: 'is-ess' };
  function offRow(sb) {
    return '<li class="off-row" data-offrow="' + sb + '"><span class="off-dot ' + DOT[sb] + '" aria-hidden="true"></span>'
      + '<div class="off-main"><div class="off-top"><b>' + SUBJ[sb][0] + '</b><span class="off-meta">' + count(sb) + ' slides · about ' + mbOf(sb) + ' MB</span><span class="ui-pill is-neutral" data-offst="' + sb + '">Not saved</span></div>'
      + '<div class="ui-progress" aria-hidden="true"><span data-offbar="' + sb + '" style="width:0%"></span></div></div>'
      + '<button type="button" class="ui-btn ui-btn-sec off-btn" data-off="' + sb + '">Save</button></li>';
  }
  // The app itself (pages, practice, diagrams, progress) is cached by the service worker on the first visit;
  // only the slide pictures need the Save buttons below.
  function appReady() { try { return !!(navigator.serviceWorker && navigator.serviceWorker.controller); } catch (e) { return false; } }
  function appStatusHTML() {
    return appReady()
      ? '<div class="ui-banner is-success off-app"><span>The app works offline on this device: notes, diagrams, practice and your progress. Videos need internet. Save slides below to take them too.</span></div>'
      : '<div class="ui-banner is-info off-app"><span>Open the app once more with internet and it will be ready to use offline.</span></div>';
  }
  function offlineSection() {
    const head = '<div class="bk-hd"><span class="bk-ic">' + ico('cloud') + '</span><div><h2 id="bk-h3">Slides offline</h2><p>Keep a subject\'s slides on this device for use without internet.</p></div></div>';
    if (!canCache()) return '<section class="ui-card bk-card" aria-labelledby="bk-h3">' + head + '<div class="ui-banner is-info">This browser cannot keep slides offline here.</div></section>';
    return '<section class="ui-card bk-card bk-off" aria-labelledby="bk-h3">' + head + appStatusHTML() + '<ul class="off-list">' + Object.keys(SUBJ).map(offRow).join('') + '</ul>'
      + '<div class="off-usage"><div class="off-usage-t"><span>Storage used</span><span id="bk-usage">Checking...</span></div><div class="ui-progress is-thin" aria-hidden="true"><span id="bk-usebar" style="width:0%"></span></div></div></section>';
  }
  function setRow(sb, state, pct) {
    const st = document.querySelector('[data-offst="' + sb + '"]'), bar = document.querySelector('[data-offbar="' + sb + '"]'), btn = document.querySelector('[data-off="' + sb + '"]');
    if (!st) return;
    const cls = { none: 'is-neutral', saving: 'is-info', saved: 'is-success', partial: 'is-warning' }[state];
    st.className = 'ui-pill ' + cls;
    st.textContent = state === 'saving' ? 'Saving ' + pct + '%' : state === 'saved' ? 'Saved' : state === 'partial' ? pct + '% saved' : 'Not saved';
    if (bar) bar.style.width = (state === 'none' ? 0 : pct) + '%';
    if (btn) { btn.disabled = state === 'saving'; btn.textContent = state === 'saved' ? 'Remove' : state === 'saving' ? 'Saving' : 'Save'; btn.setAttribute('data-offact', state === 'saved' ? 'remove' : 'save'); }
    lang(st.closest('.off-row'));
  }
  async function cachedShare(sb) {
    try {
      const c = await caches.open(OFFLINE_CACHE), re = new RegExp('/assets/' + sb + '-slides/.+\\.webp$');
      // Count only files this subject's decks still use, and round down: 99.6% is not "Saved", so Save stays offered.
      const want = new Set(slideUrls(sb).map(u => new URL(u, location.href).pathname)), total = want.size;
      const n = (await c.keys()).filter(r => { const p = new URL(r.url).pathname; return re.test(p) && want.has(p); }).length;
      return !total ? 0 : n >= total ? 100 : Math.floor(n / total * 100);
    } catch (e) { return 0; }
  }
  // A save still running (the page was left and opened again) shows its progress, not the cache's share.
  async function refreshRows() { for (const sb of Object.keys(SUBJ)) { if (job && job.sb === sb) { setRow(sb, 'saving', Math.floor((job.done + job.fail) / job.total * 100)); continue; } const p = await cachedShare(sb); if (job && job.sb === sb) continue; setRow(sb, p >= 100 ? 'saved' : p > 0 ? 'partial' : 'none', p); } }
  let job = null, removing = null;
  async function saveOffline(sb) {
    if (job) { say('Already saving slides. Wait for it to finish.'); return; }
    const urls = slideUrls(sb);
    if (removing === sb) { say('Still removing these slides. Try again in a moment.'); return; }
    job = { sb, done: 0, fail: 0, full: false, total: urls.length || 1 };
    setRow(sb, 'saving', 0);
    let cache; try { cache = await caches.open(OFFLINE_CACHE); } catch (e) { job = null; setRow(sb, 'none', 0); say('This browser would not let the app store slides.'); return; }
    let i = 0;
    const worker = async () => {
      while (i < urls.length && !job.full) {
        const u = urls[i++];
        try { if (!(await cache.match(u))) { const r = await fetch(u, { headers: { 'x-offline-save': '1' } }); if (!r.ok) throw new Error(r.status); await cache.put(u, r); } job.done++; }
        catch (e) { job.fail++; if (e && (e.name === 'QuotaExceededError' || e.code === 22)) job.full = true; }
        if ((job.done + job.fail) % 12 === 0) setRow(sb, 'saving', Math.floor((job.done + job.fail) / urls.length * 100));
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    const failed = job.fail, full = job.full; job = null;
    say(full ? 'Storage is full, so saving stopped. Remove saved slides for another subject, or free space on this device, then tap Save again.' : failed ? 'Some ' + SUBJ[sb][0] + ' slides could not be downloaded. Tap Save again to fill the gaps.' : 'All ' + count(sb) + ' ' + SUBJ[sb][0] + ' slides are saved for offline use.');
    await refreshRows(); usage();
  }
  async function removeOffline(sb) {
    // One remove at a time, and never while the same subject is being saved.
    if (removing || (job && job.sb === sb)) return;
    removing = sb;
    try {
      const re = new RegExp('/assets/' + sb + '-slides/.+\\.webp$');
      for (const name of (await caches.keys()).filter(n => n === OFFLINE_CACHE || n.startsWith('econ-app-'))) {
        const c = await caches.open(name);
        await Promise.all((await c.keys()).filter(r => re.test(new URL(r.url).pathname)).map(r => c.delete(r)));
      }
      say(SUBJ[sb][0] + ' slides removed from this device.');
    } catch (e) { say('Could not remove the saved slides.'); }
    removing = null;
    await refreshRows(); usage();
  }
  async function usage() {
    const el = document.getElementById('bk-usage'), bar = document.getElementById('bk-usebar');
    if (el) refreshRows();
    if (!el || !navigator.storage || !navigator.storage.estimate) { if (el) el.textContent = 'Not available'; return; }
    try {
      const e = await navigator.storage.estimate(), used = (e.usage || 0) / 1048576, quota = (e.quota || 0) / 1048576;
      el.textContent = Math.round(used) + ' MB' + (quota ? ' of ' + (quota > 10240 ? Math.round(quota / 1024) + ' GB' : Math.round(quota) + ' MB') : '');
      if (bar) bar.style.width = (quota ? Math.max(1, Math.min(100, used / quota * 100)) : 0).toFixed(1) + '%';
    } catch (x) { el.textContent = 'Not available'; }
  }

  // A short pointer on each slides page.
  function decorate(id) {
    const sb = Object.keys(SUBJ).find(k => SUBJ[k][2] === id);
    if (!sb || !canCache()) return;
    const card = document.querySelector('#main .card, #main .notes'); if (!card || card.querySelector('.bk-hint')) return;
    const h1 = card.querySelector('h1'); if (!h1) return;
    h1.insertAdjacentHTML('afterend', '<p class="bk-hint">Going somewhere without internet? <a href="#backup">Save these slides offline</a>.</p>'); lang(card);
  }

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const b = t.closest('[data-bk]'); const v = b && b.getAttribute('data-bk');
    if (v === 'save') { makeBackup(); return; }
    if (v === 'confirm') { applyRestore(); return; }
    if (v === 'cancel') { pending = null; const box = document.getElementById('bk-pending'); if (box) { box.hidden = true; box.innerHTML = ''; } say('Restore cancelled. Nothing was changed.'); return; }
    const o = t.closest('[data-off]'); if (o) { const sb = o.getAttribute('data-off'); if (!SUBJ[sb]) return; if (o.getAttribute('data-offact') === 'remove') removeOffline(sb); else saveOffline(sb); }
  });
  document.addEventListener('change', e => { if (e.target && e.target.getAttribute && e.target.getAttribute('data-bk') === 'file') { readBackup(e.target.files && e.target.files[0]); e.target.value = ''; } });
  ['dragenter', 'dragover'].forEach(ev => document.addEventListener(ev, e => { const d = e.target.closest && e.target.closest('[data-bk-drop]'); if (!d) return; e.preventDefault(); d.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach(ev => document.addEventListener(ev, e => { const d = e.target.closest && e.target.closest('[data-bk-drop]'); if (!d) return; e.preventDefault(); d.classList.remove('is-over'); if (ev === 'drop' && e.dataTransfer && e.dataTransfer.files[0]) readBackup(e.dataTransfer.files[0]); }));

  // Tell the reader when the connection drops or comes back, so a missing video or slide is not a surprise.
  window.addEventListener('offline', () => say('You are offline. Saved pages, practice and your progress still work.'));
  window.addEventListener('online', () => say('Back online.'));
  window.OFFLINE = { backupPage, decorate, usage, savedKeys, appReady };
})();
