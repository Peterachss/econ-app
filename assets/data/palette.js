// Command palette (Ctrl+K, Cmd+K or "/") and the shared search matcher.
// Searches all three subjects at once: topics, topic notes, reference pages, key terms, every slide and your own
// slide notes. British and American spellings match each other, small typos are forgiven, and Vietnamese words
// for common topics are understood. Opening a result uses the normal links, which switch subject by themselves.
(function () {
  const SUBJ = { econ: 'Economics', biz: 'Business', ess: 'ESS' };
  const PAGE = { econ: 'econslides', biz: 'bizslides', ess: 'essslides' };
  const DECKS = { econ: 'ECON_SLIDES', biz: 'BIZ_SLIDES', ess: 'ESS_SLIDES' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = s => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ');
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  // Globals from the main page script (top-level let/const are shared between classic scripts).
  const G = {
    mode: () => { try { return typeof MODE !== 'undefined' ? MODE : 'econ'; } catch (e) { return 'econ'; } },
    num: () => { try { return typeof NUM !== 'undefined' ? NUM : {}; } catch (e) { return {}; } },
    topics: () => { try { return typeof ALLT !== 'undefined' ? ALLT : []; } catch (e) { return []; } },
    pages: () => { try { return typeof ALLE !== 'undefined' ? ALLE : []; } catch (e) { return []; } },
    vidict: () => { try { return typeof VIDICT !== 'undefined' ? VIDICT : null; } catch (e) { return null; } },
    terms: s => { try { return s === 'biz' ? (typeof BIZTERMS !== 'undefined' ? BIZTERMS : []) : s === 'ess' ? (typeof ESSTERMS !== 'undefined' ? ESSTERMS : []) : (typeof GLOSS !== 'undefined' ? GLOSS : []); } catch (e) { return []; } },
    noteText: t => { try { return typeof noteTxt === 'function' ? noteTxt(t) : ''; } catch (e) { return ''; } }
  };
  const TERM_PAGE = { econ: 'glossary', biz: 'bizterms', ess: 'essterms' };

  // One spelling for British and American forms, applied to both the text and the query.
  const SPELL = [[/\bprogramme/g, 'program'], [/\bcheque/g, 'check'], [/\bdefence/g, 'defense'], [/\blicence/g, 'license'], [/\bpractise/g, 'practice'], [/\baluminium/g, 'aluminum']];
  function norm(s) {
    let x = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    x = x.replace(/[^a-z0-9%]+/g, ' ');
    SPELL.forEach(p => { x = x.replace(p[0], p[1]); });
    return x.replace(/z/g, 's').replace(/ll/g, 'l').replace(/\b([a-z]{3,})our\b/g, '$1or').replace(/\b([a-z]{2,}[^aeiou\s])re\b/g, '$1er').replace(/\s+/g, ' ').trim();
  }

  // Vietnamese words for topics. VIDICT (English to Vietnamese) is read backwards as well.
  const VI = {
    'cau': 'demand', 'cung': 'supply', 'gia ca': 'price', 'do co gian': 'elasticity', 'co gian': 'elasticity', 'lam phat': 'inflation', 'giam phat': 'deflation',
    'that nghiep': 'unemployment', 'thue': 'tax', 'tro cap': 'subsidy', 'ngoai ung': 'externality', 'hang hoa cong': 'public goods', 'doc quyen': 'monopoly',
    'canh tranh': 'competition', 'ty gia': 'exchange rate', 'thuong mai': 'trade', 'thue quan': 'tariff', 'han ngach': 'quota', 'tang truong': 'growth',
    'phat trien': 'development', 'ngheo': 'poverty', 'bat binh dang': 'inequality', 'chinh sach tien te': 'monetary policy', 'chinh sach tai khoa': 'fiscal policy',
    'lai suat': 'interest rate', 'tong cau': 'aggregate demand', 'tong cung': 'aggregate supply', 'so nhan': 'multiplier', 'can can thanh toan': 'balance of payments',
    'tai chinh': 'finance', 'nhan su': 'human resources', 'dong luc': 'motivation', 'lanh dao': 'leadership', 'hoa von': 'break even', 'dong tien': 'cash flow',
    'ngan sach': 'budget', 'tiep thi': 'marketing', 'nghien cuu thi truong': 'market research', 'san xuat': 'production', 'van hoa to chuc': 'organizational culture',
    'co cau to chuc': 'organization structure', 'cac ben lien quan': 'stakeholders', 'loi nhuan': 'profit', 'doanh thu': 'revenue', 'chi phi': 'costs',
    'dau tu': 'investment', 'khung hoang': 'crisis', 'chat luong': 'quality', 'he sinh thai': 'ecosystem', 'ben vung': 'sustainability', 'chuoi thuc an': 'food chain',
    'luoi thuc an': 'food web', 'chu trinh carbon': 'carbon cycle', 'khi hau': 'climate', 'sinh quyen': 'biome', 'dien the': 'succession', 'quan the': 'population',
    'da dang sinh hoc': 'biodiversity', 'nang luong': 'energy', 'sinh khoi': 'biomass', 'he thong': 'systems', 'quan diem': 'perspectives'
  };
  let viPairs = null;
  function vi() {
    if (viPairs) return viPairs;
    const m = Object.assign({}, VI), d = G.vidict();
    if (d) Object.keys(d).forEach(en => { const v = norm(d[en]); if (v.length >= 4 && en.length <= 40 && !/[<>]/.test(en) && !has(m, v)) m[v] = en; });
    viPairs = Object.keys(m).filter(k => k.length >= 3).sort((a, b) => b.length - a.length).map(k => [k, norm(m[k])]);
    return viPairs;
  }
  // Query forms to try: as typed, and with any Vietnamese phrase swapped for its English meaning.
  function variants(q) {
    const n = norm(q); if (!n) return [];
    const out = [n]; let t = ' ' + n + ' ', hit = false;
    vi().forEach(([k, en]) => { if (t.includes(' ' + k + ' ')) { t = t.split(' ' + k + ' ').join(' ' + en + ' '); hit = true; } });
    if (hit) out.push(t.trim());
    return out;
  }

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; }
      if (best > max) return max + 1; prev = cur;
    }
    return prev[b.length];
  }
  const allow = w => w.length >= 7 ? 2 : w.length >= 4 ? 1 : 0;
  // 2 = the word appears, 1 = a near spelling of it appears in the item's title words, 0 = no match.
  function tokOK(tok, hay, words, compact) {
    if (hay.includes(tok) || (compact && tok.length >= 5 && compact.includes(tok))) return 2;
    const a = allow(tok); if (!a || !words) return 0;
    for (const w of words) if (Math.abs(w.length - tok.length) <= a && lev(tok, w, a) <= a) return 1;
    return 0;
  }
  function matchNorm(qn, hay, words, compact) { let s = 0; for (const t of qn.split(' ')) { const r = tokOK(t, hay, words, compact); if (!r) return 0; s += r; } return s; }
  // Used by the sidebar search: true when the text matches the query in either spelling or in Vietnamese.
  function textMatch(text, query) { const h = norm(text); if (!variants(query).length) return true; return variants(query).some(v => v.split(' ').every(t => h.includes(t))); }

  // ---- Index (built on first search; rebuilt when your slide notes change) ----
  let INDEX = null, notesSig = '';
  const readNotes = () => { try { return localStorage.getItem('econ-slide-notes-v1') || '{}'; } catch (e) { return '{}'; } };
  const subjOf = t => t.unit[0] === 'B' ? 'biz' : t.unit[0] === 'E' ? 'ess' : 'econ';
  function build() {
    const out = [], NUMS = G.num(), ALL = G.topics(), basic = window.TOPIC_BASIC || {};
    const add = o => { o.n = norm(o.label + ' ' + (o.text || '')); o.c = o.n.replace(/ /g, ''); o.ln = norm(o.label); o.w = Array.from(new Set(norm(o.label + ' ' + (o.kw || '')).split(' '))); out.push(o); };
    const topicIds = new Set(ALL.map(t => t.id));
    ALL.forEach(t => {
      const b = has(basic, t.id) ? basic[t.id] : null;
      add({ kind: 'Topic', s: subjOf(t), id: t.id, href: '#' + t.id, label: (NUMS[t.id] ? NUMS[t.id] + ' ' : '') + t.title, sub: strip(t.what).replace(/\s+/g, ' ').trim().slice(0, 110),
        text: strip([t.what, t.meaning, b && b.tldr, G.noteText(t)].join(' ')), kw: t.title, rank: 6 });
    });
    G.pages().forEach(e => { if (topicIds.has(e.id)) return; add({ kind: 'Page', s: e.m === 'both' ? null : e.m, id: e.id, href: '#' + e.id, label: e.title, sub: '', text: '', kw: e.title, rank: 4 }); });
    Object.keys(TERM_PAGE).forEach(s => G.terms(s).forEach(r => add({ kind: 'Term', s, id: TERM_PAGE[s], href: '#' + TERM_PAGE[s], label: strip(r[0]).trim(), sub: strip(r[1]).replace(/\s+/g, ' ').trim().slice(0, 120), text: strip(r[1]), kw: strip(r[0]), rank: 5 })));
    Object.keys(DECKS).forEach(s => {
      const decks = window[DECKS[s]] || {};
      Object.keys(decks).forEach(tid => { const d = decks[tid]; if (!d || !Array.isArray(d.slides)) return;
        d.slides.forEach(sl => add({ kind: 'Slide', s, id: tid, href: '#' + PAGE[s] + '/' + tid + '/' + sl[0], label: sl[1] || ('Slide ' + sl[0]), sub: (d.title || tid) + ', slide ' + sl[0], text: sl[2] || '', kw: sl[1], rank: 2 })); });
    });
    notesSig = readNotes();
    let notes = {}; try { notes = JSON.parse(notesSig) || {}; } catch (e) { notes = {}; }
    Object.keys(notes).forEach(k => { const m = /^(econ|biz|ess):([\w-]{1,40}):(\d{1,4})$/.exec(k); if (!m || typeof notes[k] !== 'string' || !notes[k].trim()) return;
      add({ kind: 'Your note', s: m[1], id: m[2], href: '#' + PAGE[m[1]] + '/' + m[2] + '/' + m[3], label: notes[k].trim().split('\n')[0].slice(0, 80), sub: 'slide ' + m[3] + ' of ' + m[2], text: notes[k], kw: '', rank: 7 }); });
    return out;
  }
  const index = () => { if (!INDEX || readNotes() !== notesSig) INDEX = build(); return INDEX; };

  function search(q, limit) {
    const vs = variants(q); if (!vs.length) return [];
    const mode = G.mode(), res = [], last = vs[vs.length - 1];
    index().forEach(it => {
      let best = 0;
      let inLabel = 0;
      for (const v of vs) {
        const exact = matchNorm(v, it.n, null, it.c), m = exact ? exact + 3 : matchNorm(v, it.n, it.w, it.c);
        if (m > best) best = m;
        if (m) { const toks = v.split(' '), hit = toks.filter(t => it.ln.includes(t) || it.w.some(w => w.length > 3 && Math.abs(w.length - t.length) <= allow(t) && lev(t, w, allow(t)) <= allow(t))).length; inLabel = Math.max(inLabel, hit === toks.length ? 10 : hit * 3); }
      }
      if (!best) return;
      const ln = it.ln;
      res.push([best + it.rank + inLabel + (ln.startsWith(last) ? (ln.length <= last.length + 24 ? 12 : 6) : vs.some(v => ln.includes(v)) ? 6 : 0) + (it.s === mode ? 3 : 0), it]);
    });
    res.sort((a, b) => b[0] - a[0]);
    return res.slice(0, limit || 40).map(r => r[1]);
  }

  // ---- Dialog ----
  let box = null, inp = null, list = null, items = [], active = 0, lastFocus = null, timer = 0;
  function hl(label, q) {
    const words = Array.from(new Set(variants(q).join(' ').split(' '))).filter(w => w.length > 1);
    const h = esc(label);
    if (!words.length) return h;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/s/g, '[sz]').replace(/l/g, 'l{1,2}').replace(/or$/, 'ou?r')).join('|') + ')', 'gi');
    return h.replace(/(&[a-z#0-9]+;)|([^&]+)/gi, (m, ent, txt) => ent || txt.replace(re, '<mark>$1</mark>'));
  }
  function render() {
    const q = inp.value;
    items = q.trim() ? search(q, 40) : [];
    active = 0;
    if (!q.trim()) { list.innerHTML = '<li class="pal-empty">Type a topic, key term, slide title or one of your notes. Searches Economics, Business and ESS together, in UK or US spelling, or in Vietnamese.</li>'; inp.removeAttribute('aria-activedescendant'); return; }
    if (!items.length) { list.innerHTML = '<li class="pal-empty">Nothing matches "' + esc(q) + '". Try a shorter word.</li>'; inp.removeAttribute('aria-activedescendant'); return; }
    list.innerHTML = items.map((it, i) => '<li role="option" id="pal-o' + i + '" aria-selected="' + (i === 0) + '" data-pal="' + i + '" class="' + (i === 0 ? 'on' : '') + '"><span class="pal-t">' + hl(it.label, q) + '</span><span class="pal-m">' + esc(it.kind) + (it.s ? ', ' + SUBJ[it.s] : '') + (it.sub ? ': ' + esc(it.sub) : '') + '</span></li>').join('');
    inp.setAttribute('aria-activedescendant', 'pal-o0');
  }
  function setActive(i) {
    if (!items.length) return;
    active = (i + items.length) % items.length;
    list.querySelectorAll('[data-pal]').forEach((li, j) => { li.classList.toggle('on', j === active); li.setAttribute('aria-selected', j === active); });
    const el = list.querySelector('#pal-o' + active); if (el) { el.scrollIntoView({ block: 'nearest' }); inp.setAttribute('aria-activedescendant', el.id); }
  }
  function choose(i) {
    const it = items[i]; if (!it) return;
    close(false);
    // A leftover header search would keep filtering and highlighting the page we are about to open.
    const q = document.getElementById('q');
    if (q && q.value) { q.value = ''; if (typeof applySearch === 'function') applySearch(''); }
    if (location.hash === it.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = it.href.slice(1);
    if (it.kind === 'Term') setTimeout(() => {
      const want = norm(it.label), b = Array.from(document.querySelectorAll('#main td b')).find(x => norm(x.textContent) === want);
      if (!b) return; const tr = b.closest('tr'); tr.classList.add('pal-hit'); tr.scrollIntoView({ block: 'center' }); setTimeout(() => tr.classList.remove('pal-hit'), 2400);
    }, 250);
  }
  function make() {
    box = document.createElement('div'); box.className = 'pal-wrap'; box.hidden = true;
    box.innerHTML = '<div class="pal" role="dialog" aria-modal="true" aria-label="Search everything"><input type="search" class="pal-in" placeholder="Search everything" data-vipl="Tìm mọi thứ" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" autocomplete="off" spellcheck="false"><ul class="pal-list" id="pal-list" role="listbox" aria-label="Results"></ul><p class="pal-foot">Up and down to move, Enter to open, Esc to close</p></div>';
    document.body.appendChild(box);
    inp = box.querySelector('.pal-in'); list = box.querySelector('.pal-list');
    inp.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { timer = 0; render(); }, 60); });
    box.addEventListener('keydown', e => {
      // Keys the palette handles stop here, so page shortcuts (topic arrows, the studio, modals) do not also run.
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); e.stopPropagation(); setActive(active - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (timer) { clearTimeout(timer); timer = 0; render(); } choose(active); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); }
    });
    box.addEventListener('mousedown', e => { if (e.target === box) { close(true); return; } if (e.target !== inp) e.preventDefault(); });
    list.addEventListener('click', e => { const li = e.target.closest('[data-pal]'); if (li) choose(+li.getAttribute('data-pal')); });
  }
  function open(q) {
    if (document.fullscreenElement) { try { document.exitFullscreen().catch(() => {}); } catch (e) { /* not in full screen */ } }
    if (!box) make();
    lastFocus = document.activeElement;
    box.hidden = false; document.documentElement.classList.add('pal-open');
    inp.value = q || ''; if (window.applyLang) applyLang(box);
    render(); inp.focus(); if (q) inp.setSelectionRange(q.length, q.length);
  }
  function close(restore) {
    if (!box || box.hidden) return;
    clearTimeout(timer); box.hidden = true; document.documentElement.classList.remove('pal-open');
    if (restore && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  const isOpen = () => !!box && !box.hidden;
  const studioOpen = () => { try { return typeof STU !== 'undefined' && !!STU.open; } catch (e) { return false; } };

  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), tgt = e.target, typing = !!tgt && (tgt.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName));
    if (k === 'escape' && isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); close(true); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 'k') { e.preventDefault(); if (isOpen()) close(true); else open(tgt && tgt.id === 'q' ? tgt.value : ''); return; }
    if (k === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !isOpen() && !studioOpen()) { e.preventDefault(); open(''); return; }
    if (k === 'enter' && !e.defaultPrevented && tgt && tgt.id === 'q' && tgt.value.trim()) { e.preventDefault(); open(tgt.value); }
  });

  window.PALETTE = { open, close, isOpen, search, norm, textMatch, variants };
})();
