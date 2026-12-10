// Revision pack figures for Business unit 1 (introduction to business management). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('biz', deck, n, at, cap, alt);

  /* ---------------- b11 What is a business? ---------------- */

  // Chain of production: a ladder of the four sectors with the cocoa example running through it.
  const sectors = svg(640, 316, 'The four sectors of the economy, what each does, the cocoa to chocolate example and other examples', (() => {
    const rows = [
      ['Primary', ['extracts or harvests', 'natural resources'], ['cocoa beans picked', 'on the farm'], ['mining, logging,', 'cattle farming']],
      ['Secondary', ['makes or builds', 'products'], ['beans made into', 'chocolate bars'], ['cars, appliances,', 'wine bottling']],
      ['Tertiary', ['provides services to', 'the general public'], ['shop sells and', 'delivers the bars'], ['hairdressing,', 'surgery, Netflix']],
      ['Quaternary', ['knowledge-based work:', 'information, research'], ['research and design', 'behind the product'], ['laboratory research,', 'software, satellites']]];
    let s = T(190, 12, 'What it does', 'pf-lab') + T(368, 12, 'Cocoa to chocolate', 'pf-lab') + T(500, 12, 'Other examples', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 38 + i * 62;
      s += R(0, y, 150, 40) + T(14, y + 20, r[0], 'pf-n');
      if (i < 3) s += Arr([[75, y + 40], [75, y + 62]]);
      s += TL(190, y + 11, r[1], 'pf-t') + TL(368, y + 11, r[2], 'pf-s') + TL(500, y + 11, r[3], 'pf-s');
    });
    s += L(0, 284, 640, 284);
    s += T(2, 302, 'Value is added at each stage of the chain.', 'pf-f');
    return s;
  })());

  // Inputs, processes, outputs, with the four functional areas as the processes.
  const areas = svg(640, 266, 'A business turns inputs into outputs through four functional areas: human resources, finance, marketing and operations', (() => {
    let s = T(0, 12, 'Inputs', 'pf-hd') + T(190, 12, 'Processes: the four functional areas', 'pf-f') + T(520, 12, 'Outputs', 'pf-hd') + L(0, 28, 640, 28, 'pf-ink');
    s += R(0, 40, 130, 184);
    ['Capital', 'Enterprise', 'Land', 'Labour'].forEach((w, i) => { s += T(16, 70 + i * 42, w, 'pf-t'); });
    const fa = [['Human resources', 'people: hiring and training'], ['Finance and accounts', 'money: records and reports'],
      ['Marketing', 'customers: needs and the seven Ps'], ['Operations management', 'turning inputs into the product']];
    fa.forEach((a, i) => { const y = 40 + i * 48; s += R(190, y, 270, 40) + T(204, y + 13, a[0], 'pf-n') + T(204, y + 29, a[1], 'pf-s'); });
    s += Arr([[130, 132], [190, 132]]) + Arr([[460, 132], [520, 132]]);
    s += R(520, 92, 120, 80) + T(536, 116, 'Goods', 'pf-t') + T(536, 148, 'Services', 'pf-t');
    s += T(2, 250, 'The four areas depend on each other, so they must work together.', 'pf-c');
    return s;
  })());

  // GET CASH on a numbered rail, with the challenges underneath.
  const getCash = svg(640, 332, 'The opportunities of starting a business remembered as GET CASH, and the common challenges of a new business', (() => {
    const rows = [['G', 'Growth', 'capital growth: land and buildings gain value'], ['E', 'Earnings', 'can earn far more than a salary working for others'],
      ['T', 'Transference', 'pass the business on to your children (inheritance)'], ['C', 'Challenge', 'many people enjoy the challenge of running a business'],
      ['A', 'Autonomy', 'independence: you decide how you work'], ['S', 'Security', 'can be more secure than a job, and build wealth for retirement'],
      ['H', 'Hobbies', 'turn a passion into a business']];
    let s = '';
    rows.forEach((r, i) => {
      const y = 4 + i * 36;
      s += C(14, y + 17, 13, 'pf-dot') + T(14, y + 18, r[0], 'pf-n', 'middle') + T(40, y + 18, r[1], 'pf-n') + T(190, y + 18, r[2], 'pf-t') + L(0, y + 35, 640, y + 35);
    });
    s += T(2, 284, 'Challenges for a new firm', 'pf-c') + T(638, 284, 'The first letters spell GET CASH', 'pf-f', 'end');
    s += TL(2, 306, ['production problems, poor location, people management, external influences, legalities,',
      'marketing problems, unstable customers, lack of finance, high costs, cash flow problems'], 'pf-s');
    return s;
  })());

  window.PACK_FIGS.b11 = [
    { at: 'The nature of business', kind: 'svg', svg: areas, cap: 'Inputs go in, the four functional areas work on them, and goods and services come out. No area can work alone.' },
    S('b11', 5, 'The nature of business', 'A business as a decision-making organisation: inputs, processes, outputs', 'Flow from inputs through processes to outputs'),
    S('b11', 7, 'The nature of business', 'The four functional areas overlap because they depend on each other', 'Four overlapping circles: human resources, marketing, finance, operations management'),
    { at: 'Business sectors and the chain of production', kind: 'svg', svg: sectors, cap: 'The four sectors, with cocoa beans becoming chocolate as the worked example. Each stage adds value.' },
    S('b11', 19, 'Business sectors and the chain of production', 'The chain of production from cocoa beans to chocolate', 'Four stages with photos: extraction, manufacturing, services and the consumer'),
    { at: 'Challenges and opportunities', kind: 'svg', svg: getCash, cap: 'Learn GET CASH for the opportunities, then the list of challenges that new firms often meet.' },
    S('b11', 26, 'Challenges and opportunities', 'The ten commonly met challenges for new businesses', 'Ten small pictures of challenges such as poor location and cash flow problems'),
    S('b11', 27, 'Challenges and opportunities', 'GET CASH: seven opportunities of starting a business', 'The letters G E T C A S H, each with a small picture')
  ];

  /* ---------------- b12 Types of business entities ---------------- */

  // Classification tree: sector, group, then the types of organisation.
  const tree = svg(640, 338, 'Classification of business entities: private sector profit-based firms, private social enterprises, non-profit NGOs, and public sector social enterprises', (() => {
    const GX = 190, GW = 170;
    const groups = [
      { n: ['Profit-based', 'organisations'], leaves: ['Sole trader', 'Partnership', 'Privately held company', 'Publicly held company'], ys: [20, 50, 80, 110] },
      { n: ['For-profit social', 'enterprise'], leaves: ['Private social enterprise', 'Cooperative'], ys: [160, 190] },
      { n: ['Non-profit social', 'enterprise'], leaves: ['NGO'], ys: [236] },
      { n: ['For-profit social', 'enterprise'], leaves: ['Public social enterprise'], ys: [300] }];
    let s = '';
    groups.forEach(g => {
      const c = (g.ys[0] + g.ys[g.ys.length - 1]) / 2;
      s += R(GX, c - 22, GW, 44) + TL(GX + 14, c - 8, g.n, 'pf-n');
      if (g.ys.length > 1) s += L(GX + GW, c, 382, c, 'pf-l') + L(382, g.ys[0], 382, g.ys[g.ys.length - 1], 'pf-l');
      g.ys.forEach((y, i) => {
        s += (g.ys.length > 1 ? Arr([[382, y], [402, y]]) : Arr([[GX + GW, y], [402, y]])) + T(414, y, g.leaves[i], 'pf-t');
      });
    });
    s += R(0, 128, 150, 44, 'pf-foc') + T(14, 143, 'Private sector', 'pf-f') + T(14, 160, 'privately owned', 'pf-s');
    s += L(150, 150, 170, 150, 'pf-l') + L(170, 65, 170, 236, 'pf-l') + Arr([[170, 65], [190, 65]]) + Arr([[170, 175], [190, 175]]) + Arr([[170, 236], [190, 236]]);
    s += L(0, 268, 640, 268);
    s += R(0, 278, 150, 44) + T(14, 293, 'Public sector', 'pf-n') + T(14, 310, 'state-owned', 'pf-s') + Arr([[150, 300], [190, 300]]);
    return s;
  })());

  // Four company types side by side.
  const ownership = svg(640, 304, 'Sole traders, partnerships, privately held and publicly held companies compared by owners, liability, shares and finance', (() => {
    let s = grid({ colX: [108, 242, 376, 510], heads: ['Sole trader', 'Partnership', 'Private company', 'Public company'], top: 32, rowH: 46, headY: 14, rows: [
      ['Owned by', ['one person'], ['two or more', 'partners'], ['shareholders:', 'family, friends'], ['shareholders:', 'the public']],
      ['Liability', ['unlimited'], ['unlimited for at', 'least one partner'], ['limited'], ['limited']],
      ['Money from', ['own savings,', 'borrowing'], ['partners pool', 'their funds'], ['shareholders’', 'investment'], ['selling shares to', 'the public']],
      ['Shares', ['none'], ['deed of partnership', 'splits profits'], ['sold only with other', 'owners’ consent'], ['traded freely on', 'the stock exchange']],
      ['Examples', [], [], ['IKEA, Mars,', 'Aldi'], ['Disney, Honda,', 'Meta']]] });
    s += T(2, 288, 'Limited liability: owners can lose only what they put in. Unlimited: personal assets are at risk.', 'pf-c');
    return s;
  })());

  // Where the surplus of each social organisation goes.
  const surplus = svg(640, 262, 'A social enterprise makes a surplus: private ones use it for the social aim, cooperatives share it, public ones raise government money; NGOs are non-profit', (() => {
    let s = R(0, 66, 170, 56, 'pf-foc') + T(14, 84, 'revenue above costs', 'pf-s') + T(14, 105, 'Surplus', 'pf-f');
    s += L(170, 94, 200, 94, 'pf-l') + L(200, 26, 200, 162, 'pf-l');
    const rows = [['Private social enterprise', 'surplus funds its social aim, not donations', 26], ['Cooperative', 'owned and run by members; profits shared between them', 94], ['Public social enterprise', 'state-owned; surplus raises money for public services', 162]];
    rows.forEach(r => {
      s += Arr([[200, r[2]], [230, r[2]]]) + R(230, r[2] - 26, 410, 52) + T(244, r[2] - 9, r[0], 'pf-n') + T(244, r[2] + 11, r[1], 'pf-s');
    });
    s += L(0, 214, 640, 214);
    s += T(2, 238, 'Non-profit', 'pf-c') + T(110, 238, 'NGO: gives goods the state under-provides, with no profit aim.', 'pf-t');
    return s;
  })());

  window.PACK_FIGS.b12 = [
    { at: 'Distinction between the private and the public sectors', kind: 'svg', svg: tree, cap: 'Every type of organisation in the syllabus, sorted by sector and by what it is for.' },
    S('b12', 5, 'Distinction between the private and the public sectors', 'Private sector aims to make profit; public sector aims to provide essential goods and services', 'Two blocks: private sector and public sector, each with a description and icons'),
    { at: 'Profit-based organizations', kind: 'svg', svg: ownership, cap: 'The four profit-based types compared. The big difference is liability: who loses what if the business fails.' },
    S('b12', 17, 'Profit-based organizations', 'BMT: Porter’s generic strategies, applied to airlines to choose a form of ownership', 'Photos of four airline types beside Porter’s two by two matrix'),
    { at: 'For-profit social enterprises', kind: 'svg', svg: surplus, cap: 'A social enterprise aims for a surplus (revenue above costs) and puts it to work for society. An NGO is non-profit.' },
    S('b12', 19, 'For-profit social enterprises', 'A surplus is when revenues outweigh costs', 'Balance scale with costs on one side and revenues on the other'),
    S('b12', 25, 'For-profit social enterprises', 'BM toolkit: STEEPLE analysis puts the business in the middle of seven external factors', 'Ring of seven circles: social, technological, economic, environmental, political, legal, ethical, around the business')
  ];

  /* ---------------- b13 Business objectives ---------------- */

  // Vision to tactics on a rail, with a made-up bakery to show the difference.
  const hierarchy = svg(640, 310, 'Hierarchy of objectives: vision, mission, strategies and tactics, with a bakery example for each', (() => {
    const rows = [['Vision', 'very long term', 'What do we want to become?', ['Be the best-loved bakery', 'in the city']],
      ['Mission', 'medium to long term', 'What is our business and why?', ['Bake fresh bread daily', 'from local flour']],
      ['Strategies', 'specific plans', 'How will we reach the mission?', ['Open three more shops', 'within five years']],
      ['Tactics', 'short term, often changed', 'What do we do now?', ['Run a two-for-one', 'offer this week']]];
    let s = T(40, 12, 'Level', 'pf-lab') + T(210, 12, 'It answers', 'pf-lab') + T(430, 12, 'Bakery example (made up)', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    s += L(14, 58, 14, 238, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 60;
      s += C(14, y + 30, 12, i === 1 ? 'pf-dotf' : 'pf-dot') + T(14, y + 31, String(i + 1), i === 1 ? 'pf-f' : 'pf-n', 'middle');
      s += T(40, y + 22, r[0], i === 1 ? 'pf-f' : 'pf-n') + T(40, y + 40, r[1], 'pf-s') + T(210, y + 30, r[2], 'pf-t') + TL(430, y + 22, r[3], 'pf-c', 'start', 18) + L(0, y + 60, 640, y + 60);
    });
    s += T(2, 292, 'A vision is for “some day”; a mission is for every day.', 'pf-c');
    return s;
  })());

  // The four common objectives and what to remember about each.
  const objectives = svg(640, 292, 'Four common business objectives: growth, profit, shareholder value and ethical objectives, with what each means', (() => {
    const rows = [['Growth', ['measured by sales revenue', 'or market share'], ['not growing can threaten', 'the firm’s survival']],
      ['Profit', ['the traditional main aim', 'of private-sector firms'], ['the reward that makes', 'owners take risks']],
      ['Shareholder value', ['a profitable return for', 'shareholders, sustainably'], ['balance dividends now', 'with long-term value']],
      ['Ethical objectives', ['actions society sees as', 'morally right'], ['a reputation takes years', 'to build, minutes to ruin']]];
    let s = T(0, 12, 'Objective', 'pf-lab') + T(190, 12, 'What it means', 'pf-lab') + T(430, 12, 'Remember', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 54;
      s += T(0, y + 27, r[0], 'pf-n') + TL(190, y + 18, r[1], 'pf-t') + TL(430, y + 18, r[2], 'pf-s') + L(0, y + 54, 640, y + 54);
    });
    s += T(2, 266, 'Objectives matter because they measure and control, motivate and direct.', 'pf-f');
    return s;
  })());

  // Ethical practice for and against, with the Theranos case underneath.
  const ethics = svg(640, 278, 'Advantages and disadvantages of ethical business practices, with Theranos as a case', (() => {
    const pro = [['Improved corporate image', 'customers see a firm that does right'], ['Increased customer loyalty', 'happy customers keep coming back'],
      ['Cost-cutting', 'e.g. less waste and energy use'], ['Better staff morale', 'staff are proud of where they work']];
    const con = [['Compliance costs', 'extra checks, training and audits'], ['Lower profits', 'fair pay and sourcing can cost more'],
      ['Stakeholder conflict', 'what helps one group may hurt another'], ['Ethics is subjective', 'people disagree on what is right']];
    let s = T(0, 12, 'Advantages', 'pf-hd') + T(336, 12, 'Disadvantages', 'pf-hd') + L(0, 28, 640, 28, 'pf-ink') + L(320, 36, 320, 190, 'pf-rule');
    [[pro, 0], [con, 336]].forEach(c => c[0].forEach((r, i) => {
      const y = 28 + i * 42;
      s += T(c[1], y + 15, r[0], 'pf-n') + T(c[1], y + 32, r[1], 'pf-s') + L(c[1], y + 42, c[1] + 304, y + 42);
    }));
    s += L(0, 204, 640, 204, 'pf-ink');
    s += TL(2, 226, ['Theranos: claimed one drop of blood could detect disease; the machine proved inaccurate.', 'It shut down in 2016 and its CEO and COO were charged with fraud in 2018.'], 'pf-c');
    s += T(2, 268, 'A bad ethical failure can destroy a firm in minutes.', 'pf-f');
    return s;
  })());

  // Pressures that change a firm's objectives: internal from the left, external from the right.
  const change = svg(640, 256, 'Internal and external factors that make a firm change its objectives', (() => {
    const inn = ['Corporate culture', 'Age of the business', 'Finance', 'Risk profile', 'Crisis management', 'Type and size of firm', 'Private or public sector'];
    const out = ['State of the economy', 'Government constraints', 'Pressure groups', 'New technologies'];
    let s = R(0, 0, 200, 212) + T(16, 18, 'Internal factors', 'pf-hd');
    inn.forEach((w, i) => { s += T(16, 46 + i * 23, w, 'pf-t'); });
    s += R(440, 36, 200, 140) + T(456, 54, 'External factors', 'pf-hd');
    out.forEach((w, i) => { s += T(456, 82 + i * 23, w, 'pf-t'); });
    s += R(246, 78, 148, 56, 'pf-foc') + T(320, 98, 'Objectives', 'pf-f', 'middle') + T(320, 118, 'change', 'pf-f', 'middle');
    s += Arr([[200, 106], [246, 106]]) + Arr([[440, 106], [394, 106]]);
    s += T(2, 238, 'Firms respond creatively to keep going in the long term.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b13 = [
    { at: 'Vision and mission statements', kind: 'svg', svg: hierarchy, cap: 'From the far future down to this week. Mission is the one to compare with vision: purpose and values, not a dream.' },
    S('b13', 3, 'Vision and mission statements', 'Hierarchy of objectives: more specific and shorter term as you go down', 'Pyramid of vision, mission, strategies, tactics with time and specificity arrows'),
    S('b13', 6, 'Vision and mission statements', 'Vision or mission statement? The two compared', 'Table comparing vision statements with mission statements'),
    { at: 'Common business objectives', kind: 'svg', svg: objectives, cap: 'The four common objectives: what each means and the one thing to remember about it.' },
    { at: 'Ethical business practices', kind: 'svg', svg: ethics, cap: 'Ethical practice helps image, loyalty, costs and morale, but costs money and is a matter of opinion. Theranos shows the downside of getting it wrong.' },
    S('b13', 20, 'Strategic and tactical objectives', 'How vision, mission, strategies and tactics fit together', 'Pyramid with a description of the role of each level'),
    { at: 'Why objectives change', kind: 'svg', svg: change, cap: 'Internal pressures and external pressures both push a firm to change its objectives.' },
    S('b13', 30, 'Why objectives change', 'Internal and external impacts on objectives, as a table', 'Table of internal and external impacts on a firm’s objectives')
  ];

  /* ---------------- b14 Stakeholders ---------------- */

  // Who is inside and who is outside the business.
  const nested = svg(640, 238, 'Internal stakeholders are inside the business; customers, suppliers, financiers, pressure groups, competitors and government are external', (() => {
    let s = R(0, 0, 640, 236) + T(16, 18, 'External stakeholders: outside the business', 'pf-c');
    [['Customers', 24], ['Suppliers', 270], ['Financiers', 500]].forEach(c => { s += T(c[1], 50, c[0], 'pf-n'); });
    [['Pressure groups', 24], ['Competitors', 270], ['Government', 500]].forEach(c => { s += T(c[1], 214, c[0], 'pf-n'); });
    s += R(110, 76, 420, 98, 'pf-foc') + T(130, 98, 'Internal stakeholders: inside the business', 'pf-f');
    [['Employees', 130], ['Managers and directors', 232], ['Shareholders', 410]].forEach(c => { s += T(c[1], 140, c[0], 'pf-t'); });
    return s;
  })());

  // What each stakeholder wants, grouped into internal and external.
  const interests = svg(640, 328, 'The main interests of each internal and external stakeholder group', (() => {
    const rows = [['Employees', 'pay, conditions, job security, career progress'], ['Managers and directors', 'profit, their own job security, long-term health'],
      ['Shareholders', 'dividends and a capital gain on their shares'], ['Customers', 'quality and value for money'], ['Suppliers', 'bills paid on time, regular contracts'],
      ['Financiers', 'debts repaid from profit, a long-term relationship'], ['Pressure groups', 'depends on the purpose of the group'],
      ['Competitors', 'learning from rivals, benchmarking, innovation'], ['Government', 'taxes, jobs and laws being followed']];
    let s = T(90, 12, 'Stakeholder', 'pf-lab') + T(290, 12, 'Main interest', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 30;
      s += T(90, y + 15, r[0], 'pf-n') + T(290, y + 15, r[1], 'pf-t') + L(0, y + 30, 640, y + 30, i === 2 ? 'pf-ink' : 'pf-rule');
    });
    s += T(2, 43, 'Internal', 'pf-c') + T(2, 133, 'External', 'pf-c');
    s += T(2, 316, 'Shareholders have voting rights, which makes them a powerful group.', 'pf-c');
    return s;
  })());

  // Stakeholder conflict: three clashes and how it gets resolved.
  const conflict = svg(640, 292, 'Stakeholder conflict: three examples of groups that want different things, and what resolving it depends on', (() => {
    const pairs = [[['Uber and Lyft', 'want to keep costs low'], ['Their drivers', 'want better pay and security']],
      [['Shareholders', 'want higher dividends'], ['Employees', 'want higher pay']],
      [['Pressure groups', 'want less pollution'], ['Managers', 'want lower costs']]];
    let s = '';
    pairs.forEach((p, i) => {
      const y = 8 + i * 68, m = y + 26;
      s += R(0, y, 210, 52) + T(14, y + 18, p[0][0], 'pf-n') + T(14, y + 36, p[0][1], 'pf-s');
      s += R(430, y, 210, 52) + T(444, y + 18, p[1][0], 'pf-n') + T(444, y + 36, p[1][1], 'pf-s');
      s += Arr([[320, m], [212, m]]) + Arr([[320, m], [428, m]]);
    });
    s += L(0, 218, 640, 218);
    s += T(2, 238, 'Resolving it depends on', 'pf-c');
    [['type of organisation', 12], ['its aims and objectives', 232], ['each group’s power', 452]].forEach((c, i) => {
      s += C(c[1], 266, 11, i === 2 ? 'pf-dotf' : 'pf-dot') + T(c[1], 267, String(i + 1), i === 2 ? 'pf-f' : 'pf-n', 'middle') + T(c[1] + 20, 267, c[0], 'pf-t');
    });
    return s;
  })());

  // Stakeholder map (HL): interest across, power up. Maximum effort is the focal cell.
  const smap = svg(640, 294, 'Stakeholder map: high power and high interest means maximum effort; high power, low interest means keep satisfied; low power, high interest means keep informed; low power, low interest means minimum effort', (() => {
    const cell = (x, y, name, lines, cls) => R(x, y, 262, 100, cls === 'f' ? 'pf-foc' : 'pf-box') + T(x + 16, y + 28, name, cls === 'f' ? 'pf-f' : 'pf-n') + TL(x + 16, y + 54, lines, 'pf-s');
    let s = TL(2, 52, ['High', 'power'], 'pf-lab') + TL(2, 160, ['Low', 'power'], 'pf-lab') + Arr([[84, 218], [84, 8]]);
    s += cell(100, 8, 'Keep satisfied', ['consult them on', 'strategic decisions']) + cell(374, 8, 'Maximum effort', ['the key stakeholders:', 'the most attention'], 'f');
    s += cell(100, 118, 'Minimum effort', ['lowest priority']) + cell(374, 118, 'Keep informed', ['keep them updated; they', 'get disgruntled if dissatisfied']);
    s += Arr([[100, 238], [638, 238]]) + T(100, 258, 'Low interest', 'pf-lab') + T(638, 258, 'High interest', 'pf-lab', 'end');
    s += T(2, 282, 'Conflict is bound to happen, so a map helps managers plan how to handle each group.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b14 = [
    { at: 'What is a stakeholder?', kind: 'svg', svg: nested, cap: 'Internal stakeholders are part of the business. Everyone else with an interest in it is external.' },
    { at: 'External stakeholders', kind: 'svg', svg: interests, cap: 'What each stakeholder group wants. Their wants often clash, which is why conflict happens.' },
    { at: 'Stakeholder conflict', kind: 'svg', svg: conflict, cap: 'The same decision helps one group and hurts another. How to settle it depends on three things.' },
    { at: 'Stakeholder mapping', kind: 'svg', svg: smap, cap: 'HL: Stakeholder map. Where a group sits on power and interest decides how much effort it gets.' },
    S('b14', 22, 'Stakeholder mapping', 'HL: Stakeholder mapping as a way to manage change', 'Stakeholder map with levels of interest and power and the four ways to manage each group'),
    S('b14', 25, 'Stakeholder mapping', 'HL: Force field analysis. Driving forces against restraining forces around a proposed change', 'Force field diagram with driving forces on one side, restraining forces on the other and the proposed change between'),
    S('b14', 31, 'Stakeholder mapping', 'HL: Force field analysis worked example. Add up the weightings (13 driving, 10 restraining)', 'Force field example about moving production overseas, with driving forces total 13 and restraining forces total 10')
  ];

  /* ---------------- b15 Growth and evolution ---------------- */

  // The seven internal economies of scale, one line each.
  const econ = svg(640, 314, 'The seven internal economies of scale and how a large firm gets each one', (() => {
    const rows = [['Technical', 'uses big machines; their fixed cost is spread over huge output'], ['Financial', 'borrows large sums at lower interest because it seems less risky'],
      ['Managerial', 'hires specialist managers instead of one owner doing every job'], ['Specialisation', 'divides the work so each person masters one part'],
      ['Marketing', 'spreads advertising costs by running one campaign worldwide'], ['Purchasing', 'buys in bulk and wins discounts; the biggest orders get the most'],
      ['Risk-bearing', 'spreads risk across products; a weak one is offset by the rest']];
    let s = T(0, 12, 'Internal economy', 'pf-lab') + T(150, 12, 'The large firm…', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => { const y = 28 + i * 32; s += T(0, y + 16, r[0], 'pf-n') + T(150, y + 16, r[1], 'pf-t') + L(0, y + 32, 640, y + 32); });
    s += T(0, 276, 'Average cost falls until the optimum output is reached.', 'pf-f');
    s += T(2, 297, 'Past it, diseconomies push it up: poor control, bureaucracy, complacency.', 'pf-c');
    return s;
  })());

  // Internal and external growth side by side.
  const growth = svg(640, 304, 'Internal growth and external growth compared by method, speed, cost, control and what to watch for', (() => {
    let s = grid({ colX: [110, 376], heads: ['Internal growth', 'External growth'], top: 32, rowH: 46, headY: 14, rows: [
      ['How', ['uses its own resources to', 'raise sales and scale'], ['deals with other firms:', 'mergers, alliances, franchising']],
      ['Speed', ['slower'], ['quicker']],
      ['Cost and risk', ['cheaper and less risky'], ['dearer and riskier']],
      ['Control', ['kept: own staff and culture'], ['shared with a partner', 'or lost in a takeover']],
      ['Watch out', ['ownership may be diluted;', 'diseconomies of scale'], ['culture clash, regulation,', 'diseconomies of scale']]] });
    s += T(2, 284, 'Either route can go wrong if the firm gets too big.', 'pf-c');
    return s;
  })());

  // External growth methods on two questions. Franchising sits outside this grid.
  const methods = svg(640, 286, 'External growth methods sorted by whether a new company is formed and whether the firms stay independent', (() => {
    const cell = (x, y, name, lines, f) => R(x, y, 250, 92, f ? 'pf-foc' : 'pf-box') + T(x + 16, y + 24, name, f ? 'pf-f' : 'pf-n') + TL(x + 16, y + 48, lines, 'pf-s');
    let s = T(130, 12, 'No new company formed', 'pf-hd') + T(390, 12, 'New company formed', 'pf-hd');
    s += TL(2, 78, ['Firms lose their', 'independence'], 'pf-c', 'start', 18) + TL(2, 188, ['Firms stay', 'independent'], 'pf-c', 'start', 18);
    s += cell(130, 32, 'Acquisition or takeover', ['one firm buys a controlling stake;', 'a takeover has no consent']) + cell(390, 32, 'Merger', ['two firms agree to form', 'one new company']);
    s += cell(130, 134, 'Strategic alliance', ['firms cooperate and share costs,', 'but stay separate']) + cell(390, 134, 'Joint venture', ['partners share costs, risks,', 'control and rewards'], true);
    s += L(0, 244, 640, 244);
    s += T(2, 266, 'Franchising', 'pf-c') + T(110, 266, 'a licence to use another firm’s name; the franchisee runs its own outlet', 'pf-t');
    return s;
  })());

  // Franchising: licence out, royalties back, then gains and drawbacks for each side.
  const franchise = svg(640, 280, 'Franchising: the franchisor sells a licence and support; the franchisee pays royalties; gains and drawbacks for each', (() => {
    let s = R(0, 20, 150, 80) + T(16, 52, 'Franchisor', 'pf-n') + T(16, 72, 'sells the licence', 'pf-s');
    s += R(490, 20, 150, 80) + T(506, 52, 'Franchisee', 'pf-n') + T(506, 72, 'buys the licence', 'pf-s');
    s += Arr([[152, 44], [488, 44]]) + Arr([[488, 76], [152, 76]]);
    s += T(320, 30, 'licence to use the brand, plus training and advertising', 'pf-s', 'middle') + T(320, 92, 'royalty payments', 'pf-f', 'middle');
    s += L(0, 120, 640, 120);
    s += grid({ colX: [110, 376], heads: ['Franchisor', 'Franchisee'], top: 152, rowH: 50, headY: 138, rows: [
      ['Gains', ['faster, cheaper growth; royalty', 'income; motivated owners'], ['lower risk and start-up cost;', 'training, advertising, local insight']],
      ['Drawbacks', ['weak franchisees can harm the', 'brand; quality is hard to check'], ['rules limit creativity; costly;', 'a large share of revenue is paid']]] });
    return s;
  })());

  window.PACK_FIGS.b15 = [
    { at: 'Internal economies and diseconomies of scale', kind: 'svg', svg: econ, cap: 'Seven internal economies of scale, each in one line. They all lower the average cost per unit as the firm grows.' },
    S('b15', 7, 'Internal economies and diseconomies of scale', 'Economies against diseconomies of scale: average cost falls to the optimum output, then rises', 'U-shaped average cost curve with the optimum level of output marked'),
    { at: 'Internal vs. external growth', kind: 'svg', svg: growth, cap: 'Internal (organic) growth is slower but safer; external growth is quicker but riskier.' },
    S('b15', 27, 'Reasons for businesses to grow', 'BM toolkit: Ansoff’s matrix. Existing or new products against existing or new markets', 'Ansoff two by two matrix: market penetration, product development, market development, diversification'),
    { at: 'External growth methods', kind: 'svg', svg: methods, cap: 'Sort the methods with two questions: is a new company formed, and do the firms stay independent? Franchising is a licence, so it sits outside the grid.' },
    S('b15', 31, 'External growth methods', 'Mergers form a new firm; acquisitions leave one combined firm', 'Two circles: a merged firm and a combined firm following acquisition'),
    S('b15', 35, 'External growth methods', 'A joint venture: two partners set up a new joint venture company', 'Three interlocking gears: two JV partners and the joint venture company'),
    S('b15', 36, 'External growth methods', 'A strategic alliance: firms cooperate in an area of mutual benefit but stay independent', 'Four overlapping circles with the strategic alliance in the overlap'),
    { at: 'External growth methods', kind: 'svg', svg: franchise, cap: 'The licence goes one way, the royalties come back. Each side gains and each takes a risk.' }
  ];

  /* ---------------- b16 Multinational companies ---------------- */

  // Six reasons, grouped by what the firm is after.
  const reasons = svg(640, 304, 'Six reasons businesses become multinational companies, grouped into selling more, spending less and cutting risk and barriers', (() => {
    const groups = [['Sell more', [['Increased customer base', 'more people to sell to'], ['Brand development and value', 'a global name is worth more']]],
      ['Spend less', [['Cheaper production costs', 'especially inexpensive labour'], ['Economies of scale', 'bigger output, lower cost per unit']]],
      ['Cut barriers and risk', [['Avoid protectionist policies', 'make it locally and dodge trade barriers'], ['Spread risks', 'a problem in one country hurts less']]]];
    let s = '';
    groups.forEach((g, gi) => {
      const y = gi * 92;
      s += T(0, y + 40, g[0], gi === 0 ? 'pf-f' : 'pf-n');
      s += Arr([[196, y + 4], [204, y + 4], [204, y + 76], [196, y + 76]], false);
      g[1].forEach((r, i) => { s += T(226, y + 18 + i * 40, r[0], 'pf-n') + T(226, y + 36 + i * 40, r[1], 'pf-s'); });
    });
    s += T(2, 288, 'Example: Tesla opened its first factory outside the USA in Shanghai in 2018.', 'pf-c');
    return s;
  })());

  // Positive and negative impacts on the host country, paired by theme.
  const impacts = svg(640, 266, 'Positive and negative impacts of an MNC on a host country, paired by theme', (() => {
    const pos = [['Job creation', 'new work for local people'], ['Higher national income', 'more output and more tax'], ['Knowledge and technology transfer', 'skills and methods spread'],
      ['Increased competition', 'pushes local firms to be efficient'], null];
    const neg = [['Job losses', 'local firms may close down'], ['Repatriation of profits', 'profits are sent back home'], ['Vulnerability', 'the economy comes to rely on the MNC'],
      ['Competitive pressures', 'small local firms struggle'], ['Social responsibilities', 'a risk if the MNC falls short']];
    let s = T(0, 12, 'Positive for the host country', 'pf-hd') + T(336, 12, 'Negative for the host country', 'pf-hd') + L(0, 28, 640, 28, 'pf-ink') + L(320, 36, 320, 256, 'pf-rule');
    for (let i = 0; i < 5; i++) {
      const y = 28 + i * 46;
      if (pos[i]) s += T(0, y + 18, pos[i][0], 'pf-n') + T(0, y + 35, pos[i][1], 'pf-s');
      s += T(336, y + 18, neg[i][0], 'pf-n') + T(336, y + 35, neg[i][1], 'pf-s') + L(0, y + 46, 640, y + 46);
    }
    return s;
  })());

  // SWOT 2x2, filled in for Tesla from the class slides.
  const swot = svg(640, 292, 'SWOT matrix: strengths and weaknesses are internal, opportunities and threats are external; filled in for Tesla', (() => {
    const cell = (x, y, name, items) => R(x, y, 262, 100) + T(x + 16, y + 18, name, 'pf-n') + TL(x + 16, y + 42, items, 'pf-s', 'start', 18);
    let s = T(230, 12, 'Positive', 'pf-hd', 'middle') + T(504, 12, 'Negative', 'pf-hd', 'middle');
    s += T(2, 82, 'Internal', 'pf-c') + T(2, 192, 'External', 'pf-c');
    s += cell(100, 32, 'Strengths', ['strong premium EV brand', 'first-mover advantage']) + cell(374, 32, 'Weaknesses', ['profitable only since 2020', 'open patents help rivals', 'premium prices only']);
    s += cell(100, 142, 'Opportunities', ['global demand for EVs', 'government support', 'untapped markets']) + cell(374, 142, 'Threats', ['rivals making EVs', 'raw material shortages', 'too few charging stations']);
    s += T(2, 276, 'Strengths and weaknesses are inside the firm; opportunities and threats are outside it.', 'pf-f');
    return s;
  })());

  // Hofstede (HL): six scales; the two that clashed at DaimlerChrysler are marked.
  const hofstede = svg(640, 308, 'Hofstede’s six cultural dimensions, each a scale from low to high, with the two that clashed at DaimlerChrysler marked', (() => {
    const rows = [['Power distance', ['US: walk into the boss’s office', 'Germany: formal reports first']], ['Collectivism vs individualism'], ['Femininity vs masculinity'],
      ['Uncertainty avoidance', ['Germany: detailed analysis;', 'US: try it, then adapt']], ['Short vs long-term orientation'], ['Restraint vs indulgence']];
    let s = T(0, 12, 'Dimension', 'pf-lab') + T(236, 12, 'Low', 'pf-lab') + T(400, 12, 'High', 'pf-lab', 'end') + T(430, 12, 'Clash at DaimlerChrysler', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 40, hit = !!r[1];
      s += T(0, y + 20, r[0], hit ? 'pf-f' : 'pf-t') + L(236, y + 20, 400, y + 20, 'pf-ink') + L(236, y + 14, 236, y + 26, 'pf-ink') + L(400, y + 14, 400, y + 26, 'pf-ink');
      if (hit) s += TL(430, y + 11, r[1], 'pf-s');
      s += L(0, y + 40, 640, y + 40);
    });
    s += T(2, 290, 'The right-hand column is a reading of the four quotes on class slide 11.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b16 = [
    { at: 'Reasons why businesses become MNCs', kind: 'svg', svg: reasons, cap: 'The six reasons come down to three aims: sell more, spend less, and cut barriers and risk.' },
    { at: 'Positive and negative impacts', kind: 'svg', svg: impacts, cap: 'What a host country gains and loses. Rows are paired by theme to help you remember them; the syllabus lists them separately.' },
    { at: 'BMT: SWOT and STEEPLE analysis', kind: 'svg', svg: swot, cap: 'SWOT sorts points by inside or outside the firm and good or bad. Tesla’s points come from your class slides.' },
    S('b16', 9, 'BMT: SWOT and STEEPLE analysis', 'SWOT and STEEPLE together: sort an MNC’s impacts, then classify each external factor', 'SWOT matrix above the STEEPLE diagram with seven factors around the internal environment'),
    S('b12', 40, 'BMT: SWOT and STEEPLE analysis', 'Using SWOT: pair strengths and weaknesses with opportunities and threats to pick a strategy', 'Two by two grid of offensive, defensive, reorientation and survival strategies'),
    { at: 'BM Toolkit: Hofstede', kind: 'svg', svg: hofstede, cap: 'HL: Hofstede’s six cultural dimensions. Culture clashes like DaimlerChrysler’s show up on these scales.' },
    S('b16', 10, 'BM Toolkit: Hofstede', 'HL: Hofstede’s dimensions as they appear on your class slide', 'Double-headed arrow from low to high listing the six dimensions'),
    S('b16', 11, 'BM Toolkit: Hofstede', 'HL: The four quotes about the DaimlerChrysler culture clash. Which dimensions do they match?', 'Table of four numbered quotes from Automotive News Europe')
  ];
})();
