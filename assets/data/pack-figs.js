// Pictures and diagrams for the printable revision pack (reading.js topicPrintHTML).
// PACK_FIGS[topicId] is a list of figures. "at" names the notes section the figure follows
// (matched against the section heading); "top" puts it under the topic title.
// kind 'svg': a diagram drawn here; 'slide': a class slide picture; 'photo': the topic photo.
// Drawing style (editorial, after diagram-design): outlined boxes, hairline rules, right-angle
// connectors only, one accent (--subj) for at most one or two focal marks, italic serif notes.
// Only pf-* classes (06-study-tools.css), so diagrams follow the theme and print light. No ids.
(function () {
  'use strict';
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = (w, h, label, body) => '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + e(label) + '" class="pf">' + body + '</svg>';
  // One line of text; anchor start (default), middle or end.
  const T = (x, y, s, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || 'pf-t') + '"' + (anchor && anchor !== 'start' ? ' text-anchor="' + anchor + '"' : '') + ' dominant-baseline="middle">' + e(s) + '</text>';
  // Several lines, the first at y.
  const TL = (x, y, lines, cls, anchor, lh) => lines.map((l, i) => T(x, y + i * (lh || 17), l, cls, anchor)).join('');
  const R = (x, y, w, h, cls) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" class="' + (cls || 'pf-box') + '"/>';
  const L = (x1, y1, x2, y2, cls) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'pf-rule') + '"/>';
  const C = (x, y, r, cls) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + cls + '"/>';
  const sgn = n => (n > 0) - (n < 0);
  // Right-angle connector through the given points, rounded corners, drawn head at the end.
  const Arr = (pts, head) => {
    const H = 8, W = 4.5, r = 8, n = pts.length, d = [];
    const dir = i => [sgn(pts[i + 1][0] - pts[i][0]), sgn(pts[i + 1][1] - pts[i][1])];
    d.push('M' + pts[0][0] + ' ' + pts[0][1]);
    for (let i = 1; i < n - 1; i++) {
      const a = dir(i - 1), b = dir(i), p = pts[i];
      d.push('L' + (p[0] - a[0] * r) + ' ' + (p[1] - a[1] * r) + 'Q' + p[0] + ' ' + p[1] + ' ' + (p[0] + b[0] * r) + ' ' + (p[1] + b[1] * r));
    }
    const [ux, uy] = dir(n - 2), end = pts[n - 1], cut = head === false ? 0 : H;
    d.push('L' + (end[0] - ux * cut) + ' ' + (end[1] - uy * cut));
    let s = '<path d="' + d.join('') + '" class="pf-l"/>';
    if (head !== false) s += '<polygon points="' + [end[0], end[1], end[0] - ux * H - uy * W, end[1] - uy * H + ux * W, end[0] - ux * H + uy * W, end[1] - uy * H - ux * W].join(',') + '" class="pf-ah"/>';
    return s;
  };

  // Taylor: four numbered stages on one rail; the pay stage is the focal point.
  const taylor = svg(640, 200, 'Taylor scientific management: split the job, time and motion study, train and supervise, pay by output', (() => {
    const st = [['Split the job', ['into small, simple', 'repeated tasks']], ['Time and motion', ['study finds the', 'one best way']],
      ['Train and supervise', ['workers closely;', 'they have no say']], ['Pay by output', ['piece rate: more', 'units, more pay']]];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160, f = i === 3;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(0, 128, 640, 128);
    s += T(2, 154, 'Assumes', 'pf-c') + T(96, 154, 'workers are motivated mainly by money.');
    s += T(2, 182, 'Result', 'pf-c') + T(96, 182, 'More output and a lower cost per unit, but dull, repetitive work.');
    return s;
  })());

  // Rewards: two ledgers. Job enrichment is marked because the note ties it to Herzberg.
  const rewards = svg(640, 344, 'Financial and non-financial rewards with what each one means', (() => {
    const fin = [['Salary', 'fixed yearly pay, paid monthly'], ['Wages', 'per hour, or per unit (piece rate)'], ['Commission', 'a percentage of the sales made'],
      ['Performance-related pay', 'a bonus for meeting set targets'], ['Profit-related pay', 'a share of the firm’s profits'],
      ['Employee share ownership', 'shares in the business'], ['Fringe payments', 'perks: car, health cover, discounts']];
    const non = [['Job enrichment', 'harder tasks, more responsibility'], ['Job rotation', 'moving between tasks in turn'], ['Job enlargement', 'more tasks at the same level'],
      ['Empowerment', 'authority to make decisions'], ['Purpose', 'work that makes a difference'], ['Teamwork', 'working in groups to shared goals']];
    const col = (x, title, sub, rows, focal) => {
      let s = T(x, 12, title, 'pf-hd') + T(x + 302, 12, sub, 'pf-lab', 'end') + L(x, 30, x + 304, 30, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 30 + i * 40;
        s += T(x, y + 15, r[0], i === focal ? 'pf-f' : 'pf-n') + T(x, y + 31, r[1], 'pf-s') + L(x, y + 40, x + 304, y + 40);
      });
      return s;
    };
    let s = col(0, 'Financial', 'money', fin, -1) + col(336, 'Non-financial', 'the job itself', non, 0);
    s += T(2, 332, 'Herzberg: pay only stops dissatisfaction; enrichment and recognition motivate.', 'pf-c');
    return s;
  })());

  // Training: where it happens (lanes) against time in the job (axis).
  const training = svg(640, 224, 'Induction and on-the-job training happen at work; off-the-job training happens away from it', (() => {
    let s = T(2, 58, 'At work', 'pf-c') + TL(2, 132, ['Away from', 'work'], 'pf-c', 'start', 18) + L(0, 102, 640, 102);
    s += R(120, 32, 92, 52, 'pf-foc') + T(132, 50, 'Induction', 'pf-f') + T(132, 68, 'first days', 'pf-s');
    s += R(224, 32, 416, 52) + T(238, 50, 'On-the-job training', 'pf-n') + T(238, 68, 'learning by doing, from a colleague; cheap and relevant', 'pf-s');
    s += T(120, 131, 'Off-the-job training', 'pf-n') + T(120, 149, 'expert trainers; costs more', 'pf-s');
    s += R(332, 118, 112, 44, 'pf-soft') + T(388, 141, 'Course', 'pf-s', 'middle') + R(512, 118, 112, 44, 'pf-soft') + T(568, 141, 'College', 'pf-s', 'middle');
    s += Arr([[120, 190], [638, 190]]) + T(120, 210, 'Starts the job', 'pf-lab') + T(638, 210, 'Time in the job', 'pf-lab', 'end');
    return s;
  })());

  // McClelland: a three-row ledger, need against what it wants and the roles it suits.
  const mcclelland = svg(640, 236, 'McClelland: needs for achievement, affiliation and power, what each wants and the roles each suits', (() => {
    const rows = [['Achievement', 'n-Ach', ['challenging but realistic goals', 'and feedback on progress'], ['sales targets, new projects,', 'running a business']],
      ['Affiliation', 'n-Aff', ['to be liked and accepted;', 'good relationships at work'], ['team roles,', 'customer service']],
      ['Power', 'n-Pow', ['to influence and control', 'people and outcomes'], ['managing people (best as', 'institutional power)']]];
    let s = T(0, 12, 'Need', 'pf-lab') + T(170, 12, 'What they want', 'pf-lab') + T(430, 12, 'Suits roles such as', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 58;
      s += T(0, y + 21, r[0], 'pf-n') + T(0, y + 39, r[1], 'pf-s') + TL(170, y + 21, r[2], 'pf-t', 'start', 18) + TL(430, y + 21, r[3], 'pf-t', 'start', 18) + L(0, y + 58, 640, y + 58);
    });
    s += T(2, 222, 'Everyone has all three; one is usually dominant, shaped by life experience.', 'pf-c');
    return s;
  })());

  // Deci and Ryan: three needs join one bus into the result (right-angle joins only).
  const deci = svg(640, 196, 'Deci and Ryan: autonomy, competence and relatedness together lead to intrinsic motivation', (() => {
    const t = [['Autonomy', 'control over how and when they work'], ['Competence', 'feeling able to master the tasks'], ['Relatedness', 'feeling connected to other people']];
    let s = '';
    t.forEach((c, i) => { const y = 4 + i * 64; s += Arr([[300, y + 26], [360, y + 26]], false); s += R(0, y, 300, 52) + T(16, y + 18, c[0], 'pf-n') + T(16, y + 36, c[1], 'pf-s'); });
    s += L(360, 30, 360, 158, 'pf-l') + Arr([[360, 94], [416, 94]]);
    s += R(416, 56, 224, 76, 'pf-foc') + T(432, 80, 'Intrinsic motivation', 'pf-f') + TL(432, 100, ['doing the work because it is', 'worth doing for its own sake'], 'pf-s');
    return s;
  })());

  // Vroom: effort to performance to reward, each link a question; the formula is the focal line.
  const vroom = svg(640, 208, 'Vroom expectancy theory: motivation equals expectancy times instrumentality times valence', (() => {
    let s = Arr([[120, 92], [260, 92]]) + Arr([[400, 92], [520, 92]]);
    s += R(0, 70, 120, 44) + T(60, 92, 'Effort', 'pf-n', 'middle');
    s += R(260, 70, 140, 44) + T(330, 92, 'Performance', 'pf-n', 'middle');
    s += R(520, 70, 120, 44) + T(580, 92, 'Reward', 'pf-n', 'middle');
    s += T(190, 34, 'Expectancy (E)', 'pf-n', 'middle') + T(190, 53, 'Can I do it well?', 'pf-s', 'middle');
    s += T(460, 34, 'Instrumentality (I)', 'pf-n', 'middle') + T(460, 53, 'Will it be rewarded?', 'pf-s', 'middle');
    s += T(580, 134, 'Valence (V)', 'pf-n', 'middle') + T(580, 153, 'Do I want it?', 'pf-s', 'middle');
    s += L(0, 172, 640, 172) + T(0, 194, 'Motivation = E × I × V', 'pf-f') + T(640, 194, 'If any one is zero, there is no motivation.', 'pf-c', 'end');
    return s;
  })());

  // Labour turnover: the formula as a fraction, then the worked example with the answer marked.
  const turnover = svg(640, 176, 'Labour turnover formula with a worked example', (() => {
    let s = T(2, 46, 'Formula', 'pf-c') + T(96, 46, 'Labour turnover (%) =', 'pf-n');
    s += T(388, 26, 'Staff who left in the period', 'pf-t', 'middle') + L(264, 46, 512, 46, 'pf-ink') + T(388, 66, 'Average number of staff', 'pf-t', 'middle') + T(524, 46, '× 100', 'pf-n');
    s += L(0, 92, 640, 92);
    s += T(2, 130, 'Example', 'pf-c') + T(96, 130, 'Turnover =', 'pf-n');
    s += T(196, 112, '12', 'pf-t', 'middle') + L(180, 130, 212, 130, 'pf-ink') + T(196, 148, '80', 'pf-t', 'middle') + T(224, 130, '× 100 =', 'pf-n') + T(296, 130, '15%', 'pf-big');
    s += T(96, 168, '12 people left in a year when the average workforce was 80.', 'pf-s');
    return s;
  })());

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

  // Pay methods side by side, ordered from fixed pay to pay that depends on results.
  const pay = svg(640, 304, 'Salary, wages, bonus and commission compared', (() => {
    let s = T(112, 12, 'More secure', 'pf-lab') + T(636, 12, 'More linked to results', 'pf-lab', 'end') + Arr([[112, 28], [636, 28]]);
    s += grid({ colX: [112, 244, 376, 508], heads: ['Salary', 'Wages', 'Bonus (PRP)', 'Commission'], top: 70, rowH: 50, headY: 54, rows: [
      ['Paid as', ['fixed sum a year,', 'paid monthly'], ['per hour, or per', 'unit made'], ['extra pay for', 'hitting targets'], ['a % of the value', 'of each sale']],
      ['Rises with', ['nothing: same', 'every month'], ['more hours or', 'more units'], ['meeting targets'], ['more sales']],
      ['Good for', ['security; easy', 'to budget'], ['paying overtime;', 'clear and simple'], ['linking pay to', 'the firm’s goals'], ['motivating', 'sales staff']],
      ['Drawback', ['no reward for', 'extra effort'], ['piece rate can', 'hurt quality'], ['targets may feel', 'unfair; stress'], ['pushy selling;', 'unstable income']]] });
    s += T(2, 292, 'Bonuses and commission are usually paid on top of a basic wage or salary.', 'pf-c');
    return s;
  })());

  // The three types of training compared row by row.
  const trainCmp = svg(640, 266, 'Induction, on-the-job and off-the-job training compared', grid({ colX: [108, 286, 464], heads: ['Induction', 'On-the-job', 'Off-the-job'], top: 32, rowH: 46, headY: 14, rows: [
    ['Where', ['at work, in the', 'first days'], ['at the workplace,', 'while doing the job'], ['college, course or', 'conference venue']],
    ['Who trains', ['HR or the line', 'manager'], ['an experienced', 'colleague'], ['expert trainers']],
    ['Cost', ['low: staff time'], ['cheap'], ['high: fees, travel', 'and time off work']],
    ['Plus', ['new staff settle in', 'and learn the rules'], ['relevant to the', 'firm’s needs'], ['wider skills, no', 'workplace distractions']],
    ['Minus', ['can overload new', 'staff with information'], ['may copy bad habits;', 'slows the trainer'], ['time away; may not', 'fit the job exactly']]] }));

  // Job enrichment, enlargement and rotation as moves between task squares.
  const jobDesign = svg(640, 262, 'Job enrichment adds tasks from the level above, job enlargement adds tasks at the same level, job rotation moves between tasks', (() => {
    const sq = (x, y, cls) => R(x, y, 28, 28, cls);
    let s = T(0, 44, 'Level above', 'pf-lab') + T(0, 110, 'Your level', 'pf-lab');
    const panels = [
      ['Job enrichment', ['vertical: harder tasks', 'from the level above'], ['Assistant chef plans', 'menus, hires staff']],
      ['Job enlargement', ['horizontal: more tasks', 'at the same level'], ['Station chef cooks', 'every menu item']],
      ['Job rotation', ['same level: switch', 'between tasks in turn'], ['Station chefs swap', 'stations each week']]];
    panels.forEach((p, i) => {
      const x = 88 + i * 184;
      s += sq(x + 16, 30, 'pf-soft') + sq(x + 60, 30, i === 0 ? 'pf-foc' : 'pf-soft') + sq(x + 104, 30, 'pf-soft');
      if (i === 0) s += Arr([[x + 74, 58], [x + 74, 96]]) + sq(x + 16, 96, 'pf-box') + sq(x + 60, 96, 'pf-foc');
      if (i === 1) s += sq(x + 16, 96, 'pf-box') + sq(x + 60, 96, 'pf-foc') + sq(x + 104, 96, 'pf-foc') + Arr([[x + 30, 140], [x + 132, 140]]);
      if (i === 2) s += [16, 60, 104].map((d, k) => sq(x + d, 96, 'pf-box') + T(x + d + 14, 111, String(k + 1), 'pf-s', 'middle')).join('') + Arr([[x + 30, 124], [x + 30, 140], [x + 118, 140], [x + 118, 124]]);
      s += T(x, 170, p[0], 'pf-n') + TL(x, 190, p[1], 'pf-s') + TL(x, 232, p[2], 'pf-c', 'start', 18);
    });
    return s;
  })());

  // Maslow's levels beside Herzberg's two factors: the higher needs are the motivators.
  const maslowHerz = svg(640, 250, 'Maslow’s higher needs match Herzberg’s motivators; the lower needs match hygiene factors', (() => {
    const lv = ['Physiological', 'Safety', 'Love and belonging', 'Esteem', 'Self-actualisation'];
    let s = '';
    lv.forEach((n, i) => { const w = 400 - 60 * i, y = 204 - i * 48, hi = i >= 3; s += R(200 - w / 2, y, w, 40, hi ? 'pf-foc' : 'pf-box') + T(200, y + 20, n, hi ? 'pf-f' : 'pf-n', 'middle'); });
    s += Arr([[412, 12], [420, 12], [420, 100], [412, 100]], false) + Arr([[412, 108], [420, 108], [420, 244], [412, 244]], false);
    s += T(436, 40, 'Motivators', 'pf-f') + TL(436, 60, ['achievement, recognition,', 'responsibility, growth'], 'pf-s');
    s += T(436, 160, 'Hygiene factors', 'pf-n') + TL(436, 180, ['pay, conditions, job', 'security, relationships'], 'pf-s');
    return s;
  })());

  // Every theory on one page: the idea and what a manager should do about it.
  const glance = svg(640, 356, 'All the motivation theories in this topic, each with its big idea and what managers should do', (() => {
    const rows = [['Taylor', 'SL and HL', ['Money motivates; find the one best', 'way and pay by output'], ['set clear tasks; use piece rate']],
      ['Maslow', 'SL and HL', ['Five needs, met in order from', 'physiological up'], ['meet basic needs, then offer', 'status and growth']],
      ['Herzberg', 'SL and HL', ['Hygiene factors stop dissatisfaction;', 'motivators create motivation'], ['fix pay and conditions first,', 'then enrich jobs']],
      ['McClelland', 'HL only', ['Needs for achievement, affiliation', 'and power; one is dominant'], ['match each job to the person’s', 'main need']],
      ['Deci and Ryan', 'HL only', ['Autonomy, competence and relatedness', 'build intrinsic motivation'], ['give control, training and', 'a supportive team']],
      ['Adams', 'HL only', ['Staff compare their inputs and', 'outputs with other people’s'], ['reward fairly and openly']],
      ['Vroom', 'HL only', ['Motivation = expectancy ×', 'instrumentality × valence'], ['set reachable goals, reward results,', 'offer rewards staff value']]];
    let s = T(0, 12, 'Theory', 'pf-lab') + T(128, 12, 'Big idea', 'pf-lab') + T(408, 12, 'So managers should', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 46, one = r[3].length === 1;
      s += T(0, y + 16, r[0], 'pf-n') + T(0, y + 33, r[1], 'pf-s') + TL(128, y + 16, r[2], 'pf-t') + TL(408, one ? y + 24 : y + 16, r[3], 'pf-s') + L(0, y + 46, 640, y + 46);
    });
    return s;
  })());

  const slide = (n, at, cap, alt) => ({ at: at, kind: 'slide', src: './assets/biz-slides/b24/s' + String(n).padStart(3, '0') + '.webp', cap: cap + ' (class slide ' + n + ')', alt: alt });
  const THEORY = 'SL and HL motivation theories', HL = 'HL-only motivation theories';

  window.PACK_FIGS = {
    b24: [
      { at: 'top', kind: 'photo' },
      { at: THEORY, kind: 'svg', svg: taylor, cap: 'Taylor’s scientific management: the four steps, what it assumes and what it leads to.' },
      slide(4, THEORY, 'Taylor’s theory in brief, step by step', 'Taylor’s theory in brief: six steps from training each employee to paying by differentiated piecework'),
      slide(6, THEORY, 'Maslow’s hierarchy of needs, from physiological at the base to self-actualisation at the top', 'Maslow’s pyramid of needs'),
      slide(8, THEORY, 'The same pyramid with workplace examples. Lower needs must be met before higher ones motivate', 'Maslow’s hierarchy with workplace examples for each level'),
      slide(12, THEORY, 'Herzberg: hygiene factors stop dissatisfaction; motivators create motivation', 'Table of Herzberg hygiene factors and motivators'),
      slide(13, THEORY, 'Herzberg’s two-factor theory in brief: staff are satisfied and motivated only when hygiene factors and motivators are both present', 'Herzberg two by two grid of hygiene factors and motivators'),
      { at: THEORY, kind: 'svg', svg: maslowHerz, cap: 'Linking two theories: Maslow’s higher needs match Herzberg’s motivators, and his lower needs match hygiene factors.' },
      { at: 'Financial rewards', kind: 'svg', svg: pay, cap: 'Salary, wages, bonus and commission compared, from the most secure pay to pay that depends most on results.' },
      { at: 'Non-financial rewards', kind: 'svg', svg: rewards, cap: 'The financial and non-financial rewards in the syllabus, and what each one means.' },
      { at: 'Non-financial rewards', kind: 'svg', svg: jobDesign, cap: 'Enrichment, enlargement and rotation are easy to mix up. Enrichment goes up a level, enlargement goes sideways, rotation moves around.' },
      slide(28, 'Non-financial rewards', 'Job enrichment in a restaurant: the assistant chef takes on duties from the level above', 'Organisation chart of a small restaurant and the duties added to the assistant chef'),
      slide(30, 'Non-financial rewards', 'Job rotation in a restaurant: station chefs take turns at each station', 'Two station chefs swapping stations'),
      slide(32, 'Non-financial rewards', 'Job enlargement in a restaurant: station chefs cook all the menu items', 'Station chefs given every menu item to cook'),
      { at: 'Training', kind: 'svg', svg: training, cap: 'The three types of training: where each happens and when.' },
      { at: 'Training', kind: 'svg', svg: trainCmp, cap: 'Induction, on-the-job and off-the-job training compared.' },
      { at: HL, kind: 'svg', svg: mcclelland, cap: 'HL: McClelland’s acquired needs theory.' },
      slide(46, HL, 'HL: McClelland’s three needs as they appear on your class slide', 'The needs for achievement, power and affiliation, each with a short description'),
      { at: HL, kind: 'svg', svg: deci, cap: 'HL: Deci and Ryan’s self-determination theory.' },
      slide(48, HL, 'HL: Deci and Ryan as overlapping needs that together drive employee motivation', 'Venn diagram of autonomy, competence and relatedness with an arrow to employee motivation'),
      slide(50, HL, 'HL: Adams’ equity theory. What employees put in against what they get out', 'Scales with inputs on one side and outputs on the other'),
      slide(52, HL, 'HL: Equity theory in brief. An unfair balance demotivates; a fair one motivates', 'Equity theory scales: inputs time, effort, ability against outputs remuneration, recognition, enjoyment'),
      { at: HL, kind: 'svg', svg: vroom, cap: 'HL: Vroom’s expectancy theory.' },
      slide(53, HL, 'HL: Vroom’s formula as it appears on your class slide', 'Motivation equals expectancy times instrumentality times valence'),
      { at: 'Labour turnover', kind: 'svg', svg: turnover, cap: 'HL: Calculating labour turnover. Your class slide divides by the total number of staff; most textbooks use the average number over the period. Use the version your teacher expects.' },
      slide(59, 'Labour turnover', 'HL: The four methods of appraisal', 'Formative, summative, 360-degree feedback and self-appraisal, each with a definition'),
      slide(62, 'Labour turnover', 'HL: The recruitment and selection process in nine steps', 'Nine steps from a vacancy becoming available to induction of the new employee'),
      { at: 'Tables and diagrams', kind: 'svg', svg: glance, cap: 'Every theory in this topic on one page. Cover the right-hand columns and test yourself.' },
      slide(43, 'Tables and diagrams', 'Intrinsic and extrinsic motivation compared, with examples', 'Table of intrinsic, extrinsic reward and extrinsic punishment motivation')
    ]
  };
})();
