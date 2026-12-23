// Command palette (Ctrl+K, Cmd+K or "/") and the shared intelligent cross-subject search engine.
// Searches topics, formulas/calculators, key terms, real-world examples, reference pages, slides, and user notes.
(function () {
  const SUBJ = { econ: 'Economics', biz: 'Business', ess: 'ESS' };
  const SHORT_SUBJ = { econ: 'Econ', biz: 'Biz', ess: 'ESS' };
  const PAGE = { econ: 'econslides', biz: 'bizslides', ess: 'essslides' };
  const FORM_PAGE = { econ: 'formulas', biz: 'bizformulas', ess: 'essformulas' };
  const DECKS = { econ: 'ECON_SLIDES', biz: 'BIZ_SLIDES', ess: 'ESS_SLIDES' };
  const K_REC = 'econ-recent-search-v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Tags out, then entities decoded (the data holds &nbsp; and friends), so results show real text. &amp; goes last.
  const ENT = { nbsp: ' ', lt: '<', gt: '>', quot: '"', apos: "'", times: '\u00d7', minus: '\u2212', ndash: '-', mdash: '-', hellip: '...', rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', larr: '\u2190', rarr: '\u2192', rsaquo: '\u203a', divide: '\u00f7' };
  const strip = s => String(s == null ? '' : s).replace(/<\/?[a-zA-Z][^>]*>/g, ' ')
    .replace(/&#(x[0-9a-f]+|\d+);/gi, (m, n) => { const c = n[0] === 'x' || n[0] === 'X' ? parseInt(n.slice(1), 16) : +n; return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : ' '; })
    .replace(/&([a-z]+);/gi, (m, n) => has(ENT, n.toLowerCase()) ? ENT[n.toLowerCase()] : m)
    .replace(/&amp;/g, '&');
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  // Globals from the main page script (top-level let/const are shared between classic scripts).
  const G = {
    mode: () => { try { return typeof MODE !== 'undefined' ? MODE : 'econ'; } catch (e) { return 'econ'; } },
    num: () => { try { return typeof NUM !== 'undefined' ? NUM : {}; } catch (e) { return {}; } },
    topics: () => { try { return typeof ALLT !== 'undefined' ? ALLT : []; } catch (e) { return []; } },
    pages: () => { try { return typeof ALLE !== 'undefined' ? ALLE : []; } catch (e) { return []; } },
    vidict: () => { try { return typeof VIDICT !== 'undefined' ? VIDICT : null; } catch (e) { return null; } },
    extra: () => { try { return typeof EXTRA !== 'undefined' ? EXTRA : null; } catch (e) { return null; } },
    formulas: s => {
      try {
        if (s === 'biz') return typeof BIZFORM !== 'undefined' ? BIZFORM : [];
        if (s === 'ess') return typeof ESSFORM !== 'undefined' ? ESSFORM : [];
        return typeof FORMULAS !== 'undefined' ? FORMULAS : [];
      } catch (e) { return []; }
    },
    terms: s => { try { return s === 'biz' ? (typeof BIZTERMS !== 'undefined' ? BIZTERMS : []) : s === 'ess' ? (typeof ESSTERMS !== 'undefined' ? ESSTERMS : []) : (typeof GLOSS !== 'undefined' ? GLOSS : []); } catch (e) { return []; } },
    noteText: t => { try { return typeof noteTxt === 'function' ? noteTxt(t) : ''; } catch (e) { return ''; } }
  };
  const TERM_PAGE = { econ: 'glossary', biz: 'bizterms', ess: 'essterms' };

  // One spelling for British and American forms, applied to both the text and the query.
  const SPELL = [[/\bprogramme/g, 'program'], [/\bcheque/g, 'check'], [/\bdefence/g, 'defense'], [/\blicence/g, 'license'], [/\bpractise/g, 'practice'], [/\baluminium/g, 'aluminum']];
  function norm(s) {
    let x = String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0111/g, 'd');
    x = x.replace(/[^a-z0-9%.]+/g, ' ');
    SPELL.forEach(p => { x = x.replace(p[0], p[1]); });
    return x.replace(/z/g, 's').replace(/ll/g, 'l').replace(/\b([a-z]{3,})our\b/g, '$1or').replace(/\b([a-z]{2,}[^aeiou\s])re\b/g, '$1er').replace(/\s+/g, ' ').trim();
  }
  const MAXQ = 100, MAXWORDS = 8; // longest query we search, and most words we highlight
  const cleanTok = t => t.replace(/^\.+|\.+$/g, '');

  const ALIASES = {
    ped: 'price elasticity demand', pes: 'price elasticity supply', yed: 'income elasticity demand', xed: 'cross price elasticity demand',
    dwl: 'deadweight loss welfare', cs: 'consumer surplus', ps: 'producer surplus',
    lras: 'long run aggregate supply', sras: 'short run aggregate supply', adas: 'aggregate demand aggregate supply',
    ad: 'aggregate demand', as: 'aggregate supply', ppc: 'production possibilities curve', ppf: 'production possibilities curve',
    mpc: 'marginal propensity consume', mps: 'marginal propensity save', mpm: 'marginal propensity import', mpt: 'marginal propensity tax',
    mpw: 'marginal propensity withdraw', gdp: 'gross domestic product', gni: 'gross national income', cpi: 'consumer price index inflation',
    hdi: 'human development index', nru: 'natural rate unemployment', bop: 'balance payments', tot: 'terms trade',
    wto: 'world trade organization tariff quota', fdi: 'foreign direct investment', mnc: 'multinational company',
    tr: 'total revenue', tc: 'total cost', mr: 'marginal revenue', mc: 'marginal cost', ar: 'average revenue', ac: 'average cost', atc: 'average total cost',
    lrac: 'long run average cost economies scale', qe: 'quantitative easing monetary', vat: 'value added tax ad valorem',
    csr: 'corporate social responsibility', swot: 'strengths weaknesses opportunities threats', steeple: 'social technological economic environmental political legal ethical',
    bcg: 'boston consulting group matrix', arr: 'average rate return investment appraisal', npv: 'net present value investment appraisal',
    roce: 'return capital employed ratio', gpm: 'gross profit margin ratio', npm: 'net profit margin ratio',
    breakeven: 'break even contribution', bmt: 'business management toolkit', ansoff: 'ansoff matrix growth', porter: 'porter generic strategies',
    maslow: 'maslow hierarchy needs motivation', herzberg: 'herzberg motivation hygiene', taylor: 'taylor scientific management motivation',
    vroom: 'vroom expectancy motivation', pink: 'pink autonomy mastery purpose motivation', lewin: 'lewin force field change', kotter: 'kotter change',
    evs: 'environmental value systems ecocentric anthropocentric technocentric', npp: 'net primary productivity', gpp: 'gross primary productivity',
    gsp: 'gross secondary productivity', nsp: 'net secondary productivity', lincoln: 'lincoln index capture mark recapture',
    simpson: 'simpson diversity index', msy: 'maximum sustainable yield', bod: 'biochemical oxygen demand',
    fop: 'factors production', fx: 'exchange rate', indirect: 'indirect tax', tariff: 'tariff protectionism'
  };
  const STOP = new Set(['what', 'is', 'are', 'was', 'were', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'to', 'by', 'about', 'how', 'do', 'i', 'me', 'show', 'find', 'explain', 'does', 'why', 'when', 'with', 'and', 'or', 'vs']);
  const KIND_HINTS = {
    formula: 'Formula', formulas: 'Formula', equation: 'Formula', calc: 'Formula', calculator: 'Formula', calculate: 'Formula', ratio: 'Formula', ratios: 'Formula',
    diagram: 'Topic', graph: 'Topic', curve: 'Topic', shift: 'Topic',
    slide: 'Slide', slides: 'Slide', deck: 'Slide',
    exam: 'Exam question', question: 'Exam question', questions: 'Exam question', paper: 'Exam question',
    example: 'Example', examples: 'Example', case: 'Example', study: 'Example',
    define: 'Term', definition: 'Term', meaning: 'Term', term: 'Term', terms: 'Term'
  };
  const SUBJ_HINTS = { econ: 'econ', economics: 'econ', biz: 'biz', business: 'biz', ess: 'ess' };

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
    const n = norm(String(q == null ? '' : q).slice(0, MAXQ)); if (!n) return [];
    const out = [n]; let t = ' ' + n + ' ', hit = false;
    vi().forEach(([k, en]) => { if (t.includes(' ' + k + ' ')) { t = t.split(' ' + k + ' ').join(' ' + en + ' '); hit = true; } });
    if (hit) out.push(t.trim());
    return out;
  }

  function parseQuery(raw) {
    const base = variants(raw); if (!base.length) return null;
    const rawToks = base[0].split(' ').map(cleanTok).filter(Boolean);
    let kindHint = null, subjHint = null;
    const kept = [], core = [], aliasTerms = [];
    rawToks.forEach(tok => {
      if (has(KIND_HINTS, tok)) { kindHint = KIND_HINTS[tok]; return; }
      if (has(SUBJ_HINTS, tok)) { subjHint = SUBJ_HINTS[tok]; return; }
      kept.push(tok);
      if (!STOP.has(tok)) core.push(tok);
    });
    const finalToks = core.length ? core : (kept.length ? kept : rawToks);
    finalToks.forEach(tok => {
      if (has(ALIASES, tok)) ALIASES[tok].split(' ').forEach(w => { aliasTerms.push(w); });
    });
    const forms = [finalToks.join(' ')];
    if (base.length > 1) forms.push(base[1].split(' ').map(cleanTok).filter(t => !STOP.has(t)).join(' ') || base[1]);
    if (aliasTerms.length) {
      const aForm = finalToks.map(t => has(ALIASES, t) ? ALIASES[t] : t).join(' ');
      if (!forms.includes(aForm)) forms.push(aForm);
    }
    const syl = rawToks.find(t => /^[be]?\d+\.\d+$/i.test(t)) || '';
    return { forms, finalToks, aliasTerms, kindHint, subjHint, syl, last: forms[forms.length - 1] };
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
  // 3 = word prefix/exact word, 2 = substring match, 1 = fuzzy typo match, 0 = none.
  function tokOK(tok, hay, words, compact) {
    if (words && tok.length >= 2) {
      for (const w of words) if (w === tok || w.startsWith(tok)) return 3;
    }
    if (hay.includes(tok) || (compact && tok.length >= 5 && compact.includes(tok))) return 2;
    const a = allow(tok); if (!a || !words) return 0;
    for (const w of words) if (Math.abs(w.length - tok.length) <= a && lev(tok, w, a) <= a) return 1;
    return 0;
  }
  function matchNorm(qn, hay, words, compact, minHits) {
    const toks = qn.split(' ').filter(Boolean); if (!toks.length) return 0;
    let s = 0, hits = 0;
    for (const t of toks) { const r = tokOK(t, hay, words, compact); if (r) { hits++; s += r; } else if (!minHits) return 0; }
    if (minHits && hits < minHits) return 0;
    return s;
  }
  // Used by the sidebar search: true when the text matches the query in either spelling or in Vietnamese.
  function textMatch(text, query) { const h = norm(text); if (!variants(query).length) return true; return variants(query).some(v => v.split(' ').every(t => h.includes(t))); }

  // ---- Index (built on first search; rebuilt when your slide notes change) ----
  let INDEX = null, notesSig = '';
  const readNotes = () => { try { return localStorage.getItem('econ-slide-notes-v1') || '{}'; } catch (e) { return '{}'; } };
  const subjOf = t => t.unit[0] === 'B' ? 'biz' : t.unit[0] === 'E' ? 'ess' : 'econ';
  function build() {
    const out = [], NUMS = G.num(), ALL = G.topics(), EX = G.extra();
    const add = o => {
      o.n = norm(o.label + ' ' + (o.syl || '') + ' ' + (o.kw || '') + ' ' + (o.text || ''));
      o.c = o.n.replace(/[^a-z0-9]+/g, '');
      o.ln = norm(o.label);
      o.w = Array.from(new Set(norm(o.label + ' ' + (o.kw || '')).split(' ').map(cleanTok).filter(Boolean)));
      out.push(o);
    };
    const topicIds = new Set(ALL.map(t => t.id));
    ALL.forEach(t => {
      const sylRaw = NUMS[t.id] || '', sylNorm = sylRaw.toLowerCase().replace(/^[^a-z0-9]+/, '');
      const extraRec = EX && has(EX, t.id) && EX[t.id].en ? EX[t.id].en.q || '' : '';
      add({
        kind: 'Topic', s: subjOf(t), id: t.id, href: '#' + t.id, syl: sylNorm,
        label: (sylRaw ? sylRaw + ' ' : '') + t.title,
        sub: strip(t.what).replace(/\s+/g, ' ').trim().slice(0, 110),
        text: strip([t.what, t.meaning, t.tldr, G.noteText(t), extraRec].join(' ')),
        kw: t.title + ' ' + t.id + ' ' + sylNorm, rank: 7
      });
    });
    G.pages().forEach(e => { if (topicIds.has(e.id)) return; add({ kind: 'Page', s: e.m === 'both' ? null : e.m, id: e.id, href: '#' + e.id, label: e.title, sub: 'Reference page', text: '', kw: e.title + ' ' + e.id, rank: 4 }); });
    Object.keys(TERM_PAGE).forEach(s => G.terms(s).forEach(r => {
      const termName = strip(r[0]).trim(), def = strip(r[1]).replace(/\s+/g, ' ').trim();
      add({ kind: 'Term', s, id: TERM_PAGE[s], href: '#' + TERM_PAGE[s], term: termName, label: termName, sub: def.slice(0, 120), text: def, kw: termName + ' ' + (r[2] || ''), rank: 6 });
    }));
    const calcs = window.CALCS || {};
    Object.keys(calcs).forEach(k => {
      const c = calcs[k], sb = c.subj || 'econ';
      add({
        kind: 'Formula', s: sb, id: FORM_PAGE[sb], href: '#' + FORM_PAGE[sb], calcKey: k,
        label: c.title, sub: c.formula || '', text: c.formula || '',
        kw: k + ' ' + c.title + ' ' + (c.topics || []).join(' ') + ' calculator formula', rank: 8
      });
    });
    Object.keys(FORM_PAGE).forEach(s => G.formulas(s).forEach(r => {
      if (!r || (!r[1] && !r[2])) return;
      const name = strip(r[0]).trim(), expr = strip(r[1]).replace(/\s+/g, ' ').trim(), note = strip(r[2]).replace(/\s+/g, ' ').trim();
      add({
        kind: 'Formula', s, id: FORM_PAGE[s], href: '#' + FORM_PAGE[s],
        label: name, sub: expr + (note ? ' · ' + note : ''), text: expr + ' ' + note,
        kw: name + ' formula', rank: 6
      });
    }));
    // Exam papers: each topic's paper 1 and paper 2 stems. Opening one starts Exam papers on that topic.
    const STEMS = (window.PAPERS && PAPERS.STEMS) || {};
    ALL.forEach(t => {
      const list = has(STEMS, t.id) && Array.isArray(STEMS[t.id]) ? STEMS[t.id] : [];
      list.forEach((q, i) => {
        if (typeof q !== 'string' || !q.trim()) return;
        const stem = q.replace(/\s*\[\d+(?: marks?)?\]\s*$/, ''), lab = stem.charAt(0).toUpperCase() + stem.slice(1);
        add({ kind: 'Exam question', s: subjOf(t), id: t.id, href: '#quiz', paper: i === 1 ? 'p2' : 'p1', label: lab.slice(0, 120), sub: (NUMS[t.id] ? NUMS[t.id] + ' ' : '') + t.title + (i === 1 ? ', paper 2 style' : ', paper 1 style'), text: stem, kw: t.title + ' exam question', rank: 4 });
      });
    });
    const exObj = window.EXAMPLES || {};
    if (exObj.ECON) Object.keys(exObj.ECON).forEach(tid => {
      const list = exObj.ECON[tid]; if (!Array.isArray(list)) return;
      list.forEach(ex => {
        if (!Array.isArray(ex)) return;
        add({
          kind: 'Example', s: 'econ', id: tid, href: '#' + tid,
          label: ex[0] + (ex[1] ? ' (' + ex[1] + ')' : ''),
          sub: ex[2] || '', text: (ex[2] || '') + ' ' + (ex[3] || ''),
          kw: ex[0] + ' ' + (ex[1] || '') + ' example', rank: 5
        });
      });
    });
    if (Array.isArray(exObj.ESS)) exObj.ESS.forEach(c => {
      if (!c || !c.t) return;
      add({
        kind: 'Example', s: 'ess', id: c.t, href: '#' + c.t,
        label: c.h + (c.w ? ' (' + c.w + ')' : ''),
        sub: c.f || '', text: (c.f || '') + ' ' + (c.u || ''),
        kw: c.h + ' ' + (c.w || '') + ' case study', rank: 5
      });
    });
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

  function scoreAll(pq, mode, minHits) {
    const res = [], seen = new Set();
    index().forEach(it => {
      let best = 0, inLabel = 0;
      for (const v of pq.forms) {
        const exact = matchNorm(v, it.n, null, it.c, minHits), m = exact ? exact + 3 : matchNorm(v, it.n, it.w, it.c, minHits);
        if (m > best) best = m;
        if (m) {
          const toks = v.split(' ').filter(Boolean);
          const hit = toks.filter(t => it.ln.includes(t) || it.w.some(w => w.startsWith(t) || (w.length > 3 && Math.abs(w.length - t.length) <= allow(t) && lev(t, w, allow(t)) <= allow(t)))).length;
          inLabel = Math.max(inLabel, hit === toks.length ? 12 : hit * 4);
        }
      }
      if (!best) return;
      const dedupeKey = it.kind + '|' + it.href + '|' + it.label;
      if (seen.has(dedupeKey)) return;
      seen.add(dedupeKey);
      let bonus = it.rank + inLabel;
      if (pq.syl && it.syl && (it.syl === pq.syl || it.syl.endsWith(pq.syl))) bonus += 35;
      if (pq.aliasTerms.length && pq.aliasTerms.some(a => it.ln.includes(a))) bonus += 16;
      if (pq.kindHint && it.kind === pq.kindHint) bonus += 14;
      if (pq.subjHint && it.s === pq.subjHint) bonus += 12;
      else if (!pq.subjHint && it.s === mode) bonus += 3;
      const ln = it.ln;
      if (ln.startsWith(pq.last)) bonus += ln.length <= pq.last.length + 24 ? 12 : 6;
      else if (pq.forms.some(v => v.length >= 2 && ln.includes(v))) bonus += 6;
      res.push([best + bonus, it]);
    });
    return res;
  }

  function search(q, limit) {
    const pq = parseQuery(q); if (!pq) return [];
    const mode = G.mode();
    let res = scoreAll(pq, mode, 0);
    if (!res.length && pq.finalToks.length >= 2) res = scoreAll(pq, mode, Math.ceil(pq.finalToks.length * 0.6));
    res.sort((a, b) => b[0] - a[0]);
    return res.slice(0, limit || 40).map(r => r[1]);
  }

  function recent() {
    try { const a = JSON.parse(localStorage.getItem(K_REC) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.label && x.href) : []; } catch (e) { return []; }
  }
  function pushRecent(it) {
    if (!it || !it.label || !it.href) return;
    const item = { kind: it.kind, s: it.s || '', id: it.id || '', href: it.href, label: it.label, sub: it.sub || '', term: it.term || '', calcKey: it.calcKey || '', paper: it.paper || '' };
    const next = [item, ...recent().filter(x => !(x.href === item.href && x.label === item.label))].slice(0, 5);
    try { localStorage.setItem(K_REC, JSON.stringify(next)); } catch (e) {}
  }
  function clearRecent() { try { localStorage.removeItem(K_REC); } catch (e) {} }

  // ---- Dialog ----
  let box = null, inp = null, list = null, items = [], active = 0, lastFocus = null, timer = 0;
  function hl(label, q) {
    const pq = parseQuery(q);
    const rawWords = pq ? pq.finalToks.concat(pq.forms.join(' ').split(' ')) : variants(q).join(' ').split(' ');
    const words = Array.from(new Set(rawWords.map(cleanTok))).filter(w => w.length > 1).slice(0, MAXWORDS).map(w => w.slice(0, MAXQ));
    const h = esc(label);
    if (!words.length) return h;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/s/g, '[sz]').replace(/l+/g, 'l{1,2}').replace(/or$/, 'ou?r')).join('|') + ')', 'gi');
    return h.replace(/(&[a-z#0-9]+;)|([^&]+)/gi, (m, ent, txt) => ent || txt.replace(re, '<mark>$1</mark>'));
  }
  function render() {
    const q = inp.value;
    items = q.trim() ? search(q, 40) : [];
    active = 0;
    if (!q.trim()) { list.innerHTML = '<li class="pal-empty">Type a topic, formula, acronym (PED, NPV, NPP), key term, example, or slide. Searches Economics, Business, and ESS together.</li>'; inp.removeAttribute('aria-activedescendant'); if (window.applyLang) applyLang(list); return; }
    if (!items.length) { list.innerHTML = '<li class="pal-empty"><span>Nothing matches</span> "' + esc(q) + '". <span>Try a shorter keyword or acronym.</span></li>'; inp.removeAttribute('aria-activedescendant'); if (window.applyLang) applyLang(list); return; }
    list.innerHTML = items.map((it, i) => '<li role="option" id="pal-o' + i + '" aria-selected="' + (i === 0) + '" data-pal="' + i + '" class="' + (i === 0 ? 'on' : '') + '"><span class="pal-t">' + hl(it.label, q) + '</span><span class="pal-m">' + esc(it.kind) + (it.s ? ', ' + (SHORT_SUBJ[it.s] || SUBJ[it.s]) : '') + (it.sub ? ': ' + esc(it.sub) : '') + '</span></li>').join('');
    inp.setAttribute('aria-activedescendant', 'pal-o0');
  }
  function setActive(i) {
    if (!items.length) return;
    active = (i + items.length) % items.length;
    list.querySelectorAll('[data-pal]').forEach((li, j) => { li.classList.toggle('on', j === active); li.setAttribute('aria-selected', j === active); });
    const el = list.querySelector('#pal-o' + active); if (el) { el.scrollIntoView({ block: 'nearest' }); inp.setAttribute('aria-activedescendant', el.id); }
  }
  function pick(it) {
    if (!it) return;
    pushRecent(it);
    close(false);
    // A leftover header search would keep filtering and highlighting the page we are about to open.
    const q = document.getElementById('q');
    if (q && q.value) { q.value = ''; if (typeof applySearch === 'function') applySearch(''); }
    const sg = document.getElementById('sugg');
    if (sg) sg.hidden = true;
    if (it.kind === 'Exam question' && window.PAPERS && PAPERS.preset) PAPERS.preset(it.id, it.paper);
    if (location.hash === it.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = it.href.slice(1);
    if (it.kind === 'Term') setTimeout(() => {
      const want = norm(it.term || it.label), b = Array.from(document.querySelectorAll('#main td b')).find(x => norm(x.textContent) === want);
      if (!b) return; const tr = b.closest('tr'); tr.classList.add('pal-hit'); tr.scrollIntoView({ block: 'center' }); setTimeout(() => tr.classList.remove('pal-hit'), 2400);
    }, 250);
    else if (it.calcKey) setTimeout(() => {
      const cEl = Array.from(document.querySelectorAll('#main .calc[data-calc]')).find(x => x.getAttribute('data-calc') === it.calcKey);
      if (cEl) cEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 120);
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
      else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (timer) { clearTimeout(timer); timer = 0; render(); } pick(items[active]); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); }
    });
    box.addEventListener('mousedown', e => { if (e.target === box) { close(true); return; } if (e.target !== inp) e.preventDefault(); });
    list.addEventListener('click', e => { const li = e.target.closest('[data-pal]'); if (li) pick(items[+li.getAttribute('data-pal')]); });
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
  // The slide studio, My notes and the page overlays (formula drawer, lightbox, workbench modals) own the keyboard.
  const overlayOpen = () => { try { return (typeof STU !== 'undefined' && !!STU.open) || (typeof mnOpen === 'function' && mnOpen()) || (typeof rvOverlayOpen === 'function' && rvOverlayOpen()); } catch (e) { return false; } };

  window.addEventListener('hashchange', () => close(false));
  document.addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), tgt = e.target, typing = !!tgt && (tgt.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tgt.tagName));
    if (k === 'escape' && isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); close(true); return; }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && k === 'k') { e.preventDefault(); if (isOpen()) close(true); else open(tgt && tgt.id === 'q' ? tgt.value : ''); return; }
    if (k === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !isOpen() && !overlayOpen()) { e.preventDefault(); open(''); return; }
    if (k === 'enter' && !e.defaultPrevented && tgt && tgt.id === 'q' && tgt.value.trim()) { e.preventDefault(); open(tgt.value); }
  });

  window.PALETTE = { open, close, isOpen, search, norm, textMatch, variants, hl, pick, recent, clearRecent };
})();
