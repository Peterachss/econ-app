// Revision pack figures for Business unit 5 (operations management). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('biz', deck, n, at, cap, alt);

  // ---------- b51 Introduction to operations management ----------
  // Five Ms in, value added, goods and services out.
  const fiveMs = svg(640, 214, 'The Five Ms are the inputs; production adds value and turns them into goods and services', (() => {
    let s = R(0, 0, 190, 152) + T(16, 22, 'Inputs: the Five Ms', 'pf-n');
    ['Materials', 'Manpower', 'Money', 'Machines', 'Management'].forEach((m, i) => { s += T(16, 50 + i * 20, m, 'pf-t'); });
    s += Arr([[190, 76], [250, 76]]) + Arr([[400, 76], [460, 76]]);
    s += R(250, 38, 150, 76, 'pf-foc') + T(325, 66, 'Production', 'pf-f', 'middle') + T(325, 88, 'value is added', 'pf-s', 'middle');
    s += R(460, 38, 180, 76) + T(550, 66, 'Outputs', 'pf-n', 'middle') + T(550, 88, 'goods and services', 'pf-s', 'middle');
    s += L(0, 176, 640, 176) + T(2, 198, 'Profit is earned when the value of the output is greater than the cost of production.', 'pf-c');
    return s;
  })());

  // The four sectors as a chain of production, with one worked-through example.
  const sectors = svg(640, 196, 'The four sectors of the economy as a chain of production, with bread as the example', (() => {
    const st = [['Primary', ['extracts or grows', 'natural resources'], 'wheat farm'], ['Secondary', ['makes or builds', 'products'], 'flour mill, bakery'],
      ['Tertiary', ['provides services', 'to the public'], 'supermarket'], ['Quaternary', ['knowledge work that', 'generates information'], 'food research lab']];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160;
      s += C(x, 22, 13, 'pf-dot') + T(x, 23, String(i + 1), 'pf-n', 'middle');
      s += T(x, 58, c[0], 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(0, 120, 640, 120);
    st.forEach((c, i) => { s += T(80 + i * 160, 146, c[2], 'pf-c', 'middle'); });
    s += T(2, 182, 'Operations management works across all four: it turns inputs into output cost-effectively.', 'pf-c');
    return s;
  })());

  // How the production method touches three other departments.
  const impl = svg(640, 232, 'How labour-intensive and capital-intensive production affect marketing, HR and finance', grid({ colX: [108, 290, 472], heads: ['Labour-intensive', 'Capital-intensive', 'Either way'], top: 32, rowH: 56, headY: 14, rows: [
    ['Marketing', ['exclusive products;', 'a high price is possible'], ['standardised, so a', 'lower mass-market price'], ['method shapes', 'quality and image']],
    ['HRM', ['specialists may need', 'attractive pay packages'], ['fewer, often unskilled', 'workers; easy to hire'], ['training needs;', 'crisis plans']],
    ['Finance', ['pay is a larger share', 'of total costs'], ['heavy spend on machines;', 'appraise the investment'], ['contingency funds', 'for breakdowns']]] }));

  window.PACK_FIGS.b51 = [
    { at: 'Role of operations management', kind: 'svg', svg: fiveMs, cap: 'Remember the Five Ms as the inputs. Production is where value is added, and that added value is where profit comes from.' },
    S('b51', 5, 'Role of operations management', 'The class flow diagram: inputs, production, outputs', 'Slide with a flow diagram from inputs through production to outputs'),
    { at: 'Finance implications', kind: 'svg', svg: impl, cap: 'The production method is never only an operations decision: it changes what marketing can charge, who HR hires and what finance must fund.' },
    { at: 'Sectors of the economy', kind: 'svg', svg: sectors, cap: 'Follow one product along the chain of production. Each sector adds value to what the one before it produced.' },
    S('b51', 9, 'Sectors of the economy', 'The four sectors of an economy', 'Slide showing primary, secondary, tertiary and quaternary sectors around a central box'),
  ];

  // ---------- b52 Operations methods ----------
  // From one-off to continuous: the four methods on one axis, with mass customisation spanning the last three.
  const spectrum = svg(640, 238, 'Job, batch, mass and flow production from one-off items to continuous output, with mass customisation spanning the larger-volume methods', (() => {
    const m = [['Job', ['one item, made', 'to order'], 'wedding dress'], ['Batch', ['finish one run,', 'then start the next'], 'bakery, shoe sizes'],
      ['Mass', ['large amounts of a', 'standard product'], 'phones, LEGO'], ['Flow', ['continuous and', 'automated'], 'Jaffa Cakes']];
    let s = T(0, 10, 'One-off, flexible', 'pf-lab') + T(640, 10, 'Huge volumes, standardised', 'pf-lab', 'end') + Arr([[0, 26], [640, 26]]);
    m.forEach((c, i) => {
      const x = i * 164;
      s += R(x, 44, 148, 36) + T(x + 74, 62, c[0], 'pf-n', 'middle') + TL(x + 2, 102, c[1], 'pf-s') + T(x + 2, 148, c[2], 'pf-c');
    });
    s += R(164, 168, 476, 52, 'pf-foc') + T(180, 186, 'Mass customisation', 'pf-f') + T(180, 206, 'large volumes by batch or flow, tailored to each customer', 'pf-s');
    return s;
  })());

  // Which method fits: market size against how customised the product is.
  const matrix = svg(640, 250, 'Choosing a method by market size and how customised the product is', (() => {
    const cell = (x, y, name, l1, l2, foc) => R(x, y, 254, 88, foc ? 'pf-foc' : 'pf-box') + T(x + 16, y + 24, name, foc ? 'pf-f' : 'pf-n') + T(x + 16, y + 48, l1, 'pf-s') + T(x + 16, y + 68, l2, 'pf-c');
    let s = T(251, 10, 'Small market', 'pf-lab', 'middle') + T(515, 10, 'Large market', 'pf-lab', 'middle');
    s += T(2, 76, 'Customised', 'pf-c') + T(2, 170, 'Standard', 'pf-c');
    s += cell(124, 26, 'Job production', 'labour-intensive; one-offs', 'tailor-made suits') + cell(386, 26, 'Mass customisation', 'batch or flow, tailored', 'Nike By You', true);
    s += cell(124, 122, 'Batch production', 'runs of identical products', 'bakeries, shoe sizes') + cell(386, 122, 'Mass or flow production', 'capital-intensive, automated', 'phones, Jaffa Cakes');
    s += T(2, 238, 'Also weigh the cost of labour against capital, and what the firm is aiming for.', 'pf-c');
    return s;
  })());

  // Pros and cons in one ledger.
  const prosCons = svg(640, 196, 'Main advantages and disadvantages of job, batch and mass or flow production', grid({ colX: [140, 392], heads: ['Main plus points', 'Main minus points'], top: 32, rowH: 54, headY: 14, rows: [
    ['Job', ['unique product, flexible design;', 'highly motivated workers'], ['labour-intensive and slow;', 'few economies of scale']],
    ['Batch', ['economies of scale; a wider', 'range for customers'], ['hard to switch between batches;', 'high storage costs']],
    ['Mass and flow', ['large output; low labour cost;', 'standard quality'], ['boring work; a breakdown halts', 'everything; very costly set-up']]] }));

  window.PACK_FIGS.b52 = [
    S('b52', 5, 'Job production', 'Job production: one tailor-made item at a time', 'Slide with photos of one-off items such as a wedding dress and a glass pyramid'),
    { at: 'Mass and flow production', kind: 'svg', svg: prosCons, cap: 'One line per method. Job production trades cost for uniqueness; mass and flow trade flexibility for low unit cost.' },
    S('b52', 14, 'Mass and flow production', 'Mass production: huge volumes of a standard product', 'Slide with photos of LEGO bricks and ball bearings'),
    { at: 'Mass customization', kind: 'svg', svg: spectrum, cap: 'The methods run from one tailor-made item to endless identical ones. Mass customisation sits on top: large volumes, each tailored.' },
    { at: 'Selecting an appropriate', kind: 'svg', svg: matrix, cap: 'Small, customised markets suit labour-intensive job production. Large, standard markets suit capital-intensive mass or flow production.' },
  ];

  // ---------- b53 Lean production and quality management (HL) ----------
  // OTHER: five kinds of muda.
  const other = svg(640, 250, 'OTHER: over-processing, time, human effort, energy and resources and materials, the five kinds of muda', (() => {
    const rows = [['O', 'Over-processing', 'more features than the customer needs'], ['T', 'Time', 'delays in making, delivering and moving about'],
      ['H', 'Human effort', 'faulty work that has to be redone'], ['E', 'Energy', 'lights and air conditioning left on when not needed'],
      ['R', 'Resources and materials', 'overproduction or underproduction']];
    let s = T(0, 12, 'OTHER: examples of muda, the Japanese word for waste', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 36;
      s += T(2, y + 19, r[0], 'pf-hd') + T(34, y + 19, r[1], 'pf-n') + T(246, y + 19, r[2], 'pf-t') + L(0, y + 36, 640, y + 36);
    });
    s += T(2, 232, 'Lean production removes muda, so costs fall and quality rises.', 'pf-f');
    return s;
  })());

  // QC checks once at the end; QA builds checks into every stage.
  const qcqa = svg(640, 222, 'Quality control inspects finished work; quality assurance checks every stage so work is right first time', (() => {
    const st = ['Materials', 'Making', 'Assembly', 'Finished goods'];
    let s = '';
    st.forEach((n, i) => {
      const x = 140 + i * 128;
      s += R(x, 4, 112, 34) + T(x + 56, 21, n, 'pf-s', 'middle');
      if (i < 3) s += Arr([[x + 112, 21], [x + 128, 21]]);
    });
    const cx = i => 140 + i * 128 + 56;
    s += L(0, 56, 640, 56);
    s += T(2, 74, 'Quality control', 'pf-n') + T(2, 94, 'reactive', 'pf-s');
    s += C(cx(3), 80, 8, 'pf-dot');
    s += TL(140, 108, ['Inspects and samples finished work, so faults are caught late;', 'mistakes are costly to fix and the cause remains.'], 'pf-s');
    s += L(0, 138, 640, 138);
    s += T(2, 156, 'Quality assurance', 'pf-n') + T(2, 176, 'proactive', 'pf-f');
    s += [0, 1, 2, 3].map(i => C(cx(i), 162, 8, 'pf-dot')).join('');
    s += TL(140, 192, ['Quality is built in at every stage by every employee:', 'right first time, less rework, more ownership.'], 'pf-s');
    return s;
  })());

  // Four improvement methods side by side.
  const methods = svg(640, 250, 'Kaizen, quality circles, benchmarking and total quality management compared', grid({ colX: [150, 400], heads: ['What it is', 'Remember'], top: 32, rowH: 54, headY: 14, rows: [
    ['Kaizen', ['small, continuous improvements', 'suggested by groups of staff'], ['change is easy to accept;', 'anyone can contribute']],
    ['Quality circle', ['small groups meet regularly', 'on quality problems'], ['they also carry out the fix,', 'unlike kaizen groups']],
    ['Benchmarking', ['compare with peers or market', 'leaders, over time or between firms'], ['copying gives no USP;', 'good data takes time']],
    ['TQM', ['a quality culture across the whole', 'firm, from the customer’s side'], ['needs everyone’s commitment;', 'results can take years']]] }));

  window.PACK_FIGS.b53 = [
    { at: 'Lean production features', kind: 'svg', svg: other, cap: 'OTHER is the memory hook for the five kinds of waste. Muda is anything that costs money but adds no value for the customer.' },
    S('b53', 9, 'Lean production features', 'The five principles of lean production', 'Slide listing five principles of lean production: waste minimisation, right first time, flexibility, continuous improvement and supply chain management'),
    S('b53', 16, 'Cradle to cradle', 'Cradle to cradle design runs on a biological and a technical cycle', 'Slide with a cycle diagram of cradle to cradle design and manufacturing'),
    { at: 'Quality, quality management', kind: 'svg', svg: qcqa, cap: 'QC inspects after the work is done. QA moves the checking into every stage, so problems are stopped at the source.' },
    { at: 'Methods of managing quality', kind: 'svg', svg: methods, cap: 'The easy ones to mix up are kaizen and quality circles: only quality circle members also carry out the solution.' },
    S('b53', 36, 'National and international', 'Examples of national and international quality standards', 'Slide with a table of quality marks and standards bodies'),
  ];

  // ---------- b54 Location ----------
  // Two ledgers: factors you can put numbers on, and factors you judge.
  const factors = svg(640, 338, 'Quantitative and qualitative location factors', (() => {
    const quant = [['Land', 'availability, suitability and cost'], ['Labour', 'availability, skill and cost'], ['Proximity to the market', 'bulk-increasing and retail firms'],
      ['Proximity to raw materials', 'bulk-reducing firms'], ['Government incentives', 'and limits, such as enterprise zones'], ['Feasibility of e-commerce', 'is the product suited to online selling?']];
    const qual = [['Local knowledge', 'familiar areas lower the risk'], ['Management preferences', 'instinct, community, personal reasons'], ['Infrastructure', 'communications, transport, utilities'],
      ['Political stability', 'law and order, no corruption, stable rates'], ['Government regulations', 'rules and red tape differ by country'], ['Ethical issues', 'noise, jobs lost, reputation'],
      ['Comparison shopping', 'near similar firms: Savile Row, Akihabara']];
    const col = (x, title, sub, rows, focal) => {
      let s = T(x, 12, title, 'pf-hd') + T(x + 302, 12, sub, 'pf-lab', 'end') + L(x, 30, x + 304, 30, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 30 + i * 40;
        s += T(x, y + 15, r[0], i === focal ? 'pf-f' : 'pf-n') + T(x, y + 31, r[1], 'pf-s') + L(x, y + 40, x + 304, y + 40);
      });
      return s;
    };
    let s = col(0, 'Quantitative', 'can be measured', quant, -1) + col(336, 'Qualitative', 'must be judged', qual, 2);
    s += T(2, 326, 'Infrastructure is perhaps the most common qualitative factor in location decisions.', 'pf-c');
    return s;
  })());

  // Bulk-reducing near the inputs, bulk-increasing near customers.
  const bulk = svg(640, 190, 'Bulk-reducing industries locate near raw materials; bulk-increasing industries and retail locate near the market', (() => {
    let s = T(0, 10, 'Near the raw materials', 'pf-lab') + T(640, 10, 'Near the market', 'pf-lab', 'end') + Arr([[0, 26], [640, 26]]);
    s += T(0, 54, 'Bulk-reducing industries', 'pf-n') + TL(0, 76, ['the product is lighter and cheaper to move', 'than the raw materials it is made from'], 'pf-s') + T(2, 124, 'British Sugar: factory beside the beet farms', 'pf-c');
    s += T(360, 54, 'Bulk-increasing, retail, services', 'pf-n') + TL(360, 76, ['the product costs more to move than the', 'inputs; customers also want convenience'], 'pf-s') + T(362, 124, 'convenience stores in busy areas', 'pf-c');
    s += L(0, 146, 640, 146) + T(0, 170, 'Ask: what is more costly to transport, the inputs or the product?', 'pf-f');
    return s;
  })());

  // The Australian bank example: out to Perth and Bengaluru, and back to Sydney.
  const reorg = svg(640, 244, 'Outsourcing to Perth and offshoring to Bengaluru, then insourcing and reshoring back to Sydney headquarters', (() => {
    let s = T(75, 42, 'same country', 'pf-lab', 'middle') + T(565, 42, 'abroad', 'pf-lab', 'middle');
    s += R(0, 56, 150, 72) + T(75, 82, 'Perth', 'pf-n', 'middle') + T(75, 104, 'phone service', 'pf-s', 'middle');
    s += R(245, 56, 150, 72, 'pf-foc') + T(320, 82, 'Sydney HQ', 'pf-f', 'middle') + T(320, 104, 'the bank', 'pf-s', 'middle');
    s += R(490, 56, 150, 72) + T(565, 82, 'Bengaluru', 'pf-n', 'middle') + T(565, 104, 'online banking IT', 'pf-s', 'middle');
    s += Arr([[245, 80], [150, 80]]) + T(197, 68, 'Outsource', 'pf-n', 'middle') + Arr([[150, 106], [245, 106]]) + T(197, 120, 'Insource', 'pf-n', 'middle');
    s += Arr([[395, 80], [490, 80]]) + T(442, 68, 'Offshore', 'pf-n', 'middle') + Arr([[490, 106], [395, 106]]) + T(442, 120, 'Reshore', 'pf-n', 'middle');
    s += L(0, 152, 640, 152);
    const d = [['Outsource', 'give a task to an outside firm in the same country'], ['Offshore', 'move a task to a firm in another country'],
      ['Insource', 'bring an outsourced task back in-house'], ['Reshore', 'bring a task back to the home country']];
    d.forEach((r, i) => { const x = (i % 2) * 330, y = 176 + Math.floor(i / 2) * 44; s += T(x, y, r[0], 'pf-n') + T(x, y + 18, r[1], 'pf-s'); });
    return s;
  })());

  window.PACK_FIGS.b54 = [
    { at: 'Quantitative factors', kind: 'svg', svg: bulk, cap: 'Bulk-reducing firms sit near their raw materials; bulk-increasing firms and shops sit near customers. Always ask which is costlier to move.' },
    { at: 'Qualitative factors', kind: 'svg', svg: factors, cap: 'Six factors you can price, seven you have to judge. In an answer, link the factor to the business in the case.' },
    { at: 'Reorganizing production', kind: 'svg', svg: reorg, cap: 'Follow the arrows: out to a firm in the same country (outsource) or abroad (offshore), then back in-house (insource) or back home (reshore).' },
    S('b54', 22, 'Reorganizing production', 'Definitions of outsourcing, offshoring, insourcing and reshoring on a map', 'Slide with a map and boxes defining outsourcing, offshoring, insourcing and reshoring'),
    S('b54', 23, 'Reorganizing production', 'The bank example from the class slides, drawn on the map', 'Slide with a map of Australia and India showing the bank outsourcing, offshoring, insourcing and reshoring'),
  ];

  // ---------- b55 Break-even analysis ----------
  // The break-even chart for Bea's Candles, drawn to scale.
  const chart = svg(640, 322, 'Break-even chart for Bea’s Candles: fixed costs, total costs and total revenue lines, break-even at 100 candles and a margin of safety of 150', (() => {
    const X = q => 80 + q * 1.6, Y = d => 256 - d * 0.5;
    let s = T(0, 8, 'Costs and revenue ($)', 'pf-lab');
    s += L(80, 20, 80, 256, 'pf-ink') + L(80, 256, 600, 256, 'pf-ink');
    [0, 100, 200, 300, 400].forEach(d => { s += T(72, Y(d), String(d), 'pf-lab', 'end'); if (d) s += L(80, Y(d), 560, Y(d)); });
    s += T(72, Y(150), '150', 'pf-lab', 'end');
    [0, 100, 200, 250, 300].forEach(q => { s += T(X(q), 270, String(q), 'pf-lab', 'middle'); });
    s += L(X(0), Y(100), X(300), Y(100), 'pf-ink') + L(X(0), Y(100), X(300), Y(250), 'pf-ink') + L(X(0), Y(0), X(300), Y(450), 'pf-l');
    s += T(566, Y(450), 'TR', 'pf-n') + T(566, Y(250), 'TC', 'pf-n') + T(566, Y(100), 'FC', 'pf-n');
    s += L(X(100), Y(150), X(100), 256) + L(80, Y(150), X(100), Y(150));
    s += C(X(100), Y(150), 5, 'pf-dotf') + T(X(100) - 10, Y(150) - 16, 'Break-even point', 'pf-f', 'end');
    s += T(98, 224, 'Loss', 'pf-s') + T(X(225), Y(212.5) - 33, 'Profit', 'pf-s', 'middle');
    s += L(X(100), 290, X(250), 290, 'pf-ink') + L(X(100), 284, X(100), 296, 'pf-ink') + L(X(250), 284, X(250), 296, 'pf-ink');
    s += T((X(100) + X(250)) / 2, 308, 'Margin of safety: 250 − 100 = 150 candles', 'pf-f', 'middle') + T(80, 308, 'Output (candles)', 'pf-lab');
    return s;
  })());

  // Bea's Candles worked through the four core formulas.
  const worked = svg(640, 268, 'Break-even worked example for Bea’s Candles: unit contribution, break-even quantity, margin of safety and profit', (() => {
    const rows = [['Unit contribution', 'price − variable cost', '$1.50 − $0.50', '$1', false], ['Break-even quantity', 'fixed costs ÷ unit contribution', '$100 ÷ $1', '100 candles', true],
      ['Margin of safety', 'demand − break-even quantity', '250 − 100', '150 candles', true], ['Profit at 250 candles', 'total revenue − total cost', '$375 − $225', '$150', false]];
    let s = T(2, 12, 'Given: fixed costs $100; variable cost $0.50 a candle; price $1.50; demand 250.', 'pf-c');
    s += T(2, 46, 'Measure', 'pf-lab') + T(168, 46, 'Formula', 'pf-lab') + T(400, 46, 'Bea’s numbers', 'pf-lab') + T(638, 46, 'Answer', 'pf-lab', 'end') + L(0, 58, 640, 58, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 58 + i * 46;
      s += T(2, y + 23, r[0], 'pf-n') + T(168, y + 23, r[1], 'pf-t') + T(400, y + 23, r[2], 'pf-t') + T(638, y + 23, r[3], r[4] ? 'pf-f' : 'pf-n', 'end') + L(0, y + 46, 640, y + 46);
    });
    s += T(2, 260, 'Check: total revenue 1.50 × 250 = $375; total cost 100 + 0.50 × 250 = $225.', 'pf-c');
    return s;
  })());

  // One target-profit formula, three different unknowns.
  const target = svg(640, 304, 'Target profit quantity formula used to find the quantity, the profit or the price', (() => {
    let s = T(2, 40, 'Formula', 'pf-c') + T(96, 40, 'Target quantity =', 'pf-f');
    s += T(380, 22, 'Fixed costs + target profit', 'pf-t', 'middle') + L(262, 42, 498, 42, 'pf-ink') + T(380, 62, 'Price − variable cost', 'pf-t', 'middle');
    s += L(0, 88, 640, 88, 'pf-ink');
    const rows = [['Find the quantity', 'target profit $350', '(100 + 350) ÷ (1.50 − 0.50) = 450 ÷ 1', '450 candles'],
      ['Find the profit', 'sells 300 candles', '300 = (100 + profit) ÷ 1, so profit = 200', '$200'],
      ['Find the price', 'profit $400, sells 250', '250 = 500 ÷ (price − 0.50), so price − 0.50 = 2', '$2.50']];
    rows.forEach((r, i) => {
      const y = 88 + i * 62;
      s += T(2, y + 22, r[0], 'pf-n') + T(2, y + 42, r[1], 'pf-s') + T(196, y + 31, r[2], 'pf-t') + T(638, y + 31, r[3], 'pf-n', 'end') + L(0, y + 62, 640, y + 62);
    });
    s += T(2, 294, 'Fixed costs $100 and variable cost $0.50 throughout; the price is $1.50 unless it is the unknown.', 'pf-c');
    return s;
  })());

  // What moves the break-even quantity: each row changes one thing.
  const changes = svg(640, 258, 'How changes in price, variable cost and fixed costs move break-even quantity and margin of safety', (() => {
    const heads = [['Unit', 'contribution'], ['Break-even', 'quantity'], ['Margin of', 'safety']];
    const xs = [212, 372, 512];
    let s = '';
    heads.forEach((h, i) => { s += TL(xs[i], 12, h, i === 1 ? 'pf-f' : 'pf-n'); });
    s += L(0, 44, 640, 44, 'pf-ink');
    const rows = [['Start: price $1.50', ['$1', 'base'], ['100', 'base'], ['150', 'base']], ['Price rises to $1.75', ['$1.25', 'up'], ['80', 'down'], ['170', 'up']],
      ['Variable cost rises to $0.70', ['$0.80', 'down'], ['125', 'up'], ['125', 'down']], ['Fixed costs rise to $150', ['$1', 'no change'], ['150', 'up'], ['100', 'down']]];
    rows.forEach((r, i) => {
      const y = 44 + i * 46;
      s += T(2, y + 23, r[0], 'pf-c');
      for (let k = 0; k < 3; k++) s += T(xs[k], y + 15, r[k + 1][0], 'pf-n') + T(xs[k], y + 33, r[k + 1][1], 'pf-s');
      s += L(0, y + 46, 640, y + 46);
    });
    s += T(2, 246, 'Demand stays at 250 candles; fixed costs stay at $100 unless stated.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b55 = [
    { at: 'Break-even analysis and', kind: 'svg', svg: chart, cap: 'Where TR crosses TC is break-even. Sales to the right of it make a profit, sales to the left make a loss; the gap up to demand is the margin of safety.' },
    S('b55', 22, 'Margin of safety', 'Margin of safety: how far demand sits above break-even', 'Slide showing break-even quantity and level of demand balanced on a scale'),
    { at: 'Forecasting target', kind: 'svg', svg: target, cap: 'One formula, three questions. Write it down first, put in what you know, then solve for the one missing number.' },
    { at: 'Effects of changes', kind: 'svg', svg: changes, cap: 'Raise the price and break-even falls; raise either cost and break-even rises. Cutting unit contribution always pushes break-even up.' },
    S('b55', 30, 'Effects of changes', 'Causes of changes in break-even', 'Slide with five causes of changes in break-even: short and long-term profits, demand, risk, innovation and luck'),
    { at: 'Formulas and worked', kind: 'svg', svg: worked, cap: 'Use unit contribution first: break-even quantity is always fixed costs divided by it. Margin of safety then compares demand with that quantity.' },
    S('b55', 5, 'Formulas and worked', 'The break-even formulae from the class slides', 'Slide with a table of the break-even formulae'),
  ];

  // ---------- b56 Production planning (HL) ----------
  // Stock control chart, to scale, with the numbers that set each line.
  const stock = svg(640, 306, 'Stock control chart: stock falls to the re-order level, an order is placed, and after the lead time a delivery restores stock to the maximum', (() => {
    const X = d => 120 + d * 11.5, Y = u => 230 - u * 0.4;
    let s = T(0, 8, 'Stock level (units); usage 20 a day', 'pf-lab');
    s += L(120, 20, 120, 230, 'pf-ink') + L(120, 230, 600, 230, 'pf-ink');
    [[500, 'Max stock 500'], [200, 'Re-order 200'], [100, 'Buffer 100']].forEach(r => { s += L(120, Y(r[0]), 580, Y(r[0])) + T(112, Y(r[0]), r[1], 'pf-lab', 'end'); });
    s += L(X(0), Y(500), X(20), Y(100), 'pf-l') + L(X(20), Y(100), X(20), Y(500), 'pf-l') + L(X(20), Y(500), X(40), Y(100), 'pf-l');
    s += C(X(15), Y(200), 5, 'pf-dotf') + T(X(15) - 10, Y(200) + 18, 'Order placed', 'pf-s', 'end');
    s += TL(X(20) + 8, 135, ['Delivery: the re-order', 'quantity (400) arrives'], 'pf-s');
    s += T(X(17.5), 203, 'Lead time 5 days', 'pf-f', 'middle') + L(X(15), 217, X(20), 217, 'pf-ink') + L(X(15), 211, X(15), 223, 'pf-ink') + L(X(20), 211, X(20), 223, 'pf-ink');
    [0, 10, 20, 30, 40].forEach(d => { s += T(X(d), 244, String(d), 'pf-lab', 'middle'); });
    s += T(640, 244, 'Days', 'pf-lab', 'end') + L(0, 258, 640, 258);
    s += T(2, 274, 'Re-order level', 'pf-n') + T(130, 274, '= buffer + (usage \u00d7 lead time) = 100 + (20 \u00d7 5) = 200', 'pf-t');
    s += T(2, 296, 'Maximum stock', 'pf-n') + T(130, 296, '= buffer + re-order quantity = 100 + 400 = 500', 'pf-t');
    return s;
  })());

  // JIT and JIC side by side.
  const jit = svg(640, 262, 'Just-in-time and just-in-case stock control compared', grid({ colX: [112, 376], heads: ['Just-in-time (JIT)', 'Just-in-case (JIC)'], top: 32, rowH: 46, headY: 14, rows: [
    ['Stock held', ['the absolute minimum,', 'delivered as it is needed'], ['large amounts kept', 'in case demand changes']],
    ['Cost', ['low holding costs; cash', 'is not tied up in stock'], ['storage, theft and damage;', 'cash tied up in stock']],
    ['Strength', ['less waste; closer', 'ties with suppliers'], ['meets sudden demand;', 'economies of scale']],
    ['Weakness', ['relies on suppliers;', 'little room for error'], ['perishable stock is wasted;', 'strains cash flow']],
    ['Linked to', ['lean production; Toyota', 'developed it'], ['the traditional method,', 'a buffer stock']]] }));

  // Three ratio formulas, each with its own numbers.
  const ratios = svg(640, 232, 'Capacity utilisation rate, defect rate and labour productivity with worked examples', (() => {
    const rows = [['Capacity utilisation rate', 'actual output \u00f7 productive capacity \u00d7 100', '4,500 \u00f7 6,000 \u00d7 100', '75%', true],
      ['Defect rate', 'defective output \u00f7 total output \u00d7 100', '30 \u00f7 1,500 \u00d7 100', '2%', false],
      ['Labour productivity', 'total output \u00f7 number of workers', '12,000 \u00f7 40', '300 a worker', false]];
    let s = T(2, 12, 'Measure', 'pf-lab') + T(344, 12, 'Worked example', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 56;
      s += T(2, y + 19, r[0], 'pf-n') + T(2, y + 38, r[1], 'pf-s') + T(344, y + 28, r[2], 'pf-t') + T(638, y + 28, r[3], r[4] ? 'pf-f' : 'pf-n', 'end') + L(0, y + 56, 640, y + 56);
    });
    s += T(2, 214, 'Capacity utilisation is on the formulae sheet in the exam; the others you must remember.', 'pf-c');
    return s;
  })());

  // Operating leverage, then the make or buy decision, each with numbers.
  const lever = svg(640, 270, 'Operating leverage and cost to buy against cost to make, with worked examples', (() => {
    let s = T(2, 52, 'Operating leverage =', 'pf-n');
    s += T(324, 32, '(price \u2212 VC per unit) \u00d7 quantity', 'pf-t', 'middle') + L(172, 52, 476, 52, 'pf-ink') + T(324, 72, '[(price \u2212 VC per unit) \u00d7 quantity] \u2212 FC', 'pf-t', 'middle') + T(488, 52, '\u00d7 100', 'pf-n');
    s += T(2, 106, 'Price $10, VC $6, quantity 1,000, fixed costs $3,000:', 'pf-s');
    s += T(2, 130, '4,000 \u00f7 (4,000 \u2212 3,000) \u00d7 100 =', 'pf-t') + T(222, 130, '400%', 'pf-big') + T(296, 130, 'contribution is 4 times profit', 'pf-c');
    s += L(0, 158, 640, 158, 'pf-ink');
    s += T(0, 180, 'Cost to buy', 'pf-n') + T(0, 198, 'price \u00d7 quantity', 'pf-s') + T(0, 222, '$12 \u00d7 1,000 = $12,000', 'pf-t');
    s += T(330, 180, 'Cost to make', 'pf-n') + T(330, 198, 'fixed costs + (VC \u00d7 quantity)', 'pf-s') + T(330, 222, '$5,000 + ($8 \u00d7 1,000) = $13,000', 'pf-t');
    s += L(0, 240, 640, 240) + T(2, 258, 'Buying costs less, so buy. If making were cheaper, make it in-house.', 'pf-f');
    return s;
  })());

  window.PACK_FIGS.b56 = [
    { at: 'Just-in-time (JIT) vs.', kind: 'svg', svg: jit, cap: 'JIT trades low stock costs for risk; JIC trades storage cost for security. Pick the side that fits the product and the supplier.' },
    { at: 'Stock control, stockpiling', kind: 'svg', svg: stock, cap: 'Place the order when stock hits the re-order level. Stock between the re-order level and the buffer is used up during the lead time. The buffer is the minimum kept in case of unexpected demand or a late delivery, and the delivery lifts stock back to the maximum.' },
    { at: 'Capacity utilization rate', kind: 'svg', svg: ratios, cap: 'All three are output over something, times 100 where the answer is a percentage. Write the formula, then substitute.' },
    S('b56', 44, 'Productivity and operating leverage', 'TRIES: the determinants of productivity', 'Slide with five determinants of productivity: technology, rivalry, innovation, entrepreneurship, skills and experience'),
    S('b56', 42, 'Productivity and operating leverage', 'The 4Es: benefits of higher productivity', 'Slide with the four benefits of higher productivity: economies of scale, earnings, efficiency, evolution'),
    { at: 'Cost to buy (CTB)', kind: 'svg', svg: lever, cap: 'High operating leverage means a big share of fixed costs, so profit swings with sales. For make or buy, compare the two costs at the same quantity.' },
    S('b56', 53, 'Formulas and worked', 'HL toolkit: a critical path diagram for baking bread', 'Slide with a critical path diagram and activity table for baking bread at a bakery'),
  ];

  // ---------- b57 Crisis management and contingency planning (HL) ----------
  // Planning comes before the crisis and is proactive; management comes after and is reactive.
  const timeline = svg(640, 250, 'Contingency planning happens before a crisis and is proactive; crisis management happens after it begins and is reactive', (() => {
    let s = R(0, 6, 340, 140) + T(16, 28, 'Contingency planning', 'pf-n') + T(324, 28, 'proactive', 'pf-f', 'end');
    s += TL(16, 54, ['asks \u201cwhat if?\u201d to find probable threats', 'and plans for them in advance', 'suits predictable events, or ones with', 'advance notice'], 'pf-s', 'start', 20);
    s += R(400, 6, 240, 140) + T(416, 28, 'Crisis management', 'pf-n') + T(624, 28, 'reactive', 'pf-s', 'end');
    s += TL(416, 54, ['responds once it has begun', 'radical measures', 'centralised decisions', 'autocratic leadership'], 'pf-s', 'start', 20);
    s += L(370, 6, 370, 176, 'pf-rule') + Arr([[0, 176], [636, 176]]) + C(370, 176, 7, 'pf-dotf');
    s += T(370, 202, 'Crisis hits', 'pf-f', 'middle') + T(2, 202, 'Before', 'pf-lab') + T(636, 202, 'After', 'pf-lab', 'end');
    s += T(2, 236, 'A crisis is unexpected, threatens the firm, needs quick decisions and forces change.', 'pf-c');
    return s;
  })());

  // Four factors of effective crisis management.
  const factors4 = svg(640, 236, 'The four factors of effective crisis management: transparency, communication, speed and control', (() => {
    const rows = [['Transparency', ['Be open and honest; denial and dishonesty do major damage.', 'Volkswagen was caught cheating emissions tests in 2015.']],
      ['Communication', ['Keep every key stakeholder informed: emergency services, insurers,', 'the media (a press release and a crisis communication plan).']],
      ['Speed', ['Respond fast. A contingency plan makes a quick response', 'possible, so it reduces the impact of the crisis.']],
      ['Control', ['Leaders stay in charge: work under pressure, decide quickly,', 'inform stakeholders and have cash available.']]];
    let s = L(0, 4, 640, 4, 'pf-ink');
    rows.forEach((r, i) => { const y = 4 + i * 58; s += T(2, y + 29, r[0], 'pf-n') + TL(150, y + 20, r[1], 'pf-s', 'start', 20) + L(0, y + 58, 640, y + 58); });
    return s;
  })());

  // Contingency planning: benefit and drawback for each of cost, time, risk and safety.
  const contingency = svg(640, 224, 'Benefits and drawbacks of contingency planning in terms of cost, time, risk and safety', grid({ colX: [112, 376], heads: ['Benefit', 'Drawback'], top: 32, rowH: 46, headY: 14, rows: [
    ['Cost', ['limits financial and', 'reputation damage'], ['money wasted if the', 'crisis never comes']],
    ['Time', ['planning takes time but', 'saves time in a crisis'], ['time that could have', 'been used elsewhere']],
    ['Risk', ['reduces the impact of', 'a crisis'], ['the plan may turn out', 'to be inappropriate']],
    ['Safety', ['reassures staff that their', 'safety is covered'], ['only as good as the risk', 'assessment; review it']]] }));

  window.PACK_FIGS.b57 = [
    { at: 'Crisis management vs.', kind: 'svg', svg: timeline, cap: 'Contingency planning is done before anything goes wrong; crisis management is the reaction once it does. A good plan makes the reaction faster.' },
    S('b57', 9, 'Crisis management vs.', 'Crisis management is reactive; contingency planning is proactive', 'Slide with two boxes: crisis management is reactive, contingency planning is proactive'),
    { at: 'Factors that affect', kind: 'svg', svg: factors4, cap: 'Four things decide how well a firm handles a crisis. Name the factor, then show how the case firm did it well or badly.' },
    S('b57', 12, 'Factors that affect', 'Transparency: Volkswagen and the 2015 emissions scandal', 'Slide on transparency with the Volkswagen logo and a note on emissions test cheating'),
    { at: 'Impact of contingency', kind: 'svg', svg: contingency, cap: 'For each of cost, time, risk and safety there is a gain and a catch. Judge which side wins for the organisation in the question.' },
  ];

  // ---------- b58 Research and development (HL) ----------
  // Incremental innovation against radical, disruptive innovation.
  const innov = svg(640, 218, 'Incremental innovation compared with radical or disruptive innovation', grid({ colX: [112, 376], heads: ['Incremental', 'Radical (disruptive)'], top: 32, rowH: 46, headY: 14, rows: [
    ['What', ['small upgrades to existing', 'products or processes'], ['major change that disrupts', 'how the market works']],
    ['Risk', ['lower; affordable and', 'less disruptive'], ['high']],
    ['Payoff', ['steady; most innovation', 'is of this kind'], ['competitive advantage and', 'long-term survival']],
    ['Example', ['Gillette: more blades,', 'pivoting heads'], ['VHS to DVD to streaming;', 'Blockbuster lost out']]] }));

  // Three types of IPR, what each protects, and Apple's example of each.
  const ipr = svg(640, 214, 'Patents, copyrights and registered trademarks, what each protects and an Apple example of each', (() => {
    const rows = [['Patent', ['product designs and inventions', 'created by the inventor'], ['facial recognition', 'technology']],
      ['Copyright', ['songs, novels, theatre and', 'other works of art'], ['digital media in the', 'iTunes Store']],
      ['Registered trademark', ['brands and logos used', 'by a business'], ['the Safari logo']]];
    let s = T(2, 12, 'Type', 'pf-lab') + T(190, 12, 'Protects', 'pf-lab') + T(450, 12, 'Apple example', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 54;
      s += T(2, y + 27, r[0], 'pf-n') + TL(190, y + 19, r[1], 'pf-s') + TL(450, y + (r[2].length > 1 ? 19 : 27), r[2], 'pf-c') + L(0, y + 54, 640, y + 54);
    });
    s += T(2, 206, 'IPRs stop others copying; they reward innovators and protect first-mover advantage.', 'pf-c');
    return s;
  })());

  // Why R&D is a gamble: one in ten reaches the market.
  const gamble = svg(640, 196, 'Only one in ten products developed and tested reaches commercialisation; benefits and drawbacks of R&D', (() => {
    let s = '';
    for (let i = 0; i < 10; i++) s += R((i % 5) * 40, 6 + Math.floor(i / 5) * 42, 28, 28, i === 9 ? 'pf-foc' : 'pf-soft');
    s += T(250, 22, '1 in 10', 'pf-big') + T(250, 48, 'products that are developed and tested', 'pf-s') + T(250, 66, 'reach commercialisation', 'pf-s');
    s += L(0, 104, 640, 104, 'pf-ink');
    s += T(0, 124, 'Benefits', 'pf-hd') + TL(0, 148, ['suits sunrise industries (high growth,', 'such as hydrogen energy); first-mover', 'gains: premium prices, image, market share'], 'pf-s');
    s += T(340, 124, 'Drawbacks', 'pf-hd') + TL(340, 148, ['most products never launch (1 in 10 do);', 'R&D in sunset industries, with declining', 'growth, is unlikely to be profitable'], 'pf-s');
    return s;
  })());

  // Unmet needs: known to customers or not.
  const unmet = svg(640, 170, 'Unmet customer needs are either known to customers, so the firm is market oriented, or unknown, so it is product oriented', (() => {
    let s = R(0, 44, 170, 50) + T(85, 69, 'Unmet customer need', 'pf-n', 'middle');
    s += Arr([[170, 69], [212, 69], [212, 30], [254, 30]]) + Arr([[170, 69], [212, 69], [212, 108], [254, 108]]);
    s += R(254, 6, 386, 48) + T(270, 22, 'Known to customers', 'pf-n') + T(270, 42, 'the firm is market oriented: it asks and responds', 'pf-s');
    s += R(254, 84, 386, 48, 'pf-foc') + T(270, 100, 'Unknown to customers', 'pf-f') + T(270, 120, 'the firm is product oriented: it shows them something new', 'pf-s');
    s += T(2, 158, 'Examples from class: Dyson\u2019s bladeless fan; plastic bank notes, introduced by Australia.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b58 = [
    { at: 'Importance, benefits', kind: 'svg', svg: gamble, cap: 'R&D is a gamble: most products fail, so the payoff comes from the few that reach the market first.' },
    { at: 'Addressing customers', kind: 'svg', svg: unmet, cap: 'Either customers already know what they want and the firm listens, or the firm invents it first. Both are ways to meet an unmet need.' },
    S('b58', 10, 'Addressing customers', 'Four kinds of innovation from the class slides', 'Slide with four examples of innovation: creative ideas, new products, new markets and new production processes'),
    { at: 'Intellectual property', kind: 'svg', svg: ipr, cap: 'Match each right to what it protects: patents for inventions, copyright for creative works, trademarks for brands and logos.' },
    S('b58', 15, 'Intellectual property', 'Apple\u2019s IPR labelled on an iPhone', 'Slide with an iPhone labelled with a patent, a registered trademark and a copyright example'),
    { at: 'Innovation: incremental', kind: 'svg', svg: innov, cap: 'Most innovation is incremental and safe. Radical innovation is rare and risky, but can decide a firm\u2019s survival.' },
    S('b58', 19, 'Innovation: incremental', 'Radical innovation: Blockbuster lost out to streaming', 'Slide on Blockbuster and the move from VHS to DVD to streaming'),
  ];

  // ---------- b59 Management information systems (HL) ----------
  // The four types of data analytics, each answering a different question.
  const analytics = svg(640, 178, 'Descriptive, diagnostic, predictive and prescriptive data analytics, each with its question and a shop example', (() => {
    const st = [['Descriptive', ['What happened', 'over a period?'], ['e.g. sales fell', '8% in May']], ['Diagnostic', ['Why did it', 'happen?'], ['e.g. a rival', 'cut its prices']],
      ['Predictive', ['What is likely to', 'happen next?'], ['e.g. June sales', 'will fall again']], ['Prescriptive', ['What should we', 'do about it?'], ['e.g. match the', 'price cut']]];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160;
      s += C(x, 22, 13, 'pf-dot') + T(x, 23, String(i + 1), 'pf-n', 'middle');
      s += T(x, 58, c[0], 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
      s += TL(x, 140, c[2], 'pf-c', 'middle', 18);
    });
    s += L(0, 112, 640, 112);
    return s;
  })());

  // Data centres and cloud computing.
  const cloud = svg(640, 246, 'Data centres compared with cloud computing', (() => {
    let s = grid({ colX: [112, 376], heads: ['Data centre', 'Cloud computing'], top: 32, rowH: 46, headY: 14, rows: [
      ['Resource', ['a physical resource'], ['a virtual resource']],
      ['Investment', ['relatively significant', 'investment costs'], ['relatively insignificant', 'investment costs']],
      ['Maintenance', ['high maintenance costs'], ['relatively low costs']],
      ['Connection', ['does not rely on internet', 'or Wi-Fi'], ['needs a stable internet', 'or Wi-Fi connection']]] });
    return s + T(2, 234, 'Dropbox is a cloud computing provider.', 'pf-c');
  })());

  // Staff monitoring: benefits against the limits set by ethics and law.
  const monitor = svg(640, 232, 'Digital Taylorism and staff monitoring: benefits and limitations', (() => {
    const ben = ['Better coordination and control', 'Training needs are easy to spot', 'Higher productivity and efficiency', 'A clear way to appraise and reward', 'Helps prevent illegal behaviour'];
    let s = T(0, 12, 'Benefits', 'pf-hd') + L(0, 30, 300, 30, 'pf-ink');
    ben.forEach((b, i) => { s += T(0, 30 + i * 38 + 21, b, 'pf-t') + L(0, 30 + i * 38 + 38, 300, 30 + i * 38 + 38); });
    s += T(340, 12, 'Limitations', 'pf-hd') + L(340, 30, 640, 30, 'pf-ink');
    s += T(340, 51, 'Secret monitoring', 'pf-n') + T(340, 70, 'unethical, and illegal in most countries', 'pf-s') + L(340, 80, 640, 80);
    s += T(340, 101, 'Firms need good reasons', 'pf-n') + T(340, 120, 'ethically and legally justified', 'pf-s');
    s += R(340, 146, 300, 74, 'pf-foc') + T(356, 168, 'Digital Taylorism', 'pf-f') + TL(356, 190, ['Taylor\u2019s close control of work,', 'now done by tracking data on staff'], 'pf-s');
    return s;
  })());

  window.PACK_FIGS.b59 = [
    { at: 'Data analytics and databases', kind: 'svg', svg: analytics, cap: 'Each type answers a bigger question than the last: what happened, why, what next, and what to do. Prescriptive is the one that guides decisions.' },
    { at: 'Critical infrastructures', kind: 'svg', svg: cloud, cap: 'A data centre is a building you own and run; the cloud is a service you rent over the internet. Cloud costs less to start, but depends on the connection.' },
    S('b59', 25, 'Artificial intelligence', 'Five examples of AI in the business world', 'Slide with five examples of AI in business: HR, cybersecurity, data analysis, financial management and customer services'),
    S('b59', 28, 'Artificial intelligence', 'Benefits of big data: marketing, tracking, dynamic pricing and tailored experiences', 'Slide with four benefits of big data'),
    { at: 'Digital Taylorism', kind: 'svg', svg: monitor, cap: 'Tracking staff data can lift productivity, but it must be open and legally and ethically justified; secret monitoring is a risk.' },
    S('b59', 42, 'Ethical implications', 'MIS infographic: data collection, threats to data and data applications', 'Slide with a three-circle Venn diagram summarising management information systems'),
  ];
})();
