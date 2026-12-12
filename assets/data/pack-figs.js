// Shared drawing kit and registry for the revision pack figures (see reading.js topicPrintHTML).
// The figures themselves live in pack-<group>.js files (pack-b1.js ... pack-ess.js). Those load only
// when a pack is printed: build.js scans them and writes window.PACK_SRC (topic id -> file URL).
// Each figure is { at, kind, ... }: "at" is a notes heading substring (or 'top'); kind is
//   'svg'   { svg, cap }          a diagram drawn with the helpers below
//   'slide' { src, cap, alt }     a class slide picture (use PF.slide)
//   'photo' {}                    the topic photo (added automatically at the top anyway)
// Drawing style (editorial, after diagram-design): outlined boxes, hairline rules, right-angle
// connectors only, one accent (--subj) for at most one or two focal marks, italic serif notes.
// Only pf-* classes (06-study-tools.css), so diagrams follow the theme and print light. No ids.
(function () {
  'use strict';
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // The viewBox has a small margin on every side: a box drawn at x=0 would lose half its stroke, and a long line of text
  // at the right edge would be cut off. Width and height come from the page CSS, so the figure scales to its container.
  const PAD = 6;
  const svg = (w, h, label, body) => '<svg viewBox="' + (-PAD) + ' ' + (-PAD) + ' ' + (w + 2 * PAD) + ' ' + (h + 2 * PAD) + '" role="img" aria-label="' + e(label) + '" class="pf" style="overflow:visible;width:100%;height:auto">' + body + '</svg>';
  // One line of text; anchor start (default), middle or end.
  const T = (x, y, s, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || 'pf-t') + '"' + (anchor && anchor !== 'start' ? ' text-anchor="' + anchor + '"' : '') + ' dominant-baseline="middle">' + e(s) + '</text>';
  // Several lines, the first at y.
  const TL = (x, y, lines, cls, anchor, lh) => lines.map((l, i) => T(x, y + i * (lh || 17), l, cls, anchor)).join('');
  const R = (x, y, w, h, cls) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" class="' + (cls || 'pf-box') + '"/>';
  const L = (x1, y1, x2, y2, cls) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'pf-rule') + '"/>';
  const C = (x, y, r, cls) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
  const sgn = n => (n > 0) - (n < 0);
  // Right-angle connector through the given points, rounded corners, drawn head at the end.
  // A corner's radius shrinks on a short segment (two corners share it; the last one also leaves room for the head),
  // so the path never doubles back on itself.
  const Arr = (pts, head) => {
    const H = 8, W = 4.5, r = 8, n = pts.length, d = [], cut = head === false ? 0 : H;
    const dir = i => [sgn(pts[i + 1][0] - pts[i][0]), sgn(pts[i + 1][1] - pts[i][1])];
    const len = i => Math.abs(pts[i + 1][0] - pts[i][0]) + Math.abs(pts[i + 1][1] - pts[i][1]);
    d.push('M' + pts[0][0] + ' ' + pts[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const a = dir(i - 1), b = dir(i), p = pts[i];
      const rr = Math.max(0, Math.min(r, i === 1 ? len(0) : len(i - 1) / 2, i === n - 2 ? len(i) - cut : len(i) / 2));
      d.push('L' + (p[0] - a[0] * rr) + ' ' + (p[1] - a[1] * rr) + 'Q' + p[0] + ' ' + p[1] + ' ' + (p[0] + b[0] * rr) + ' ' + (p[1] + b[1] * rr));
    }
    const [ux, uy] = dir(n - 2), end = pts[n - 1];
    d.push('L' + (end[0] - ux * cut) + ' ' + (end[1] - uy * cut));
    let s = '<path d="' + d.join('') + '" class="pf-l"/>';
    if (head !== false) s += '<polygon points="' + [end[0], end[1], end[0] - ux * H - uy * W, end[1] - uy * H + ux * W, end[0] - ux * H + uy * W, end[1] - uy * H - ux * W].join(',') + '" class="pf-ah"/>';
    return s;
  };

  // A comparison grid: row labels in italic serif, a header row, two short lines per cell.
  const grid = (o) => {
    const { colX, colW, heads, rows, top, rowH, headY } = o;
    let s = heads.map((h, i) => T(colX[i], headY, h, 'pf-hd')).join('') + L(0, top, 640, top, 'pf-ink');
    rows.forEach((r, ri) => {
      const y = top + ri * rowH;
      s += T(2, y + rowH / 2 - 2, r[0], 'pf-c');
      r.slice(1).forEach((cell, ci) => { s += TL(colX[ci], y + (cell.length > 1 ? rowH / 2 - 10 : rowH / 2 - 2), cell, 'pf-s', 'start', 17); });
      s += L(0, y + rowH, 640, y + rowH);
    });
    return s;
  };

  // A class slide: subj 'biz' | 'econ' | 'ess', deck folder (usually the topic id), slide number.
  const slide = (subj, deck, n, at, cap, alt) => ({ at: at, kind: 'slide', src: './assets/' + subj + '-slides/' + deck + '/s' + String(n).padStart(3, '0') + '.webp', cap: cap + ' (class slide ' + n + ')', alt: alt || cap });
  window.PF = { e: e, svg: svg, T: T, TL: TL, R: R, L: L, C: C, Arr: Arr, grid: grid, slide: slide };
  window.PACK_FIGS = window.PACK_FIGS || {};
})();
