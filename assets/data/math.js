// Maths typesetting with native MathML (no library, works offline).
// MATH.tex('N = \\dfrac{n_1 \\times n_2}{m_2}') turns a small TeX subset into <math>.
// MATH.expr('(40 × 50) ÷ 8') turns calculator working into <math> with real fractions.
// MATH.upgrade(root) replaces the old stacked-fraction spans (.mth) with <math>, and a
// MutationObserver keeps doing that for anything the app renders later.
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mi = (s, upright) => '<mi' + (upright || s.length > 1 ? ' mathvariant="normal"' : '') + '>' + esc(s) + '</mi>';
  const mn = s => '<mn>' + esc(s) + '</mn>';
  const mo = (s, attrs) => '<mo' + (attrs || '') + '>' + esc(s) + '</mo>';
  const mtext = s => '<mtext>' + esc(s) + '</mtext>';
  const row = parts => parts.length === 1 ? parts[0] : '<mrow>' + parts.join('') + '</mrow>';
  const frac = (a, b) => '<mfrac>' + row(a) + row(b) + '</mfrac>';
  const wrap = (inner, display) => '<math' + (display ? ' display="block"' : '') + '>' + inner + '</math>';

  // Words: single letters are italic variables; acronyms (GDP, NPP, PED) stay upright;
  // two-letter products like bP become two variables; longer words become text.
  function word(w) {
    if (w.length === 1) return mi(w);
    if (/^[A-Z][A-Z0-9]*$/.test(w)) return mi(w, true);
    if (/^[a-z][A-Z]$/.test(w)) return '<mrow>' + mi(w[0]) + mi(w[1]) + '</mrow>';
    return mtext(w);
  }
  const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', 'ₙ': 'n' };

  // ---------- TeX subset ----------
  const GREEK = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', Sigma: 'Σ', sigma: 'σ', pi: 'π', mu: 'μ', lambda: 'λ' };
  const OPS = { times: '×', div: '÷', cdot: '·', pm: '±', le: '≤', ge: '≥', ne: '≠', approx: '≈', to: '→', minus: '−', '%': '%' };
  function texTokens(s) {
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { out.push({ k: 'sp', v: ' ' }); i++; while (/\s/.test(s[i] || '')) i++; continue; }
      if (c === '\\') { const m = /^\\([A-Za-z]+|[^])/.exec(s.slice(i)); if (!m) { i++; continue; } out.push({ k: 'cmd', v: m[1] }); i += m[0].length; continue; }
      if (/[0-9]/.test(c)) { const m = /^[0-9]+(?:\.[0-9]+)?/.exec(s.slice(i)); out.push({ k: 'num', v: m[0] }); i += m[0].length; continue; }
      if (/[A-Za-z]/.test(c)) { out.push({ k: 'id', v: c }); i++; continue; }
      out.push({ k: 'sym', v: c }); i++;
    }
    return out;
  }
  function tex(src, display) {
    const ts = texTokens(String(src)); let p = 0;
    const skip = () => { while (ts[p] && ts[p].k === 'sp') p++; };
    function group() {
      skip();
      if (ts[p] && ts[p].v === '{') { p++; const r = seq('}'); p++; return r; }
      return [atom()];
    }
    function rawArg() { // text inside {...}, spaces kept
      skip(); if (!(ts[p] && ts[p].v === '{')) return '';
      let depth = 0, txt = ''; p++;
      while (p < ts.length) { const t = ts[p]; if (t.v === '{') depth++; if (t.v === '}') { if (!depth) break; depth--; } txt += t.k === 'cmd' ? (OPS[t.v] || (t.v === '%' ? '%' : t.v)) : t.v; p++; }
      p++; return txt;
    }
    function atom() {
      skip(); const t = ts[p++]; if (!t) return '';
      if (t.k === 'num') return mn(t.v);
      if (t.k === 'id') {
        let w = t.v; // runs of capitals are one upright acronym (NPP, GDP)
        if (/[A-Z]/.test(w)) while (ts[p] && ts[p].k === 'id' && /[A-Z]/.test(ts[p].v)) w += ts[p++].v;
        return w.length > 1 ? mi(w, true) : mi(w);
      }
      if (t.k === 'cmd') {
        const v = t.v;
        if (v === 'frac' || v === 'dfrac' || v === 'tfrac') { const a = group(), b = group(); return frac(a, b); }
        if (v === 'sqrt') return '<msqrt>' + row(group()) + '</msqrt>';
        if (v === 'text') return mtext(rawArg());
        if (v === 'mathrm' || v === 'textrm') return mi(rawArg(), true);
        if (v === 'sum') return mo('∑', ' largeop="true"');
        if (v === 'left' || v === 'right') { const d = ts[p++]; return mo(d && d.v !== '.' ? d.v : '', ' stretchy="true"'); }
        if (GREEK[v]) return mi(GREEK[v], /^[A-Z]/.test(v));
        if (OPS[v] !== undefined) return mo(OPS[v]);
        if (v === 'quad') return '<mspace width="1em"/>';
        if (v === ',' || v === ' ') return '<mspace width="0.2em"/>';
        return mtext(v);
      }
      if (t.v === '{') { const r = seq('}'); p++; return row(r); }
      if (t.v === '-') return mo('−');
      return mo(t.v);
    }
    function seq(end) {
      const out = [];
      for (;;) {
        skip();
        if (p >= ts.length || (end && ts[p].v === end)) break;
        if (ts[p].v === '_' || ts[p].v === '^') {
          const base = out.pop() || '<mrow></mrow>'; let sub = null, sup = null;
          while (ts[p] && (ts[p].v === '_' || ts[p].v === '^')) { const k = ts[p++].v; const g = row(group()) || '<mrow></mrow>'; if (k === '_') sub = g; else sup = g; skip(); }
          out.push(sub !== null && sup !== null ? '<msubsup>' + base + sub + sup + '</msubsup>' : sub !== null ? '<msub>' + base + sub + '</msub>' : '<msup>' + base + sup + '</msup>');
          continue;
        }
        out.push(atom());
      }
      return out;
    }
    try { return wrap(row(seq(null)), display); } catch (e) { return '<code>' + esc(src) + '</code>'; }
  }

  // ---------- Plain working: "(40 × 50) ÷ 8", "0.5 x 6 x (60 minus 54)", "8 / 2" ----------
  function exprTokens(s) {
    const out = []; let i = 0;
    s = String(s).replace(/\bminus\b/g, '−').replace(/(\d|\))\s+x\s+(?=[\d(−-])/g, '$1 × ').replace(/\s\/\s/g, ' ÷ ');
    while (i < s.length) {
      const c = s[i], rest = s.slice(i);
      if (/\s/.test(c)) { i++; continue; }
      let m = /^[0-9][0-9,]*(?:\.[0-9]+)?%?/.exec(rest);
      if (m) { const v = m[0].replace(/,$/, ''); out.push({ k: 'n', v: v.replace(/%$/, ''), pct: /%$/.test(v) }); i += v.length; continue; }
      m = /^[A-Za-zΣΔ][A-Za-z'’]*[₀₁₂₃₄ₙ]?/.exec(rest);
      if (m) { out.push({ k: 'w', v: m[0] }); i += m[0].length; continue; }
      if ('+−-×÷*()=,:;'.includes(c)) { out.push({ k: 'o', v: c === '-' ? '−' : c === '*' ? '×' : c }); i++; continue; }
      out.push({ k: 'o', v: c }); i++;
    }
    return out;
  }
  function expr(src, display) {
    const ts = exprTokens(src); let p = 0;
    const isOp = v => ts[p] && ts[p].k === 'o' && ts[p].v === v;
    const OPEN = mo('('), CLOSE = mo(')');
    function balanced(parts) { let d = 0; for (const x of parts) { if (x === OPEN) d++; if (x === CLOSE) { d--; if (d < 0) return false; } } return d === 0; }
    const strip = parts => (parts.length > 2 && parts[0] === OPEN && parts[parts.length - 1] === CLOSE && balanced(parts.slice(1, -1))) ? parts.slice(1, -1) : parts;
    function factor() {
      const t = ts[p];
      if (!t) return [];
      if (t.k === 'o' && t.v === '(') { p++; const inner = sum(); if (isOp(')')) p++; return [OPEN, ...inner, CLOSE]; }
      if (t.k === 'o' && t.v === '−') { p++; return [mo('−'), ...factor()]; }
      if (t.k === 'n') { p++; return t.pct ? [mn(t.v), mo('%')] : [mn(t.v)]; }
      if (t.k === 'w') {
        p++;
        const sub = /([₀₁₂₃₄ₙ])$/.exec(t.v);
        if (sub) return ['<msub>' + word(t.v.slice(0, -1)) + mn(SUBS[sub[1]]) + '</msub>'];
        if (t.v === 'Σ') return [mo('∑'), ...factor()];
        let w = t.v; // keep multi-word labels together ("cost of sales")
        while (ts[p] && ts[p].k === 'w' && /^[a-z]{2,}/.test(ts[p].v) && /[a-z]{2,}/.test(w)) w += ' ' + ts[p++].v;
        return [word(w)];
      }
      p++; return [mo(t.v)];
    }
    function product() {
      let acc = factor();
      for (;;) {
        if (ts[p] && ts[p].k === 'o' && (ts[p].v === '×' || ts[p].v === '÷')) {
          const op = ts[p++].v, rhs = factor();
          acc = op === '÷' ? [frac(strip(acc), strip(rhs))] : acc.concat(mo('×'), rhs);
          continue;
        }
        if (ts[p] && (ts[p].k === 'w' || isOp('('))) { acc = acc.concat(factor()); continue; } // implicit product: N(N − 1)
        break;
      }
      return acc;
    }
    function sum() {
      let acc = product();
      while (ts[p] && ts[p].k === 'o' && (ts[p].v === '+' || ts[p].v === '−')) { const op = ts[p++].v; acc = acc.concat(mo(op), product()); }
      return acc;
    }
    try {
      const out = [];
      while (p < ts.length) {
        const before = p; out.push(...sum());
        if (ts[p] && ts[p].k === 'o' && '=,:;)'.includes(ts[p].v)) { const v = ts[p++].v; out.push(v === ',' || v === ';' ? mo(v, ' separator="true"') : mo(v)); }
        if (p === before) { out.push(...factor()); if (p === before) p++; }
      }
      return wrap(row(out), display);
    } catch (e) { return '<span class="mth-fallback">' + esc(src) + '</span>'; }
  }

  // ---------- Upgrade old HTML spans (.mth with .frac/.num/.den, <i>, <sub>) ----------
  function textParts(txt) {
    const parts = [], re = /([0-9][0-9,]*(?:\.[0-9]+)?)|([A-Za-z][A-Za-z'’-]*(?:\s+[a-z][A-Za-z'’-]*)*)|([₀₁₂₃₄ₙ])|(Σ|∑)|(\S)/g; let m;
    while ((m = re.exec(txt))) {
      if (m[1]) parts.push(mn(m[1]));
      else if (m[2]) parts.push(m[2] === 'or' ? mtext(' or ') : word(m[2]));
      else if (m[3]) { const base = parts.pop() || '<mrow></mrow>'; parts.push('<msub>' + base + mn(SUBS[m[3]]) + '</msub>'); }
      else if (m[4]) parts.push(mo('∑', ' largeop="true"'));
      else parts.push(mo(m[5] === '-' ? '−' : m[5]));
    }
    return parts;
  }
  function fromNodes(nodes) {
    const out = [];
    nodes.forEach(n => {
      if (n.nodeType === 3) { const txt = n.nodeValue.replace(/ /g, ' '); if (txt.trim()) out.push(...textParts(txt)); return; }
      if (n.nodeType !== 1) return;
      const tag = n.tagName.toLowerCase();
      if (n.classList.contains('frac')) {
        const num = n.querySelector(':scope > .num'), den = n.querySelector(':scope > .den');
        out.push(frac(fromNodes(num ? [...num.childNodes] : []), fromNodes(den ? [...den.childNodes] : [])));
        return;
      }
      if (tag === 'i' || tag === 'var') { out.push(mi(n.textContent.trim())); return; }
      if (tag === 'sub' || tag === 'sup') {
        const base = out.pop() || '<mrow></mrow>', inner = row(fromNodes([...n.childNodes])), el = tag === 'sub' ? 'msub' : 'msup';
        out.push('<' + el + '>' + base + inner + '</' + el + '>');
        return;
      }
      out.push(...fromNodes([...n.childNodes]));
    });
    return out;
  }
  let supported = null;
  function isSupported() {
    if (supported !== null) return supported;
    try { const d = document.createElement('div'); d.innerHTML = '<math><mn>1</mn></math>'; supported = !!(d.firstChild && d.firstChild.namespaceURI === 'http://www.w3.org/1998/Math/MathML'); } catch (e) { supported = false; }
    return supported;
  }
  function upgrade(root) {
    if (!root || !root.querySelectorAll || !isSupported()) return;
    root.querySelectorAll('.mth:not([data-mml])').forEach(el => {
      const label = el.getAttribute('aria-label') || el.textContent.replace(/\s+/g, ' ').trim();
      el.setAttribute('data-mml', '1'); el.removeAttribute('role'); el.removeAttribute('aria-label');
      el.classList.add('mth-ml');
      el.innerHTML = wrap(row(fromNodes([...el.childNodes])), false);
      const m = el.querySelector('math'); if (m) { m.setAttribute('alttext', label); m.setAttribute('role', 'math'); m.setAttribute('aria-label', label); }
    });
  }

  window.MATH = { tex, expr, upgrade, word };
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.documentElement) {
    let queued = false;
    new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; upgrade(document.body); }); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
})();
