// Study tracker: which topics you have covered and how recently. Every topic page you open is logged here
// (date of the last visit and how many visits), next to your confidence mark and your best exam paper score.
// Everything is saved in this browser under econ-visits-v1, so Backup picks it up.
(function () {
  const KEY = 'econ-visits-v1', PAPERS_KEY = 'econ-papers-v1';
  // Days before a topic is flagged for a revisit, by confidence: not started, reviewing, confident.
  const REVISIT_DAYS = [14, 7, 21];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const load = k => { try { const v = JSON.parse(localStorage.getItem(k) || '{}'); return isObj(v) ? v : {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked: the tracker is optional */ } };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // Local calendar dates, so "today" rolls over at local midnight (not UTC).
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => ymd(new Date());
  const DAY_MS = 86400000;
  const daysSince = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); if (!m) return null;
    const then = new Date(+m[1], +m[2] - 1, +m[3]), now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.max(0, Math.round((now - then) / DAY_MS));
  };
  const topics = () => (typeof T !== 'undefined' ? T : []);
  const isTopic = id => typeof ALLT !== 'undefined' ? ALLT.some(t => t.id === id) : topics().some(t => t.id === id);
  const levelOK = t => !window.PROG || PROG.levelOK(t);
  const confOf = id => (window.PROG ? PROG.confOf(id) : 0);
  const count = v => Math.max(0, parseInt(v, 10) || 0);

  // One visit per topic per day, so reloading a page does not inflate the count.
  function visit(id) {
    if (!id || !isTopic(id)) return;
    const v = load(KEY), prev = has(v, id) && isObj(v[id]) ? v[id] : {}, t = today();
    v[id] = { f: prev.f || t, l: t, n: prev.l === t ? Math.max(1, count(prev.n)) : count(prev.n) + 1 };
    save(KEY, v);
  }
  function lastSeen(id) { const v = load(KEY); return has(v, id) && isObj(v[id]) ? v[id] : null; }
  // "Today", "Yesterday", "3 days ago", "Never". The number form goes through VIREAD for Vietnamese.
  function agoText(d) { if (d === null) return 'Never'; if (d === 0) return 'Today'; if (d === 1) return 'Yesterday'; return d + ' days ago'; }
  function bestPaper(id) {
    const p = load(PAPERS_KEY), pre = (typeof MODE !== 'undefined' ? MODE : 'econ') + ':' + id + ':';
    let best = null;
    Object.keys(p).filter(k => k.indexOf(pre) === 0).forEach(k => {
      const r = p[k]; if (!isObj(r) || !(r.m > 0)) return;
      const pct = Math.round(count(r.b === undefined ? r.s : r.b) / r.m * 100); if (best === null || pct > best) best = Math.min(100, pct);
    });
    return best;
  }
  function rowOf(t) {
    const seen = lastSeen(t.id), d = seen ? daysSince(seen.l) : null, conf = confOf(t.id);
    return { t, d, n: seen ? count(seen.n) : 0, conf, due: d !== null && d >= REVISIT_DAYS[conf], best: bestPaper(t.id) };
  }
  let filter = 'all';
  const CONF_LABEL = ['Not started', 'Reviewing', 'Confident'];
  const CONF_CLS = ['is-none', 'is-rev', 'is-ok'];

  function tilesHTML(rows) {
    const conf = rows.filter(r => r.conf === 2).length, week = rows.filter(r => r.d !== null && r.d < 7).length;
    const due = rows.filter(r => r.due).length, cards = window.STUDY ? STUDY.dueCount() : 0;
    const tile = (n, label) => '<div class="trk-tile"><b>' + n + '</b><span>' + label + '</span></div>';
    return '<div class="trk-tiles">' + tile('<span>' + conf + '</span> / <span>' + rows.length + '</span>', 'Topics confident') + tile(week, 'Opened this week') + tile(due, 'Due a revisit')
      + '<a class="trk-tile is-link" href="#quiz" data-trk-due><b>' + cards + '</b><span>Flashcards due today</span></a></div>';
  }
  function rowHTML(r) {
    const t = r.t, num = (typeof NUM !== 'undefined' && NUM[t.id]) || '';
    return '<tr class="' + (r.due ? 'trk-due' : '') + '"><td class="trk-topic"><a href="#' + esc(t.id) + '"><span class="trk-num">' + esc(num) + '</span> <span>' + esc(t.title) + '</span></a>' + (t.hl ? ' <span class="trk-hl">HL</span>' : '') + '</td>'
      + '<td><span class="trk-conf ' + CONF_CLS[r.conf] + '">' + CONF_LABEL[r.conf] + '</span></td>'
      + '<td class="trk-c"><span>' + agoText(r.d) + '</span>' + (r.due ? ' <span class="trk-flag">Revisit</span>' : '') + '</td>'
      + '<td class="trk-c">' + r.n + '</td>'
      + '<td class="trk-c">' + (r.best === null ? '<span class="trk-dim">None yet</span>' : r.best + '%') + '</td></tr>';
  }
  function unitLabel(t) {
    try { if (typeof unitName === 'function') return unitName(t); } catch (e) { /* fall back to the raw unit */ }
    return String(t.unit || '');
  }
  function tableHTML(rows) {
    return '<div class="tw"><table class="trk-tbl"><tr><th>Topic</th><th>Confidence</th><th class="trk-c">Last opened</th><th class="trk-c">Visits</th><th class="trk-c">Best paper</th></tr>' + rows.map(rowHTML).join('') + '</table></div>';
  }
  function page() {
    const all = topics().filter(levelOK).map(rowOf);
    const age = r => (r.d === null ? 1e9 : r.d);
    const shown = filter === 'due' ? all.filter(r => r.due) : filter === 'new' ? all.filter(r => r.d === null) : filter === 'old' ? all.slice().sort((a, b) => age(b) - age(a)) : all;
    const chip = (v, label, n) => '<button type="button" class="ui-chip' + (filter === v ? ' on' : '') + '" data-trk-f="' + v + '" aria-pressed="' + (filter === v) + '">' + label + (n !== undefined ? '<b class="ui-count' + (n ? '' : ' is-zero') + '">' + n + '</b>' : '') + '</button>';
    let body;
    if (!shown.length) body = '<div class="ui-banner is-success">' + (filter === 'due' ? 'Nothing is due a revisit.' : 'You have opened every topic at least once.') + '</div>';
    else if (filter === 'old') body = tableHTML(shown);
    else {
      const groups = [];
      shown.forEach(r => { const u = unitLabel(r.t), g = groups.find(x => x.u === u); if (g) g.rows.push(r); else groups.push({ u, rows: [r] }); });
      body = groups.map(g => '<section class="trk-unit"><h3>' + esc(g.u) + '</h3>' + tableHTML(g.rows) + '</section>').join('');
    }
    return '<div class="trk">' + tilesHTML(all)
      + '<p class="trk-intro">Every topic page you open is logged here. A topic is due a revisit 7 days after you last opened it if you are still reviewing it, after 14 days if you have not marked it yet, and after 21 days if you are confident. Mark your confidence at the top of each topic page.</p>'
      + '<div class="trk-bar">' + (window.PROG ? PROG.levelHTML() : '') + '<div class="pq-chips trk-chips" role="group" aria-label="Show">' + chip('all', 'All topics') + chip('due', 'Due a revisit', all.filter(r => r.due).length) + chip('new', 'Never opened', all.filter(r => r.d === null).length) + chip('old', 'Longest ago first') + '</div></div>'
      + body + '</div>';
  }

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const f = t.closest('[data-trk-f]');
    if (f) { filter = f.getAttribute('data-trk-f'); if (typeof show === 'function') show('tracker'); const b = document.querySelector('[data-trk-f="' + filter + '"]'); if (b) b.focus({ preventScroll: true }); return; }
    // The flashcards tile opens Practice straight on the Due today deck (qmode is a shell global in 08-quiz.js).
    if (t.closest('[data-trk-due]')) { try { qmode = 'due'; } catch (err) { /* practice page not loaded */ } }
  });

  window.TRACKER = { visit, lastSeen, daysSince, agoText, page, bestPaper, REVISIT_DAYS };
})();
