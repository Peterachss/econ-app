// Exam countdown and daily plan. You set the date of each exam; the page counts the days and picks today's topics
// for the current subject from the study tracker (never opened, due a revisit), your confidence marks and your best
// exam paper scores. Today's picks stay the same all day, so ticking one off does not reshuffle the list.
// The last 7 days before an exam are kept for full exam questions. Saved under econ-plan-v1, so Backup picks it up.
(function () {
  const KEY = 'econ-plan-v1';
  const SUBJ = [['econ', 'Economics HL'], ['biz', 'Business HL'], ['ess', 'ESS SL']];
  const FINAL_DAYS = 7, MAX_PER_DAY = 6, KEEP_DONE_DAYS = 30;
  const DAY_MS = 86400000;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const has = (o, k) => isObj(o) && Object.prototype.hasOwnProperty.call(o, k);
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => ymd(new Date());
  const parse = s => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '')); if (!m) return null;
    const d = new Date(+m[1], +m[2] - 1, +m[3]); return d.getMonth() === +m[2] - 1 ? d : null;
  };
  const daysTo = s => { const d = parse(s); if (!d) return null; const now = new Date(); now.setHours(0, 0, 0, 0); return Math.round((d - now) / DAY_MS); };
  const subj = () => (typeof MODE !== 'undefined' ? MODE : 'econ');
  const subjName = s => (SUBJ.find(x => x[0] === s) || SUBJ[0])[1];
  // Numbers inside a sentence go through VIREAD (# placeholders) so the Vietnamese version keeps them.
  const tr = h => (typeof trReadHTML === 'function' ? trReadHTML(h) : h);
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);

  function load() {
    let v = {}; try { v = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { v = {}; }
    if (!isObj(v)) v = {};
    return { d: isObj(v.d) ? v.d : {}, day: isObj(v.day) ? v.day : {}, done: isObj(v.done) ? v.done : {} };
  }
  function save(v) {
    // Old ticks are only clutter: keep the last month.
    const cut = ymd(new Date(Date.now() - KEEP_DONE_DAYS * DAY_MS));
    Object.keys(v.done).forEach(k => { if (k < cut) delete v.done[k]; });
    try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { if (window.toast) toast('Your plan could not be saved in this browser.'); return false; }
  }
  const dateOf = s => { const d = load().d[s]; return parse(d) ? d : ''; };
  const daysLeft = s => { const d = dateOf(s); return d ? daysTo(d) : null; };
  function setDate(s, val) {
    if (!SUBJ.some(x => x[0] === s)) return;
    const v = load();
    if (parse(val)) v.d[s] = val; else delete v.d[s];
    delete v.day[s];
    save(v);
  }

  // ---- Picking today's topics ----
  const topics = () => (typeof T !== 'undefined' ? T : []).filter(t => !window.PROG || PROG.levelOK(t));
  function infoOf(t) {
    const TR = window.TRACKER, seen = TR ? TR.lastSeen(t.id) : null, d = seen ? TR.daysSince(seen.l) : null;
    const conf = window.PROG ? PROG.confOf(t.id) : 0, best = TR ? TR.bestPaper(t.id) : null;
    const due = !!TR && d !== null && d >= TR.REVISIT_DAYS[conf], weak = best !== null && best < 50;
    let score = 0;
    if (d === null) score += 4;
    score += conf === 0 ? 3 : conf === 1 ? 2 : 0;
    if (due) score += 2;
    if (weak) score += 2;
    if (d !== null) score += Math.min(2, d / 7);
    const why = d === null ? 'new' : due ? 'due' : weak ? 'weak' : conf === 1 ? 'rev' : conf === 0 ? 'unmarked' : 'fresh';
    return { t, d, conf, best, due, weak, score, why, need: conf < 2 || due || weak };
  }
  function ranked() {
    return topics().map((t, i) => Object.assign(infoOf(t), { i })).sort((a, b) => b.score - a.score || a.i - b.i);
  }
  // How many topics a day: what still needs work, spread over the days before the final week.
  function perDay(need, left) {
    if (left <= FINAL_DAYS) return Math.min(2, Math.max(1, need));
    return Math.min(MAX_PER_DAY, Math.max(1, Math.ceil(need / (left - FINAL_DAYS))));
  }
  function todayPlan(s) {
    const left = daysLeft(s), list = ranked(), need = list.filter(x => x.need).length;
    if (left === null || left < 0) return { left, need, items: [] };
    const k = perDay(need, left), v = load(), t = today(), sig = dateOf(s) + '|' + (window.PROG ? PROG.level() : '');
    const kept = v.day[s];
    let ids;
    if (isObj(kept) && kept.t === t && kept.sig === sig && Array.isArray(kept.ids)) ids = kept.ids.filter(id => list.some(x => x.t.id === id));
    if (!ids || !ids.length) {
      ids = list.slice(0, k).map(x => x.t.id);
      v.day[s] = { t, sig, ids }; save(v);
    }
    return { left, need, k: ids.length, items: ids.map(id => list.find(x => x.t.id === id)) };
  }
  const doneToday = () => { const d = load().done[today()]; return isObj(d) ? d : {}; };
  function toggleDone(id, on) {
    const v = load(), t = today();
    if (!isObj(v.done[t])) v.done[t] = {};
    if (on) v.done[t][id] = 1; else delete v.done[t][id];
    save(v);
  }

  // ---- Markup ----
  function tileHTML(s, cur) {
    const d = dateOf(s), left = d ? daysTo(d) : null;
    let big;
    if (left === null) big = '<b class="pl-n is-empty">-</b><span class="pl-u">No date set</span>';
    else if (left < 0) big = '<b class="pl-n is-empty">-</b><span class="pl-u">Exam date has passed</span>';
    else if (left === 0) big = '<b class="pl-n">0</b><span class="pl-u">Exam is today</span>';
    else big = '<b class="pl-n">' + left + '</b><span class="pl-u">' + (left === 1 ? 'day left' : 'days left') + '</span>';
    return '<div class="pl-tile' + (cur ? ' is-cur' : '') + '" data-pl-tile="' + s + '"><span class="pl-s">' + subjName(s) + '</span><div class="pl-big">' + big + '</div>'
      + '<label class="pl-lab"><span>Exam date</span><input type="date" class="pl-date" data-pl-date="' + s + '" value="' + esc(d) + '" min="' + today() + '"></label></div>';
  }
  function whyHTML(x) {
    if (x.why === 'weak') return '<span class="pl-tag is-warn"><span>Best paper</span> <span>' + x.best + '%</span></span>';
    const L = { new: ['Never opened', 'is-warn'], due: ['Due a revisit', 'is-warn'], rev: ['Still reviewing', ''], unmarked: ['Not marked yet', ''], fresh: ['Keep it fresh', 'is-ok'] }[x.why];
    return '<span class="pl-tag ' + L[1] + '">' + L[0] + '</span>';
  }
  function rowHTML(x, done) {
    const t = x.t, num = (typeof NUM !== 'undefined' && NUM[t.id]) || '', hasPaper = window.PAPERS && has(PAPERS.STEMS, t.id);
    return '<li class="pl-row' + (done ? ' is-done' : '') + '">'
      + '<label class="pl-tick"><input type="checkbox" data-pl-done="' + esc(t.id) + '"' + (done ? ' checked' : '') + ' aria-label="Done: ' + esc(t.title) + '"></label>'
      + '<div class="pl-main"><a class="pl-topic" href="#' + esc(t.id) + '"><span class="pl-num">' + esc(num) + '</span> <span>' + esc(t.title) + '</span></a>' + whyHTML(x) + '</div>'
      + '<div class="pl-acts"><a class="ui-btn ui-btn-sec" href="#' + esc(t.id) + '">Revise</a>'
      + (hasPaper ? '<a class="ui-btn ui-btn-ter" href="#quiz" data-pp-go="p1" data-pp-id="' + esc(t.id) + '">Exam question</a>' : '') + '</div></li>';
  }
  function todayHTML(s) {
    const P = todayPlan(s), name = subjName(s);
    const head = '<div class="pl-hd"><h2>Today\'s plan</h2><span class="pl-hd-s">' + name + '</span></div>';
    if (P.left === null) return '<section class="ui-card pl-today">' + head + '<div class="ui-banner is-info"><span>Add your exam date above to get a daily plan for this subject.</span></div></section>';
    if (P.left < 0) return '<section class="ui-card pl-today">' + head + '<div class="ui-banner is-info"><span>This exam date has passed. Change it above if your exam moved.</span></div></section>';
    let lead;
    if (P.left <= FINAL_DAYS) lead = '<div class="ui-banner is-warning"><span>Final week. Do one full exam question a day on your weakest topics and mark it with the mark scheme.</span></div>';
    else if (!P.need) lead = '<p class="pl-lead">' + tr('Every topic is marked confident. One topic a day keeps them fresh.') + '</p>';
    else lead = '<p class="pl-lead">' + tr(plural(P.need, 'topic still needs', 'topics still need') + ' work and ' + plural(P.left - FINAL_DAYS, 'day is', 'days are') + ' left before the final week. ' + plural(P.k, 'topic a day keeps', 'topics a day keep') + ' you on track.') + '</p>';
    const done = doneToday(), n = P.items.filter(x => done[x.t.id]).length, pct = P.items.length ? Math.round(n / P.items.length * 100) : 0;
    const cards = window.STUDY ? STUDY.dueCount() : 0;
    return '<section class="ui-card pl-today">' + head + lead
      + '<ol class="pl-list">' + P.items.map(x => rowHTML(x, !!done[x.t.id])).join('') + '</ol>'
      + '<div class="pl-foot"><div class="ui-progress" role="progressbar" aria-label="Done today" aria-valuemin="0" aria-valuemax="' + P.items.length + '" aria-valuenow="' + n + '"><span style="width:' + pct + '%"></span></div>'
      + '<p class="pl-count"><span>' + n + '</span> / <span>' + P.items.length + '</span> <span>done today</span></p></div>'
      + (cards ? '<a class="pl-cards" href="#quiz" data-trk-due><b>' + cards + '</b> <span>' + (cards === 1 ? 'flashcard due today' : 'flashcards due today') + '</span></a>' : '')
      + (n === P.items.length && P.items.length ? '<div class="ui-banner is-success"><span>Today\'s plan is done. Tomorrow\'s topics appear after midnight.</span></div>' : '')
      + '</section>';
  }
  function page() {
    const s = subj();
    return '<div class="pl">'
      + '<section class="pl-tiles" aria-label="Exam dates">' + SUBJ.map(x => tileHTML(x[0], x[0] === s)).join('') + '</section>'
      + todayHTML(s)
      + '<p class="pl-note">Topics you have never opened, have not marked, are due a revisit or scored badly on in an exam paper come first. Mark your confidence on each topic page and the plan follows it. The last 7 days before an exam are kept for full exam questions. See every topic in the <a href="#tracker">Study tracker</a>.</p>'
      + '</div>';
  }
  // Home page button: days to this subject's exam, or a plain link when no date is set.
  function heroHTML() {
    const left = daysLeft(subj());
    if (left === null || left < 0) return '<a class="rv-btn-outline" href="#plan">Exam countdown</a>';
    if (left === 0) return '<a class="rv-btn-outline" href="#plan">Exam is today</a>';
    return '<a class="rv-btn-outline" href="#plan"><b>' + left + '</b> <span>' + (left === 1 ? 'day to the exam' : 'days to the exam') + '</span></a>';
  }

  // ---- Events: redraw the counts and today's list in place. The date box itself is never replaced, because
  // browsers fire change while a date is still being typed and a new box would lose the cursor.
  function refresh(focusSel) {
    const root = document.querySelector('#main .pl'); if (!root) return;
    const tmp = document.createElement('div'); tmp.innerHTML = page();
    tmp.querySelectorAll('[data-pl-tile]').forEach(nt => {
      const ot = root.querySelector('[data-pl-tile="' + nt.getAttribute('data-pl-tile') + '"]'); if (!ot) return;
      ot.className = nt.className; ot.querySelector('.pl-big').replaceWith(nt.querySelector('.pl-big'));
    });
    const oldDay = root.querySelector('.pl-today'), newDay = tmp.querySelector('.pl-today');
    if (oldDay && newDay) oldDay.replaceWith(newDay);
    if (window.applyLang) applyLang(root);
    const el = focusSel && root.querySelector(focusSel); if (el && document.activeElement !== el) el.focus({ preventScroll: true });
  }
  document.addEventListener('change', e => {
    const el = e.target; if (!el || !el.getAttribute) return;
    const s = el.getAttribute('data-pl-date');
    if (s) { setDate(s, el.value); refresh(); return; }
    const id = el.getAttribute('data-pl-done');
    if (id) { toggleDone(id, el.checked); refresh('[data-pl-done="' + id + '"]'); }
  });

  window.PLAN = { page, heroHTML, daysLeft, dateOf, setDate, todayPlan, toggleDone, perDay, FINAL_DAYS };
})();
