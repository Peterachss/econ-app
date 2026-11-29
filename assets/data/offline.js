// Backup and restore of everything this app saves in the browser, in one file, and "Save slides offline"
// for a whole subject (stored in its own cache, which the service worker serves when there is no connection).
(function () {
  const PREFIX = /^(econ-|ess-und$)/;
  const OFFLINE_CACHE = 'econ-slides-offline';
  const MB_PER_SLIDE = { econ: 0.14, biz: 0.18, ess: 0.24 };
  const SUBJ = { econ: ['Economics', 'ECON_SLIDES', 'econslides'], biz: ['Business', 'BIZ_SLIDES', 'bizslides'], ess: ['ESS', 'ESS_SLIDES', 'essslides'] };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = m => { if (window.toast) toast(m); };
  const lang = el => { if (el && window.applyLang) applyLang(el); };
  const crumb = () => { try { return typeof refCrumb !== 'undefined' ? refCrumb : ''; } catch (e) { return ''; } };

  // ---- Backup ----
  function savedKeys() { const out = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && PREFIX.test(k)) out.push(k); } } catch (e) { /* storage blocked */ } return out.sort(); }
  const LABELS = { 'econ-done': 'Studied topics', 'econ-quiz': 'Self-test results', 'econ-srs-v1': 'Due today (spaced repetition)', 'econ-mistakes-v1': 'Mistakes notebook', 'econ-slide-notes-v1': 'Slide notes', 'econ-slide-flags-v1': 'Flagged slides', 'econ-confidence-v1': 'Confidence', 'econ-bizund-v1': 'Business checklist', 'ess-und': 'ESS checklist', 'econ-cards-v1': 'Your flashcards', 'econ-concepts-v1': 'Concept plans', 'econ-level-v1': 'Level filter', 'econ-theme-v1': 'Theme', 'econ-mode': 'Subject', 'econ-lang': 'Language' };
  function backupPage() {
    const keys = savedKeys(), named = keys.filter(k => LABELS[k]).map(k => LABELS[k]);
    return '<div class="card notes">' + crumb() + '<h1>Backup and restore</h1><p class="what">Everything you save in this app (ticks, notes, flags, flashcards, test results and settings) lives in this browser only. Download one backup file to move it to another device or keep it safe, then restore it there.</p>'
      + '<section><h3>Back up</h3><p>' + (keys.length ? 'This browser has ' + keys.length + ' saved item' + (keys.length === 1 ? '' : 's') + (named.length ? ': ' + esc(named.join(', ')) + '.' : '.') : 'Nothing is saved in this browser yet.') + '</p><p><button type="button" class="pill" data-bk="save"' + (keys.length ? '' : ' disabled') + '>Download backup (.json)</button></p></section>'
      + '<section><h3>Restore</h3><p>Choose a backup file from this app. It replaces what is saved here now, so download a backup of this browser first if you want to keep it.</p><p><label class="bk-file">Backup file <input type="file" accept=".json,application/json" data-bk="file"></label></p></section>'
      + offlineSection() + '</div>';
  }
  // Each saved key has a known shape; a backup value of the wrong shape is skipped so no page breaks.
  const PLAIN = { 'econ-mode': /^(econ|biz|ess)$/, 'econ-lang': /^(en|vi)$/, 'econ-last': /^[\w-]{1,40}$/, 'econ-theme-v1': /^(light|dark)$/ };
  const OBJ_OF_OBJ = /^(econ-bizund-v1|econ-concepts-v1|econ-srs-v1|econ-mistakes-v1|ess-und)$/;
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  function shapeOK(k, raw) {
    if (typeof raw !== 'string' || raw.length > 5e6) return false;
    if (Object.prototype.hasOwnProperty.call(PLAIN, k)) return PLAIN[k].test(raw);
    let v; try { v = JSON.parse(raw); } catch (e) { return false; }
    if (k === 'econ-cards-v1') return Array.isArray(v) && v.every(isObj);
    if (k === 'econ-level-v1') return v === 'all' || v === 'sl' || v === 'hl';
    if (OBJ_OF_OBJ.test(k)) return isObj(v) && Object.values(v).every(isObj);
    if (k === 'econ-slide-notes-v1' || k === 'econ-quiz') return isObj(v) && Object.values(v).every(x => typeof x === 'string');
    if (isObj(v)) return Object.values(v).every(x => x === null || ['string', 'number', 'boolean'].includes(typeof x) || isObj(x));
    return ['string', 'number', 'boolean'].includes(typeof v);
  }
  function makeBackup() {
    const data = {}; savedKeys().forEach(k => { try { data[k] = localStorage.getItem(k); } catch (e) { /* skip */ } });
    const name = 'revision-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    const txt = JSON.stringify({ app: 'econ-app', version: 1, saved: new Date().toISOString(), data }, null, 1);
    if (typeof downloadText === 'function') downloadText(name, txt, 'application/json'); else say('Download is not available here.');
  }
  function restore(file) {
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) { say('That file is too large to be a backup from this app.'); return; }
    const rd = new FileReader();
    rd.onerror = () => say('Could not read that file.');
    rd.onload = () => {
      let obj; try { obj = JSON.parse(rd.result); } catch (e) { say('That file is not a valid backup.'); return; }
      if (!obj || obj.app !== 'econ-app' || !obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data)) { say('That file is not a backup from this app.'); return; }
      const keys = Object.keys(obj.data).filter(k => PREFIX.test(k) && shapeOK(k, obj.data[k]));
      if (!keys.length) { say('That backup is empty.'); return; }
      const when = typeof obj.saved === 'string' ? obj.saved.slice(0, 10) : 'an unknown date';
      if (!confirm('Replace what is saved in this browser with the backup from ' + when + ' (' + keys.length + ' items)? This cannot be undone.')) return;
      const before = {}; savedKeys().forEach(k => { before[k] = localStorage.getItem(k); });
      try { Object.keys(before).forEach(k => localStorage.removeItem(k)); keys.forEach(k => localStorage.setItem(k, obj.data[k])); }
      catch (e) {
        // Put back exactly what was there, so a full storage never leaves a half-restored app.
        try { savedKeys().forEach(k => localStorage.removeItem(k)); Object.keys(before).forEach(k => localStorage.setItem(k, before[k])); } catch (x) { /* nothing more can be done */ }
        say('Could not restore: this browser is out of space. Nothing was changed.'); return;
      }
      say('Backup restored. Reloading.'); setTimeout(() => location.reload(), 700);
    };
    rd.readAsText(file);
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
  function offlineSection() {
    if (!canCache()) return '<section><h3>Slides offline</h3><p>This browser cannot keep slides offline here.</p></section>';
    return '<section><h3>Slides offline</h3><p>Notes and pages already work offline after your first visit. Slide pictures are large, so you choose which subjects to keep.</p><div class="bk-off">'
      + Object.keys(SUBJ).map(sb => '<p><button type="button" class="reset" data-off="' + sb + '">Save ' + SUBJ[sb][0] + ' slides offline (' + count(sb) + ' slides, about ' + Math.round(count(sb) * MB_PER_SLIDE[sb]) + ' MB)</button> <span class="bk-st" data-offst="' + sb + '"></span></p>').join('')
      + '<p><button type="button" class="reset" data-off="clear">Remove saved slides</button> <span class="bk-st" id="bk-usage"></span></p></div></section>';
  }
  let job = null;
  async function saveOffline(sb) {
    if (job) { say('Already saving slides. Wait for it to finish.'); return; }
    const urls = slideUrls(sb), mb = Math.round(count(sb) * MB_PER_SLIDE[sb]);
    if (!confirm('Download ' + count(sb) + ' ' + SUBJ[sb][0] + ' slides (about ' + mb + ' MB) to use without internet? Use Wi-Fi if you can.')) return;
    const st = document.querySelector('[data-offst="' + sb + '"]');
    job = { sb, done: 0, fail: 0 };
    let cache; try { cache = await caches.open(OFFLINE_CACHE); } catch (e) { job = null; say('This browser would not let the app store slides.'); return; }
    let i = 0;
    const worker = async () => {
      while (i < urls.length) {
        const u = urls[i++];
        try { if (!(await cache.match(u))) { const r = await fetch(u, { headers: { 'x-offline-save': '1' } }); if (!r.ok) throw new Error(r.status); await cache.put(u, r); } job.done++; }
        catch (e) { job.fail++; }
        if ((job.done + job.fail) % 20 === 0 && st && st.isConnected) st.textContent = 'Saved ' + Math.floor(job.done / 2) + ' of ' + count(sb);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    const msg = job.fail ? 'Saved ' + Math.floor(job.done / 2) + ' slides; ' + Math.ceil(job.fail / 2) + ' could not be downloaded. Try again to fill the gaps.' : 'All ' + count(sb) + ' ' + SUBJ[sb][0] + ' slides are saved for offline use.';
    const s2 = document.querySelector('[data-offst="' + sb + '"]'); if (s2) s2.textContent = msg;
    say(msg); job = null; usage();
  }
  async function clearOffline() {
    if (!confirm('Remove all slides saved for offline use? You can save them again later.')) return;
    try {
      await caches.delete(OFFLINE_CACHE);
      // Slides you only viewed are kept in the app cache too; remove those as well.
      for (const name of (await caches.keys()).filter(n => n.startsWith('econ-app-'))) {
        const c = await caches.open(name);
        await Promise.all((await c.keys()).filter(r => /\/assets\/(econ|biz|ess)-slides\/.+\.webp$/.test(new URL(r.url).pathname)).map(r => c.delete(r)));
      }
      say('Saved slides removed.');
    } catch (e) { say('Could not remove the saved slides.'); }
    document.querySelectorAll('[data-offst]').forEach(s => { s.textContent = ''; }); usage();
  }
  async function usage() {
    const el = document.getElementById('bk-usage'); if (!el || !navigator.storage || !navigator.storage.estimate) return;
    try { const e = await navigator.storage.estimate(); el.textContent = 'This app uses about ' + Math.round((e.usage || 0) / 1048576) + ' MB on this device.'; } catch (x) { /* unknown */ }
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
    const b = t.closest('[data-bk="save"]'); if (b) { makeBackup(); return; }
    const o = t.closest('[data-off]'); if (o) { const v = o.getAttribute('data-off'); if (v === 'clear') clearOffline(); else if (SUBJ[v]) saveOffline(v); }
  });
  document.addEventListener('change', e => { if (e.target && e.target.getAttribute && e.target.getAttribute('data-bk') === 'file') { restore(e.target.files && e.target.files[0]); e.target.value = ''; } });

  window.OFFLINE = { backupPage, decorate, usage, savedKeys };
})();
