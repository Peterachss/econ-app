// Revision pack figures for Business unit 3 (finance and accounts). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('biz', deck, n, at, cap, alt);
  // Right-aligned number helper.
  const N = (x, y, s, cls) => T(x, y, s, cls || 'pf-t', 'end');

  // ===== b31 Introduction to finance =====
  const b31cmp = svg(640, 232, 'Capital expenditure compared with revenue expenditure', grid({ colX: [120, 390], heads: ['Capital expenditure', 'Revenue expenditure'], top: 32, rowH: 50, headY: 14, rows: [
    ['Spent on', ['fixed assets: things used again', 'and again, for years'], ['the daily running of', 'the business']],
    ['Examples', ['machinery, vehicles, premises,', 'IT systems, intellectual property'], ['rent, wages, raw materials,', 'energy, insurance']],
    ['Helps the firm', ['change: invest in new assets', 'and new ways of working'], ['sustain itself: keep trading', 'from day to day']]] })
    + T(2, 216, 'Test: will the firm still be using it in a year or more? Then it is capital.', 'pf-c'));

  const b31pairs = svg(640, 272, 'Four assets bought with capital expenditure and the revenue expenditure each one needs to keep working', (() => {
    const rows = [['Machinery', 'the oven or the press', 'Raw materials and energy costs'], ['Vehicles', 'the delivery van', 'Freight and delivery, insurance'],
      ['Property and premises', 'the shop or the factory', 'Insurance and energy costs'], ['Computers and IT systems', 'the laptops and servers', 'Office supplies and administration']];
    let s = T(0, 12, 'Capital: buy the asset', 'pf-hd') + T(390, 12, 'Revenue: keep it working', 'pf-hd') + L(0, 30, 640, 30, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 56 + i * 52;
      s += T(0, y - 9, r[0], 'pf-n') + T(0, y + 9, r[1], 'pf-s') + Arr([[250, y], [372, y]]) + T(311, y - 12, 'then needs', 'pf-lab', 'middle') + T(390, y, r[2], 'pf-t') + L(0, y + 26, 640, y + 26);
    });
    s += T(2, 254, 'Capital buys the tools; revenue expenditure keeps the business running day to day.', 'pf-c');
    return s;
  })());

  const b31contrib = svg(640, 262, 'HL contribution analysis for a cinema: selling price minus average variable cost gives unit contribution for five products', (() => {
    const data = [['Adult ticket', '24', '3', '21'], ['Child ticket', '10', '3', '7'], ['Family ticket', '60', '12', '48'], ['Popcorn', '6', '2', '4'], ['Soft drinks', '4.50', '1.50', '3']];
    let s = T(0, 14, 'Product', 'pf-lab') + N(250, 14, 'Selling price', 'pf-lab') + N(400, 14, '− Average variable cost', 'pf-lab') + N(560, 14, '= Contribution', 'pf-lab') + L(0, 30, 640, 30, 'pf-ink');
    data.forEach((d, i) => {
      const y = 30 + i * 36, big = i === 2;
      s += T(0, y + 18, d[0], big ? 'pf-f' : 'pf-n') + N(250, y + 18, '$' + d[1]) + N(400, y + 18, '$' + d[2]) + N(560, y + 18, '$' + d[3], big ? 'pf-f' : 'pf-n') + L(0, y + 36, 640, y + 36);
    });
    s += T(2, 232, 'Family ticket: the biggest contribution per sale, so the most towards fixed costs and profit.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b31 = [
    { at: 'The role of finance in business', kind: 'svg', svg: b31cmp, cap: 'Capital expenditure buys things that last; revenue expenditure pays for the day-to-day running. Ask whether it will still be used in a year.' },
    S('b31', 5, 'Capital expenditure', 'Capital expenditure examples: machinery, vehicles, premises, IT, intellectual property', 'Eight pictures of capital expenditure examples such as machinery, vehicles and property'),
    S('b31', 6, 'Revenue expenditure', 'Revenue expenditure examples: rent, wages, energy, insurance, raw materials', 'Eight pictures of revenue expenditure examples such as rent, wages and raw materials'),
    { at: 'Revenue expenditure', kind: 'svg', svg: b31pairs, cap: 'The same asset causes both kinds of spending: you buy it once (capital) and then pay to keep it working (revenue).' },
    { at: 'BMT: Contribution analysis', kind: 'svg', svg: b31contrib, cap: 'HL: contribution is price minus variable cost. The cinema’s family ticket gives the biggest contribution per sale.' },
    S('b31', 9, 'BMT: Contribution analysis', 'HL: the same cinema data as a stacked bar chart', 'Stacked bar chart of average variable cost and unit contribution for five cinema products'),
    S('b31', 10, 'Concepts in BM', 'Borders, Kodak and Toys R Us failed because they could not invest capital in change', 'Table of failed businesses and why they failed')
  ];

  // ===== b32 Sources of finance =====
  const b32time = svg(640, 346, 'Each source of finance, whether it is internal or external and whether it is short term, long term or both', (() => {
    const cx = { s: 330, b: 450, l: 570 };
    const groups = [['Internal', [['Personal funds', 's'], ['Retained profits', 'b'], ['Sale of fixed assets', 's']]],
      ['External', [['Share capital', 'l'], ['Loan capital', 'l'], ['Overdrafts', 's'], ['Trade credit', 's'], ['Crowdfunding', 'b'], ['Leasing', 'l'], ['Microfinance providers', 'l'], ['Business angels', 'l']]]];
    let s = T(cx.s, 14, 'Short term', 'pf-n', 'middle') + T(cx.b, 14, 'Short and long', 'pf-n', 'middle') + T(cx.l, 14, 'Long term', 'pf-n', 'middle') + L(0, 30, 640, 30, 'pf-ink');
    let y = 30;
    groups.forEach((g, gi) => {
      g[1].forEach((r, i) => {
        if (i === 0) s += T(2, y + 12, g[0], 'pf-c');
        s += T(100, y + 12, r[0], 'pf-t') + C(cx[r[1]], y + 12, 7, r[1] === 'b' ? 'pf-dotf' : 'pf-dot');
        y += 24;
        s += L(0, y, 640, y, i === g[1].length - 1 && gi === 0 ? 'pf-ink' : 'pf-rule');
      });
    });
    s += T(2, 326, 'Only retained profits and crowdfunding can be short or long term.', 'pf-c');
    return s;
  })());

  const b32ledger = svg(640, 394, 'The main advantage and disadvantage of each external source of finance', (() => {
    const rows = [['Share capital', ['raises huge sums,', 'especially public firms'], ['slow and costly to launch;', 'no guarantee of buyers']],
      ['Loan capital', ['paid back in instalments,', 'so time to earn the cash'], ['interest; lender can seize', 'collateral if firm fails']],
      ['Overdrafts', ['flexible for sudden,', 'large payments'], ['high interest rates']],
      ['Trade credit', ['buy now, pay in 30 to', '60 days'], ['late penalties on overdue', 'invoices']],
      ['Crowdfunding', ['low risk; feedback is', 'free market research'], ['platform fees; often', 'misses its target']],
      ['Leasing', ['no big purchase; owner', 'pays for repairs'], ['can cost more than buying', 'in the long run']],
      ['Microfinance', ['reaches poor entrepreneurs;', 'creates jobs'], ['small sums; some lenders', 'are for-profit']],
      ['Business angels', ['money when banks say no'], ['lose some control; may', 'have to buy them out']]];
    return T(0, 14, 'External source', 'pf-lab') + grid({ colX: [150, 400], heads: ['Advantage', 'Disadvantage'], top: 32, rowH: 40, headY: 14, rows: rows })
      + T(2, 378, 'Internal sources cost no interest, but are limited by savings, profit or what can be sold.', 'pf-c');
  })());

  const b32credit = svg(640, 178, 'Trade credit in a restaurant: the supplier delivers first and is paid 30 to 60 days later', (() => {
    const st = [['Supplier delivers', ['ingredients, no', 'payment yet']], ['Restaurant sells', ['meals to', 'customers']], ['Customers pay', ['the restaurant', 'for the meals']], ['Restaurant pays', ['the supplier', '30 to 60 days later']]];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160, f = i === 3;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(80, 128, 560, 128, 'pf-ink') + L(80, 120, 80, 136, 'pf-ink') + L(560, 120, 560, 136, 'pf-ink');
    s += T(320, 152, 'The supplier’s money funds the business until step 4', 'pf-f', 'middle');
    return s;
  })());

  window.PACK_FIGS.b32 = [
    { at: 'External sources of finance', kind: 'svg', svg: b32ledger, cap: 'External sources side by side: what is good about each and what to watch out for.' },
    { at: 'External sources of finance', kind: 'svg', svg: b32credit, cap: 'Trade credit is free finance for a short time: you use the goods before you pay for them.' },
    { at: 'Appropriateness of short or long-term', kind: 'svg', svg: b32time, cap: 'Internal or external, and for how long? Retained profits and crowdfunding are the two that can be short or long term.' },
    S('b32', 22, 'Appropriateness of short or long-term', 'Decision flowchart: revenue spending uses internal or short-term finance; big capital spending uses long-term finance', 'Flowchart from the type of expenditure to the suitable source of finance'),
    S('b32', 24, 'BMT: Decision trees', 'Decision tree for the three software projects: squares are decisions, circles are probabilities', 'Decision tree with options A, B and C, each with a success and an unsuccessful branch')
  ];

  // ===== b33 Costs and revenues =====
  const b33matrix = svg(640, 252, 'Fixed and variable costs against direct and indirect costs, with coffee house examples', (() => {
    let s = T(236, 14, 'Direct costs', 'pf-hd', 'middle') + T(500, 14, 'Indirect (overhead) costs', 'pf-hd', 'middle');
    s += T(2, 72, 'Fixed', 'pf-c') + T(2, 168, 'Variable', 'pf-c');
    s += R(110, 30, 252, 84, 'pf-soft') + T(236, 72, 'uncommon', 'pf-c', 'middle');
    s += R(374, 30, 252, 84, 'pf-foc') + TL(500, 63, ['Rent, advertising, legal fees,', 'insurance, admin salaries'], 'pf-s', 'middle', 18);
    s += R(110, 126, 252, 84, 'pf-foc') + TL(236, 159, ['Baristas’ wages, utilities,', 'raw materials (beans, milk, cups)'], 'pf-s', 'middle', 18);
    s += R(374, 126, 252, 84, 'pf-soft') + T(500, 168, 'uncommon', 'pf-c', 'middle');
    s += T(2, 236, 'Coffee house examples. Direct usually goes with variable, indirect with fixed.', 'pf-c');
    return s;
  })());

  const b33graph = svg(640, 292, 'Cost and revenue graph: total fixed cost flat, total variable cost from the origin, total cost parallel above it, total revenue steeper and crossing total cost at break-even', (() => {
    let s = T(50, 13, 'Costs and revenue ($)', 'pf-s') + L(50, 20, 50, 230, 'pf-ink') + L(50, 230, 370, 230, 'pf-ink') + T(370, 248, 'Output (units)', 'pf-s', 'end');
    s += L(44, 180, 50, 180, 'pf-ink') + N(40, 180, '5,000', 'pf-s');
    s += L(50, 180, 350, 180, 'pf-l') + T(358, 180, 'TFC', 'pf-n');
    s += L(50, 230, 350, 110, 'pf-l') + T(358, 110, 'TVC', 'pf-n');
    s += L(50, 180, 350, 60, 'pf-l') + T(358, 60, 'TC', 'pf-n');
    s += L(50, 230, 350, 14, 'pf-l') + T(358, 14, 'TR', 'pf-n');
    s += C(200, 120, 6, 'pf-dotf') + T(190, 98, 'Break-even', 'pf-f', 'end');
    s += T(430, 40, 'Total costs', 'pf-n') + T(430, 60, 'TC = TFC + TVC', 'pf-t');
    s += T(430, 104, 'Total revenue', 'pf-n') + T(430, 124, 'TR = price × quantity', 'pf-t');
    s += T(430, 168, 'Break-even', 'pf-n') + TL(430, 188, ['TR = TC; to the right,', 'TR is above TC: profit'], 'pf-s');
    s += T(2, 276, 'Revenue example: tea towel $145 + apron $255 + tea towel $145 = $545.', 'pf-c');
    return s;
  })());

  const b33change = svg(640, 214, 'In an opportunity, maximise revenue; in a threat, control costs', (() => {
    let s = T(0, 14, 'External change', 'pf-lab') + T(204, 14, 'Strategy to lead with', 'pf-lab') + T(424, 14, 'Case', 'pf-lab') + L(0, 30, 640, 30, 'pf-ink');
    const rows = [['Opportunity', 'cost control less vital', 'Maximise revenue', 'grow sales and streams', 'Fortescue Future Industries', 'zero-carbon fuel projects'],
      ['Threat', 'hard to earn revenue', 'Control costs', 'cut spending, survive', 'Cathay Pacific', 'drastic cuts in the pandemic']];
    rows.forEach((r, i) => {
      const y = 72 + i * 78;
      s += T(0, y - 9, r[0], 'pf-n') + T(0, y + 9, r[1], 'pf-s') + Arr([[164, y], [200, y]]);
      s += R(204, y - 28, 176, 56) + T(216, y - 9, r[2], 'pf-f') + T(216, y + 9, r[3], 'pf-s');
      s += Arr([[384, y], [418, y]]) + T(424, y - 9, r[4], 'pf-n') + T(424, y + 9, r[5], 'pf-s');
    });
    s += T(2, 200, 'The type of external change decides the strategy.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b33 = [
    S('b33', 4, 'Business expenditure: set-up vs running costs', 'Sorting twelve costs of a clothing shop: odd numbers are set-up costs, even numbers are running costs', 'List of twelve clothing shop costs to classify as start-up or running'),
    { at: 'Types of costs', kind: 'svg', svg: b33matrix, cap: 'Direct costs are usually variable and indirect costs are usually fixed. Learn the coffee house examples.' },
    { at: 'Total revenue and revenue streams', kind: 'svg', svg: b33graph, cap: 'Total cost starts at the fixed cost and rises with output. Where total revenue crosses total cost is the break-even point.' },
    S('b33', 15, 'Total revenue and revenue streams', 'Sales revenue is price times quantity: the order adds up to $545', 'Order table of tea towels and an apron with the total sales revenue calculation'),
    S('b33', 17, 'Total revenue and revenue streams', 'Revenue streams other than sales: advertising, fees, royalties, sponsorship, merchandise, interest', 'List of examples of revenue streams'),
    S('b33', 19, 'BMT: STEEPLE analysis', 'STEEPLE: seven external factors that act on a business', 'STEEPLE diagram with seven external factors pointing at the internal environment of a business'),
    { at: 'Concepts in BM', kind: 'svg', svg: b33change, cap: 'Opportunities: grow revenue. Threats: cut costs. Fortescue and Cathay Pacific are the two cases to quote.' }
  ];

  // ===== b34 Final accounts =====
  const b34pl = svg(640, 332, 'Profit and loss statement for Arabicadabra Coffee Ltd, line by line from sales revenue to retained profit', (() => {
    const rows = [['Sales revenue', '100', '', ''], ['Cost of sales', '(25)', '', 'direct costs'], ['Gross profit', '75', 's', 'sales revenue − cost of sales'],
      ['Expenses', '(15)', '', 'salaries, rent, advertising, utilities'], ['Profit before interest and tax', '60', 's', 'gross profit − expenses'],
      ['Interest', '(5)', '', ''], ['Profit before tax', '55', 's', 'profit before I&T − interest'], ['Tax', '(3)', '', ''],
      ['Profit for the period', '52', 's', 'profit before tax − tax'], ['Dividends', '(2)', '', ''], ['Retained profit', '50', 'f', 'profit for the period − dividends']];
    let s = T(0, 12, 'Arabicadabra Coffee, year to 31 March 2022 ($000)', 'pf-lab') + T(330, 12, 'How it is worked out', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 26 + i * 24, c = r[2] === 'f' ? 'pf-f' : r[2] ? 'pf-n' : 'pf-t';
      if (r[2]) s += L(0, y, 290, y, 'pf-ink');
      s += T(0, y + 13, r[0], c) + N(280, y + 13, r[1], c) + T(310, y + 13, r[3], 'pf-s');
    });
    s += T(2, 316, 'Brackets mean a cost. Non-profit: “surplus” replaces “profit” and there are no dividends.', 'pf-c');
    return s;
  })());

  const b34kind = svg(640, 256, 'Profit-making and non-profit entities compared in their final accounts', grid({ colX: [170, 410], heads: ['Profit-making entity', 'Non-profit entity'], top: 32, rowH: 44, headY: 14, rows: [
    ['Bottom line is', ['profit'], ['surplus']],
    ['Dividends', ['paid to shareholders'], ['none']],
    ['What is kept', ['retained profit, after', 'dividends'], ['all of it is reinvested', '(retained surplus)']],
    ['Equity', ['share capital +', 'retained earnings'], ['retained earnings only']],
    ['Raise gross profit', ['raise prices or sales;', 'cut cost of sales'], ['the same, plus sponsors', 'and fundraising']]] }));

  const b34bs = svg(640, 256, 'Balance sheet for Arabicadabra Coffee Ltd: assets minus liabilities equals equity, 537 minus 342 equals 195', (() => {
    let s = R(0, 8, 190, 56) + T(95, 28, 'Assets', 'pf-n', 'middle') + T(95, 48, '537', 'pf-hd', 'middle') + T(207, 38, '−', 'pf-hd', 'middle');
    s += R(225, 8, 190, 56) + T(320, 28, 'Liabilities', 'pf-n', 'middle') + T(320, 48, '342', 'pf-hd', 'middle') + T(432, 38, '=', 'pf-hd', 'middle');
    s += R(450, 8, 190, 56, 'pf-foc') + T(545, 28, 'Equity = net assets', 'pf-f', 'middle') + T(545, 48, '195', 'pf-hd', 'middle');
    s += L(0, 80, 190, 80) + L(225, 80, 415, 80) + L(450, 80, 640, 80);
    s += T(0, 96, 'Non-current  480', 'pf-n') + T(0, 114, '500 less 20 depreciation', 'pf-s') + T(0, 142, 'Current  57', 'pf-n') + TL(0, 160, ['cash 10, debtors 12,', 'stock 35'], 'pf-s', 'start', 16);
    s += T(225, 96, 'Current  42', 'pf-n') + TL(225, 114, ['overdraft 5, creditors 15,', 'other short-term loans 22'], 'pf-s', 'start', 16) + T(225, 152, 'Non-current  300', 'pf-n') + T(225, 170, 'long-term borrowings', 'pf-s');
    s += T(450, 96, 'Share capital  110', 'pf-n') + T(450, 120, 'Retained earnings  85', 'pf-n') + TL(450, 152, ['Non-profit: no share capital,', 'retained earnings only'], 'pf-c', 'start', 18);
    s += T(2, 212, 'Net assets must equal total equity: 195 = 195.', 'pf-c') + T(2, 236, 'Do the profit and loss statement first: its retained profit feeds retained earnings.', 'pf-c');
    return s;
  })());

  const b34dep = svg(640, 252, 'HL depreciation of a 30,000 oven with 6,000 residual value over three years, straight-line against units of production', (() => {
    let s = T(0, 14, 'Straight-line', 'pf-hd') + T(330, 14, 'Units of production', 'pf-hd') + L(315, 6, 315, 200, 'pf-rule');
    s += T(0, 40, '(cost − residual value) ÷ lifespan', 'pf-s') + T(0, 60, '(30,000 − 6,000) ÷ 3 = 8,000 a year', 'pf-t');
    s += T(330, 40, '(cost − residual value) ÷ lifetime units', 'pf-s') + T(330, 60, '(30,000 − 6,000) ÷ 60,000 = $0.40 a loaf', 'pf-t');
    s += N(130, 96, 'Depreciation', 'pf-lab') + N(290, 96, 'Net book value', 'pf-lab') + T(330, 96, 'Loaves', 'pf-lab') + N(500, 96, 'Depreciation', 'pf-lab') + N(636, 96, 'Net book value', 'pf-lab') + L(0, 108, 640, 108, 'pf-ink');
    const sl = ['22,000', '14,000', '6,000'], up = [['24,000', '9,600', '20,400'], ['20,000', '8,000', '12,400'], ['16,000', '6,400', '6,000']];
    for (let i = 0; i < 3; i++) {
      const y = 126 + i * 28, last = i === 2;
      s += T(0, y, 'Year ' + (i + 1), 'pf-c') + N(130, y, '8,000') + N(290, y, sl[i], last ? 'pf-f' : 'pf-t');
      s += T(330, y, up[i][0]) + N(500, y, up[i][1]) + N(636, y, up[i][2], last ? 'pf-f' : 'pf-t') + L(0, y + 14, 640, y + 14);
    }
    s += T(2, 218, 'Both methods end on the residual value, $6,000.', 'pf-c') + T(2, 238, 'Straight-line is simple; units of production follows how much the asset is really used.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b34 = [
    S('b34', 5, 'Purpose of accounts to stakeholders', 'Why each stakeholder reads the final accounts', 'Table of internal and external stakeholders and their interest in final accounts'),
    S('b34', 8, 'Profit and loss statement', 'Cost of sales (direct) against expenses (indirect), with a coffee shop as the example', 'Two column table of cost of sales and expenses with coffee shop examples'),
    { at: 'Profit and loss statement', kind: 'svg', svg: b34pl, cap: 'Read the statement from top to bottom: each shaded step is one subtraction from the line above.' },
    { at: 'Profit and loss statement', kind: 'svg', svg: b34kind, cap: 'Profit-making and non-profit accounts have the same shape; the words and the ending differ.' },
    { at: 'Balance sheet', kind: 'svg', svg: b34bs, cap: 'The balance sheet is assets minus liabilities equals equity. If net assets and total equity differ, there is an error.' },
    S('b34', 40, 'Balance sheet', 'Liabilities and equity half of the balance sheet, with the formula for each line', 'Balance sheet liabilities and equity section with a formula beside every total'),
    S('b34', 44, 'Intangible assets', 'The five intangible assets: brands, patents, copyrights, goodwill, registered trademarks', 'Five types of intangible asset each with a short definition'),
    S('b34', 45, 'Intangible assets', 'Apple’s intangible assets labelled on a phone', 'Photo of a phone labelled with an operating system, a patent, a brand logo, goodwill and a trademark'),
    { at: 'Methods of depreciation', kind: 'svg', svg: b34dep, cap: 'HL: the same oven depreciated two ways. Straight-line is the same every year; units of production changes with output.' }
  ];

  // ===== b35 Profitability and liquidity ratios =====
  const b35prof = svg(640, 292, 'Gross profit margin, profit margin and return on capital employed worked out for one company', (() => {
    const rows = [['Gross profit margin', 'after direct costs', 'Gross profit  75', 'Sales revenue  100', '75%'], ['Profit margin', 'after all expenses', 'Profit before I&T  60', 'Sales revenue  100', '60%'],
      ['Return on capital employed', 'profit for money invested', 'Profit before I&T  60', 'Capital employed  495', '12.1%']];
    let s = '';
    rows.forEach((r, i) => {
      const y = 34 + i * 66;
      s += T(0, y - 8, r[0], 'pf-n') + T(0, y + 10, r[1], 'pf-s') + T(300, y - 14, r[2], 'pf-t', 'middle') + L(220, y, 380, y, 'pf-ink') + T(300, y + 16, r[3], 'pf-t', 'middle') + T(396, y, '× 100 =', 'pf-n') + T(480, y, r[4], i === 2 ? 'pf-big' : 'pf-n');
      s += L(0, y + 36, 640, y + 36);
    });
    s += T(2, 236, 'Capital employed = non-current liabilities + equity = 300 + 195 = 495', 'pf-t');
    s += T(2, 258, 'Arabicadabra Coffee Ltd ($000): sales revenue 100, gross profit 75,', 'pf-c') + T(2, 278, 'profit before I&T 60. Higher is better for all three.', 'pf-c');
    return s;
  })());

  const b35liq = svg(640, 306, 'Current ratio 1.36 to 1 against a benchmark of 1.5 to 2, and quick ratio 0.52 to 1 against a benchmark of 1', (() => {
    const x = v => 40 + v * 224;
    const scale = (y, marker, label, mx) => {
      let s = L(40, y, 600, y, 'pf-ink');
      [0, 0.5, 1, 1.5, 2, 2.5].forEach(v => { s += L(x(v), y - 6, x(v), y + 6, 'pf-ink') + T(x(v), y + 20, String(v), 'pf-lab', 'middle'); });
      return s;
    };
    let s = T(0, 12, 'Current ratio = current assets ÷ current liabilities = 57 ÷ 42 = 1.36 : 1', 'pf-t');
    s += R(x(1.5), 66, x(2) - x(1.5), 24, 'pf-soft') + scale(78) + C(x(1.357), 78, 7, 'pf-dotf') + T(x(1.357), 48, 'Arabicadabra 1.36 : 1', 'pf-f', 'middle') + T((x(1.5) + x(2)) / 2, 116, 'benchmark 1.5 to 2 : 1', 'pf-s', 'middle');
    s += T(0, 152, 'Quick ratio = (current assets − stock) ÷ current liabilities = (57 − 35) ÷ 42 = 0.52 : 1', 'pf-t');
    s += scale(218) + L(x(1), 206, x(1), 230, 'pf-ink') + C(x(0.524), 218, 7, 'pf-dotf') + T(x(0.524), 188, 'Arabicadabra 0.52 : 1', 'pf-f', 'middle') + T(x(1), 256, 'benchmark 1 : 1', 'pf-s', 'middle');
    s += T(2, 288, 'Too far above benchmark is no good either: idle cash, bad debts, unsold stock.', 'pf-c');
    return s;
  })());

  const b35cmp = svg(640, 246, 'Yoga studio and restaurant compared on all five ratios', (() => {
    const rows = [['Gross profit margin', '46%', '65%', 'higher is better', 'Restaurant'], ['Profit margin', '25%', '18%', 'higher is better', 'Yoga studio'], ['Return on capital employed', '10%', '8%', 'higher is better', 'Yoga studio'],
      ['Current ratio', '0.9 : 1', '1.9 : 1', '1.5 to 2 : 1', 'Restaurant'], ['Quick ratio', '0.3 : 1', '1.05 : 1', '1 : 1', 'Restaurant']];
    let s = T(235, 14, 'Yoga studio', 'pf-n', 'middle') + T(345, 14, 'Restaurant', 'pf-n', 'middle') + T(430, 14, 'Benchmark', 'pf-lab') + N(640, 14, 'Better', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 34, yw = r[4] === 'Yoga studio';
      s += T(0, y + 17, r[0], 'pf-n') + T(235, y + 17, r[1], yw ? 'pf-n' : 'pf-s', 'middle') + T(345, y + 17, r[2], yw ? 'pf-s' : 'pf-n', 'middle') + T(430, y + 17, r[3], 'pf-s') + N(640, y + 17, r[4], 'pf-n') + L(0, y + 34, 640, y + 34);
    });
    s += T(2, 226, 'The yoga studio earns more profit but is short of cash to pay its bills.', 'pf-f');
    return s;
  })());

  window.PACK_FIGS.b35 = [
    { at: 'Return on capital employed', kind: 'svg', svg: b35prof, cap: 'The three profitability ratios worked from the Arabicadabra Coffee accounts in unit 3.4. All are a percentage and higher is better.' },
    S('b35', 16, 'Limitations of strategies to improve profitability', 'Every strategy to improve a ratio has a drawback', 'Table of profitability strategies and their drawbacks'),
    { at: 'Liquidity ratios: current ratio', kind: 'svg', svg: b35liq, cap: 'The two liquidity ratios on a scale, with the benchmark band. Arabicadabra is below both benchmarks, so it is short of working capital.' },
    S('b35', 23, 'Exceeding liquidity ratio benchmarks', 'Why a ratio above the benchmark is not good news either', 'Table of reasons and consequences of exceeding liquidity benchmarks'),
    S('b35', 26, 'Strategies to improve liquidity ratios', 'Liquidity strategies and why each one can backfire', 'Table of liquidity strategies and their drawbacks'),
    { at: 'Summary and closing', kind: 'svg', svg: b35cmp, cap: 'The class example in one table: a firm can win on profitability and still lose on liquidity.' },
    S('b35', 27, 'Summary and closing', 'All five ratios with formula, unit and benchmark. They are on the exam formula sheet', 'Summary table of the five profitability and liquidity ratios')
  ];

  // ===== b36 Efficiency ratios (HL) =====
  const b36calc = svg(640, 328, 'HL efficiency ratios worked out for one example firm', (() => {
    const rows = [['Stock turnover (times)', 'cost of sales ÷ average stock', '365 ÷ 73', '5 times', 'more is better'],
      ['Stock turnover (days)', '(average stock ÷ cost of sales) × 365', '(73 ÷ 365) × 365', '73 days', 'fewer is better'],
      ['Debtor days', '(debtors ÷ sales revenue) × 365', '(60 ÷ 730) × 365', '30 days', 'benchmark 30 to 60'],
      ['Creditor days', '(creditors ÷ cost of sales) × 365', '(45 ÷ 365) × 365', '45 days', 'benchmark 30 to 60'],
      ['Gearing ratio', '(non-current liabilities ÷ capital employed) × 100', '(120 ÷ 400) × 100', '30%', 'lower is better']];
    let s = T(0, 12, 'Example firm ($): sales revenue 730, cost of sales 365, average stock 73, debtors 60,', 'pf-s') + T(0, 30, 'creditors 45, non-current liabilities 120, equity 280 (capital employed 400).', 'pf-s') + L(0, 44, 640, 44, 'pf-ink');
    s += T(0, 58, 'Ratio', 'pf-lab') + T(400, 58, 'With the numbers', 'pf-lab') + N(640, 58, 'Answer', 'pf-lab') + L(0, 70, 640, 70);
    rows.forEach((r, i) => {
      const y = 70 + i * 42;
      s += T(0, y + 14, r[0], 'pf-n') + T(0, y + 31, r[1], 'pf-s') + T(400, y + 16, r[2], 'pf-t') + N(640, y + 14, r[3], 'pf-n') + N(640, y + 31, r[4], 'pf-s') + L(0, y + 42, 640, y + 42);
    });
    s += T(2, 306, 'Debtor days uses sales revenue; creditor days and stock turnover use cost of sales.', 'pf-c');
    return s;
  })());

  const b36gear = svg(640, 284, 'Pharmacy A and Pharmacy B placed on a scale for debtor days, creditor days and gearing, with the benchmark band shaded', (() => {
    const x = v => 150 + v * 4.6;
    const rows = [['Debtor days', 'days to collect cash', 15, 73, 30, 60, '30 to 60 days', ' days'], ['Creditor days', 'days to pay suppliers', 28, 97, 30, 60, '30 to 60 days', ' days'], ['Gearing', 'share of finance borrowed', 34, 61, 50, 100, '50% or more: highly geared', '%']];
    let s = T(0, 14, 'A = Pharmacy A     B = Pharmacy B (focal)', 'pf-s');
    rows.forEach((r, i) => {
      const y = 64 + i * 80;
      s += R(x(r[4]), y - 11, x(r[5]) - x(r[4]), 22, 'pf-soft') + L(150, y, 610, y, 'pf-rule') + T(x((r[4] + r[5]) / 2), y - 24, r[6], 'pf-lab', 'middle');
      s += T(0, y - 8, r[0], 'pf-n') + T(0, y + 10, r[1], 'pf-s');
      s += C(x(r[2]), y, 10, 'pf-dot') + T(x(r[2]), y + 1, 'A', 'pf-n', 'middle') + T(x(r[2]), y + 24, r[2] + r[7], 'pf-s', 'middle');
      s += C(x(r[3]), y, 10, 'pf-dotf') + T(x(r[3]), y + 1, 'B', 'pf-f', 'middle') + T(Math.min(x(r[3]), 612), y + 24, r[3] + r[7], 'pf-s', 'middle');
    });
    s += T(2, 268, 'Pharmacy B is worse on all three: slow to collect, slow to pay and heavily borrowed.', 'pf-c');
    return s;
  })());

  const b36insol = svg(640, 200, 'From solvent to insolvent to bankrupt: insolvency can be recovered from, bankruptcy is the last resort', (() => {
    let s = Arr([[0, 60], [640, 60]]) + C(30, 60, 9, 'pf-dot') + C(300, 60, 9, 'pf-dotf') + C(610, 60, 9, 'pf-dot');
    s += T(165, 36, 'debts fall due and cannot be paid', 'pf-c', 'middle') + T(455, 36, 'if every attempt to fix it fails', 'pf-c', 'middle');
    s += T(0, 92, 'Solvent', 'pf-n') + T(0, 110, 'pays its debts when due', 'pf-s');
    s += T(300, 92, 'Insolvent', 'pf-f', 'middle') + TL(300, 110, ['cannot pay debts when due', 'cash flow or balance sheet', 'can recover if it acts'], 'pf-s', 'middle', 17);
    s += T(640, 92, 'Bankrupt', 'pf-n', 'end') + TL(640, 110, ['legal declaration', 'selling every asset still', 'cannot clear the debts', 'the business has failed', 'owners’ credit rating damaged'], 'pf-s', 'end', 17);
    return s;
  })());

  window.PACK_FIGS.b36 = [
    S('b36', 8, 'Stock turnover', 'Pharmacy A against Pharmacy B on stock turnover', 'Two pharmacies with stock turnover in times and days and an interpretation'),
    S('b36', 9, 'Stock turnover', 'The same turnover is fine for a pharmacy but terrible for perishable seafood', 'Seafood wholesaler compared with a pharmacy for stock turnover'),
    { at: 'Gearing ratio', kind: 'svg', svg: b36gear, cap: 'The class example: Pharmacy B is outside the healthy zone on debtor days, creditor days and gearing.' },
    S('b36', 24, 'Limitations of strategies to improve efficiency', 'Each efficiency strategy and the drawback to remember', 'Table of efficiency ratio strategies and their drawbacks'),
    { at: 'Summary of ratios', kind: 'svg', svg: b36calc, cap: 'HL: all five efficiency ratios worked from one set of numbers. Note which figure goes on the bottom of each fraction.' },
    S('b36', 25, 'Summary of ratios', 'Summary of the efficiency ratios with formula, unit and benchmark. They are on the exam formula sheet', 'Summary table of the efficiency ratios'),
    { at: 'Insolvency versus bankruptcy', kind: 'svg', svg: b36insol, cap: 'HL: insolvency is being unable to pay on time and can be fixed; bankruptcy is the formal, final stage.' }
  ];

  // ===== b37 Cash flow =====
  const b37xy = svg(640, 264, 'Firm X and Firm Y compared on profit and on cash at the end of the month', (() => grid({ colX: [150, 400], heads: ['Firm X', 'Firm Y'], top: 32, rowH: 46, headY: 14, rows: [
    ['Materials', ['$5,000 paid up front'], ['$5,000 on 30 days’ credit,', 'nothing paid yet']],
    ['Sales', ['500 windows × $20', '= $10,000'], ['400 windows × $16', '= $6,400']],
    ['Profit', ['10,000 − 5,000 = $5,000'], ['6,400 − 5,000 = $1,400']],
    ['Cash at month end', ['10,000 − 5,000 + 10,000', '= $15,000'], ['10,000 + 6,400 = $16,400,', 'but still owes $5,000']]] })
    + T(2, 246, 'X earns more profit; Y holds more cash. Profit is not cash.', 'pf-f'))());

  const b37wcc = svg(640, 238, 'Working capital cycle: 10 days for materials, 30 days of production and 50 days of selling make a 90 day time lag', (() => {
    let s = T(40, 20, 'Pay cash for raw materials', 'pf-n') + T(600, 20, 'Cash arrives from sales', 'pf-n', 'end') + Arr([[40, 32], [40, 56]]) + Arr([[600, 56], [600, 32]]);
    s += R(40, 58, 62, 36, 'pf-box') + R(102, 58, 187, 36, 'pf-soft') + R(289, 58, 311, 36, 'pf-box');
    s += T(71, 114, 'Materials arrive', 'pf-n', 'middle') + T(71, 132, '10 days', 'pf-s', 'middle') + T(195, 114, 'Production', 'pf-n', 'middle') + T(195, 132, '30 days', 'pf-s', 'middle') + T(444, 114, 'Selling the goods', 'pf-n', 'middle') + T(444, 132, '50 days', 'pf-s', 'middle');
    s += L(40, 164, 600, 164, 'pf-ink') + L(40, 156, 40, 172, 'pf-ink') + L(600, 156, 600, 172, 'pf-ink') + T(320, 188, 'Total time lag: 90 days', 'pf-f', 'middle');
    s += T(2, 220, 'Too little cash: liquidity crisis. Too much: idle money. Aim for just enough.', 'pf-c');
    return s;
  })());

  const b37fc = svg(640, 296, 'Cash flow forecast for Business X for January to March, with the closing balance going negative in February', (() => {
    const rows = [['Opening balance', 'last month’s closing balance', ['10', '20', '(65)']], ['Total cash inflows', 'sales revenue and tax refund', ['200', '130', '250']],
      ['Total cash outflows', 'rent, wages, packaging, cost of sales and more', ['190', '215', '380']], ['Net cash flow', 'inflows − outflows', ['10', '(85)', '(130)']], ['Closing balance', 'opening balance + net cash flow', ['20', '(65)', '(195)']]];
    const cx = [400, 500, 600];
    let s = T(0, 14, 'Business X ($000)', 'pf-lab') + N(400, 14, 'January', 'pf-n') + N(500, 14, 'February', 'pf-n') + N(600, 14, 'March', 'pf-n') + L(0, 30, 640, 30, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 30 + i * 44, last = i === 4;
      s += T(0, y + 16, r[0], 'pf-n') + T(0, y + 33, r[1], 'pf-s');
      r[2].forEach((v, k) => { s += N(cx[k], y + 22, v, last && v.charAt(0) === '(' ? 'pf-f' : 'pf-t'); });
      s += L(0, y + 44, 640, y + 44);
    });
    s += T(2, 276, 'Brackets mean negative. Cash runs out in February: a liquidity crisis.', 'pf-c');
    return s;
  })());

  const b37fix = svg(640, 212, 'Ways to fix a cash flow problem: cut cash out, bring cash in, or find extra finance', (() => {
    const cols = [[0, 'Cut cash out', ['Preferential credit terms', 'Alternative suppliers', 'Better stock control', 'Reduce expenses', 'Lease rather than buy']],
      [215, 'Bring cash in', ['Tighter credit control', 'Cash payments only', 'Change pricing policy', 'Improve the product portfolio']], [430, 'Find extra finance', ['Overdrafts', 'Sell fixed assets', 'Debt factoring', 'Government assistance']]];
    let s = T(2, 12, 'Causes: overtrading, over-borrowing, over-stocking, poor credit control, outside shocks', 'pf-c') + L(0, 28, 640, 28, 'pf-ink');
    cols.forEach(c => {
      s += T(c[0], 46, c[1], 'pf-hd') + L(c[0], 60, c[0] + 200, 60);
      c[2].forEach((t, i) => { s += T(c[0], 78 + i * 26, t, 'pf-t'); });
    });
    return s;
  })());

  window.PACK_FIGS.b37 = [
    { at: 'The difference between profit and cash flow', kind: 'svg', svg: b37xy, cap: 'The class example in numbers: Y earns less profit than X but holds more cash because it has not paid its supplier yet.' },
    S('b37', 11, 'Working capital and liquidity position', 'Relatively liquid assets (cash, debtors, finished stock) against illiquid ones (fixed assets, raw materials)', 'Two photos labelled relatively liquid assets and relatively illiquid assets'),
    { at: 'Working capital and liquidity position', kind: 'svg', svg: b37wcc, cap: 'The gap between paying for materials and being paid by customers is the working capital cycle. A long gap needs more cash to bridge it.' },
    S('b37', 13, 'Working capital and liquidity position', 'Too little cash causes a liquidity crisis; too much cash sits idle', 'Balance beam with insufficient cash on one side and excess cash on the other'),
    { at: 'Cash flow forecasts', kind: 'svg', svg: b37fc, cap: 'A cash flow forecast in the IB format. Closing balance = opening balance + net cash flow, and each closing balance becomes next month’s opening balance.' },
    S('b37', 19, 'Cash flow forecasts', 'A worked cash flow forecast from September to December', 'Cash flow forecast table with cash sales, stock purchases, rent and other costs'),
    S('b37', 25, 'The relationship between investment, profit and cash flow', 'Best case: healthy cash leads to investment, output, profit and more cash', 'Four box clockwise cycle of positive net cash flow, investment, output and profits'),
    S('b37', 26, 'The relationship between investment, profit and cash flow', 'Worst case: the same cycle running the other way', 'Four box clockwise cycle of negative net cash flow, no investment, lower productivity and losses'),
    S('b37', 28, 'Strategies to deal with cash flow problems', 'Five common causes of cash flow problems', 'Five coloured boxes: overtrading, over-borrowing, over-stocking, poor credit control, external changes'),
    { at: 'Strategies to deal with cash flow problems', kind: 'svg', svg: b37fix, cap: 'The fixes sort into three groups. Match each cause to the lever that answers it.' }
  ];

  // ===== b38 Investment appraisal =====
  const b38pbp = svg(640, 344, 'Payback period by the cumulative cash flow method for the athletics track costing 1,000,000: 2 years and 11 months', (() => {
    const cum = [210, 560, 1040, 1490];
    let s = T(40, 14, 'Cumulative net cash flow ($)', 'pf-s') + L(40, 200, 480, 200, 'pf-ink');
    cum.forEach((v, i) => {
      const x = 60 + i * 110, h = v / 10;
      s += R(x, 200 - h, 70, h, i === 2 ? 'pf-foc' : 'pf-box') + T(x + 35, 200 - h - 10, (v * 1000).toLocaleString('en-US'), 'pf-s', 'middle') + T(x + 35, 216, 'Year ' + (i + 1), 'pf-lab', 'middle');
    });
    s += L(40, 100, 490, 100, 'pf-l') + T(496, 92, 'Cost', 'pf-f') + T(496, 110, '1,000,000', 'pf-f');
    s += L(0, 232, 640, 232);
    const st = [['Step 1', 'Still to repay after year 2: 1,000,000 − 560,000 = 440,000'], ['Step 2', 'Cash flow per month in year 3: 480,000 ÷ 12 = 40,000'], ['Step 3', 'Months needed: 440,000 ÷ 40,000 = 11']];
    st.forEach((r, i) => { s += T(2, 254 + i * 22, r[0], 'pf-c') + T(70, 254 + i * 22, r[1], 'pf-t'); });
    s += T(2, 324, 'Answer', 'pf-c') + T(70, 324, 'Payback = 2 years 11 months: over the 2-year target, so do not build.', 'pf-f');
    return s;
  })());

  const b38arr = svg(640, 214, 'Average rate of return worked in four steps for the second warehouse: 15 percent against a 5 percent bank rate', (() => {
    const st = [['Add the cash flows', ['100 + 200 + 180 +', '120 + 100 = 700']], ['Subtract the cost', ['700 − 400', '= 300 profit']], ['Per year, per dollar', ['(300 ÷ 5) ÷ 400', '× 100 = 15%']], ['Compare', ['15% beats the 5%', 'bank rate: go ahead']]];
    let s = T(0, 14, 'ARR = (project profit ÷ years of use) ÷ capital cost × 100', 'pf-n') + L(0, 32, 640, 32) + L(80, 62, 560, 62, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160, f = i === 3;
      s += C(x, 62, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 63, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle') + T(x, 98, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 119, c[1], 'pf-s', 'middle');
    });
    s += L(0, 160, 640, 160) + T(2, 184, 'Cost 400 and cash flows in $000. Decision rule: the higher the better.', 'pf-c') + T(2, 204, 'Weakness: it ignores when the cash arrives.', 'pf-c');
    return s;
  })());

  const b38npv = svg(640, 292, 'HL net present value of the toy factory production line: 421,240 less 400,000 gives 21,240', (() => {
    const f = ['0.9434', '0.8900', '0.8396', '0.7921', '0.7473'], pv = ['94,340', '89,000', '83,960', '79,210', '74,730'];
    let s = T(0, 14, 'Present value = net cash flow × discount factor', 'pf-n') + N(150, 44, 'Net cash flow', 'pf-lab') + N(270, 44, 'Factor at 6%', 'pf-lab') + N(400, 44, 'Present value', 'pf-lab') + L(0, 54, 400, 54, 'pf-ink');
    f.forEach((v, i) => { const y = 68 + i * 26; s += T(0, y, 'Year ' + (i + 1), 'pf-c') + N(150, y, '100,000') + N(270, y, v) + N(400, y, pv[i]) + L(0, y + 13, 400, y + 13); });
    s += L(0, 186, 400, 186, 'pf-ink') + T(0, 202, 'Sum of present values', 'pf-n') + N(400, 202, '421,240', 'pf-n') + T(0, 228, 'Less original cost', 'pf-t') + N(400, 228, '(400,000)') + L(0, 242, 400, 242, 'pf-ink');
    s += T(0, 266, 'NPV', 'pf-n') + N(400, 266, '21,240', 'pf-big');
    s += TL(450, 68, ['Later money is worth less', 'than money today, so each', 'year is discounted.'], 'pf-s', 'start', 17);
    s += TL(450, 140, ['A positive NPV is better,', 'and higher is better.', 'Negative: do not invest.'], 'pf-s', 'start', 17) + T(450, 214, 'NPV is positive: go ahead', 'pf-f');
    return s;
  })());

  const b38all = svg(640, 238, 'Payback period, average rate of return and net present value compared', grid({ colX: [168, 316, 470], heads: ['Answer is in', 'Decision rule', 'Weakness'], top: 32, rowH: 54, headY: 14, rows: [
    ['Payback period', ['years and months'], ['shorter is better'], ['time, not profit;', 'a short-term view']],
    ['Average rate of return', ['a percentage'], ['higher is better;', 'beat the bank rate'], ['ignores when', 'cash arrives']],
    ['Net present value (HL)', ['money in today’s', 'terms'], ['positive is good;', 'higher is better'], ['complex; the discount', 'rate is a choice']]] })
    + T(2, 220, 'ARR and NPV are on the exam formula sheet; payback is not.', 'pf-c'));

  window.PACK_FIGS.b38 = [
    S('b38', 5, 'Introduction and unit overview', 'Two film investments: which would you back? A cost $250 million and earned $8 million; B cost $356 million and earned $2.798 billion', 'Table comparing the two films by cost, shoot length, casting and sales revenue'),
    S('b38', 10, 'Payback period', 'Payback by formula: capital cost divided by contribution per month. Phnom Penh pays back faster', 'Table of two hotel sites with cost, yearly gain and payback period'),
    { at: 'Payback period', kind: 'svg', svg: b38pbp, cap: 'When cash flow differs each year, add it up until the cost is covered, then work out the months in the last year.' },
    { at: 'Average rate of return', kind: 'svg', svg: b38arr, cap: 'Average rate of return in four steps. Always compare the answer with what the bank would pay.' },
    { at: 'Net present value (HL only)', kind: 'svg', svg: b38npv, cap: 'HL: shrink each future cash flow to today’s money, add them up and subtract the cost.' },
    { at: 'Business Management Toolkit and qualitative', kind: 'svg', svg: b38all, cap: 'The three quantitative methods side by side. Know the unit and the decision rule for each.' },
    S('b38', 34, 'Business Management Toolkit and qualitative', 'Summary of the three methods with formula, unit and decision rule', 'Summary table of payback period, average rate of return and net present value'),
    S('b38', 43, 'Business Management Toolkit and qualitative', 'Exogenous shock: the pandemic changed the terms of LVMH’s $16.2 billion Tiffany deal', 'Tiffany ring with a note about the LVMH acquisition announced in November 2019')
  ];

  // ===== b39 Budgets (HL) =====
  const b39centre = svg(640, 238, 'A cost centre incurs costs only; a profit centre incurs costs and earns revenue', (() => {
    let s = T(420, 14, 'Costs', 'pf-lab', 'middle') + T(540, 14, 'Revenue', 'pf-lab', 'middle') + L(0, 26, 640, 26, 'pf-ink');
    s += T(0, 52, 'Cost centre', 'pf-n') + TL(0, 72, ['departments that incur costs', 'but earn no profit'], 'pf-s', 'start', 17) + C(420, 62, 8, 'pf-dot') + L(530, 62, 550, 62, 'pf-ink') + L(0, 108, 640, 108);
    s += T(0, 134, 'Profit centre', 'pf-n') + TL(0, 154, ['departments that earn both', 'costs and revenue'], 'pf-s', 'start', 17) + C(420, 144, 8, 'pf-dot') + C(540, 144, 8, 'pf-dotf') + L(0, 182, 640, 182, 'pf-ink');
    s += T(2, 202, 'Plus: accountable managers, weak spots show up, delegation motivates.', 'pf-s') + T(2, 222, 'Minus: sharing indirect costs is subjective; internal rivalry.', 'pf-s');
    return s;
  })());

  const b39var = svg(640, 274, 'Variance equals actual minus budget; income above budget and costs below budget are favourable', (() => {
    const cell = (x, y, f, ex, res) => R(x, y, 230, 78, f ? 'pf-foc' : 'pf-box') + T(x + 115, y + 20, f ? 'Favourable (F)' : 'Adverse (A)', f ? 'pf-f' : 'pf-n', 'middle') + T(x + 115, y + 44, ex, 'pf-s', 'middle') + T(x + 115, y + 62, res, 'pf-s', 'middle');
    let s = T(0, 14, 'Variance = actual − budget', 'pf-f') + T(285, 46, 'Actual above budget', 'pf-n', 'middle') + T(525, 46, 'Actual below budget', 'pf-n', 'middle');
    s += T(0, 90, 'Income', 'pf-n') + T(0, 108, 'sales, interest', 'pf-s') + T(0, 180, 'Expense', 'pf-n') + T(0, 198, 'rent, materials', 'pf-s');
    s += cell(170, 60, true, 'Sales 320, budget 300', '+20, shown as 20 (F)') + cell(410, 60, false, 'Interest 9, budget 10', '−1, shown as 1 (A)');
    s += cell(170, 150, false, 'Advertising 12, budget 8', '+4, shown as 4 (A)') + cell(410, 150, true, 'Electricity 10, budget 12', '−2, shown as 2 (F)');
    s += T(2, 254, 'Same sign, different verdict: always check whether the item is income or a cost.', 'pf-c');
    return s;
  })());

  const b39reg = svg(640, 288, 'HL simple linear regression: actual sales, the line of best fit and the extrapolated trend used to set next period’s budget', (() => {
    const ys = [30, 38, 33, 45, 42, 52, 49, 58], n = ys.length, mx = (n + 1) / 2, my = ys.reduce((a, b) => a + b, 0) / n;
    let sxy = 0, sxx = 0;
    ys.forEach((y, i) => { sxy += (i + 1 - mx) * (y - my); sxx += (i + 1 - mx) * (i + 1 - mx); });
    const b = sxy / sxx, a = my - b * mx, px = v => 50 + v * 45, py = v => 230 - v * 2.4;
    let s = C(10, 12, 4, 'pf-dot') + T(20, 12, 'Actual sales', 'pf-s') + L(130, 12, 160, 12, 'pf-l') + T(166, 12, 'Trend: line of best fit', 'pf-s') + L(330, 12, 340, 12, 'pf-l') + L(348, 12, 358, 12, 'pf-l') + T(366, 12, 'Extrapolated trend', 'pf-s');
    s += L(50, 30, 50, 230, 'pf-ink') + L(50, 230, 570, 230, 'pf-ink') + T(58, 44, 'Sales revenue', 'pf-s') + T(570, 248, 'Time', 'pf-s', 'end');
    s += L(px(1), py(a + b), px(8), py(a + b * 8), 'pf-l');
    for (let x = 8; x < 11; x += 0.25) { s += L(px(x), py(a + b * x), px(x + 0.12), py(a + b * (x + 0.12)), 'pf-l'); }
    ys.forEach((y, i) => { s += C(px(i + 1), py(y), 4.5, 'pf-dot'); });
    s += C(px(9), py(a + b * 9), 6, 'pf-dotf') + T(px(9) - 12, py(a + b * 9) - 22, 'budget for next period', 'pf-f', 'end');
    s += T(2, 272, 'Use the trend to set next period’s sales budget; it assumes the past pattern continues.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.b39 = [
    { at: 'Cost versus profit centres', kind: 'svg', svg: b39centre, cap: 'The only difference is revenue: a profit centre earns it, a cost centre does not.' },
    { at: 'Budgets and variance', kind: 'svg', svg: b39var, cap: 'Calculate actual minus budget, then ask: is it income or a cost? Income above budget and costs below budget are favourable.' },
    S('b39', 12, 'Formulas and worked examples', 'The completed Wok Express budget with a variance for every line', 'Budget table for The Wok Express with budgeted figures, actual figures and variances'),
    S('b39', 15, 'Importance of budgets and variances', 'Four reasons for setting budgets: planning, coordination, control, motivation', 'Four boxes around reasons for setting budgets'),
    S('b39', 17, 'Importance of budgets and variances', 'Coordination: the budget links marketing, operations, logistics and human resources', 'Budget in the centre linked to four departments'),
    { at: 'BMT: Budgeting using simple', kind: 'svg', svg: b39reg, cap: 'HL: draw the line of best fit through past sales, extend it forward, and read off the figure for the next budget. Illustrative figures.' },
    S('b39', 22, 'BMT: Budgeting using simple', 'Extrapolation of the sales trend as shown in class', 'Line graph of actual sales, a trend line and a dashed extrapolation')
  ];
})();
