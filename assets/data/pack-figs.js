// Pictures and diagrams for the printable revision pack (reading.js topicPrintHTML).
// PACK_FIGS[topicId] is a list of figures. "at" names the notes section the figure follows
// (matched against the section heading); "top" puts it under the topic title.
// kind 'svg': a diagram drawn here; 'slide': a class slide picture; 'photo': the topic photo.
// Diagrams use only the pf-* classes (styled from tokens in 06-study-tools.css), so they print
// in light colours and follow the theme on screen. No ids, so many diagrams can share a page.
(function () {
  'use strict';
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = (w, h, label, body) => '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + e(label) + '" class="pf">' + body + '</svg>';
  // Text: one or more lines centred on (x, y).
  const T = (x, y, lines, cls, anchor, lh) => {
    const ls = [].concat(lines), step = lh || 17, y0 = y - (ls.length - 1) * step / 2;
    return ls.map((l, i) => '<text x="' + x + '" y="' + (y0 + i * step) + '" class="' + (cls || 'pf-t') + '" text-anchor="' + (anchor || 'middle') + '" dominant-baseline="middle">' + e(l) + '</text>').join('');
  };
  const R = (x, y, w, h, cls) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="' + (cls || 'pf-b') + '"/>';
  // Arrow with a drawn head (no <marker>, so no shared ids).
  const A = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 9, W = 5, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
    const p = [x2, y2, bx + W * Math.sin(a), by - W * Math.cos(a), bx - W * Math.sin(a), by + W * Math.cos(a)].map(n => Math.round(n * 10) / 10);
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + Math.round(bx) + '" y2="' + Math.round(by) + '" class="pf-l"/><polygon points="' + p.join(',') + '" class="pf-ah"/>';
  };

  const taylor = svg(640, 200, 'Taylor scientific management: split the job, time-and-motion study, train and supervise, pay by output', (() => {
    const steps = [['Split the job into', 'small, simple tasks'], ['Time-and-motion', 'study finds the', 'one best way'], ['Train workers and', 'supervise them', 'closely'], ['Pay by output', '(piece rate)']];
    let s = '';
    steps.forEach((t, i) => { const x = 6 + i * 160; s += R(x, 14, 140, 82) + T(x + 70, 55, t); if (i < 3) s += A(x + 142, 55, x + 158, 55); });
    s += R(6, 120, 628, 66, 'pf-a') + T(320, 140, 'Assumption: workers are motivated mainly by money', 'pf-h') + T(320, 166, 'Result: higher productivity and lower cost per unit, but repetitive, dull work', 'pf-s');
    return s;
  })());

  const rewards = svg(640, 300, 'Financial and non-financial rewards', (() => {
    const fin = ['Salary', 'Wages (time rate or piece rate)', 'Commission', 'Performance-related pay (PRP)', 'Profit-related pay', 'Employee share ownership', 'Fringe payments (perks)'];
    const non = ['Job enrichment', 'Job rotation', 'Job enlargement', 'Empowerment', 'Purpose: a chance to make a difference', 'Teamwork'];
    let s = R(190, 6, 260, 36, 'pf-k') + T(320, 24, 'Rewards that motivate staff', 'pf-kt');
    s += A(270, 42, 160, 66) + A(370, 42, 480, 66);
    s += T(160, 78, 'Financial (money)', 'pf-h') + T(480, 78, 'Non-financial', 'pf-h');
    fin.forEach((t, i) => { s += R(20, 92 + i * 29, 280, 24) + T(160, 104 + i * 29, t, 'pf-s'); });
    non.forEach((t, i) => { s += R(340, 92 + i * 29, 280, 24, 'pf-a') + T(480, 104 + i * 29, t, 'pf-s'); });
    return s;
  })());

  const training = svg(640, 176, 'Three types of training: induction, on-the-job, off-the-job', (() => {
    const t = [['Induction', ['For new starters,', 'in their first days.', 'Culture, rules and', 'how the job works']],
      ['On-the-job', ['Learning by doing at', 'the workplace, often', 'from a colleague.', 'Cheap and relevant']],
      ['Off-the-job', ['Courses away from', 'the workplace.', 'Expert trainers,', 'but costs more']]];
    let s = '';
    t.forEach((c, i) => { const x = 6 + i * 214; s += R(x, 6, 200, 162) + R(x, 6, 200, 38, 'pf-k') + T(x + 100, 25, c[0], 'pf-kt') + T(x + 100, 106, c[1], 'pf-s', 'middle', 19); });
    return s;
  })());

  const mcclelland = svg(640, 230, 'McClelland: needs for achievement, affiliation and power', (() => {
    const t = [['Achievement (n-Ach)', ['Takes moderate risks', 'Likes tasks neither', 'too easy nor too hard', 'Wants personal success']],
      ['Affiliation (n-Aff)', ['Wants good working', 'relationships', 'Motivated by teamwork', 'and customer roles']],
      ['Power (n-Pow)', ['Wants to influence', 'others. Institutional', 'power: leads the team', 'to the firm’s goals']]];
    let s = '';
    t.forEach((c, i) => { const x = 6 + i * 214; s += R(x, 6, 200, 160) + R(x, 6, 200, 38, 'pf-k') + T(x + 100, 25, c[0], 'pf-kt') + T(x + 100, 108, c[1], 'pf-s', 'middle', 19); });
    s += T(320, 198, 'Everyone has all three needs; one is usually dominant,', 'pf-s') + T(320, 218, 'and it is acquired through life experience.', 'pf-s');
    return s;
  })());

  const deci = svg(640, 200, 'Deci and Ryan: autonomy, competence and relatedness lead to intrinsic motivation', (() => {
    const t = [['Autonomy', 'control over how and when they work'], ['Competence', 'feeling skilled and able to master tasks'], ['Relatedness', 'feeling connected to other people']];
    let s = '';
    t.forEach((c, i) => { const y = 6 + i * 64; s += R(6, y, 370, 54) + T(20, y + 18, c[0], 'pf-h', 'start') + T(20, y + 38, c[1], 'pf-s', 'start'); s += A(378, y + 27, 420, 100); });
    s += R(424, 56, 210, 88, 'pf-k') + T(529, 100, ['Intrinsic motivation', 'the work itself', 'feels worth doing'], 'pf-kt', 'middle', 19);
    return s;
  })());

  const vroom = svg(640, 236, 'Vroom expectancy theory: motivation equals expectancy times instrumentality times valence', (() => {
    let s = '';
    const n = [['Effort', 10], ['Performance', 255], ['Reward', 500]];
    n.forEach(c => { s += R(c[1], 96, 130, 46, 'pf-k') + T(c[1] + 65, 119, c[0], 'pf-kt'); });
    s += A(142, 119, 253, 119) + A(387, 119, 498, 119);
    s += T(198, 50, ['Expectancy (E)', 'Will my effort lead', 'to good performance?'], 'pf-s', 'middle', 17);
    s += T(443, 50, ['Instrumentality (I)', 'Will good performance', 'be rewarded?'], 'pf-s', 'middle', 17);
    s += T(565, 166, ['Valence (V)', 'Do I value the reward?'], 'pf-s', 'middle', 17);
    s += R(6, 192, 628, 38, 'pf-a') + T(320, 211, 'Motivation = E × I × V. If any one of them is zero, motivation is zero.', 'pf-h');
    return s;
  })());

  const turnover = svg(640, 190, 'Labour turnover formula with a worked example', (() => {
    let s = T(150, 62, 'Labour turnover (%) =', 'pf-h', 'middle');
    s += T(420, 40, 'Number of staff leaving in the period', 'pf-t') + '<line x1="270" y1="62" x2="570" y2="62" class="pf-l"/>' + T(420, 84, 'Average number of staff in the period', 'pf-t') + T(600, 62, '× 100', 'pf-h');
    s += R(6, 118, 628, 64, 'pf-a') + T(320, 138, 'Example: 12 people leave in a year and the average workforce is 80.', 'pf-s') + T(320, 162, '12 ÷ 80 × 100 = 15% labour turnover', 'pf-h');
    return s;
  })());

  const slide = (n, cap, alt) => ({ kind: 'slide', src: './assets/biz-slides/b24/s' + String(n).padStart(3, '0') + '.webp', cap: cap + ' (class slide ' + n + ')', alt: alt });

  window.PACK_FIGS = {
    b24: [
      { at: 'top', kind: 'photo' },
      { at: 'SL and HL motivation theories', kind: 'svg', svg: taylor, cap: 'Taylor’s scientific management: how the theory raises productivity, and what it assumes.' },
      slide(8, 'Maslow’s hierarchy of needs with workplace examples. Lower needs must be met before higher ones motivate', 'Maslow’s hierarchy: physiological, safety, love and belonging, esteem, self-actualisation, with examples'),
      slide(12, 'Herzberg: hygiene factors stop dissatisfaction; motivators create motivation', 'Table of Herzberg hygiene factors and motivators'),
      slide(13, 'Herzberg’s two-factor theory in brief: only motivators present and hygiene factors present gives satisfied, motivated staff', 'Herzberg two by two grid of hygiene factors and motivators'),
      { at: 'Non-financial rewards', kind: 'svg', svg: rewards, cap: 'The financial and non-financial rewards in the syllabus.' },
      { at: 'Training', kind: 'svg', svg: training, cap: 'The three types of training.' },
      { at: 'HL-only motivation theories', kind: 'svg', svg: mcclelland, cap: 'HL: McClelland’s acquired needs theory.' },
      { at: 'HL-only motivation theories', kind: 'svg', svg: deci, cap: 'HL: Deci and Ryan’s self-determination theory.' },
      slide(52, 'HL: Adams’ equity theory. Staff compare their inputs and outputs with others; unfair balance demotivates', 'Equity theory scales: inputs time, effort, ability against outputs remuneration, recognition, enjoyment'),
      { at: 'HL-only motivation theories', kind: 'svg', svg: vroom, cap: 'HL: Vroom’s expectancy theory.' },
      { at: 'Labour turnover', kind: 'svg', svg: turnover, cap: 'HL: Calculating labour turnover. Your class slide divides by the total number of staff; most textbooks use the average number over the period. Use the version your teacher expects.' }
    ]
  };
  // Slides follow the theory section they belong to.
  window.PACK_FIGS.b24.forEach(f => { if (f.kind === 'slide') f.at = /Adams/.test(f.cap) ? 'HL-only motivation theories' : 'SL and HL motivation theories'; });
})();
