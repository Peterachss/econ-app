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

  // ---- Dark theme, generated from the stylesheet ----
  const hex = h => { const x = h.replace('#', ''), f = x.length === 3 ? x.split('').map(c => c + c).join('') : x; return 'rgb(' + parseInt(f.slice(0, 2), 16) + ', ' + parseInt(f.slice(2, 4), 16) + ', ' + parseInt(f.slice(4, 6), 16) + ')'; };
  const mapOf = o => { const m = {}; Object.keys(o).forEach(k => { m[hex(k)] = o[k]; m[k] = o[k]; }); return m; };
  const BG = mapOf({ '#fff': '#0f261d', '#ffffff': '#0f261d', '#f6f7f4': '#0a1a14', '#e9f1ec': '#14513a', '#cfe3d5': '#1f6b49', '#d4dcd6': '#14513a', '#e6eae7': '#14513a', '#e2e7e3': '#14513a', '#0a3324': '#cfe3d5', '#14513a': '#e9f1ec', '#1f6b49': '#cfe3d5', '#0a2010': '#e9f1ec' });
  const FG = mapOf({ '#0a3324': '#e9f1ec', '#14513a': '#cfe3d5', '#1f6b49': '#cfe3d5', '#0a2010': '#e9f1ec', '#5d625f': '#cfe3d5', '#56615b': '#cfe3d5', '#fff': '#0a1a14', '#ffffff': '#0a1a14', '#e9f1ec': '#0a3324', '#cfe3d5': '#14513a' });
  const BD = mapOf({ '#cfe3d5': '#1f6b49', '#d4dcd6': '#1f6b49', '#e6eae7': '#1f6b49', '#e2e7e3': '#1f6b49', '#e9f1ec': '#14513a', '#0a3324': '#cfe3d5', '#14513a': '#cfe3d5', '#1f6b49': '#2a8f60', '#fff': '#0f261d', '#ffffff': '#0f261d' });
  // Colours not in the palette maps: decide by lightness. Strongly coloured text (errors, warnings) is kept.
  function rgbOf(c) {
    if (c[0] === '#') { const x = c.slice(1), f = x.length === 3 ? x.split('').map(ch => ch + ch).join('') : x; return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)).concat(1); }
    const n = c.replace(/rgba?\(|\)/g, '').split(',').map(Number); return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
  }
  function fallback(c, m) {
    const [r, g, b, a] = rgbOf(c); if ([r, g, b].some(isNaN) || a < 0.6) return null;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), light = (max + min) / 510, sat = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
    if (max === 0) return null; // pure black stays (text on the light highlight)
    if (m === FG) { if (sat > 0.45 && light > 0.2 && light < 0.8) return null; return light < 0.5 ? '#e9f1ec' : light < 0.75 ? '#cfe3d5' : '#0a1a14'; }
    if (m === BG) { if (sat > 0.45 && light > 0.2 && light < 0.8) return null; return light > 0.9 ? '#0f261d' : light > 0.6 ? '#14513a' : '#cfe3d5'; }
    if (m === BD) return light > 0.6 ? '#1f6b49' : '#cfe3d5';
    return null;
  }
  function splitSel(sel) { const out = []; let d = 0, cur = ''; for (const ch of sel) { if (ch === '(') d++; else if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; }
  function scope(sel) { return splitSel(sel).map(s => /^(:root|html)\b/.test(s) ? s.replace(/^(:root|html)/, 'html[data-theme="dark"]') : 'html[data-theme="dark"] ' + s).join(','); }
  function varMap(name) { if (/bg|surface|warm|^--bg/.test(name)) return BG; if (/line|border/.test(name)) return BD; return FG; }
  const LIGHT_VARS = [];
  function darkRules(rules, out) {
    for (const r of Array.from(rules)) {
      if (r.cssRules && r.media) { const inner = []; darkRules(r.cssRules, inner); if (inner.length) out.push('@media ' + r.media.mediaText + '{' + inner.join('') + '}'); continue; }
      // Diagrams stay on a light panel in dark mode, so their own colours are left alone.
      if (!r.style || !r.selectorText || /print|svg|\.chart|\.idiag|\.key\b|\bkey-|\.nfig/.test(r.selectorText)) continue;
      const decl = [];
      for (let i = 0; i < r.style.length; i++) {
        const p = r.style[i], v = r.style.getPropertyValue(p).trim(), imp = r.style.getPropertyPriority(p) ? ' !important' : '';
        let m = null;
        if (p.startsWith('--') && /^:root$/.test(r.selectorText.trim())) LIGHT_VARS.push(p + ':' + v);
        if (p.startsWith('--')) m = varMap(p);
        else if (/^background(-color)?$/.test(p)) m = BG;
        else if (p === 'color' || p === 'caret-color' || p === 'text-decoration-color') m = FG;
        else if (/border.*color|outline-color|column-rule-color/.test(p)) m = BD;
        if (!m) continue;
        let nv = v, hit = false;
        nv = nv.replace(/rgba?\([^)]*\)|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, c => { const k = c.toLowerCase(); if (Object.prototype.hasOwnProperty.call(m, k)) { hit = true; return m[k]; } const f = fallback(k, m); if (f) { hit = true; return f; } return c; });
        if (hit) decl.push(p + ':' + nv + imp);
      }
      if (decl.length) out.push(scope(r.selectorText) + '{' + decl.join(';') + '}');
    }
  }
  function buildDark() {
    if (document.getElementById('rd-dark')) return;
    const out = [];
    for (const sh of Array.from(document.styleSheets)) { if (sh.ownerNode && sh.ownerNode.id === 'rd-dark') continue; try { darkRules(sh.cssRules, out); } catch (e) { /* stylesheet from another origin */ } }
    out.push('html[data-theme="dark"],html[data-theme="dark"] body{background:#0a1a14;color:#e9f1ec;color-scheme:dark}',
      'html[data-theme="dark"] .chart,html[data-theme="dark"] .fig svg,html[data-theme="dark"] .idiag,html[data-theme="dark"] .nfig img{background:#f6f7f4;color-scheme:light;color:#0a3324;' + LIGHT_VARS.join(';') + '}',
      'html[data-theme="dark"] a{color:#9cc98b}html[data-theme="dark"] mark{background:#9cc98b;color:#000}',
      'html[data-theme="dark"] .frac .num{border-bottom-color:#e9f1ec}');
    const st = document.createElement('style'); st.id = 'rd-dark'; st.textContent = '@media screen{' + out.join('\n') + '}'; document.head.appendChild(st);
  }
  function theme() { try { return localStorage.getItem(K_THEME) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function applyTheme(t) {
    if (t === 'dark') buildDark();
    document.documentElement.setAttribute('data-theme', t);
    const b = document.getElementById('rd-theme'); if (b) { b.setAttribute('aria-pressed', t === 'dark'); b.textContent = t === 'dark' ? 'Light' : 'Dark'; lang(b); }
  }
  function themeButton() {
    if (document.getElementById('rd-theme')) return;
    const q = document.getElementById('q'); if (!q) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rd-theme'; b.className = 'rd-theme'; b.setAttribute('aria-label', 'Dark theme'); b.title = 'Switch between light and dark';
    q.insertAdjacentElement('beforebegin', b);
    // The formula drawer opens from the header, next to the theme switch, so nothing floats over the notes.
    const f = document.createElement('button'); f.type = 'button'; f.className = 'rd-theme rd-fbtn'; f.setAttribute('data-rd', 'drawer'); f.textContent = 'Formulas'; f.title = 'Open the formula drawer';
    b.insertAdjacentElement('beforebegin', f); lang(f);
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
