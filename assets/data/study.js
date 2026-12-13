// Self-test upgrades: spaced repetition (SM-2) on key terms, a mistake notebook, fill-the-blank definitions,
// an untimed exam question bank, and command-term hints on exam practice questions. All progress stays in this browser.
(function () {
  const KEY_SRS = 'econ-srs-v1', KEY_MIS = 'econ-mistakes-v1', KEY_CLZ = 'econ-cloze-v1', NEW_PER_DAY = 10;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = k => { try { const v = JSON.parse(localStorage.getItem(k) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { if (window.toast) toast('Progress could not be saved in this browser.'); return false; } };
  // Local calendar dates (not UTC), so "today" rolls over at local midnight; toISOString() is a day behind early morning in UTC+7.
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => ymd(new Date());
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const subj = () => (typeof MODE !== 'undefined' ? MODE : 'econ');
  // Flashcards you made from slides (studio-plus.js) come first, then the subject's key terms.
  const myCards = () => { try { const a = JSON.parse(localStorage.getItem('econ-cards-v1') || '[]'); return Array.isArray(a) ? a.filter(c => c && c.s === subj() && c.f && c.b).map(c => [String(c.f), String(c.b), 'Your card', true]) : []; } catch (e) { return []; } };
  const terms = () => { let base = []; try { base = subj() === 'biz' ? BIZTERMS : (subj() === 'ess' ? ESSTERMS : GLOSS); } catch (e) { base = []; } return myCards().concat(base); };
  // Own cards keep the escaped front in their key, as older versions stored it, so saved review progress still matches.
  const tid = t => subj() + ':term:' + (t[3] === true ? esc(t[0]) : t[0]);
  const plain = h => String(h || '').replace(/<\/?[a-zA-Z][^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  // Your own cards (x[3] true) hold raw text: never run them through plain() or insert them unescaped.
  const defText = x => x[3] ? String(x[1]).replace(/\s+/g, ' ').trim() : plain(x[1]);
  const count = v => Math.max(0, parseInt(v, 10) || 0);
  let srsCur = null, srsSubj = null, srsShow = false, clzCur = null, clzSubj = null, clzRes = null, bankQ = null;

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
    // The daily new-card limit is per subject, so ten Economics cards do not lock Business or ESS.
    const pre = subj() + ':'; let newToday = Object.keys(s).filter(k => k.indexOf(pre) === 0 && s[k] && s[k].first === t).length;
    all.forEach(x => { const k = tid(x); if (has(s, k)) { if (s[k].due <= t) due.push(x); } else fresh.push(x); });
    return due.concat(fresh.slice(0, Math.max(0, NEW_PER_DAY - newToday)));
  }
  function dueCount() { return dueList().length; }
  // A definition missed anywhere in practice (flashcards, Endless, Quiz, Fill the blank, exam papers) comes back
  // in Due today: it is due now, its interval restarts and its ease drops, as an "Again" grade would. A term never
  // seen before does not use up the day's new-card allowance, and a second miss on the same day costs no more ease.
  function recordTerm(name, ok) {
    if (ok) return false;
    const x = terms().find(t => t[0] === name); if (!x) return false;
    const s = load(KEY_SRS), k = tid(x), prev = has(s, k) && s[k] && typeof s[k] === 'object' ? s[k] : null;
    const c = Object.assign({ ef: 2.5, n: 0, int: 0 }, prev), again = !!prev && prev.due === today() && !count(prev.n);
    s[k] = Object.assign(c, { n: 0, int: 0, ef: again ? c.ef : Math.max(1.3, c.ef - 0.2), due: today(), miss: count(c.miss) + 1 });
    return save(KEY_SRS, s);
  }
  function misCount() { const m = load(KEY_MIS), pre = subj() + ':'; return Object.keys(m).filter(k => k.indexOf(pre) === 0).length; }

  function modesExtra(qmode) {
    const b = (m, label) => '<button type="button" class="' + (qmode === m ? 'on' : '') + '" data-qm="' + m + '">' + label + '</button>';
    return b('due', 'Due today (' + dueCount() + ')') + b('mistakes', 'Mistakes (' + misCount() + ')') + b('cloze', 'Fill the blank') + b('bank', 'Exam questions');
  }

  function duePage(head) {
    const list = dueList();
    if (!list.length) return head + '<p class="obj">Nothing is due today. Come back tomorrow, or try Fill the blank.</p>';
    // The current card must also belong to this subject: terms such as 'Economies of scale' exist in more than one.
    if (!srsCur || srsSubj !== subj() || !list.some(x => tid(x) === tid(srsCur))) { srsCur = list[0]; srsSubj = subj(); srsShow = false; }
    const x = srsCur, c = load(KEY_SRS)[tid(x)];
    return head + '<p class="obj">' + list.length + ' cards due today. Say the definition in your head, then check.</p>' +
      '<div class="sr-card"><p class="sr-tag">' + (c ? (c.miss && !count(c.n) ? 'Missed in practice' : 'Review') : 'New card') + (x[2] ? ' (' + esc(x[2]) + ')' : '') + '</p><p class="sr-term">' + esc(x[0]) + '</p>' +
      (srsShow ? '<p class="sr-def">' + (x[3] ? esc(defText(x)) : plain(x[1])) + '</p><p class="sr-ask">How well did you know it?</p><div class="sr-grades"><button type="button" data-sr="1">Again</button><button type="button" data-sr="3">Hard</button><button type="button" data-sr="4">Good</button><button type="button" data-sr="5">Easy</button></div>'
        : '<button type="button" class="sr-show" data-sr="show">Show definition</button>') + '</div>';
  }

  function misPage(head) {
    const m = load(KEY_MIS), pre = subj() + ':', keys = Object.keys(m).filter(k => k.indexOf(pre) === 0);
    if (!keys.length) return head + '<p class="obj">No mistakes saved. Missed multiple-choice answers, recall questions you mark "To review" and maths drill questions you get wrong appear here until you get them right twice in a row.</p>';
    const rows = keys.map(k => {
      const p = k.split(':'), kind = p[1], id = p.slice(2).join(':'), streak = count(m[k] && m[k].s);
      if (kind === 'mcq' && typeof ESSMCQ !== 'undefined' && ESSMCQ[+id]) {
        const it = ESSMCQ[+id];
        return '<div class="mis-item"><p class="mis-q">' + esc(it.q) + '</p><div class="mis-opts">' + it.opts.map((o, i) => '<button type="button" data-mis="' + esc(k) + '" data-mis-opt="' + i + '">' + esc(o) + '</button>').join('') + '</div><p class="mis-st">Right ' + streak + ' of 2 times in a row</p></div>';
      }
      const t = (typeof T !== 'undefined' ? T : []).find(x => x.id === id);
      if (kind === 'recall' && t) return '<div class="mis-item"><p class="mis-q">' + esc((typeof NUM !== 'undefined' && NUM[id]) || '') + ' ' + plain(t.q) + '</p><details><summary>Show answer</summary><p>' + plain(t.a) + '</p></details><div class="mis-opts"><button type="button" data-mis="' + esc(k) + '" data-mis-ok="1">I got it right</button><button type="button" data-mis="' + esc(k) + '" data-mis-ok="0">Still unsure</button></div><p class="mis-st">Right ' + streak + ' of 2 times in a row</p></div>';
      if (kind === 'drill' && window.DRILL) return '<div class="mis-item"><p class="mis-q"><span>Maths drill</span>: <span>' + esc(DRILL.label(id)) + '</span></p><div class="mis-opts"><button type="button" data-dr-focus="' + esc(id) + '">Practise this type</button></div><p class="mis-st">Right ' + streak + ' of 2 times in a row</p></div>';
      return '';
    }).join('');
    return head + '<p class="obj">' + keys.length + ' to fix. Each one leaves this list after two right answers in a row.</p>' + rows;
  }

  function makeCloze() {
    const all = terms().filter(x => defText(x).split(' ').length >= 6);
    if (!all.length) return null;
    const x = all[Math.floor(Math.random() * all.length)], words = defText(x).split(' ');
    const stop = /^(which|where|there|their|these|those|about|other|being|would|could|should|because|between|through)$/i;
    const cand = words.map((w, i) => [w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ''), i]).filter(([w]) => /^[A-Za-z-]+$/.test(w) && w.length >= 6 && !stop.test(w));
    if (!cand.length) return null;
    const [ans, i] = cand.sort((a, b) => b[0].length - a[0].length)[Math.floor(Math.random() * Math.min(3, cand.length))];
    const shown = words.map((w, j) => j === i ? w.replace(ans, '_____') : w).join(' ');
    return { term: x[0], text: shown, ans, full: defText(x) };
  }
  function clozePage(head) {
    if (!clzCur || clzSubj !== subj()) { clzCur = makeCloze(); clzSubj = subj(); clzRes = null; }
    const st = load(KEY_CLZ), score = count(st.right) + ' / ' + count(st.total);
    if (!clzCur) return head + '<p class="obj">No definitions available for this subject.</p>';
    return head + '<p class="obj">Type the missing word, exactly as the IB definition says it. Score: ' + score + '</p><div class="sr-card"><p class="sr-term">' + esc(clzCur.term) + '</p><p class="sr-def">' + esc(clzCur.text) + '</p>' +
      '<form class="clz-form" data-clz="1"><label class="clz-l"><span>Missing word</span><input type="text" id="clz-in" autocomplete="off" autocapitalize="off" spellcheck="false"' + (clzRes ? ' disabled' : '') + '></label>' + (clzRes ? '' : '<button type="submit">Check</button>') + '</form>' +
      (clzRes ? '<p class="clz-res">' + (clzRes.ok ? 'Correct.' : 'Not quite. The word is <b>' + esc(clzCur.ans) + '</b>.') + '</p><p class="sr-def">' + esc(clzCur.full) + '</p><button type="button" class="sr-show" data-clz-next="1">Next definition</button>' : '') + '</div>';
  }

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
  const bankPool = () => (typeof T !== 'undefined' ? T : []).filter(t => t.q && (subj() === 'biz' ? t.unit[0] === 'B' : subj() === 'ess' ? t.unit[0] === 'E' : (t.unit[0] !== 'B' && t.unit[0] !== 'E')));
  // Untimed practice: one real exam-style question at a time, the command term explained, the model answer hidden until asked for.
  function bankPage(head) {
    const qs = bankPool();
    const pick = bankQ && qs.find(t => t.id === bankQ) || null, cmd = pick && cmdOf(pick.q);
    return head + '<p class="obj">Practise exam-style questions at your own pace. There is no clock. Plan your answer, write it, then compare it with the model answer.</p>' +
      '<div class="tm-q"><button type="button" data-bank="q">' + (pick ? 'Another question' : 'Give me a question') + '</button>' + (pick ? '<p class="tm-qt"><b>' + esc((typeof NUM !== 'undefined' && NUM[pick.id]) || '') + ' ' + esc(pick.title) + '</b></p><p>' + plain(pick.q) + '</p>' + (cmd ? '<p class="cmd-hint"><b>' + cmd[0] + ':</b> ' + esc(cmd[1]) + '</p>' : '') + '<details><summary>Show model answer</summary><p>' + plain(pick.a) + '</p></details>' : '') + '</div>' +
      '<h3>Command terms</h3><dl class="cmd-list">' + COMMAND.map(c => '<div><dt>' + c[0] + '</dt><dd>' + esc(c[1]) + '</dd></div>').join('') + '</dl>';
  }

  function page(qmode, modes, crumb) {
    const head = '<div class="card notes pq-old">' + crumb + modes;
    const body = qmode === 'due' ? duePage(head) : qmode === 'mistakes' ? misPage(head) : qmode === 'cloze' ? clozePage(head) : bankPage(head);
    return body + '</div>';
  }
  const rerender = () => { if (typeof show === 'function') show('quiz'); };

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const df = t.closest('[data-dr-focus]');
    if (df && window.DRILL) { DRILL.focus(df.getAttribute('data-dr-focus')); if (typeof qmode !== 'undefined') qmode = 'drill'; rerender(); return; }
    const sr = t.closest('[data-sr]');
    if (sr && srsCur) { const v = sr.getAttribute('data-sr'); if (v === 'show') { srsShow = true; rerender(); return; }
      const s = load(KEY_SRS), k = tid(srsCur), prev = has(s, k) ? s[k] : null; s[k] = sm2(prev, +v); if (!prev) s[k].first = today(); save(KEY_SRS, s); srsCur = null; srsShow = false; rerender(); return; }
    const mi = t.closest('[data-mis]');
    if (mi) { const k = mi.getAttribute('data-mis'), m = load(KEY_MIS); if (!has(m, k)) return; let ok;
      if (mi.hasAttribute('data-mis-opt')) { const id = +k.split(':')[2]; ok = typeof ESSMCQ !== 'undefined' && ESSMCQ[id] && ESSMCQ[id].a === +mi.getAttribute('data-mis-opt'); if (window.toast) toast(ok ? 'Correct.' : 'Not quite. Try it again later.'); }
      else ok = mi.getAttribute('data-mis-ok') === '1';
      m[k].s = ok ? count(m[k].s) + 1 : 0; if (m[k].s >= 2) { delete m[k]; if (window.toast) toast('Fixed: removed from your mistakes.'); } save(KEY_MIS, m); rerender(); return; }
    if (t.closest('[data-clz-next]')) { clzCur = null; clzRes = null; rerender(); return; }
    if (t.closest('[data-bank]')) { const qs = bankPool(); if (qs.length) bankQ = qs[Math.floor(Math.random() * qs.length)].id; rerender(); return; }
  });
  document.addEventListener('submit', e => {
    const f = e.target; if (!f.matches || !f.matches('[data-clz]')) return; e.preventDefault();
    const inp = document.getElementById('clz-in'); if (!inp || !clzCur) return;
    const ok = inp.value.trim().toLowerCase().replace(/[^a-z-]/g, '') === clzCur.ans.toLowerCase();
    if (!ok) recordTerm(clzCur.term, false);
    const st = load(KEY_CLZ); st.total = count(st.total) + 1; st.right = count(st.right) + (ok ? 1 : 0); save(KEY_CLZ, st); clzRes = { ok }; rerender();
  });

  window.STUDY = {
    handles: m => ['due', 'mistakes', 'cloze', 'bank'].includes(m),
    modesExtra, page, dueCount, misCount, recordTerm,
    // Called by the existing quiz handlers so missed answers land in the mistake notebook.
    recordMcq(gi, ok) { const m = load(KEY_MIS), k = subj() + ':mcq:' + gi; if (!ok) { m[k] = { s: 0, t: today() }; save(KEY_MIS, m); } },
    recordRecall(id, got) { const m = load(KEY_MIS), k = subj() + ':recall:' + id; if (!got) { m[k] = { s: 0, t: today() }; save(KEY_MIS, m); } else if (has(m, k) && m[k] && typeof m[k] === 'object') { m[k].s = count(m[k].s) + 1; if (m[k].s >= 2) delete m[k]; save(KEY_MIS, m); } },
    // Maths drill: a wrong answer adds the question type; two right answers in a row remove it.
    recordDrill(type, ok) {
      const m = load(KEY_MIS), k = subj() + ':drill:' + type;
      if (!ok) { m[k] = { s: 0, t: today() }; save(KEY_MIS, m); return; }
      if (!has(m, k) || !m[k] || typeof m[k] !== 'object') return;
      m[k].s = count(m[k].s) + 1;
      if (m[k].s >= 2) { delete m[k]; if (window.toast) toast('Fixed: removed from your mistakes.'); }
      save(KEY_MIS, m);
    },
    misHas: key => has(load(KEY_MIS), subj() + ':' + key),
    // Adds a command-term hint under exam practice questions on topic pages.
    decorate() { document.querySelectorAll('#main .practice').forEach(sec => { if (sec.querySelector('.cmd-hint')) return; const q = sec.querySelector('p'); const c = q && cmdOf(q.textContent); if (c) q.insertAdjacentHTML('afterend', '<p class="cmd-hint"><b>' + c[0] + ':</b> ' + esc(c[1]) + '</p>'); }); },
    COMMAND
  };
})();
