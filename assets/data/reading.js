// Reading comfort: stacked fractions on the formula sheets, Expand all / Collapse all on topic pages,
// key-term popovers, a formula drawer, printing (one topic, or a print pack of many), and a dark theme.
// The dark theme is generated from the page's own stylesheet: every palette colour is mapped to its
// dark partner (#0a1a14 page, #0f261d surfaces), so new components follow automatically.
(function () {
  const K_THEME = 'econ-theme-v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = m => { if (window.toast) toast(m); };
  const lang = el => { if (el && window.applyLang) applyLang(el); };
  const mode = () => { try { return typeof MODE !== 'undefined' ? MODE : 'econ'; } catch (e) { return 'econ'; } };
  const glob = n => { try { return { FORMULAS: typeof FORMULAS !== 'undefined' ? FORMULAS : [], BIZFORM: typeof BIZFORM !== 'undefined' ? BIZFORM : [], ESSFORM: typeof ESSFORM !== 'undefined' ? ESSFORM : [], GLOSS: typeof GLOSS !== 'undefined' ? GLOSS : [], BIZTERMS: typeof BIZTERMS !== 'undefined' ? BIZTERMS : [], ESSTERMS: typeof ESSTERMS !== 'undefined' ? ESSTERMS : [] }[n] || []; } catch (e) { return []; } };

  // ---- Stacked fractions: "(A − B) ÷ C × 100" becomes a real fraction ----
  function tokens(s) {
    const out = []; let i = 0, buf = '';
    const flush = () => { if (buf.trim()) out.push({ k: 't', v: buf.trim() }); buf = ''; };
    while (i < s.length) {
      const ch = s[i];
      if (ch === '(') { let d = 1, j = i + 1; while (j < s.length && d) { if (s[j] === '(') d++; else if (s[j] === ')') d--; j++; } flush(); out.push({ k: 'g', v: s.slice(i + 1, j - 1) }); i = j; continue; }
      const m = /^ ([×+−=÷]) /.exec(s.slice(i));
      if (m) { flush(); out.push({ k: 'o', v: m[1] }); i += 3; continue; }
      buf += ch; i++;
    }
    flush(); return out;
  }
  const hasDiv = s => tokens(s).some(t => t.k === 'o' && t.v === '÷');
  function piece(t, bare) { if (t.k === 't') return esc(t.v); const inner = frac(t.v); return bare || hasDiv(t.v) ? inner : '(' + inner + ')'; }
  function frac(s) {
    const ts = tokens(String(s)), out = [];
    for (let i = 0; i < ts.length; i++) {
      const t = ts[i];
      if (t.k === 'o' && t.v === '÷' && out.length && ts[i + 1]) { const num = out.pop(), den = piece(ts[i + 1], true); out.push('<span class="frac"><span class="num">' + num.html + '</span><span class="den">' + den + '</span></span>'); out[out.length - 1] = { html: out[out.length - 1] }; i++; continue; }
      if (t.k === 'o') { out.push({ html: ' ' + t.v + ' ' }); continue; }
      const next = ts[i + 1], bare = next && next.k === 'o' && next.v === '÷';
      out.push({ html: piece(t, bare) });
    }
    return out.map(x => x.html).join('');
  }
  function formula(s) { const str = String(s); if (/[<>]/.test(str)) return str; return '<span class="mth mth-w" role="math" aria-label="' + esc(str) + '">' + frac(str) + '</span>'; }

  // ---- Expand all / Collapse all, print button ----
  function decorate() {
    const art = document.querySelector('#main article.art'); if (!art || art.dataset.rdInit) return;
    art.dataset.rdInit = '1';
    const secs = Array.from(art.querySelectorAll(':scope > section')).filter(s => s.querySelector(':scope > h3'));
    secs.forEach((s, i) => { const h = s.querySelector(':scope > h3'); h.classList.add('rd-h'); h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', 'true'); if (!s.id) s.id = 'rd-s' + i; h.setAttribute('aria-controls', s.id); });
    const acts = art.querySelector('.acts');
    if (acts) { acts.insertAdjacentHTML('beforeend', '<span class="rd-tools"><button type="button" class="reset" data-rd="collapse">Collapse all</button><button type="button" class="reset" data-rd="expand">Expand all</button><button type="button" class="reset" data-rd="print">Print</button></span>'); lang(acts); }
    glossary(art);
  }
  function setSection(s, open) { s.classList.toggle('rd-closed', !open); const h = s.querySelector(':scope > h3'); if (h) h.setAttribute('aria-expanded', open); }
  function setAll(open) { document.querySelectorAll('#main article.art > section').forEach(s => { if (s.querySelector(':scope > h3.rd-h')) setSection(s, open); }); document.querySelectorAll('#main details').forEach(d => { d.open = open; }); }

  // ---- Key-term popovers ----
  let pop = null, popFor = null;
  function termList() {
    const src = mode() === 'biz' ? glob('BIZTERMS') : mode() === 'ess' ? glob('ESSTERMS') : glob('GLOSS'), seen = new Set(), out = [];
    src.forEach((r, i) => { const base = String(r[0]).replace(/<[^>]+>/g, '').replace(/\s*\(.*$/, '').trim(); const k = base.toLowerCase(), single = !/\s/.test(base);
      // Only real specialist terms: phrases, or single words of 9+ letters that are not everyday subject words.
      if (base.length < 5 || seen.has(k) || (single && (base.length < 9 || /^(business|management|marketing|operations|organization|organisation|economics|production|consumers?|producers?)$/.test(k)))) return; seen.add(k); out.push([base, i]); });
    return out.sort((a, b) => b[0].length - a[0].length);
  }
  function glossary(art) {
    const list = termList(); if (!list.length) return;
    const title = (art.querySelector('h1') || {}).textContent || '', tl = title.toLowerCase();
    const use = list.filter(x => !tl.includes(x[0].toLowerCase()));
    if (!use.length) return;
    const re = new RegExp('\\b(' + use.map(x => x[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'i');
    const idx = new Map(use.map(x => [x[0].toLowerCase(), x[1]])), done = new Set();
    const walker = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('a,button,h1,h2,h3,h4,h5,code,.mth,svg,.chart,.ctrls,.key,.read,label,summary,select,textarea,.calc,.gl-t,.basic-sec,.ex-sec,.resources,.res-list,.pager,.meta,.crumb,.byline') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    let count = 0;
    for (const n of nodes) {
      if (count >= 40) break;
      let node = n, m;
      while (node && (m = re.exec(node.nodeValue)) && count < 40) {
        const key = m[1].toLowerCase();
        if (done.has(key)) { const rest = node.splitText(m.index + m[1].length); node = rest; continue; }
        done.add(key); count++;
        const mid = node.splitText(m.index), after = mid.splitText(m[1].length);
        const b = document.createElement('button'); b.type = 'button'; b.className = 'gl-t'; b.setAttribute('data-gl', idx.get(key)); b.textContent = mid.nodeValue; b.setAttribute('aria-describedby', 'gl-pop');
        mid.parentNode.replaceChild(b, mid); node = after;
      }
    }
  }
  function showPop(btn) {
    const src = mode() === 'biz' ? glob('BIZTERMS') : mode() === 'ess' ? glob('ESSTERMS') : glob('GLOSS'), r = src[+btn.getAttribute('data-gl')]; if (!r) return;
    if (!pop) { pop = document.createElement('div'); pop.id = 'gl-pop'; pop.className = 'gl-pop'; pop.setAttribute('role', 'tooltip'); document.body.appendChild(pop); }
    pop.innerHTML = '<b>' + r[0] + '</b><span>' + r[1] + '</span>'; pop.hidden = false; popFor = btn; lang(pop);
    const rc = btn.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 24);
    pop.style.width = w + 'px';
    const left = Math.max(12, Math.min(window.innerWidth - w - 12, rc.left + rc.width / 2 - w / 2));
    const below = rc.bottom + 8 + pop.offsetHeight < window.innerHeight;
    pop.style.left = left + 'px'; pop.style.top = (below ? rc.bottom + 8 : Math.max(8, rc.top - pop.offsetHeight - 8)) + 'px';
  }
  function hidePop() { if (pop) pop.hidden = true; popFor = null; }

  // ---- Formula drawer ----
  let drawer = null, drawerFrom = null;
  function drawerRows() {
    const m = mode(), rows = m === 'biz' ? glob('BIZFORM') : m === 'ess' ? glob('ESSFORM') : glob('FORMULAS');
    return rows.map(r => r[1] === '' && r[2] === '' ? '<h4>' + esc(r[0]) + '</h4>' : '<div class="fd-row"><b>' + esc(String(r[0]).replace(/<[^>]+>/g, '')) + '</b><div>' + formula(r[1]) + '</div>' + (r[2] ? '<p>' + r[2] + '</p>' : '') + '</div>').join('');
  }
  function openDrawer() {
    if (!drawer) {
      drawer = document.createElement('div'); drawer.className = 'fd-wrap'; drawer.hidden = true;
      drawer.innerHTML = '<aside class="fd" role="dialog" aria-modal="true" aria-labelledby="fd-h"><div class="fd-top"><h2 id="fd-h">Formulas</h2><button type="button" class="reset" data-fd="close">Close</button></div><div class="fd-body"></div></aside>';
      document.body.appendChild(drawer);
      drawer.addEventListener('mousedown', e => { if (e.target === drawer) closeDrawer(); });
      drawer.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); } if (e.key === 'Tab') { const f = drawer.querySelectorAll('button,a[href]'), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
    }
    drawerFrom = document.activeElement;
    drawer.querySelector('.fd-body').innerHTML = drawerRows() + '<p><a href="#' + (mode() === 'biz' ? 'bizformulas' : mode() === 'ess' ? 'essformulas' : 'formulas') + '" data-fd="close">Open the full formula sheet</a></p>';
    drawer.hidden = false; document.documentElement.classList.add('fd-open'); lang(drawer);
    drawer.querySelector('[data-fd="close"]').focus();
  }
  function closeDrawer() { if (!drawer || drawer.hidden) return; drawer.hidden = true; document.documentElement.classList.remove('fd-open'); if (drawerFrom && drawerFrom.focus) drawerFrom.focus(); }

  // ---- Print: one topic, or a pack ----
  let reopen = [];
  window.addEventListener('beforeprint', () => { reopen = []; document.querySelectorAll('#main details:not([open])').forEach(d => { d.open = true; reopen.push(d); }); document.querySelectorAll('#main .rd-closed').forEach(s => { s.classList.remove('rd-closed'); s.dataset.rdWas = '1'; }); });
  window.addEventListener('afterprint', () => { reopen.forEach(d => { d.open = false; }); reopen = []; document.querySelectorAll('#main [data-rd-was]').forEach(s => { s.classList.add('rd-closed'); delete s.dataset.rdWas; }); });
  function topics() { try { return typeof T !== 'undefined' ? T : []; } catch (e) { return []; } }
  const num = id => { try { return typeof NUM !== 'undefined' && NUM[id] ? NUM[id] + ' ' : ''; } catch (e) { return ''; } };
  const unitOf = t => (t.unit.match(/^(Unit \d|B\d|E\d)/) || [t.unit])[0];
  function packPage() {
    const ts = topics(), units = Array.from(new Set(ts.map(unitOf)));
    const crumb = (() => { try { return typeof refCrumb !== 'undefined' ? refCrumb : ''; } catch (e) { return ''; } })();
    return '<div class="card notes">' + crumb + '<h1>Print pack</h1><p class="what">Choose topics, then print them as one revision booklet: plain-English summary, notes, exam tips and the practice question with its answer. Use "Save as PDF" in the print window to keep a copy.</p>'
      + '<p class="pp-acts"><button type="button" class="reset" data-pp="all">Select all</button><button type="button" class="reset" data-pp="none">Clear</button><button type="button" class="pill" data-pp="print">Print selected</button></p>'
      + units.map(u => '<section><h3>' + esc(u) + '</h3><div class="pp-list">' + ts.filter(t => unitOf(t) === u).map(t => '<label><input type="checkbox" data-ppt="' + esc(t.id) + '"> ' + esc(num(t.id) + t.title) + '</label>').join('') + '</div></section>').join('') + '</div>';
  }
  function topicPrintHTML(t) {
    const b = window.TOPIC_BASIC && Object.prototype.hasOwnProperty.call(window.TOPIC_BASIC, t.id) ? window.TOPIC_BASIC[t.id] : null;
    let h = '<article class="pp-topic"><h2>' + esc(num(t.id) + t.title) + (t.hl ? ' (HL)' : '') + '</h2>';
    if (b) h += '<div class="basic-box"><p><b>In plain English:</b> ' + esc(b.tldr) + '</p><ul>' + (b.pts || []).map(p => '<li><b>' + esc(p[0]) + ':</b> ' + esc(p[1]) + '</li>').join('') + '</ul></div>';
    if (Array.isArray(t.notes)) h += t.notes.map(n => '<h3>' + n.h + '</h3>' + n.html).join('');
    else {
      if (t.what) h += '<h3>Summary</h3><p>' + t.what + '</p>';
      if (t.meaning) h += '<h3>Key idea</h3><p>' + t.meaning + '</p>';
      if (Array.isArray(t.draw)) h += '<h3>Constructing the diagram</h3><ol>' + t.draw.map(x => '<li>' + x + '</li>').join('') + '</ol>';
      if (Array.isArray(t.tips)) h += '<h3>Examiner tips</h3><ul>' + t.tips.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    }
    if (t.q) h += '<h3>Exam practice</h3><p><b>Question:</b> ' + t.q + '</p>' + (t.a ? '<p><b>Model answer:</b> ' + t.a + '</p>' : '');
    return h + '</article>';
  }
  function printPack() {
    const ids = Array.from(document.querySelectorAll('[data-ppt]:checked')).map(c => c.getAttribute('data-ppt'));
    if (!ids.length) { say('Tick at least one topic first.'); return; }
    const ts = topics().filter(t => ids.includes(t.id)), main = document.getElementById('main');
    main.innerHTML = '<div class="card notes pp-out"><p class="pp-acts no-print"><a href="#printpack">Back to topic choice</a></p><h1>Revision pack</h1><p class="what">' + ts.length + ' topic' + (ts.length === 1 ? '' : 's') + '</p>' + ts.map(topicPrintHTML).join('') + '</div>';
    lang(main);
    setTimeout(() => window.print(), 150);
  }

  // ---- Theme: both themes are token sets in src/css/01-tokens.css; this only flips data-theme ----
  const SVG_OPEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  const MOON = SVG_OPEN + '<path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.6 6.6 0 0 0 9.7 9.7z"/></svg>';
  const SUN = SVG_OPEN + '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
  function theme() { try { return localStorage.getItem(K_THEME) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const b = document.getElementById('rd-theme'); if (!b) return;
    const label = t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    b.setAttribute('aria-pressed', String(t === 'dark')); b.setAttribute('aria-label', label); b.title = label;
    b.innerHTML = t === 'dark' ? SUN : MOON;
  }
  function themeButton() {
    if (document.getElementById('rd-theme')) return;
    const q = document.getElementById('q'); if (!q) return;
    // Formulas sits beside Self-test as a quiet text control; the theme switch is a small icon button before search.
    const f = document.createElement('button'); f.type = 'button'; f.className = 'hd-link rd-fbtn'; f.setAttribute('data-rd', 'drawer'); f.textContent = 'Formulas'; f.title = 'Open the formula drawer';
    const self = document.getElementById('tl1');
    if (self) self.insertAdjacentElement('afterend', f); else q.insertAdjacentElement('beforebegin', f);
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rd-theme'; b.className = 'hd-icon rd-theme';
    q.insertAdjacentElement('beforebegin', b);
    lang(f); applyTheme(theme());
  }

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const th = t.closest('#rd-theme'); if (th) { const n = theme() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(K_THEME, n); } catch (x) { /* not saved */ } applyTheme(n); return; }
    const gl = t.closest('.gl-t'); if (gl) { if (popFor === gl && pop && !pop.hidden) hidePop(); else showPop(gl); return; }
    if (pop && !pop.hidden && !t.closest('#gl-pop')) hidePop();
    const rd = t.closest('[data-rd]');
    if (rd) { const a = rd.getAttribute('data-rd'); if (a === 'collapse') setAll(false); else if (a === 'expand') setAll(true); else if (a === 'print') window.print(); else if (a === 'drawer') openDrawer(); return; }
    const h = t.closest('#main article.art > section > h3.rd-h'); if (h) { const s = h.parentElement; setSection(s, s.classList.contains('rd-closed')); return; }
    const fd = t.closest('[data-fd="close"]'); if (fd) { closeDrawer(); return; }
    const pp = t.closest('[data-pp]');
    if (pp) { const a = pp.getAttribute('data-pp'); if (a === 'print') printPack(); else document.querySelectorAll('[data-ppt]').forEach(c => { c.checked = a === 'all'; }); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pop && !pop.hidden) { const f = popFor; hidePop(); if (f) f.focus(); return; }
    const h = e.target && e.target.closest && e.target.closest('h3.rd-h');
    if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const s = h.parentElement; setSection(s, s.classList.contains('rd-closed')); }
  });
  document.addEventListener('mouseover', e => { if (!window.matchMedia || !matchMedia('(hover: hover)').matches) return; const g = e.target.closest && e.target.closest('.gl-t'); if (g && g !== popFor) showPop(g); });
  document.addEventListener('mouseout', e => { const g = e.target.closest && e.target.closest('.gl-t'); if (g && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('#gl-pop'))) hidePop(); });
  document.addEventListener('focusin', e => { if (e.target.classList && e.target.classList.contains('gl-t')) showPop(e.target); });
  window.addEventListener('scroll', () => { if (pop && !pop.hidden) hidePop(); }, { passive: true });
  window.addEventListener('hashchange', () => { hidePop(); closeDrawer(); });

  // Theme is applied as early as the script runs, so dark readers see no light flash once the page is built.
  if (theme() === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  document.addEventListener('DOMContentLoaded', () => { themeButton(); applyTheme(theme()); });

  window.READING = { formula, frac, decorate, openDrawer, closeDrawer, packPage, applyTheme };
})();
