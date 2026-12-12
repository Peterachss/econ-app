// Revision pack figures for Business unit 4 (marketing), topics b41 to b46. See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('biz', deck, n, at, cap, alt);

  // ---------------------------------------------------------------- b41 Introduction to marketing

  // What marketing does: a vertical rail of four steps, beside needs and wants.
  const whatIs = svg(640, 214, 'Marketing identifies and anticipates what people need and want, satisfies them, and earns a profit', (() => {
    const st = [['Identify', 'what customers need and want today'], ['Anticipate', 'what they will want next'], ['Satisfy', 'through product, price, place, promotion'], ['Earn a profit', 'a firm that loses money cannot last']];
    let s = L(14, 22, 14, 178, 'pf-ink');
    st.forEach((c, i) => {
      const y = 22 + i * 52, f = i === 3;
      s += C(14, y, 12, f ? 'pf-dotf' : 'pf-dot') + T(14, y + 1, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(40, y - 8, c[0], f ? 'pf-f' : 'pf-n') + T(40, y + 10, c[1], 'pf-s');
    });
    s += R(360, 4, 280, 80) + T(376, 24, 'Needs', 'pf-n') + T(376, 46, 'food, shelter, water, warmth', 'pf-s') + T(376, 66, 'must have to survive', 'pf-c');
    s += R(360, 108, 280, 80) + T(376, 128, 'Wants', 'pf-n') + T(376, 150, 'things people would like to have', 'pf-s') + T(376, 170, 'infinite: this is where marketing works', 'pf-c');
    return s;
  })());

  // Market against product orientation: two lanes of steps, then the trade-off in two lines.
  const orient = svg(640, 232, 'Market orientation starts from customers and research; product orientation starts from what the firm can make', (() => {
    const lane = (y, label, steps, focal) => {
      let s = TL(2, y + 22, label, 'pf-c', 'start', 18);
      steps.forEach((p, i) => {
        const x = 156 + i * 126, f = focal && i === 0;
        s += R(x, y, 104, 48, f ? 'pf-foc' : 'pf-box') + T(x + 52, y + 18, p[0], f ? 'pf-f' : 'pf-n', 'middle') + T(x + 52, y + 36, p[1], 'pf-s', 'middle');
        if (i < 3) s += Arr([[x + 104, y + 24], [x + 126, y + 24]]);
      });
      return s;
    };
    let s = lane(8, ['Market', 'oriented'], [['Customers', 'needs, wants'], ['Research', 'what they buy'], ['Make it', 'to match'], ['Lower risk', 'it should sell']], true);
    s += lane(84, ['Product', 'oriented'], [['The product', 'what we make'], ['Perfect it', 'quality first'], ['Launch it', 'and hope'], ['Higher risk', 'may not sell']], true);
    s += L(0, 150, 640, 150);
    s += T(2, 176, 'Market', 'pf-c') + T(72, 176, 'plus: flexible, lower risk.  minus: research is costly; no guarantee.', 'pf-s');
    s += T(2, 204, 'Product', 'pf-c') + T(72, 204, 'plus: quality assured, more control.  minus: needs ignored; high failure rate.', 'pf-s');
    return s;
  })());

  // Market share and market growth side by side: formula, then a worked example.
  const shareGrowth = svg(640, 270, 'Market share is the firm’s sales over industry sales; market growth is the change in market size over the original size', (() => {
    const col = (x0, title, num, den, ex) => {
      let s = T(x0, 12, title, 'pf-hd') + L(x0, 28, x0 + 300, 28, 'pf-ink');
      s += T(x0, 62, 'Formula', 'pf-c');
      s += T(x0 + 150, 48, num[0], 'pf-t', 'middle') + L(x0 + 66, 66, x0 + 234, 66, 'pf-ink') + T(x0 + 150, 84, den[0], 'pf-t', 'middle') + T(x0 + 244, 66, '× 100', 'pf-n');
      s += L(x0, 108, x0 + 300, 108);
      s += T(x0, 128, 'Worked example', 'pf-c');
      s += T(x0 + 70, 152, ex.num, 'pf-t', 'middle') + L(x0 + 30, 170, x0 + 110, 170, 'pf-ink') + T(x0 + 70, 188, ex.den, 'pf-t', 'middle');
      s += T(x0 + 124, 170, '× 100 =', 'pf-n') + T(x0 + 196, 170, ex.ans, 'pf-big');
      s += T(x0, 218, ex.note, 'pf-s');
      return s;
    };
    let s = col(0, 'Market share', ['Firm’s sales revenue'], ['Industry sales revenue'], { num: '$12m', den: '$80m', ans: '15%', note: 'A firm sells $12m in an $80m industry.' });
    s += col(340, 'Market growth rate', ['Current size − original size'], ['Original size'], { num: '175 − 50', den: '50', ans: '250%', note: 'Nursing homes in one city, 2017 to 2022.' });
    s += T(2, 256, 'Share is your slice of the market; growth is how fast the whole market is getting bigger.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b41 = [
    { at: 'What is marketing?', kind: 'svg', svg: whatIs, cap: 'Marketing in four steps. It turns what people want into products they will buy, and it must earn a profit.' },
    { at: 'Advantages and disadvantages of product oriented', kind: 'svg', svg: orient, cap: 'Market oriented firms start from the customer; product oriented firms start from what they can make. Starting from the customer is the lower risk route.' },
    S('b41', 13, 'Market share', 'Market share is a firm’s share of total industry sales. The pie chart shows social networks worldwide in 2022', 'Pie chart of social network market shares with the market share formula'),
    { at: 'Formulas and worked examples', kind: 'svg', svg: shareGrowth, cap: 'Both formulas with a worked example. Market growth uses the change in size, then divides by where you started.' },
    S('b41', 17, 'Formulas and worked examples', 'Practice: market growth for nursing homes in two cities. Work it out, then say which city you would recommend', 'Table of nursing homes in City A and City B in 2017 and 2022'),
    S('b41', 20, 'The importance of market share', 'HL: the market leader has the largest market share. Here it is Facebook, YouTube and WhatsApp', 'Pie chart with the three largest social networks circled'),
    S('b41', 22, 'The importance of market share', 'HL: Porter’s generic strategies, a way to pick the competitive advantage that makes a market leader', 'Porter matrix of cost leadership, differentiation and two focus strategies')
  ];

  // ---------------------------------------------------------------- b42 Marketing planning

  // Consumer profile factors as a ledger, then from whole market to target market.
  const segment = svg(640, 232, 'Demographic, geographic and psychographic factors describe a segment; the firm picks one segment as its target market', (() => {
    let s = T(0, 12, 'Factor', 'pf-lab') + T(150, 12, 'Asks', 'pf-lab') + T(330, 12, 'Examples', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    const rows = [['Demographic', 'Who are they?', 'age, gender, income, language, marital status'], ['Geographic', 'Where do they live?', 'location and climate'], ['Psychographic', 'What are they like?', 'hobbies, values, lifestyle, status, culture']];
    rows.forEach((r, i) => {
      const y = 26 + i * 38;
      s += T(0, y + 20, r[0], 'pf-n') + T(150, y + 20, r[1], 'pf-c') + T(330, y + 20, r[2], 'pf-s') + L(0, y + 38, 640, y + 38);
    });
    s += R(0, 166, 140, 52) + T(70, 184, 'Whole market', 'pf-n', 'middle') + T(70, 203, 'all customers', 'pf-s', 'middle');
    s += R(190, 166, 190, 52) + T(285, 184, 'Market segments', 'pf-n', 'middle') + T(285, 203, 'grouped by profile', 'pf-s', 'middle');
    s += R(430, 166, 210, 52, 'pf-foc') + T(535, 184, 'Target market', 'pf-f', 'middle') + T(535, 203, 'the segment the firm sells to', 'pf-s', 'middle');
    s += Arr([[140, 192], [190, 192]]) + Arr([[380, 192], [430, 192]]);
    return s;
  })());

  // Niche to mass as a spectrum: one segment at the left, many at the right.
  const niche = svg(640, 252, 'Niche marketing targets one segment; mass marketing targets many, with the plus and minus of each', (() => {
    let s = T(0, 10, 'One segment', 'pf-lab') + T(640, 10, 'Many segments', 'pf-lab', 'end');
    s += L(6, 32, 634, 32, 'pf-ink') + C(6, 32, 6, 'pf-dotf') + C(634, 32, 6, 'pf-dotf') + L(320, 54, 320, 244);
    const col = (x, name, eg, plus, minus) => {
      let t = T(x, 66, name, 'pf-hd') + T(x, 88, eg, 'pf-c') + L(x, 104, x + 290, 104);
      t += T(x, 124, 'Plus', 'pf-n') + TL(x + 56, 124, plus, 'pf-s', 'start', 17);
      t += T(x, 190, 'Minus', 'pf-n') + TL(x + 56, 190, minus, 'pf-s', 'start', 17);
      return t;
    };
    s += col(0, 'Niche market', 'luxury yachts, haute couture, disc golf', ['better marketing focus', 'higher prices, less competition', 'specialised in their needs'], ['limited customer base', 'few economies of scale', 'success attracts new rivals']);
    s += col(350, 'Mass market', 'Nike, Microsoft, Coca-Cola', ['economies of scale', 'one campaign for everyone', 'large customer base'], ['heavy competition', 'high barriers to entry', 'lacks focus on individual needs']);
    return s;
  })());

  // Position map for quick service restaurants, with the empty corner marked.
  const posMap = svg(640, 284, 'Position map of quick service restaurants on healthy against unhealthy and low price against high price, with one empty quadrant', (() => {
    let s = T(320, 12, 'Healthy', 'pf-lab', 'middle') + T(320, 270, 'Unhealthy', 'pf-lab', 'middle');
    s += T(104, 140, 'Low price', 'pf-lab', 'end') + T(536, 140, 'High price', 'pf-lab');
    s += L(110, 28, 110, 252) + L(530, 28, 530, 252) + L(110, 28, 530, 28) + L(110, 252, 530, 252);
    s += L(320, 28, 320, 252, 'pf-ink') + L(110, 140, 530, 140, 'pf-ink');
    const pt = (x, y, n) => C(x, y, 5, 'pf-dot') + T(x + 12, y, n, 'pf-s');
    s += pt(350, 66, 'Pret a Manger') + pt(350, 100, 'Starbucks') + pt(150, 82, 'Subway');
    s += pt(150, 172, 'McDonald’s') + pt(150, 202, 'Taco Bell') + pt(150, 232, 'KFC');
    s += R(350, 166, 150, 66, 'pf-foc') + T(425, 190, 'Gap in the market', 'pf-f', 'middle') + T(425, 210, 'unhealthy, high price', 'pf-s', 'middle');
    return s;
  })());

  // Five easily mixed terms: what each asks and means.
  const terms = svg(640, 214, 'Market segment, target market, position map, unique selling point and differentiation, each with the question it answers', (() => {
    const rows = [['Market segment', 'Who are they?', 'a group of customers with similar needs', false],
      ['Target market', 'Which do we pick?', 'the segment the firm chooses to sell to', false],
      ['Position map', 'How do they see us?', 'customer views of brands, plotted side by side', false],
      ['USP', 'Why buy ours?', 'what makes customers pick you over rivals', true],
      ['Differentiation', 'How do we stand out?', 'setting yourself apart, often through the 7 Ps', true]];
    let s = T(0, 12, 'Term', 'pf-lab') + T(150, 12, 'Question', 'pf-lab') + T(330, 12, 'In short', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 26 + i * 37;
      s += T(0, y + 19, r[0], r[3] ? 'pf-f' : 'pf-n') + T(150, y + 19, r[1], 'pf-c') + T(330, y + 19, r[2], 'pf-s') + L(0, y + 37, 640, y + 37);
    });
    return s;
  })());

  window.PACK_FIGS.b42 = [
    S('b42', 5, 'The role of marketing planning', 'The marketing planning process: audit, objectives, strategies, monitor and review, evaluation', 'Five boxes in a cycle: marketing audit, marketing objectives, marketing strategies, monitor and review performance, evaluation'),
    S('b42', 8, 'Segmentation, targeting', 'A market is made of segments. The one a firm chooses to sell to is its target market', 'Whole market circle divided into segments with labels explaining target market'),
    { at: 'Segmentation, targeting', kind: 'svg', svg: segment, cap: 'Three kinds of factor build a consumer profile. The firm then picks one segment to target.' },
    { at: 'Positioning and position maps', kind: 'svg', svg: posMap, cap: 'A position map shows how customers see rival brands. An empty quadrant is a gap: either an opening, or a spot where nobody wants to buy.' },
    S('b42', 16, 'Positioning and position maps', 'Price against quality: cowboy, premium, economy and bargain products', 'Position map of price against quality with four named quadrants'),
    { at: 'Niche market vs. mass market', kind: 'svg', svg: niche, cap: 'Niche to mass is a spectrum. Niche gives focus and higher prices but few customers; mass gives scale but heavy competition.' },
    { at: 'Differentiation', kind: 'svg', svg: terms, cap: 'Five terms that are easy to mix up. Ask the question in the middle column to tell them apart.' },
    S('b42', 31, 'BMT and concepts in BM', 'The Business Management Toolkit tools marketing managers use: BCG matrix, force field, STEEPLE, Ansoff and SWOT', 'Five small diagrams of marketing planning tools')
  ];

  // ---------------------------------------------------------------- b43 Sales forecasting (HL)

  // Seasonal, random and cyclical variations, each with a small sketch of its shape.
  const variations = svg(640, 262, 'Seasonal variations repeat each year, random variations are one-off shocks, cyclical variations follow booms and slumps', (() => {
    const spark = {
      seasonal: 'M0 66 Q12 20 24 66 T48 66 T72 66 T96 66 T120 66 T144 66 T168 66 T190 66',
      random: 'M0 60 L70 60 L84 18 L96 76 L106 60 L190 60',
      cyclical: 'M0 70 C30 10 60 10 95 46 S160 90 190 40'
    };
    const col = (x, name, key, lines, eg, extra) => {
      let s = T(x, 12, name, 'pf-hd');
      s += '<g transform="translate(' + x + ' 26)"><path d="' + spark[key] + '" class="pf-l"/></g>' + L(x, 112, x + 190, 112, 'pf-ink');
      s += TL(x, 134, lines, 'pf-t') + TL(x, 176, ['e.g. ' + eg[0]].concat(eg.slice(1)), 'pf-s');
      return s + (extra || '');
    };
    let s = col(0, 'Seasonal', 'seasonal', ['repeats at the same', 'time every year'], ['sun lotion, textbooks']);
    s += col(225, 'Random', 'random', ['one-off and', 'unpredictable'], ['a product recall,', 'a PR disaster, a war'], C(225 + 84, 26 + 18, 5, 'pf-dotf'));
    s += col(450, 'Cyclical', 'cyclical', ['follows booms and', 'slumps over years'], ['inflation, unemployment']);
    s += L(0, 226, 640, 226) + T(2, 246, 'Time series analysis looks for the underlying trend beneath all three.', 'pf-c');
    return s;
  })());

  // Benefits of forecasting with what each lets the firm do; limitations in a pale box.
  const benefits = svg(640, 312, 'Five benefits of sales forecasting, each with what it lets the firm do, and four limitations', (() => {
    const rows = [['Working capital', 'plan cash for busy and quiet months'], ['Stock control', 'order enough without over-stocking'], ['Productive efficiency', 'plan output, staff and machines ahead'],
      ['External finance', 'show lenders a credible plan'], ['Budgeting', 'set realistic targets and spending limits']];
    let s = T(0, 12, 'Benefit', 'pf-lab') + T(200, 12, 'So the firm can', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 26 + i * 36;
      s += T(0, y + 19, r[0], 'pf-n') + T(200, y + 19, r[1], 'pf-s') + L(0, y + 36, 640, y + 36);
    });
    s += R(0, 224, 640, 80, 'pf-soft') + T(16, 244, 'Limitations: why forecasts go wrong', 'pf-n');
    s += T(16, 270, 'Limited information', 'pf-s') + T(16, 290, 'Inaccurate predictions', 'pf-s');
    s += T(330, 270, 'GIGO: garbage in, garbage out', 'pf-f') + T(330, 290, 'External influences', 'pf-s');
    return s;
  })());

  window.PACK_FIGS.b43 = [
    S('b43', 4, 'Sales forecasting techniques', 'HL: extrapolation. Draw a trend through past sales, then extend it forward', 'Line graph of actual sales, a trend line and a dashed extrapolated trend'),
    S('b43', 6, 'Sales forecasting techniques', 'HL: time series analysis separates seasonal, random and cyclical variations', 'Pictures of snow, a test kit and money for seasonal, random and cyclical variations'),
    { at: 'Sales forecasting techniques', kind: 'svg', svg: variations, cap: 'HL: the three variations in time series analysis. Ask whether it repeats yearly (seasonal), hits once (random) or follows the economy (cyclical).' },
    S('b43', 9, 'BMT: Descriptive statistics', 'HL: Korean Air revenue by source, 2017 to 2021. Use past figures like these to forecast the next period', 'Grouped bar chart of Korean Air revenue from passengers, cargo and other sources'),
    { at: 'Benefits and limitations', kind: 'svg', svg: benefits, cap: 'HL: why firms forecast sales, and why a forecast is only as good as its data.' }
  ];

  // ---------------------------------------------------------------- b44 Market research

  // The four primary methods side by side.
  const primary = svg(640, 262, 'Surveys, interviews, focus groups and observation compared on how they work, plus and minus', (() => {
    let s = grid({ colX: [110, 290, 470], heads: ['How it works', 'Plus', 'Minus'], top: 30, rowH: 50, headY: 12, rows: [
      ['Survey', ['questions to many', 'people, often online'], ['many answers,', 'quickly and cheaply'], ['poor questions give', 'invalid data']],
      ['Interview', ['one-to-one', 'discussion'], ['feelings and beliefs', 'in detail'], ['slow; interviewer bias;', 'hard to analyse']],
      ['Focus group', ['small group talks', 'through a topic'], ['detailed questions;', 'people join in'], ['extroverts dominate;', 'people conform']],
      ['Observation', ['watch what people', 'actually do'], ['real behaviour, not', 'what they say'], ['does not show why', 'they act that way']]] });
    s += T(2, 248, 'All four are primary research: new data, collected first hand for this firm.', 'pf-c');
    return s;
  })());

  // Primary against secondary as a ledger.
  const priSec = svg(640, 236, 'Primary research is new first-hand data; secondary research uses data that already exists', grid({ colX: [112, 390], heads: ['Primary research', 'Secondary research'], top: 30, rowH: 50, headY: 12, rows: [
    ['The data is', ['new, first hand,', 'collected for this firm'], ['already exists,', 'gathered by others']],
    ['Examples', ['surveys, interviews,', 'focus groups, observation'], ['market analyses, journals,', 'government data, media, online']],
    ['Plus', ['relevant, up to date,', 'confidential to the firm'], ['fast and cheap; large', 'samples; wide choice']],
    ['Minus', ['slow and costly; poor', 'questions hurt validity'], ['may be out of date; not', 'tailored; rivals see it too']]] }));

  // Three sampling methods compared.
  const sampling = svg(640, 190, 'Random, quota and convenience sampling compared on who is picked, plus and minus', grid({ colX: [110, 290, 470], heads: ['Who is picked', 'Plus', 'Minus'], top: 30, rowH: 52, headY: 12, rows: [
    ['Random', ['everyone has an equal', 'chance of being picked'], ['easy; limits bias'], ['may pick people outside', 'the target group']],
    ['Quota', ['a set number from', 'each market segment'], ['quick; more reliable', 'than random'], ['may not be fully', 'representative']],
    ['Convenience', ['whoever is easy', 'to reach'], ['fast and available'], ['leaves many people out;', 'skewed findings']]] }));

  // Quota sampling worked example: dots for people, filled dots for those chosen.
  const quota = svg(640, 196, 'Quota sampling example: four people chosen from each of three age segments of different sizes', (() => {
    const segs = [['Aged 18 to 30', 12], ['Aged 31 to 50', 8], ['Aged 51 to 70', 10]];
    let s = T(0, 12, 'Segment', 'pf-lab') + T(150, 12, 'People in it (marked = chosen)', 'pf-lab') + T(640, 12, 'Quota', 'pf-lab', 'end') + L(0, 26, 640, 26, 'pf-ink');
    segs.forEach((g, i) => {
      const y = 26 + i * 40;
      s += T(0, y + 20, g[0], 'pf-n');
      for (let k = 0; k < g[1]; k++) s += k < 4 ? C(160 + k * 24, y + 20, 8, 'pf-dotf') + C(160 + k * 24, y + 20, 3.5, 'pf-ah') : C(160 + k * 24, y + 20, 4.5, 'pf-dot');
      s += T(640, y + 20, '4 of ' + g[1], 'pf-t', 'end') + L(0, y + 40, 640, y + 40);
    });
    s += T(2, 170, 'The sample is 12 people: four from every segment, however big the segment is.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b44 = [
    { at: 'Primary market research', kind: 'svg', svg: primary, cap: 'The four primary methods: how each works, what is good about it and what goes wrong.' },
    S('b44', 12, 'Primary market research', 'A survey: the Jack of All Fades barber shop asks how long people have been customers and how likely they are to recommend it', 'Example customer survey with two questions'),
    { at: 'Secondary market research', kind: 'svg', svg: priSec, cap: 'Primary against secondary research. Primary is tailored but slow; secondary is quick but not made for you.' },
    S('b44', 27, 'Qualitative and quantitative', 'Qualitative research gets opinions in words; quantitative research gets facts and numbers', 'Two boxes describing qualitative and quantitative research'),
    { at: 'Sampling methods', kind: 'svg', svg: sampling, cap: 'The three sampling methods. Quota is a deliberate mix of segments; random gives everyone a chance; convenience just takes who is nearby.' },
    { at: 'Sampling methods', kind: 'svg', svg: quota, cap: 'Quota sampling in practice: the same number is chosen from every segment, whatever its size.' },
    S('b44', 36, 'Business Management Toolkit and Ethics', 'The 5Ds of unethical market research: damage, dishonesty, deception, disclosure, detachment', 'Table of the five Ds with a meaning for each')
  ];

  // ---------------------------------------------------------------- b45 The seven Ps

  // The product life cycle as a ledger, one column per stage; maturity is marked.
  const plc = svg(640, 316, 'Product life cycle stages with sales, profit, cash flow, investment, BCG position and type of buyer', (() => {
    const heads = ['R&D', 'Launch', 'Growth', 'Maturity', 'Decline'], colX = [92, 192, 292, 404, 520];
    const rows = [['Sales', [['none yet'], ['slow rise'], ['rapid rise'], ['peak'], ['falling']]],
      ['Profit', [['none'], ['little, if any'], ['achieved'], ['maximum'], ['disappears']]],
      ['Cash flow', [['very negative'], ['negative'], ['turns positive'], ['positive'], ['positive,', 'falling']]],
      ['Investment', [['research'], ['promotion,', 'capital'], ['promotion,', 'capacity'], ['extension', 'strategies'], ['divestment']]],
      ['BCG matrix', [['none'], ['question mark'], ['star'], ['cash cow'], ['dog']]],
      ['Buyers', [['none'], ['innovators'], ['early adopters'], ['the majority'], ['laggards']]]];
    let s = R(396, 1, 116, 279, 'pf-foc');
    s += heads.map((h, i) => T(colX[i], 16, h, i === 3 ? 'pf-f' : 'pf-hd')).join('') + L(0, 32, 640, 32, 'pf-ink');
    rows.forEach((r, ri) => {
      const y = 32 + ri * 41;
      s += T(2, y + 20, r[0], 'pf-c');
      r[1].forEach((cell, ci) => { s += TL(colX[ci], cell.length > 1 ? y + 12 : y + 20, cell, 'pf-s', 'start', 16); });
      s += L(0, y + 41, 640, y + 41);
    });
    s += T(2, 302, 'Firms try to extend maturity, because that is where profit is highest.', 'pf-c');
    return s;
  })());

  // Pricing methods grouped by what they are trying to do.
  const pricing = svg(640, 332, 'Pricing methods grouped by intent: cut the price on purpose, match rivals, charge more, start from cost, follow demand', (() => {
    const rowsY = [4, 86, 140, 194, 270];
    let s = R(142, 4, 498, 76, 'pf-foc');
    const lab = (y, lines) => TL(2, y, lines, 'pf-c', 'start', 18);
    s += lab(30, ['Cut the price', 'on purpose']);
    [[152, 'Penetration', ['low now, raise later', 'to win market share']], [306, 'Loss leader', ['at or below cost to', 'draw in shoppers']], [470, 'Predatory', ['cut for a while to', 'force rivals out']]].forEach(e => {
      s += T(e[0], 24, e[1], 'pf-f') + TL(e[0], 44, e[2], 'pf-s');
    });
    s += L(0, 84, 640, 84);
    s += lab(112, ['Match', 'the rivals']) + T(152, 106, 'Competitive', 'pf-n') + T(246, 106, 'HL', 'pf-lab') + T(152, 126, 'same as, or just above or below, similar products', 'pf-s') + L(0, 140, 640, 140);
    s += lab(166, ['Charge', 'more']) + T(152, 160, 'Premium', 'pf-n') + T(152, 180, 'well above rivals, because of quality or uniqueness', 'pf-s') + L(0, 194, 640, 194);
    s += lab(222, ['Start from', 'the cost']) + T(152, 214, 'Cost-plus', 'pf-n') + TL(152, 234, ['unit cost + % mark-up', '$1 + 200% = $3'], 'pf-s');
    s += T(340, 214, 'Contribution', 'pf-n') + T(430, 214, 'HL', 'pf-lab') + TL(340, 234, ['variable cost + unit', 'contribution = price'], 'pf-s') + L(0, 266, 640, 266);
    s += lab(298, ['Follow', 'demand']) + T(152, 292, 'Dynamic', 'pf-n') + T(220, 292, 'HL', 'pf-lab') + T(152, 312, 'price rises at peak times and falls off peak, as with Uber', 'pf-s');
    return s;
  })());

  // Promotion methods sorted into above, below and through the line.
  const promo = svg(640, 286, 'Promotion methods sorted into above the line, below the line and through the line', (() => {
    const atl = ['Television', 'Radio', 'Cinema', 'Newspapers', 'Magazines', 'Outdoor (billboards)'];
    const btl = ['Direct marketing', 'Personal selling', 'Sales promotion', 'Point of sale', 'Publicity and PR', 'Trade shows', 'Sponsorship', 'Word of mouth', 'Packaging'];
    let s = T(0, 12, 'Above the line', 'pf-hd') + T(0, 32, 'paid mass media', 'pf-s') + T(230, 12, 'Below the line', 'pf-hd') + T(230, 32, 'no mass media; the firm is in control', 'pf-s');
    s += T(470, 12, 'Through the line', 'pf-f') + T(470, 32, 'both together', 'pf-s') + L(0, 46, 640, 46, 'pf-ink');
    s += atl.map((m, i) => T(0, 66 + i * 22, m)).join('') + btl.map((m, i) => T(230, 66 + i * 22, m)).join('');
    s += T(470, 66, 'Choose the mix by', 'pf-c') + TL(470, 90, ['cost per head', 'fit with the product', 'stage of the life cycle', 'legal limits on the product'], 'pf-s', 'start', 24);
    s += L(210, 58, 210, 252) + L(450, 58, 450, 252);
    s += T(2, 270, 'Every method aims to inform, persuade or remind.', 'pf-c');
    return s;
  })());

  // Who is who in the distribution chain.
  const middlemen = svg(640, 292, 'Wholesaler, distributor, agent and retailer compared on what they do, who they sell to and an example', (() => {
    let s = grid({ colX: [112, 358, 470], heads: ['What it does', 'Sells to', 'Example'], top: 30, rowH: 50, headY: 12, rows: [
      ['Wholesaler', ['buys in bulk and breaks it', 'into smaller lots'], ['retailers'], ['a grocery wholesaler']],
      ['Distributor', ['a specialist handling only', 'a few makers’ products'], ['consumers'], ['Mobis India,', 'for Hyundai parts']],
      ['Agent (broker)', ['negotiates for buyer or', 'seller; paid commission'], ['consumers'], ['travel agent,', 'estate agent']],
      ['Retailer', ['shop or store selling', 'to the final consumer'], ['consumers'], ['Coles, H&M, Harrods']]] });
    s += T(2, 244, 'Zero-level: producer straight to consumer.  One-level: one intermediary.', 'pf-c');
    s += T(2, 270, 'Two-level: wholesaler, then retailer.  Perishables need short channels.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b45 = [
    { at: 'Product', kind: 'svg', svg: plc, cap: 'The product life cycle on one page. Read down a column to see what a stage looks like for sales, profit, cash and buyers.' },
    S('b45', 18, 'Product', 'Profit and cash flow through the life cycle. Cash flow turns positive in growth', 'Product life cycle curves for sales, profit and investment with cash flow circles above each stage'),
    S('b45', 21, 'Product', 'An extension strategy lifts sales above the usual decline. Examples: price cuts, redesign, repackaging, new markets, new promotion', 'Product life cycle with a dashed extension curve and a list of extension strategies'),
    S('b45', 37, 'Price', 'DRASTIC: the seven factors behind a pricing decision', 'Table of the DRASTIC pricing factors'),
    { at: 'Price', kind: 'svg', svg: pricing, cap: 'Penetration, loss leader and predatory pricing all cut the price, for three different reasons. The other methods start from cost, rivals, quality or demand.' },
    S('b45', 39, 'Price', 'Cost-plus pricing worked example: $1 cost with a 200% mark-up gives a $3 price', 'Worked example of cost-plus pricing for a cup of coffee'),
    { at: 'Promotion', kind: 'svg', svg: promo, cap: 'Above, below and through the line. If the firm pays for mass media it is above the line; if not, it is below.' },
    S('b45', 59, 'Promotion', 'AIDA: attention, interest, desire, action', 'Four steps of the AIDA model with an icon for each'),
    { at: 'Place', kind: 'svg', svg: middlemen, cap: 'The four types of intermediary and what each one does.' },
    S('b45', 90, 'Place', 'Zero, one and two-level distribution channels', 'Flow chart of channels from producer to consumer')
  ];

  // ---------------------------------------------------------------- b46 International marketing (HL)

  // Entry methods: internal ones the firm does alone, external ones with another business.
  const entry = svg(640, 276, 'Internal methods of entry: exporting, direct investment, e-commerce. External: joint ventures, alliances, franchising, licensing, mergers and acquisitions', (() => {
    const grp = (y, title, sub, items) => {
      const h = items.length * 30;
      let s = T(0, y + 14, title, 'pf-f') + T(0, y + 34, sub, 'pf-s');
      s += Arr([[158, y + 4], [150, y + 4], [150, y + h - 4], [158, y + h - 4]], false);
      items.forEach((it, i) => { s += T(172, y + 15 + i * 30, it[0], 'pf-n') + T(350, y + 15 + i * 30, it[1], 'pf-s'); });
      return s;
    };
    let s = grp(4, 'Internal', 'on your own', [['Exporting', 'make at home, sell abroad'], ['Direct investment', 'your own operations abroad'], ['E-commerce', 'sell online to overseas buyers']]);
    s += L(0, 106, 640, 106);
    s += grp(120, 'External', 'with other firms', [['Joint ventures', 'two firms share a new business'], ['Strategic alliances', 'cooperate but stay separate'], ['Franchising', 'sell the right to use your model'], ['Licensing', 'let a firm use your brand for a fee'], ['Mergers & acquisitions', 'join with or buy a foreign firm']]);
    return s;
  })());

  // Opportunities on the left, threats on the right.
  const oppThreat = svg(640, 312, 'Seven opportunities and four threats of entering and operating in international markets', (() => {
    const opp = [['Bigger customer base', 'access to customers overseas'], ['Economies of scale', 'lower unit costs at larger scale'], ['Brand recognition', 'one standard strategy worldwide'], ['Spread risks', 'less exposed to one country’s downturn'],
      ['Wider distribution', 'more ways to reach foreign buyers'], ['Longer life cycle', 'sell overseas when home is saturated'], ['More profit', 'the result of all of the above']];
    const thr = [['Social', ['different demographics;', 'pressure groups sway opinion']], ['Economic', ['more competition; exchange', 'and interest rate swings']], ['Political', ['instability makes investing', 'riskier']], ['Legal', ['advertising, copyright and', 'consumer protection laws']]];
    let s = T(0, 12, 'Opportunities', 'pf-hd') + L(0, 28, 300, 28, 'pf-ink') + T(350, 12, 'Threats', 'pf-hd') + L(350, 28, 640, 28, 'pf-ink');
    opp.forEach((o, i) => { const y = 28 + i * 40; s += T(0, y + 13, o[0], 'pf-n') + T(0, y + 30, o[1], 'pf-s') + L(0, y + 40, 300, y + 40); });
    thr.forEach((t, i) => { const y = 28 + i * 70; s += T(350, y + 15, t[0], 'pf-n') + TL(350, y + 35, t[1], 'pf-s') + L(350, y + 70, 640, y + 70); });
    return s;
  })());

  // Standardised against localised, with glocalization in the middle; then what differs between countries.
  const gloc = svg(640, 304, 'Glocalization sits between a standardised approach and a fully localised one; four things differ between countries', (() => {
    let s = T(0, 10, 'Standardised', 'pf-hd') + T(320, 10, 'Glocalization', 'pf-f', 'middle') + T(640, 10, 'Localised', 'pf-hd', 'end');
    s += L(6, 36, 634, 36, 'pf-ink') + C(6, 36, 6, 'pf-dot') + C(320, 36, 7, 'pf-dotf') + C(634, 36, 6, 'pf-dot');
    s += TL(0, 62, ['one product, one message', 'everywhere'], 'pf-t') + TL(0, 104, ['plus: cheaper marketing,', 'stronger global brand'], 'pf-s') + TL(0, 148, ['minus: ignores local', 'tastes and laws'], 'pf-s');
    s += TL(320, 62, ['global brand, local detail', '(as in Lancôme)'], 'pf-t', 'middle') + TL(320, 104, ['the answer when one size', 'does not fit all'], 'pf-c', 'middle');
    s += TL(640, 62, ['adapted for each country'], 'pf-t', 'end') + TL(640, 104, ['plus: fits local culture,', 'language and law'], 'pf-s', 'end') + TL(640, 148, ['minus: costs more,', 'weaker single brand'], 'pf-s', 'end');
    s += L(0, 176, 640, 176);
    s += T(2, 198, 'What differs between countries', 'pf-c');
    const d = [['Cultural exports', 'ideas and values that cross borders'], ['Language', 'a bad translation can hurt a brand'], ['Business etiquette', 'local customs of doing business'], ['Ethics', 'what is acceptable varies by country']];
    d.forEach((it, i) => { const x = (i % 2) * 330, y = 224 + Math.floor(i / 2) * 44; s += T(x, y, it[0], 'pf-n') + T(x, y + 18, it[1], 'pf-s'); });
    return s;
  })());

  // Hofstede: six spectrums with the meaning at each end.
  const hofstede = svg(640, 266, 'Hofstede’s six cultural dimensions, each a spectrum with a meaning at each end', (() => {
    const dims = [['Power distance', 'Low', 'equality expected', 'High', 'hierarchy accepted'], ['Uncertainty avoidance', 'Low', 'comfortable with risk', 'High', 'wants clear rules'],
      ['Collectivism vs individualism', 'Collectivism', 'group comes first', 'Individualism', 'person comes first'], ['Femininity vs masculinity', 'Femininity', 'care, quality of life', 'Masculinity', 'competition, success'],
      ['Short-term vs long-term', 'Short-term', 'quick results', 'Long-term', 'future-focused'], ['Restraint vs indulgence', 'Restraint', 'strict social norms', 'Indulgence', 'enjoying life freely']];
    let s = '';
    dims.forEach((d, i) => {
      const x0 = (i % 2) * 340, y = 6 + Math.floor(i / 2) * 88;
      s += T(x0, y + 8, d[0], 'pf-n') + L(x0 + 5, y + 28, x0 + 295, y + 28, 'pf-ink') + C(x0 + 5, y + 28, 5, 'pf-dot') + C(x0 + 295, y + 28, 5, 'pf-dot');
      s += T(x0, y + 46, d[1], 'pf-lab') + T(x0, y + 62, d[2], 'pf-s') + T(x0 + 300, y + 46, d[3], 'pf-lab', 'end') + T(x0 + 300, y + 62, d[4], 'pf-s', 'end');
    });
    return s;
  })());

  window.PACK_FIGS.b46 = [
    S('b46', 4, 'Internal and external methods of entry', 'Internal and external methods of entry, from small to large commitment', 'Two curved arrows from Australia towards a globe listing internal and external entry methods'),
    { at: 'Internal and external methods of entry', kind: 'svg', svg: entry, cap: 'HL: the eight ways in. Internal means the firm does it itself; external means it works with another business.' },
    { at: 'Threats of entering', kind: 'svg', svg: oppThreat, cap: 'HL: opportunities and threats of entering international markets, side by side.' },
    { at: 'Glocalization', kind: 'svg', svg: gloc, cap: 'HL: standardised against localised marketing, and where glocalization fits. Below, the four cultural differences to check in each market.' },
    S('b46', 11, 'Understanding the local context', 'HL: four cultural differences to check: cultural exports, language, business etiquette and ethics', 'Four columns: cultural exports, language, business etiquette, ethics'),
    S('b46', 13, 'Understanding the local context', 'HL: a language failure in advertising. Check translations before you launch', 'Milk advertisement with a translation error'),
    { at: 'BMT: Hofstede', kind: 'svg', svg: hofstede, cap: 'HL: Hofstede’s six dimensions. A culture sits somewhere along each line, so check where before choosing the marketing mix.' }
  ];
})();
