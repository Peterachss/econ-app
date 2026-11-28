// Self-test upgrades: spaced repetition (SM-2) on key terms, a mistake notebook, fill-the-blank definitions,
// timed exam mode, and command-term hints on exam practice questions. All progress stays in this browser.
(function () {
  const KEY_SRS = 'econ-srs-v1', KEY_MIS = 'econ-mistakes-v1', KEY_CLZ = 'econ-cloze-v1', NEW_PER_DAY = 10;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = k => { try { const v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { if (window.toast) toast('Progress could not be saved in this browser.'); return false; } };
  const today = () => new Date().toISOString().slice(0, 10);
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const subj = () => (typeof MODE !== 'undefined' ? MODE : 'econ');
  // Flashcards you made from slides (studio-plus.js) come first, then the subject's key terms.
  const myCards = () => { try { const a = JSON.parse(localStorage.getItem('econ-cards-v1') || '[]'); return Array.isArray(a) ? a.filter(c => c && c.s === subj() && c.f && c.b).map(c => [esc(c.f), esc(c.b), 'Your card']) : []; } catch (e) { return []; } };
  const terms = () => { let base = []; try { base = subj() === 'biz' ? BIZTERMS : (subj() === 'ess' ? ESSTERMS : GLOSS); } catch (e) { base = []; } return myCards().concat(base); };
  const tid = t => subj() + ':term:' + t[0];
  const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  let srsCur = null, srsShow = false, clzCur = null, clzRes = null, timer = { left: 0, run: false, h: null, paper: null };

  // SM-2: grade 0-5. Below 3 restarts the interval; otherwise the interval grows by the ease factor.
  function sm2(c, g) {
    c = Object.assign({ ef: 2.5, n: 0, int: 0 }, c);
    if (g < 3) { c.n = 0; c.int = 1; }
    else { c.n += 1; c.int = c.n === 1 ? 1 : (c.n === 2 ? 6 : Math.round(c.int * c.ef)); }
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - g) * (0.08 + (5 - g) * 0.02)));
    c.due = addDays(c.int); return c;
  }
  function dueList() {
    const s = load(KEY_SRS), all = terms(), t = today(), due = [], fresh = [];
    let newToday = Object.values(s).filter(c => c.first === t).length;
    all.forEach(x => { const k = tid(x); if (has(s, k)) { if (s[k].due <= t) due.push(x); } else fresh.push(x); });
    return due.concat(fresh.slice(0, Math.max(0, NEW_PER_DAY - newToday)));
  }
  function dueCount() { return dueList().length; }
  function misCount() { const m = load(KEY_MIS), pre = subj() + ':'; return Object.keys(m).filter(k => k.indexOf(pre) === 0).length; }

  function modesExtra(qmode) {
    const b = (m, label) => '<button type="button" class="' + (qmode === m ? 'on' : '') + '" data-qm="' + m + '">' + label + '</button>';
    return b('due', 'Due today (' + dueCount() + ')') + b('mistakes', 'Mistakes (' + misCount() + ')') + b('cloze', 'Fill the blank') + b('timed', 'Timed exam');
  }

  function duePage(head) {
    const list = dueList();
    if (!list.length) return head + '<p class="obj">Nothing is due today. Come back tomorrow, or try Fill the blank.</p>';
    if (!srsCur || !list.some(x => x[0] === srsCur[0])) { srsCur = list[0]; srsShow = false; }
    const x = srsCur, c = load(KEY_SRS)[tid(x)];
    return head + '<p class="obj">' + list.length + ' cards due today. Say the definition in your head, then check.</p>' +
      '<div class="sr-card"><p class="sr-tag">' + (c ? 'Review' : 'New card') + (x[2] ? ' (' + esc(x[2]) + ')' : '') + '</p><p class="sr-term">' + esc(x[0]) + '</p>' +
      (srsShow ? '<p class="sr-def">' + plain(x[1]) + '</p><p class="sr-ask">How well did you know it?</p><div class="sr-grades"><button type="button" data-sr="1">Again</button><button type="button" data-sr="3">Hard</button><button type="button" data-sr="4">Good</button><button type="button" data-sr="5">Easy</button></div>'
        : '<button type="button" class="sr-show" data-sr="show">Show definition</button>') + '</div>';
  }

  function misPage(head) {
    const m = load(KEY_MIS), pre = subj() + ':', keys = Object.keys(m).filter(k => k.indexOf(pre) === 0);
    if (!keys.length) return head + '<p class="obj">No mistakes saved. Missed multiple-choice answers and recall questions you mark "To review" appear here until you get them right twice in a row.</p>';
    const rows = keys.map(k => {
      const p = k.split(':'), kind = p[1], id = p.slice(2).join(':'), streak = m[k].s || 0;
      if (kind === 'mcq' && typeof ESSMCQ !== 'undefined' && ESSMCQ[+id]) {
        const it = ESSMCQ[+id];
        return '<div class="mis-item"><p class="mis-q">' + esc(it.q) + '</p><div class="mis-opts">' + it.opts.map((o, i) => '<button type="button" data-mis="' + esc(k) + '" data-mis-opt="' + i + '">' + esc(o) + '</button>').join('') + '</div><p class="mis-st">Right ' + streak + ' of 2 times in a row</p></div>';
      }
      const t = (typeof T !== 'undefined' ? T : []).find(x => x.id === id);
      if (kind === 'recall' && t) return '<div class="mis-item"><p class="mis-q">' + esc((typeof NUM !== 'undefined' && NUM[id]) || '') + ' ' + plain(t.q) + '</p><details><summary>Show answer</summary><p>' + plain(t.a) + '</p></details><div class="mis-opts"><button type="button" data-mis="' + esc(k) + '" data-mis-ok="1">I got it right</button><button type="button" data-mis="' + esc(k) + '" data-mis-ok="0">Still unsure</button></div><p class="mis-st">Right ' + streak + ' of 2 times in a row</p></div>';
      return '';
    }).join('');
    return head + '<p class="obj">' + keys.length + ' to fix. Each one leaves this list after two right answers in a row.</p>' + rows;
  }

  function makeCloze() {
    const all = terms().filter(x => plain(x[1]).split(' ').length >= 6);
    if (!all.length) return null;
    const x = all[Math.floor(Math.random() * all.length)], words = plain(x[1]).split(' ');
    const stop = /^(which|where|there|their|these|those|about|other|being|would|could|should|because|between|through)$/i;
    const cand = words.map((w, i) => [w.replace(/[^A-Za-z-]/g, ''), i]).filter(([w]) => w.length >= 6 && !stop.test(w));
    if (!cand.length) return null;
    const [ans, i] = cand.sort((a, b) => b[0].length - a[0].length)[Math.floor(Math.random() * Math.min(3, cand.length))];
    const shown = words.map((w, j) => j === i ? w.replace(ans, '_____') : w).join(' ');
    return { term: x[0], text: shown, ans, full: plain(x[1]) };
  }
  function clozePage(head) {
    if (!clzCur) { clzCur = makeCloze(); clzRes = null; }
    const st = load(KEY_CLZ), score = (st.right || 0) + ' / ' + (st.total || 0);
    if (!clzCur) return head + '<p class="obj">No definitions available for this subject.</p>';
    return head + '<p class="obj">Type the missing word, exactly as the IB definition says it. Score: ' + score + '</p><div class="sr-card"><p class="sr-term">' + esc(clzCur.term) + '</p><p class="sr-def">' + esc(clzCur.text) + '</p>' +
      '<form class="clz-form" data-clz="1"><label class="clz-l"><span>Missing word</span><input type="text" id="clz-in" autocomplete="off" autocapitalize="off" spellcheck="false"' + (clzRes ? ' disabled' : '') + '></label>' + (clzRes ? '' : '<button type="submit">Check</button>') + '</form>' +
      (clzRes ? '<p class="clz-res">' + (clzRes.ok ? 'Correct.' : 'Not quite. The word is <b>' + esc(clzCur.ans) + '</b>.') + '</p><p class="sr-def">' + esc(clzCur.full) + '</p><button type="button" class="sr-show" data-clz-next="1">Next definition</button>' : '') + '</div>';
  }

  // Paper lengths: Economics (first exams 2022), Business Management (2024), ESS (2026). Check your own exam timetable.
  const PAPERS = {
    econ: [['Paper 1 (SL and HL)', 75], ['Paper 2 (SL and HL)', 105], ['Paper 3 (HL)', 105]],
    biz: [['Paper 1 (SL and HL)', 90], ['Paper 2 (SL and HL)', 90], ['Paper 3 (HL)', 75]],
    ess: [['Paper 1 (SL)', 60], ['Paper 2 (SL)', 120]]
  };
  const COMMAND = [
    ['Define', 'Give the precise meaning. Learn the IB wording word for word; no examples needed.'],
    ['Outline', 'Give a brief account or summary, without full explanation.'],
    ['Describe', 'Give a detailed account of what something is like.'],
    ['Explain', 'Give reasons or causes, step by step. Use a labelled diagram if one fits, and link each step with "because" or "so".'],
    ['Analyse', 'Break the issue into parts and show how they link. Use theory and a diagram.'],
    ['Examine', 'Look at the argument closely, uncovering assumptions and links between ideas.'],
    ['Compare', 'Give similarities between two or more things, referring to both throughout.'],
    ['Contrast', 'Give differences between two or more things, referring to both throughout.'],
    ['Discuss', 'Give a balanced review with a range of arguments, factors or hypotheses, and reach a conclusion.'],
    ['Evaluate', 'Weigh strengths and limitations, then make a clear, justified judgement.'],
    ['Justify', 'Give valid reasons or evidence to support an answer or conclusion.'],
    ['Recommend', 'Choose the best option for the case and justify it with evidence, saying why the others are weaker.'],
    ['Calculate', 'Work out a numerical answer and show all working, with units.'],
    ['Draw', 'Make an accurate, fully labelled diagram (axes, curves, equilibrium points).'],
    ['Identify', 'Pick out the answer from a number of possibilities.'],
    ['State', 'Give a specific name, value or brief answer, without explanation.']
  ];
  const cmdOf = q => { const w = (plain(q).match(/^[A-Za-z]+/) || [''])[0].toLowerCase(); return COMMAND.find(c => c[0].toLowerCase() === w) || null; };
  const fmtT = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  function timedPage(head) {
    const ps = PAPERS[subj()] || PAPERS.econ;
    const qs = (typeof T !== 'undefined' ? T : []).filter(t => t.q && (subj() === 'biz' ? t.unit[0] === 'B' : subj() === 'ess' ? t.unit[0] === 'E' : (t.unit[0] !== 'B' && t.unit[0] !== 'E')));
    const pick = timer.q && qs.find(t => t.id === timer.q) || null, cmd = pick && cmdOf(pick.q);
    return head + '<p class="obj">Pick a paper to start a countdown, then answer a real exam-style question under time pressure.</p>' +
      '<div class="tm-papers">' + ps.map((p, i) => '<button type="button" data-tm-paper="' + i + '" class="' + (timer.paper === i ? 'on' : '') + '">' + esc(p[0]) + ', ' + p[1] + ' min</button>').join('') + '</div>' +
      (timer.paper !== null ? '<div class="tm-box"><p class="tm-clock" id="tm-clock" aria-live="off">' + fmtT(timer.left) + '</p><div class="tm-ctl"><button type="button" data-tm="toggle">' + (timer.run ? 'Pause' : 'Start') + '</button><button type="button" data-tm="reset">Reset</button></div></div>' : '') +
      '<div class="tm-q"><button type="button" data-tm="q">' + (pick ? 'Another question' : 'Give me a question') + '</button>' + (pick ? '<p class="tm-qt"><b>' + esc((typeof NUM !== 'undefined' && NUM[pick.id]) || '') + ' ' + esc(pick.title) + '</b></p><p>' + plain(pick.q) + '</p>' + (cmd ? '<p class="cmd-hint"><b>' + cmd[0] + ':</b> ' + esc(cmd[1]) + '</p>' : '') + '<details><summary>Show model answer</summary><p>' + plain(pick.a) + '</p></details>' : '') + '</div>' +
      '<h3>Command terms</h3><dl class="cmd-list">' + COMMAND.map(c => '<div><dt>' + c[0] + '</dt><dd>' + esc(c[1]) + '</dd></div>').join('') + '</dl>' +
      '<p class="tm-note">Paper lengths follow the current IB guides (Economics 2022, Business Management 2024, ESS 2026). Check your school timetable for your exact sessions.</p>';
  }
  function tick() {
    if (!timer.run) return; timer.left -= 1;
    const el = document.getElementById('tm-clock'); if (el) el.textContent = fmtT(timer.left);
    if (timer.left <= 0) { timer.run = false; clearInterval(timer.h); timer.h = null; if (window.toast) toast('Time is up.'); const b = document.querySelector('[data-tm="toggle"]'); if (b) b.textContent = 'Start'; }
  }

  function page(qmode, modes, crumb) {
    const head = '<div class="card notes">' + crumb + '<h1>Self-test</h1>' + modes;
    const body = qmode === 'due' ? duePage(head) : qmode === 'mistakes' ? misPage(head) : qmode === 'cloze' ? clozePage(head) : timedPage(head);
    return body + '</div>';
  }
  const rerender = () => { if (typeof show === 'function') show('quiz'); };

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const sr = t.closest('[data-sr]');
    if (sr && srsCur) { const v = sr.getAttribute('data-sr'); if (v === 'show') { srsShow = true; rerender(); return; }
      const s = load(KEY_SRS), k = tid(srsCur), prev = has(s, k) ? s[k] : null; s[k] = sm2(prev, +v); if (!prev) s[k].first = today(); save(KEY_SRS, s); srsCur = null; srsShow = false; rerender(); return; }
    const mi = t.closest('[data-mis]');
    if (mi) { const k = mi.getAttribute('data-mis'), m = load(KEY_MIS); if (!has(m, k)) return; let ok;
      if (mi.hasAttribute('data-mis-opt')) { const id = +k.split(':')[2]; ok = typeof ESSMCQ !== 'undefined' && ESSMCQ[id] && ESSMCQ[id].a === +mi.getAttribute('data-mis-opt'); if (window.toast) toast(ok ? 'Correct.' : 'Not quite. Try it again later.'); }
      else ok = mi.getAttribute('data-mis-ok') === '1';
      m[k].s = ok ? (m[k].s || 0) + 1 : 0; if (m[k].s >= 2) { delete m[k]; if (window.toast) toast('Fixed: removed from your mistakes.'); } save(KEY_MIS, m); rerender(); return; }
    if (t.closest('[data-clz-next]')) { clzCur = null; clzRes = null; rerender(); return; }
    const tp = t.closest('[data-tm-paper]');
    if (tp) { const i = +tp.getAttribute('data-tm-paper'), p = (PAPERS[subj()] || PAPERS.econ)[i]; clearInterval(timer.h); timer = Object.assign(timer, { paper: i, left: p[1] * 60, run: false, h: null }); rerender(); return; }
    const tm = t.closest('[data-tm]');
    if (tm) { const a = tm.getAttribute('data-tm');
      if (a === 'toggle') { timer.run = !timer.run; if (timer.run) { clearInterval(timer.h); timer.h = setInterval(tick, 1000); } else { clearInterval(timer.h); timer.h = null; } tm.textContent = timer.run ? 'Pause' : 'Start'; return; }
      if (a === 'reset') { clearInterval(timer.h); const p = (PAPERS[subj()] || PAPERS.econ)[timer.paper]; timer.run = false; timer.h = null; timer.left = p ? p[1] * 60 : 0; rerender(); return; }
      if (a === 'q') { const qs = (typeof T !== 'undefined' ? T : []).filter(x => x.q && (subj() === 'biz' ? x.unit[0] === 'B' : subj() === 'ess' ? x.unit[0] === 'E' : (x.unit[0] !== 'B' && x.unit[0] !== 'E'))); if (qs.length) timer.q = qs[Math.floor(Math.random() * qs.length)].id; rerender(); return; } }
  });
  document.addEventListener('submit', e => {
    const f = e.target; if (!f.matches || !f.matches('[data-clz]')) return; e.preventDefault();
    const inp = document.getElementById('clz-in'); if (!inp || !clzCur) return;
    const ok = inp.value.trim().toLowerCase().replace(/[^a-z-]/g, '') === clzCur.ans.toLowerCase();
    const st = load(KEY_CLZ); st.total = (st.total || 0) + 1; if (ok) st.right = (st.right || 0) + 1; save(KEY_CLZ, st); clzRes = { ok }; rerender();
  });

  window.STUDY = {
    handles: m => ['due', 'mistakes', 'cloze', 'timed'].includes(m),
    modesExtra, page,
    // Called by the existing quiz handlers so missed answers land in the mistake notebook.
    recordMcq(gi, ok) { const m = load(KEY_MIS), k = subj() + ':mcq:' + gi; if (!ok) { m[k] = { s: 0, t: today() }; save(KEY_MIS, m); } },
    recordRecall(id, got) { const m = load(KEY_MIS), k = subj() + ':recall:' + id; if (!got) { m[k] = { s: 0, t: today() }; save(KEY_MIS, m); } else if (has(m, k)) { m[k].s = (m[k].s || 0) + 1; if (m[k].s >= 2) delete m[k]; save(KEY_MIS, m); } },
    // Adds a command-term hint under exam practice questions on topic pages.
    decorate() { document.querySelectorAll('#main .practice').forEach(sec => { if (sec.querySelector('.cmd-hint')) return; const q = sec.querySelector('p'); const c = q && cmdOf(q.textContent); if (c) q.insertAdjacentHTML('afterend', '<p class="cmd-hint"><b>' + c[0] + ':</b> ' + esc(c[1]) + '</p>'); }); },
    COMMAND, PAPERS
  };
})();
