// Revision pack figures for Business unit 2 (human resource management). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (n, at, cap, alt) => window.PF.slide('biz', 'b24', n, at, cap, alt);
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
      ['Job enrichment', ['vertical: harder tasks', 'from the level above'], ['Assistant chef runs', 'first interviews']],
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

  const THEORY = 'SL and HL motivation theories', HL = 'HL-only motivation theories';

  window.PACK_FIGS.b24 = [
      { at: 'top', kind: 'photo' },
      { at: THEORY, kind: 'svg', svg: taylor, cap: 'Taylor’s scientific management: the four steps, what it assumes and what it leads to.' },
      S(4, THEORY, 'Taylor’s theory in brief, step by step', 'Taylor’s theory in brief: six steps from training each employee to paying by differentiated piecework'),
      S(6, THEORY, 'Maslow’s hierarchy of needs, from physiological at the base to self-actualisation at the top', 'Maslow’s pyramid of needs'),
      S(8, THEORY, 'The same pyramid with workplace examples. Lower needs must be met before higher ones motivate', 'Maslow’s hierarchy with workplace examples for each level'),
      S(12, THEORY, 'Herzberg: hygiene factors stop dissatisfaction; motivators create motivation', 'Table of Herzberg hygiene factors and motivators'),
      S(13, THEORY, 'Herzberg’s two-factor theory in brief: staff are satisfied and motivated only when hygiene factors and motivators are both present', 'Herzberg two by two grid of hygiene factors and motivators'),
      { at: THEORY, kind: 'svg', svg: maslowHerz, cap: 'Linking two theories: Maslow’s higher needs match Herzberg’s motivators, and his lower needs match hygiene factors.' },
      { at: 'Financial rewards', kind: 'svg', svg: pay, cap: 'Salary, wages, bonus and commission compared, from the most secure pay to pay that depends most on results.' },
      { at: 'Non-financial rewards', kind: 'svg', svg: rewards, cap: 'The financial and non-financial rewards in the syllabus, and what each one means.' },
      { at: 'Non-financial rewards', kind: 'svg', svg: jobDesign, cap: 'Enrichment, enlargement and rotation are easy to mix up. Enrichment goes up a level, enlargement goes sideways, rotation moves around.' },
      S(28, 'Non-financial rewards', 'Job enrichment in a restaurant: the assistant chef takes on duties from the level above', 'Organisation chart of a small restaurant and the duties added to the assistant chef'),
      S(30, 'Non-financial rewards', 'Job rotation in a restaurant: station chefs take turns at each station', 'Two station chefs swapping stations'),
      S(32, 'Non-financial rewards', 'Job enlargement in a restaurant: station chefs cook all the menu items', 'Station chefs given every menu item to cook'),
      { at: 'Training', kind: 'svg', svg: training, cap: 'The three types of training: where each happens and when.' },
      { at: 'Training', kind: 'svg', svg: trainCmp, cap: 'Induction, on-the-job and off-the-job training compared.' },
      { at: HL, kind: 'svg', svg: mcclelland, cap: 'HL: McClelland’s acquired needs theory.' },
      S(46, HL, 'HL: McClelland’s three needs as they appear on your class slide', 'The needs for achievement, power and affiliation, each with a short description'),
      { at: HL, kind: 'svg', svg: deci, cap: 'HL: Deci and Ryan’s self-determination theory.' },
      S(48, HL, 'HL: Deci and Ryan as overlapping needs that together drive employee motivation', 'Venn diagram of autonomy, competence and relatedness with an arrow to employee motivation'),
      S(50, HL, 'HL: Adams’ equity theory. What employees put in against what they get out', 'Scales with inputs on one side and outputs on the other'),
      S(52, HL, 'HL: Equity theory in brief. An unfair balance demotivates; a fair one motivates', 'Equity theory scales: inputs time, effort, ability against outputs remuneration, recognition, enjoyment'),
      { at: HL, kind: 'svg', svg: vroom, cap: 'HL: Vroom’s expectancy theory.' },
      S(53, HL, 'HL: Vroom’s formula as it appears on your class slide', 'Motivation equals expectancy times instrumentality times valence'),
      { at: 'Labour turnover', kind: 'svg', svg: turnover, cap: 'HL: Calculating labour turnover. Your class slide divides by the total number of staff; most textbooks use the average number over the period. Use the version your teacher expects.' },
      S(59, 'Labour turnover', 'HL: The four methods of appraisal', 'Formative, summative, 360-degree feedback and self-appraisal, each with a definition'),
      S(62, 'Labour turnover', 'HL: The recruitment and selection process in nine steps', 'Nine steps from a vacancy becoming available to induction of the new employee'),
      { at: 'Tables and diagrams', kind: 'svg', svg: glance, cap: 'Every theory in this topic on one page. Cover the right-hand columns and test yourself.' },
      S(43, 'Tables and diagrams', 'Intrinsic and extrinsic motivation compared, with examples', 'Table of intrinsic, extrinsic reward and extrinsic punishment motivation')
  ];
  // ---- Topics 2.1, 2.2, 2.3, 2.5, 2.6, 2.7 ----
  (function () {
    const SB = (deck, n, at, cap, alt) => window.PF.slide('biz', deck, n, at, cap, alt);

    // ===== b21 Introduction to human resource management =====
    const fiveR = svg(640, 270, 'Poor workforce planning leads to five problems that all begin with R: recruitment, resources, reservations, returns and reputation', (() => {
      const rows = [['Recruitment', 'higher cost of hiring and training'], ['Resources', 'time spent fixing HR problems'], ['Reservations', 'low morale; staff feel unsure'],
        ['Returns', 'lower productivity and profit'], ['Reputation', 'poor image if staff keep leaving']];
      let s = R(0, 86, 190, 80, 'pf-foc') + T(16, 108, 'Poor planning', 'pf-f') + TL(16, 130, ['people are not', 'used well'], 'pf-s', 'start', 17);
      s += Arr([[190, 126], [232, 126]], false) + L(232, 30, 232, 222, 'pf-l');
      rows.forEach((r, i) => {
        const y = 30 + i * 48;
        s += Arr([[232, y], [262, y]]) + T(272, y, r[0], 'pf-n') + T(396, y, r[1], 'pf-s');
      });
      s += T(2, 258, 'All five start with R, which makes them easy to list in an exam.', 'pf-c');
      return s;
    })());

    const tele = svg(640, 316, 'Teleworking and homeworking: advantages and disadvantages for the employee and for the employer', (() => {
      const cell = (x, y, lines) => TL(x, y, lines, 'pf-s', 'start', 21);
      let s = T(150, 12, 'Advantages', 'pf-hd') + T(400, 12, 'Disadvantages', 'pf-hd') + L(0, 30, 640, 30, 'pf-ink');
      s += T(2, 70, 'Employee', 'pf-n') + cell(150, 52, ['flexible hours; no commute', 'suits family commitments', 'more say over how they work', 'lower costs and less stress']);
      s += cell(400, 52, ['relies on ICT working well', 'social isolation', 'may work too many hours', 'less training and job security']);
      s += L(0, 156, 640, 156);
      s += T(2, 196, 'Employer', 'pf-n') + cell(150, 178, ['lower overheads on offices', 'longer service hours', 'less absenteeism', 'can adjust to peak and off-peak']);
      s += cell(400, 178, ['high set-up costs', 'harder to monitor and control', 'breakdowns disrupt work', 'data security risks']);
      s += L(0, 282, 640, 282);
      s += T(2, 302, 'Teleworking: away from the office using electronic links. Homeworking: working from home.', 'pf-c');
      return s;
    })());

    const gig = svg(640, 318, 'A permanent employee compared with a gig worker: contract, income, benefits, tax, career and hours', grid({ colX: [130, 390], heads: ['Permanent employee', 'Gig worker'], top: 32, rowH: 42, headY: 14, rows: [
      ['Contract', ['open-ended, with', 'one employer'], ['short-term, on demand;', 'work for many clients']],
      ['Income', ['regular pay'], ['irregular; depends on', 'the gigs available']],
      ['Benefits', ['sick pay, holidays,', 'fringe benefits'], ['usually none']],
      ['Tax', ['usually handled by employer'], ['files own tax return']],
      ['Career', ['clear path and', 'support at work'], ['no clear path; burnout', 'from juggling gigs']],
      ['Hours', ['set by the employer'], ['chosen by the worker;', 'more control, in theory']]] }) +
      T(2, 304, 'The firm gains lower costs and flexibility, but risks its reputation if a gig worker does poor work.', 'pf-c'));

    const kotter = svg(640, 232, 'Kotter’s four reasons staff resist change, what staff feel, and what helps', (() => {
      const rows = [['Self-interest', 'fear of losing pay, job or status', 'show what staff keep or gain'],
        ['Low tolerance', 'cannot cope with so much change', 'go slowly; train and support'],
        ['Misinformation', 'rumours and unclear messages', 'explain early and clearly'],
        ['Different views', 'they think it is a mistake', 'involve staff in the decision']];
      let s = T(0, 12, 'Reason (Kotter)', 'pf-lab') + T(150, 12, 'What staff feel', 'pf-lab') + T(420, 12, 'What helps', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 28 + i * 40;
        s += T(0, y + 20, r[0], 'pf-n') + T(150, y + 20, r[1], 'pf-s') + Arr([[378, y + 20], [408, y + 20]]) + T(420, y + 20, r[2], 'pf-s') + L(0, y + 40, 640, y + 40);
      });
      s += T(2, 214, 'HL: force field analysis weighs the driving forces against the restraining forces before a change.', 'pf-c');
      return s;
    })());

    window.PACK_FIGS.b21 = [
      SB('b21', 4, 'Role and functions of HRM', 'The seven functions of HRM. Learn them as a list, from planning the workforce to looking after staff welfare.', 'The functions of HRM shown as seven pictures: workforce planning, recruitment and selection, training and development, performance management, pay and remuneration, discipline and grievances, employee welfare'),
      SB('b21', 5, 'Workforce planning and the 5Rs', 'Workforce planning meets current needs and future needs at the same time. The gears turn together.', 'Three interlocking gears labelled current needs, future needs and workforce planning'),
      { at: 'Workforce planning and the 5Rs', kind: 'svg', svg: fiveR, cap: 'The 5Rs: what goes wrong when a firm does not plan its workforce. Every one starts with R.' },
      SB('b21', 8, 'Factors influencing human resource planning', 'Demographic change: what each trend does to the supply of workers in a country.', 'Table of demographic changes and their impact on human resource supply'),
      SB('b21', 11, 'Factors influencing human resource planning', 'Why workers migrate: pay, jobs, seasonal work, instability and standard of living.', 'Table of reasons why worker migration occurs'),
      { at: 'Flexitime, teleworking', kind: 'svg', svg: tele, cap: 'Teleworking and homeworking from both sides: what the employee gets and what the employer gets.' },
      { at: 'Gig economy', kind: 'svg', svg: gig, cap: 'A gig worker has freedom but not security. Compare each row with a permanent employee.' },
      { at: 'Resistance to change', kind: 'svg', svg: kotter, cap: 'Kotter’s four reasons staff resist change, and what a manager can do about each one.' }
    ];

    // ===== b22 Organization structure =====
    const org = svg(640, 304, 'A small organisation chart showing levels of hierarchy, span of control, chain of command and delegation', (() => {
      const box = (cx, y, w, label, f) => R(cx - w / 2, y, w, 28, f ? 'pf-foc' : 'pf-box') + T(cx, y + 14, label, f ? 'pf-f' : 'pf-s', 'middle');
      const sups = [108, 300, 492], kids = [[60, 156], [252, 348], [444, 540]];
      let s = L(300, 32, 300, 53, 'pf-l') + L(108, 53, 492, 53, 'pf-l');
      sups.forEach(x => { s += L(x, 53, x, 74, 'pf-l'); });
      sups.forEach((p, i) => { s += L(p, 102, p, 123, 'pf-l') + L(kids[i][0], 123, kids[i][1], 123, 'pf-l'); kids[i].forEach(c => { s += L(c, 123, c, 144, 'pf-l'); }); });
      s += L(300, 32, 300, 74, 'pf-ink') + L(300, 102, 300, 123, 'pf-ink') + L(252, 123, 300, 123, 'pf-ink') + L(252, 123, 252, 144, 'pf-ink');
      s += box(300, 4, 100, 'Manager', true);
      sups.forEach((x, i) => { s += box(x, 74, 100, 'Supervisor', i === 1); });
      kids.forEach((k, i) => k.forEach((c, j) => { s += box(c, 144, 70, 'Staff', i === 1 && j === 0); }));
      s += T(312, 43, 'span of control = 3', 'pf-s');
      s += T(640, 18, 'Level 1', 'pf-lab', 'end') + T(640, 88, 'Level 2', 'pf-lab', 'end') + T(640, 158, 'Level 3', 'pf-lab', 'end');
      s += L(0, 196, 640, 196);
      s += T(0, 218, 'Span of control', 'pf-n') + T(0, 237, 'people directly accountable to a manager', 'pf-s');
      s += T(330, 218, 'Chain of command', 'pf-f') + T(330, 237, 'the formal path orders follow, top to bottom', 'pf-s');
      s += T(0, 268, 'Levels of hierarchy', 'pf-n') + T(0, 287, 'ranks from top to bottom; here there are 3', 'pf-s');
      s += T(330, 268, 'Delegation', 'pf-n') + T(330, 287, 'passing authority down to others', 'pf-s');
      return s;
    })());

    const flatTall = svg(640, 300, 'A flat structure and a tall structure with the same ten people: the flat one has three levels and a wide span, the tall one has six levels and a narrow span', (() => {
      const bx = (cx, y, w, f) => R(cx - w / 2, y, w, 20, f ? 'pf-foc' : 'pf-box');
      let s = T(0, 12, 'Flat: 3 levels', 'pf-n') + T(360, 12, 'Tall: 6 levels', 'pf-n');
      // flat chart
      s += L(145, 54, 145, 65, 'pf-l') + L(55, 65, 235, 65, 'pf-l');
      [55, 145, 235].forEach(x => { s += L(x, 65, x, 76, 'pf-l'); });
      [[55, 35, 75], [145, 125, 165], [235, 215, 255]].forEach(([p, a, b]) => { s += L(p, 96, p, 107, 'pf-l') + L(a, 107, b, 107, 'pf-l') + L(a, 107, a, 118, 'pf-l') + L(b, 107, b, 118, 'pf-l'); });
      s += bx(145, 34, 44, true);
      [55, 145, 235].forEach(x => { s += bx(x, 76, 44); });
      [35, 75, 125, 165, 215, 255].forEach(x => { s += bx(x, 118, 34); });
      // tall chart
      s += L(500, 54, 500, 64, 'pf-l') + L(500, 84, 500, 89, 'pf-l') + L(470, 89, 530, 89, 'pf-l') + L(470, 89, 470, 94, 'pf-l') + L(530, 89, 530, 94, 'pf-l');
      [114, 144, 174].forEach(y => { s += L(470, y, 470, y + 10, 'pf-l') + L(530, y, 530, y + 10, 'pf-l'); });
      s += bx(500, 34, 44, true) + bx(500, 64, 44);
      [94, 124, 154, 184].forEach(y => { s += bx(470, y, 44) + bx(530, y, 44); });
      s += L(0, 222, 640, 222);
      s += TL(0, 240, ['few levels and a wide span of control;', 'fewer layers, so faster communication;', 'cheaper to run; more delegation'], 'pf-s', 'start', 17);
      s += TL(360, 240, ['many levels and a narrow span of control;', 'easier to control and manage;', 'specialised roles; more promotion steps'], 'pf-s', 'start', 17);
      return s;
    })());

    const central = svg(640, 232, 'Centralised and decentralised structures compared, with the effect of delayering', (() => {
      let s = T(130, 8, 'decisions made by a few', 'pf-lab') + T(636, 8, 'decisions shared widely', 'pf-lab', 'end') + Arr([[130, 24], [636, 24]]);
      s += grid({ colX: [130, 390], heads: ['Centralised', 'Decentralised'], top: 66, rowH: 50, headY: 46, rows: [
        ['Plus', ['fast decisions; strong', 'control; clear direction'], ['staff input; better morale,', 'accountability and teamwork']],
        ['Minus', ['stress on top staff;', 'inflexible; demotivating'], ['costly; mistakes; loss of', 'control; communication issues']]] });
      s += T(2, 189, 'Delayering', 'pf-c') + TL(130, 181, ['removes a level of hierarchy: wider span of control,', 'shorter chain of command, lower costs; staff may feel insecure'], 'pf-s', 'start', 17) + L(0, 216, 640, 216);
      return s;
    })());

    const shamrock = svg(640, 292, 'Handy’s shamrock organisation: core staff, peripheral workers and outsourced workers, and why a firm uses each', (() => {
      const rows = [['Core staff', 'full-time, run daily operations', 'crucial to survival and growth'],
        ['Peripheral workers', 'part-time, temporary and portfolio', 'flexibility to adapt to change'],
        ['Outsourced workers', 'individuals or firms paid for specialist tasks', 'expertise; firm focuses on its core work']];
      let s = T(60, 12, 'Who', 'pf-lab') + T(380, 12, 'Why the firm uses them', 'pf-lab') + L(26, 52, 26, 184, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 52 + i * 66, f = i === 0;
        s += C(26, y, 13, f ? 'pf-dotf' : 'pf-dot') + T(26, y + 1, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
        s += T(60, y - 9, r[0], f ? 'pf-f' : 'pf-n') + T(60, y + 10, r[1], 'pf-s') + T(380, y, r[2], 'pf-s');
      });
      s += L(0, 226, 640, 226);
      s += TL(2, 246, ['Project-based organisation: staff grouped by project,', 'like a film crew. Flexible, but staff can feel isolated.'], 'pf-c', 'start', 18);
      return s;
    })());

    window.PACK_FIGS.b22 = [
      { at: 'Core organizational concepts', kind: 'svg', svg: org, cap: 'Read an organisation chart: levels, span of control, chain of command (highlighted) and delegation.' },
      SB('b22', 2, 'Core organizational concepts', 'A hotel organisation chart. Use it to practise counting levels and span of control.', 'Organisation chart of a hotel, from general manager down to housekeepers'),
      { at: 'Centralization and decentralization', kind: 'svg', svg: central, cap: 'Centralised against decentralised, and what delayering does. Both have costs, so say which one suits the firm.' },
      SB('b22', 13, 'Delayering', 'The same hotel after delayering: one level is gone, so team leaders report straight to the rooms division manager.', 'Hotel organisation chart delayered from six to five levels'),
      SB('b22', 15, 'Matrix structures', 'A matrix: each member answers to two managers, their department manager and the project manager.', 'Hexagon of six hotel team leaders all connected, forming a matrix structure'),
      { at: 'Types of organizational charts', kind: 'svg', svg: flatTall, cap: 'Flat against tall with the same ten people. Fewer levels means a wider span of control.' },
      SB('b22', 22, 'Types of organizational charts', 'Organising by function, by region and by product: three ways to draw the same large firm.', 'Organisation chart showing divisions by function, by region and by product'),
      { at: 'Changes in organizational structures', kind: 'svg', svg: shamrock, cap: 'HL: Handy’s shamrock has three leaves, and project-based organisations group staff by project.' },
      SB('b22', 29, 'Changes in organizational structures', 'HL: the three leaves of the shamrock with what each group does.', 'Shamrock with leaves for core staff, peripheral workers and outsourced workers')
    ];

    // ===== b23 Leadership and management =====
    const mgmtLead = svg(640, 296, 'Leadership compared with management across time, role, influence, risk and vision', grid({ colX: [130, 390], heads: ['Leadership', 'Management'], top: 32, rowH: 46, headY: 14, rows: [
      ['Time', ['24 hours a day;', 'long-term view'], ['9 to 5;', 'short-term view']],
      ['Role', ['broad; asks what', 'and why'], ['more defined; asks how', 'and when']],
      ['Influence', ['followed through vision;', 'works on emotions'], ['command by authority;', 'focus on outcomes']],
      ['Risk', ['challenges the', 'status quo'], ['follows rules and', 'keeps order']],
      ['Vision', ['creates hope in', 'times of change'], ['follows procedures;', 'suits stable times']]] }) +
      T(2, 282, 'Leaders do the right thing; managers do things right.', 'pf-c'));

    const styles = svg(640, 268, 'Four leadership styles from autocratic to laissez-faire, with who decides, when each suits and the drawback, and situational leadership across all of them', (() => {
      let s = T(96, 8, 'leader decides alone', 'pf-lab') + T(636, 8, 'staff decide', 'pf-lab', 'end') + Arr([[96, 24], [636, 24]]);
      s += grid({ colX: [96, 232, 368, 504], heads: ['Autocratic', 'Paternalistic', 'Democratic', 'Laissez-faire'], top: 66, rowH: 50, headY: 46, rows: [
        ['Decides', ['the leader', 'alone'], ['the leader, after', 'consulting staff'], ['leader and staff', 'together'], ['the staff', 'themselves']],
        ['Good for', ['crises; unskilled', 'staff'], ['nurturing and', 'developing staff'], ['leader often away;', 'better morale'], ['creative work']],
        ['Drawback', ['ignores views; high', 'turnover'], ['controlling;', 'hovering over staff'], ['slow; poor in', 'a crisis'], ['slow; staff may', 'slack']]] });
      s += L(96, 224, 96, 232, 'pf-ink') + L(96, 232, 636, 232, 'pf-ink') + L(636, 224, 636, 232, 'pf-ink');
      s += T(2, 252, 'Situational', 'pf-c') + T(96, 252, 'picks whichever style fits the culture, leader, organisation, task and staff', 'pf-s');
      return s;
    })());

    const sciInt = svg(640, 256, 'Scientific thinking relies on facts and data, intuitive thinking on instinct; most decisions mix both, depending on experience, scale and urgency', (() => {
      let s = T(0, 12, 'Scientific', 'pf-hd') + T(640, 12, 'Intuitive', 'pf-hd', 'end');
      s += T(0, 32, 'facts, data and evidence', 'pf-s') + T(640, 32, 'beliefs, perceptions and gut feeling', 'pf-s', 'end');
      s += Arr([[320, 58], [4, 58]]) + Arr([[320, 58], [636, 58]]) + C(320, 58, 6, 'pf-dotf') + T(320, 82, 'most decisions mix both', 'pf-f', 'middle');
      s += grid({ colX: [130, 390], heads: ['Leans scientific when', 'Leans intuitive when'], top: 132, rowH: 38, headY: 112, rows: [
        ['Experience', ['there is little experience'], ['there is plenty of experience']],
        ['Scale', ['the decision is big and costly'], ['the decision is small']],
        ['Urgency', ['there is time to gather data'], ['it is urgent']]] });
      return s;
    })());

    const ffa = svg(640, 246, 'Force field analysis of moving production overseas: driving forces total 13, restraining forces total 10', (() => {
      const dr = [['Wider customer base', 4], ['Lower production costs', 4], ['Tax incentives', 3], ['Fewer rules and regulations', 2]];
      const rs = [['High set-up costs', 3], ['Risks of operating overseas', 2], ['Job losses in home country', 2], ['Longer supply chain', 2], ['Exchange rate volatility', 1]];
      let s = T(0, 12, 'Driving forces', 'pf-hd') + T(640, 12, 'Restraining forces', 'pf-hd', 'end') + Arr([[0, 30], [246, 30]]) + Arr([[640, 30], [394, 30]]);
      s += R(256, 8, 128, 198, 'pf-foc') + TL(320, 78, ['Proposed', 'change'], 'pf-f', 'middle', 18) + TL(320, 128, ['move production', 'overseas'], 'pf-s', 'middle', 17);
      dr.forEach((r, i) => { const y = 56 + i * 26; s += T(0, y, r[0], 'pf-t') + T(246, y, String(r[1]), 'pf-n', 'end') + L(0, y + 13, 246, y + 13); });
      rs.forEach((r, i) => { const y = 56 + i * 26; s += T(394, y, r[0], 'pf-t') + T(640, y, String(r[1]), 'pf-n', 'end') + L(394, y + 13, 640, y + 13); });
      s += L(0, 176, 246, 176, 'pf-ink') + L(394, 176, 640, 176, 'pf-ink');
      s += T(0, 192, 'Total', 'pf-n') + T(246, 192, '13', 'pf-f', 'end') + T(394, 192, 'Total', 'pf-n') + T(640, 192, '10', 'pf-n', 'end');
      s += T(2, 232, 'Driving forces outweigh restraining forces (13 to 10), so the change looks worth making.', 'pf-c');
      return s;
    })());

    window.PACK_FIGS.b23 = [
      { at: 'Scientific and intuitive', kind: 'svg', svg: sciInt, cap: 'HL: scientific and intuitive decision-making sit at opposite ends; real decisions use both.' },
      { at: 'Scientific and intuitive', kind: 'svg', svg: ffa, cap: 'HL: force field analysis with the class example. Add the scores on each side and compare the totals.' },
      { at: 'Management and leadership', kind: 'svg', svg: mgmtLead, cap: 'Leadership and management are not the same thing. Learn the five contrasts.' },
      SB('b23', 11, 'Management and leadership', 'The five key functions of management, in a cycle: planning, organising, commanding, coordinating, controlling.', 'Cycle diagram of the five functions of management'),
      SB('b23', 14, 'Management and leadership', 'Skills and roles of leaders against managers.', 'Table contrasting leader and manager traits'),
      { at: 'Leadership styles', kind: 'svg', svg: styles, cap: 'The styles run from the leader deciding alone to staff deciding. Situational leadership picks the style to suit the case.' },
      SB('b23', 16, 'Leadership styles', 'The spectrum of leadership styles from autocratic to laissez-faire.', 'Spectrum arrow with autocratic, paternalistic, democratic and laissez-faire styles')
    ];

    // ===== b25 Organizational culture (HL) =====
    const norms = svg(640, 304, 'NORMS: the five determinants of organisational culture and how each one shapes it', (() => {
      const rows = [['N', 'Nature of the business', ['mission and aims shape culture; an NGO feels', 'very different from a profit-driven firm']],
        ['O', 'Organisational structure', ['flat: a collaborative culture', 'tall: small, independent teams']],
        ['R', 'Rewards', ['fair pay: a united, stable workforce', 'poor pay: high turnover, little unity']],
        ['M', 'Management style', ['decentralised: staff solve problems themselves', 'centralised: staff refer problems upward', 'close monitoring: mistrust and blame']],
        ['S', 'Sanctions', ['rigid rules, harsh penalties: resentment', 'too few penalties: slack, lateness, absence']]];
      let s = T(0, 12, 'Determinant', 'pf-lab') + T(250, 12, 'How it shapes the culture', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 28 + i * 54;
        s += T(0, y + 27, r[0], 'pf-hd') + T(28, y + 27, r[1], 'pf-n') + TL(250, y + 27 - (r[2].length - 1) * 8, r[2], 'pf-s', 'start', 16) + L(0, y + 54, 640, y + 54);
      });
      return s;
    })());

    const gods = svg(640, 284, 'Handy’s four cultures: Zeus (power), Apollo (role), Athena (task) and Dionysian (person), with how each handles power and structure', (() => {
      const rows = [['Zeus', 'Power', ['power sits with a few people;', 'few rules and little bureaucracy'], ['flat structure;', 'swift decision-making']],
        ['Apollo', 'Role', ['authority is delegated by role,', 'inside a highly defined structure'], ['tall and bureaucratic;', 'slow decision-making']],
        ['Athena', 'Task', ['the goal comes first; no single', 'source of power'], ['team-based; staff', 'are highly empowered']],
        ['Dionysian', 'Person', ['staff are alike in expertise,', 'e.g. doctors or accountants'], ['exists for the benefit of', 'the individuals in it']]];
      let s = T(0, 12, 'Culture', 'pf-lab') + T(130, 12, 'Power and rules', 'pf-lab') + T(400, 12, 'Structure and decisions', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 28 + i * 56;
        s += T(0, y + 20, r[0], 'pf-n') + T(0, y + 38, r[1], 'pf-s') + TL(130, y + 20, r[2], 'pf-s', 'start', 17) + TL(400, y + 20, r[3], 'pf-s', 'start', 17) + L(0, y + 56, 640, y + 56);
      });
      s += T(2, 270, 'No single type is dominant; a firm can blend them.', 'pf-c');
      return s;
    })());

    const clash = svg(640, 276, 'Growth, mergers and a change of leader can each cause a culture clash, which leads to six consequences', (() => {
      const causes = [['Growth of the firm', ['more formal and', 'bureaucratic']], ['Merger or takeover', ['two cultures meet; one', 'wins or a hybrid forms']], ['Change of leader', ['leaders shape', 'the culture']]];
      const cons = ['misunderstandings', 'discontented staff', 'resistance to change', 'compromises to reach', 'high costs of change', 'national culture clash'];
      let s = T(0, 10, 'Causes', 'pf-lab') + T(292, 10, 'Result', 'pf-lab') + T(474, 10, 'Consequences', 'pf-lab');
      causes.forEach((c, i) => {
        const y = 28 + i * 76;
        s += R(0, y, 210, 62) + T(14, y + 16, c[0], 'pf-n') + TL(14, y + 36, c[1], 'pf-s', 'start', 15) + Arr([[210, y + 31], [250, y + 31]], false);
      });
      s += L(250, 59, 250, 211, 'pf-l') + Arr([[250, 135], [292, 135]]);
      s += R(292, 105, 120, 60, 'pf-foc') + T(352, 121, 'Culture clash', 'pf-f', 'middle') + TL(352, 139, ['two cultures', 'in conflict'], 'pf-s', 'middle', 14);
      s += Arr([[412, 135], [448, 135]], false) + L(448, 45, 448, 225, 'pf-l');
      cons.forEach((c, i) => { const y = 45 + i * 36; s += Arr([[448, y], [466, y]]) + T(474, y, c, 'pf-s'); });
      s += T(2, 262, 'Culture gap: the difference between the culture a firm wants and the one it has.', 'pf-c');
      return s;
    })());

    window.PACK_FIGS.b25 = [
      SB('b25', 4, 'Components and benefits', 'HL: culture is built from overlapping beliefs, attitudes and values.', 'Venn diagram of beliefs, attitudes and values with organisational culture at the centre'),
      SB('b25', 5, 'Components and benefits', 'HL: four benefits of a strong culture.', 'Four pictures: belonging and security, cohesion, fewer mistakes, less conflict'),
      { at: 'Elements of corporate culture', kind: 'svg', svg: norms, cap: 'HL: NORMS. Five things decide what a firm’s culture is like.' },
      { at: 'Theories about corporate culture', kind: 'svg', svg: gods, cap: 'HL: Handy’s four cultures. The god’s name, then the word in brackets, tells you what the culture runs on.' },
      { at: 'Cultural clashes', kind: 'svg', svg: clash, cap: 'HL: what starts a culture clash, and what it costs the firm.' },
      SB('b25', 18, 'Cultural clashes', 'HL: consequences of cultural clashes in pictures.', 'Six pictures labelled with the consequences of cultural clashes'),
      SB('b25', 35, 'Hofstede', 'HL: Hofstede’s six dimensions, each with its low end on the left and its high end on the right.', 'Table of Hofstede dimensions with the low and high description for each')
    ];

    // ===== b26 Communication =====
    const channels = svg(640, 246, 'Four kinds of channel: formal internal, informal internal, formal external and informal external, with examples', (() => {
      const cell = (x, y0, lines) => TL(x, y0 + 32, lines, 'pf-s', 'start', 20);
      let s = T(150, 12, 'Formal', 'pf-hd') + T(150, 30, 'official; about work', 'pf-s') + T(400, 12, 'Informal', 'pf-hd') + T(400, 30, 'unofficial; unstructured', 'pf-s') + L(0, 44, 640, 44, 'pf-ink');
      s += T(2, 76, 'Internal', 'pf-n') + T(2, 96, 'inside the firm', 'pf-s') + cell(150, 44, ['director’s email on home working', 'resignation letter to a manager']) + cell(400, 44, ['rumours about redundancies', 'birthday card for a colleague']);
      s += L(0, 128, 640, 128);
      s += T(2, 160, 'External', 'pf-n') + T(2, 180, 'outside the firm', 'pf-s') + cell(150, 128, ['firm’s social media video', 'letter to a supplier']) + cell(400, 128, ['staff chatting with a supplier', 'customers posting online comments']);
      s += L(0, 212, 640, 212);
      s += T(2, 232, 'One channel can fit two boxes: an email can be both formal and internal.', 'pf-c');
      return s;
    })());

    const methods = svg(640, 262, 'Verbal, written, visual and electronic communication compared by examples, plus and minus', (() => {
      const cx = [74, 222, 370, 518];
      const rows = [['Examples', [['meetings, talks,', 'interviews'], ['letters, memos,', 'reports, notices'], ['charts, graphs,', 'infographics, videos'], ['email, video', 'conferencing,', 'mobile devices']]],
        ['Plus', [['cheap and quick;', 'instant feedback'], ['a permanent', 'record to check'], ['quick to take in;', 'cheaper than text'], ['fast and cheap', 'over distances']]],
        ['Minus', [['no record; can be', 'misunderstood'], ['slower; no instant', 'feedback'], ['needs skill to', 'design well'], ['costly kit; stops', 'if tech fails']]]];
      let s = ['Verbal', 'Written', 'Visual', 'Electronic'].map((h, i) => T(cx[i], 12, h, 'pf-hd')).join('') + L(0, 28, 640, 28, 'pf-ink');
      rows.forEach((r, ri) => {
        const y = 28 + ri * 66;
        s += T(2, y + 33, r[0], 'pf-c');
        r[1].forEach((lines, ci) => { s += TL(cx[ci], y + 33 - (lines.length - 1) * 8.5, lines, 'pf-s', 'start', 17); });
        s += L(0, y + 66, 640, y + 66);
      });
      s += T(2, 246, 'Choose by preferences, structure, security, users’ skills, ease of use and the size of the business.', 'pf-c');
      return s;
    })());

    const barriers = svg(640, 272, 'The twelve barriers to communication sorted into four groups: people and language, technology and cost, organisation, and physical', (() => {
      const rows = [['5', 'People and language', ['jargon; language proficiency; cultural ignorance;', 'poor presentation skills; negative body language']],
        ['3', 'Technology and cost', ['high costs; technological breakdowns;', 'fear of using new technology']],
        ['3', 'Organisation', ['internal politics (rumours); geographical distance;', 'inaccurate gossip passed through many layers']],
        ['1', 'Physical', ['physiological: hearing or sight problems']]];
      let s = L(0, 4, 640, 4, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 4 + i * 58, f = i === 0, mid = y + 29;
        s += C(14, mid, 13, f ? 'pf-dotf' : 'pf-dot') + T(14, mid + 1, r[0], f ? 'pf-f' : 'pf-n', 'middle') + T(40, mid, r[1], f ? 'pf-f' : 'pf-n');
        s += TL(250, mid - (r[2].length - 1) * 8.5, r[2], 'pf-s', 'start', 17) + L(0, y + 58, 640, y + 58);
      });
      s += T(2, 258, 'Poor communication costs morale, money, productivity and coordination.', 'pf-c');
      return s;
    })());

    window.PACK_FIGS.b26 = [
      { at: 'Purpose and types of communication', kind: 'svg', svg: channels, cap: 'Formal or informal, internal or external. Sort each channel by both questions.' },
      SB('b26', 8, 'Purpose and types of communication', 'Five channels sorted into the four boxes, with the answers.', 'Table sorting five example messages into formal, informal, internal and external'),
      { at: 'Methods of communication', kind: 'svg', svg: methods, cap: 'The four methods side by side. Electronic communication counts as non-verbal.' },
      { at: 'Barriers to communication', kind: 'svg', svg: barriers, cap: 'Twelve barriers are easier to remember in four groups.' },
      SB('b26', 23, 'Barriers to communication', 'The four results of poor communication.', 'Four icons: low morale, costly errors, lost competitiveness and lack of coordination'),
      SB('b26', 25, 'Business plans, change', 'Benefits and limitations of improved communication systems.', 'Table of benefits and limitations of improved communication systems')
    ];

    // ===== b27 Industrial/employee relations (HL) =====
    const lanes = svg(640, 324, 'Methods of industrial action for employees and employers, from least to most disruptive', (() => {
      const lane = (y, head, items) => {
        let s = T(2, y - 68, head, 'pf-n') + L(0, y, 640, y, 'pf-ink');
        items.forEach(it => {
          const [x, name, sub, above, anchor, f] = it, tx = anchor === 'end' ? 640 : anchor === 'start' ? 0 : x;
          s += C(x, y, 5, f ? 'pf-dotf' : 'pf-dot');
          s += above ? T(tx, y - 36, name, f ? 'pf-f' : 'pf-n', anchor) + T(tx, y - 18, sub, 'pf-s', anchor) : T(tx, y + 22, name, 'pf-n', anchor) + T(tx, y + 40, sub, 'pf-s', anchor);
        });
        return s;
      };
      let s = T(0, 8, 'Less disruptive', 'pf-lab') + T(640, 8, 'More disruptive', 'pf-lab', 'end') + Arr([[0, 24], [636, 24]]);
      s += lane(118, 'Employees, through trade unions', [[60, 'Collective bargaining', 'unions negotiate pay and terms', true, 'start'], [320, 'Work-to-rule', 'follow every rule; no goodwill', false, 'middle'], [580, 'Strike action', 'collective refusal to work', true, 'end', true]]);
      s += L(0, 178, 640, 178);
      s += lane(268, 'Employers, through management', [[60, 'Collective bargaining', 'skilled negotiators', true, 'start'], [190, 'Threat of redundancies', 'pressure on staff to agree', false, 'middle'], [320, 'Changes of contract', 'new terms at renewal', true, 'middle'],
        [450, 'Lock-outs', 'staff kept out by locks', false, 'middle'], [580, 'Closure', 'last resort: no wages', true, 'end', true]]);
      return s;
    })());

    const resolve = svg(640, 300, 'Five ways to resolve a dispute: conciliation, arbitration, employee participation, no-strike agreements and single-union agreements', (() => {
      const rows = [['Conciliation', ['independent mediator urges', 'talks and compromise'], ['the parties agree', 'the deal themselves']],
        ['Arbitration', ['independent arbitrator acts', 'like a judge'], ['the arbitrator; the ruling', 'is legally binding']],
        ['Employee participation', ['staff share responsibility', 'and decision-making'], ['managers and staff', 'together']],
        ['No-strike agreement', ['union members agree to', 'refrain from striking'], ['talks, not walkouts']],
        ['Single-union agreement', ['firm negotiates with one', 'union only'], ['fewer clashing demands']]];
      let s = T(0, 12, 'Method', 'pf-lab') + T(190, 12, 'How it works', 'pf-lab') + T(470, 12, 'Who decides', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 28 + i * 52, f = i < 2;
        s += T(0, y + 26, r[0], f ? 'pf-f' : 'pf-n') + TL(190, y + 26 - (r[1].length - 1) * 8.5, r[1], 'pf-s', 'start', 17) + TL(470, y + 26 - (r[2].length - 1) * 8.5, r[2], 'pf-s', 'start', 17) + L(0, y + 52, 640, y + 52);
      });
      return s;
    })());

    const outcomes = svg(640, 264, 'Five outcomes of conflict by concern for self and concern for others: surrender, collaborate, avoidance, compete and compromise in the middle', (() => {
      let s = T(367, 10, 'Concern for self', 'pf-n', 'middle') + T(150, 10, 'Low', 'pf-lab') + T(584, 10, 'High', 'pf-lab', 'end');
      s += T(0, 44, 'High', 'pf-lab') + TL(0, 120, ['Concern', 'for others'], 'pf-n', 'start', 18) + T(0, 214, 'Low', 'pf-lab');
      s += R(150, 28, 215, 100) + R(369, 28, 215, 100, 'pf-foc') + R(150, 132, 215, 100) + R(369, 132, 215, 100);
      s += T(166, 50, 'Surrender', 'pf-n') + T(166, 70, 'the other side wins', 'pf-s');
      s += T(385, 50, 'Collaborate', 'pf-f') + T(385, 70, 'both gain; the best outcome', 'pf-s');
      s += T(166, 198, 'Avoidance', 'pf-n') + T(166, 218, 'ignore the issue', 'pf-s');
      s += T(385, 198, 'Compete', 'pf-n') + T(385, 218, 'win-only; disputes go on', 'pf-s');
      s += R(292, 108, 150, 44, 'pf-soft') + T(367, 123, 'Compromise', 'pf-n', 'middle') + T(367, 141, 'both give a little', 'pf-s', 'middle');
      s += T(2, 252, 'Where you land depends on how much you care about your own result and theirs.', 'pf-c');
      return s;
    })());

    window.PACK_FIGS.b27 = [
      SB('b27', 2, 'Sources and consequences of conflict', 'HL: five sources of conflict on one side, five consequences of leaving it unresolved on the other.', 'Two facing silhouettes with crossed swords listing sources and consequences of conflict'),
      { at: 'Employer objectives and methods', kind: 'svg', svg: lanes, cap: 'HL: how each side can push its case, from the mildest method to the most extreme.' },
      SB('b27', 9, 'Employer objectives and methods', 'HL: the employer methods in order, from collective bargaining to closure.', 'Five employer methods arranged from least disruptive to most disruptive'),
      { at: 'Conflict resolution methods', kind: 'svg', svg: resolve, cap: 'HL: five ways to resolve a dispute. In conciliation the parties decide; in arbitration the arbitrator decides.' },
      { at: 'Conflict resolution outcomes', kind: 'svg', svg: outcomes, cap: 'HL: the five outcomes by concern for self and for others. Collaborate is the one to aim for.' },
      SB('b27', 23, 'Conflict resolution outcomes', 'HL: six factors that influence how a dispute ends.', 'Six icons: negotiator skills, union unity, state of the economy, demand, public opinion and government intervention')
    ];
  })();
})();
