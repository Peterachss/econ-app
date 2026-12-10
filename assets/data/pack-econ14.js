// Revision pack figures for Economics units 1 and 4 (nine, method, thought, fop, tariff, quota, fx, jcurve).
// See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('econ', deck, n, at, cap, alt);

  /* ---------------- nine concepts ---------------- */
  // Three lanes: the problem, how we judge outcomes, how it plays out.
  const nineLanes = svg(640, 292, 'The nine concepts in three groups: the problem, how outcomes are judged, and how the economy plays out', (() => {
    const lanes = [
      ['The problem', 'everything else follows from these two', [['Scarcity', 'Wants beat resources'], ['Choice', 'What do we give up?']], 330],
      ['How we judge outcomes', '', [['Efficiency', 'Least waste?'], ['Equity', 'Is it fair?'], ['Economic well-being', 'Living standards?'], ['Sustainability', 'What about later?']], 0],
      ['How it plays out', 'the real world keeps moving', [['Change', 'What is moving?'], ['Interdependence', 'Who else is hit?'], ['Intervention', 'Should the state act?']], 490]];
    let s = '';
    lanes.forEach((ln, li) => {
      const y = li * 94;
      s += T(2, y + 10, ln[0], 'pf-hd') + L(0, y + 24, 640, y + 24, 'pf-ink');
      if (ln[1]) s += T(ln[3] === 330 ? 330 : 638, y + 10, ln[1], 'pf-c', ln[3] === 330 ? 'start' : 'end');
      ln[2].forEach((it, i) => {
        const x = 2 + i * 160, f = li === 0 && i === 0;
        s += T(x, y + 44, it[0], f ? 'pf-f' : 'pf-n') + T(x, y + 63, it[1], 'pf-s');
      });
    });
    s += T(2, 280, 'Scarcity forces choice; the other seven are the lenses for judging the result.', 'pf-c');
    return s;
  })());

  // Equality against equity: same bars against bars sized by need.
  const equity = svg(640, 236, 'Equality gives everyone the same; equity gives help according to need, which is a value judgement', (() => {
    const panel = (x0, title, sub, hs, foc) => {
      let s = T(x0, 12, title, foc ? 'pf-f' : 'pf-hd') + T(x0, 32, sub, 'pf-s') + L(x0, 168, x0 + 290, 168, 'pf-ink');
      ['Low need', 'Medium need', 'High need'].forEach((n, i) => {
        const cx = x0 + 52 + i * 93;
        s += R(cx - 26, 168 - hs[i], 52, hs[i], foc ? 'pf-foc' : 'pf-box') + T(cx, 185, n, 'pf-lab', 'middle');
      });
      return s;
    };
    let s = panel(0, 'Equality', 'the same for everyone', [70, 70, 70], false) + panel(350, 'Equity', 'fair: more help where need is greater', [34, 70, 120], true);
    s += L(320, 0, 320, 196) + T(2, 224, 'Help received by three people. Equity is normative: people disagree about what is fair.', 'pf-c');
    return s;
  })());

  /* ---------------- positive and normative; method ---------------- */
  const posNorm = svg(640, 232, 'A sorting test: can evidence prove the statement true or false? If yes it is positive; if not it is normative', (() => {
    let s = R(0, 72, 168, 60) + TL(84, 94, ['Can evidence show it', 'true or false?'], 'pf-n', 'middle', 20);
    s += Arr([[168, 102], [232, 102], [232, 44], [276, 44]]) + Arr([[168, 102], [232, 102], [232, 168], [276, 168]]);
    s += T(246, 28, 'Yes', 'pf-lab') + T(246, 184, 'No', 'pf-lab');
    s += R(276, 12, 364, 64, 'pf-foc') + T(292, 32, 'Positive', 'pf-f') + T(292, 54, '“If interest rates fall, growth rises.”', 'pf-s');
    s += R(276, 136, 364, 64) + T(292, 156, 'Normative', 'pf-n') + T(292, 178, '“The government ought to cut interest rates.”', 'pf-s');
    s += T(2, 222, 'Clue words: ought, should, too much, fair. A positive claim can be wrong and still be positive.', 'pf-c');
    return s;
  })());

  const steps = svg(640, 214, 'How economists test an idea: theory, hypothesis, ceteris paribus, test with data, supported or refuted', (() => {
    const st = [['Theory', ['a model such as the', 'circular flow']], ['Hypothesis', ['a testable claim', 'about cause and effect']], ['Ceteris paribus', ['hold other factors', 'constant']],
      ['Test with data', ['compare with', 'empirical evidence']], ['Verdict', ['supported or', 'refuted; refine it']]];
    let s = L(64, 22, 576, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 64 + i * 128, f = i === 3;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(0, 128, 640, 128);
    s += T(2, 152, 'Example', 'pf-c') + T(96, 152, 'Lower interest rates raise consumer spending (the hypothesis).');
    s += T(96, 172, 'Compare past interest rates with past spending, holding income constant.', 'pf-s');
    s += T(2, 202, 'Why', 'pf-c') + T(96, 202, 'No lab for whole economies, so evidence stands in for experiments.', 'pf-s');
    return s;
  })());

  /* ---------------- schools of thought ---------------- */
  const schools = svg(640, 196, 'Classical, Keynesian and monetarist economics compared', grid({ colX: [112, 290, 468], heads: ['Classical (Smith)', 'Keynes', 'Monetarism (Friedman)'], top: 32, rowH: 48, headY: 14, rows: [
    ['When', ['from 1776'], ['1936, after the', 'Great Depression'], ['dominant in', 'the 1970s']],
    ['Role of the state', ['small: leave it', 'to the market'], ['larger: steer', 'total demand'], ['control the money', 'supply with rates']],
    ['Key idea', ['Say’s Law: supply', 'creates demand'], ['The General Theory:', 'manage demand'], ['money supply drives', 'inflation and growth']]] }));

  const spectrum = svg(640, 236, 'From market decides to state decides: Smith, monetarists, Keynes, Marx; behavioural and doughnut ask different questions', (() => {
    let s = T(2, 12, 'Market decides', 'pf-lab') + T(638, 12, 'State decides', 'pf-lab', 'end') + Arr([[2, 34], [636, 34]]);
    const pts = [[70, 'Smith', ['free markets and', 'trade'], false], [240, 'Friedman', ['light touch: steer', 'the money supply'], false], [410, 'Keynes', ['govt manages', 'demand'], true], [570, 'Marx', ['replace capitalism', 'with socialism'], false]];
    pts.forEach(p => {
      s += C(p[0], 34, 6, p[3] ? 'pf-dotf' : 'pf-dot') + T(p[0], 62, p[1], p[3] ? 'pf-f' : 'pf-n', 'middle') + TL(p[0], 82, p[2], 'pf-s', 'middle');
    });
    s += L(0, 132, 640, 132);
    s += T(2, 158, 'Different question', 'pf-c') + T(150, 158, 'How do people really decide, and what are the limits?');
    s += T(150, 184, 'Behavioural (Thaler)', 'pf-n') + T(320, 184, 'people are “humans”, not “econs”; nudges', 'pf-s');
    s += T(150, 208, 'Doughnut (Raworth)', 'pf-n') + T(320, 208, 'meet needs within the planet’s limits', 'pf-s');
    return s;
  })());

  /* ---------------- factors of production ---------------- */
  const factors = svg(640, 276, 'The four factors of production: what each is, examples, and the reward each earns', (() => {
    const g = grid({ colX: [136, 336, 540], heads: ['What it is', 'Examples', 'Reward'], top: 32, rowH: 50, headY: 14, rows: [
      ['Land', ['all natural resources,', 'above and below ground'], ['farmland, oil, water,', 'forests'], ['rent']],
      ['Labour', ['human effort, physical', 'and mental'], ['a nurse, a driver,', 'a software engineer'], ['wages']],
      ['Capital', ['man-made goods used', 'to make other goods'], ['machines, factories,', 'tools, vehicles'], ['interest']],
      ['Entrepreneurship', ['organises the other', 'three and takes risk'], ['a founder opening', 'a new café'], ['profit']]] });
    return g + T(2, 260, 'Capital here means machines and tools, not money.', 'pf-c');
  })());

  const sectors = svg(640, 186, 'Following one loaf of bread through the primary, secondary, tertiary and quaternary sectors', (() => {
    const sc = [['Primary', ['extracts raw', 'materials'], ['wheat grown on', 'a farm']], ['Secondary', ['manufactures', 'and builds'], ['grain milled and', 'baked into bread']],
      ['Tertiary', ['provides', 'services'], ['a shop sells it;', 'a van delivers']], ['Quaternary', ['knowledge and', 'information'], ['research into', 'better recipes']]];
    let s = '';
    sc.forEach((c, i) => {
      const x = i * 166, f = i === 3;
      s += R(x, 8, 140, 70, f ? 'pf-foc' : 'pf-box') + T(x + 12, 26, c[0], f ? 'pf-f' : 'pf-n') + TL(x + 12, 46, c[1], 'pf-s', 'start', 16);
      if (i < 3) s += Arr([[x + 140, 43], [x + 166, 43]]);
      s += TL(x + 2, 102, c[2], 'pf-c', 'start', 17);
    });
    s += L(0, 140, 640, 140) + T(2, 164, 'Each sector depends on the one before it, and value is added at every step.', 'pf-c');
    return s;
  })());

  const valueAdded = svg(640, 180, 'Value added equals the price of the output minus the cost of the inputs: 5 minus 2 equals 3 dollars', (() => {
    let s = R(0, 8, 170, 72) + T(16, 28, 'Price of the loaf', 'pf-s') + T(16, 56, '$5', 'pf-n');
    s += T(190, 44, '−', 'pf-n', 'middle');
    s += R(210, 8, 170, 72) + T(226, 28, 'Cost of the inputs', 'pf-s') + T(226, 56, '$2', 'pf-n');
    s += T(400, 44, '=', 'pf-n', 'middle');
    s += R(420, 8, 220, 72, 'pf-foc') + T(436, 28, 'Value added', 'pf-s') + T(436, 56, '$3', 'pf-big');
    s += L(0, 106, 640, 106);
    s += T(2, 130, 'Example', 'pf-c') + T(96, 130, 'A bakery buys flour and ingredients for $2 and sells the loaf for $5.');
    s += T(2, 162, 'Careful', 'pf-c') + T(96, 162, 'Value added is not profit: wages, rent and interest are paid out of it.', 'pf-s');
    return s;
  })());

  /* ---------------- tariff ---------------- */
  const tariffWho = svg(640, 270, 'Who gains and who loses from a tariff', grid({ colX: [160, 226], heads: ['Result', 'Why'], top: 32, rowH: 40, headY: 14, rows: [
    ['Domestic producers', ['gain'], ['higher price and more output sold']],
    ['Government', ['gain'], ['tariff revenue = tariff × imports']],
    ['Consumers', ['lose'], ['pay more, buy less, lose consumer surplus']],
    ['Foreign exporters', ['lose'], ['sell fewer units into this market']],
    ['Society overall', ['net loss'], ['two deadweight-loss triangles']]] }) +
    T(2, 252, 'Producers and the government gain less than consumers lose.', 'pf-c'));

  const tariffNums = svg(640, 304, 'Worked example with the graph defaults: a tariff of 10 on a world price of 30 cuts imports from 50 to 25', (() => {
    const rows = [['Price paid by consumers', '30', '40'], ['Domestic output', '25', '37.5'], ['Domestic consumption', '75', '62.5'], ['Imports (consumption − output)', '50', '25'],
      ['Tariff revenue', '', '10 × 25 = 250'], ['Deadweight loss (two triangles)', '', '62.5 + 62.5 = 125']];
    let s = T(330, 12, 'Free trade', 'pf-hd') + T(470, 12, 'With the tariff', 'pf-hd') + L(0, 30, 640, 30, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 30 + i * 36, f = i >= 4;
      s += T(2, y + 18, r[0]) + T(330, y + 18, r[1] || 'none', 'pf-t') + T(470, y + 18, r[2], f ? 'pf-f' : 'pf-t') + L(0, y + 36, 640, y + 36);
    });
    s += T(2, 272, 'Each triangle is half × 12.5 units × 10 tariff.', 'pf-c');
    s += T(2, 292, 'Imports fall because output rises and consumption falls.', 'pf-c');
    return s;
  })());

  const tariffCase = svg(640, 268, 'Arguments for and against tariffs', (() => {
    const col = (x, title, rows) => {
      let s = T(x, 12, title, 'pf-hd') + L(x, 30, x + 300, 30, 'pf-ink');
      rows.forEach((r, i) => { const y = 30 + i * 48; s += T(x, y + 18, r[0], 'pf-n') + T(x, y + 36, r[1], 'pf-s') + L(x, y + 48, x + 300, y + 48); });
      return s;
    };
    let s = col(0, 'For', [['Infant industry', 'young firms need time to grow'], ['Jobs', 'keeps domestic production going'], ['National security', 'food, defence, energy stay local'], ['Anti-dumping', 'blocks below-cost foreign sales']]);
    s += col(340, 'Against', [['Higher prices', 'consumers pay more, buy less'], ['Inefficiency', 'protected firms feel less pressure'], ['Trade wars', 'other countries retaliate'], ['Export industries', 'hurt by retaliation, dearer inputs']]);
    s += T(2, 254, 'Evaluate: who gains, by how much, and for how long.', 'pf-c');
    return s;
  })());

  /* ---------------- quota ---------------- */
  const tariffVsQuota = svg(640, 306, 'Tariff and quota compared', grid({ colX: [150, 400], heads: ['Tariff', 'Quota'], top: 32, rowH: 46, headY: 14, rows: [
    ['What it is', ['a tax on each import'], ['a limit on the quantity', 'imported']],
    ['Imports set by', ['the price (demand responds)'], ['the limit (fixed in advance)']],
    ['Who gets the gap', ['the government, as', 'tariff revenue'], ['licence holders, as', 'quota rent']],
    ['Government revenue', ['yes, on every unit'], ['none, unless it sells', 'the licences']],
    ['Graph defaults', ['tariff 10: price 40,', 'imports 25'], ['quota 25: price 40,', 'imports 25']]] }) +
    T(2, 288, 'The same price and imports can come from either; only the owner of the rectangle changes.', 'pf-c'));

  const rectOwner = svg(640, 246, 'The price gap times imports is a rectangle: the government keeps it under a tariff or an auctioned quota, licence holders under a free quota', (() => {
    let s = R(0, 78, 172, 64) + T(16, 98, 'The rectangle', 'pf-n') + T(16, 120, 'price gap × imports', 'pf-s');
    s += Arr([[172, 110], [232, 110]], false) + L(232, 34, 232, 186, 'pf-l');
    const t = [['Tariff', 'the government keeps it as tariff revenue', false, 34], ['Quota, licences given away', 'licence holders keep it as quota rent', true, 110], ['Quota, licences auctioned', 'the government collects the licence fees', false, 186]];
    t.forEach(r => {
      s += Arr([[232, r[3]], [292, r[3]]]) + R(292, r[3] - 26, 348, 52, r[2] ? 'pf-foc' : 'pf-box');
      s += T(308, r[3] - 9, r[0], r[2] ? 'pf-f' : 'pf-n') + T(308, r[3] + 11, r[1], 'pf-s');
    });
    s += T(2, 238, 'Licences often go to foreign firms, so the rent can leave the country.', 'pf-c');
    return s;
  })());

  /* ---------------- exchange rates ---------------- */
  const fxSources = svg(640, 232, 'Where demand for a currency and supply of a currency come from', (() => {
    const col = (x, title, rows, note) => {
      let s = T(x, 12, title, 'pf-hd') + L(x, 30, x + 300, 30, 'pf-ink');
      rows.forEach((r, i) => { const y = 30 + i * 32; s += T(x, y + 17, r) + L(x, y + 32, x + 300, y + 32); });
      return s + T(x, 190, note, 'pf-f');
    };
    let s = col(0, 'Demand for the currency (D)', ['Foreigners buy our exports', 'Foreign investment into the country', 'Hot money: higher interest rates', 'Speculators expect it to rise'], 'more of any: D right, appreciates');
    s += col(340, 'Supply of the currency (S)', ['We buy imports', 'Investment abroad by residents', 'Lower interest rates: money leaves', 'Speculators expect it to fall'], 'more of any: S right, depreciates');
    s += T(2, 220, 'Hot money: short-term funds that chase the best interest rate.', 'pf-c');
    return s;
  })());

  const appDep = svg(640, 306, 'Appreciation and depreciation compared', grid({ colX: [150, 400], heads: ['Appreciation', 'Depreciation'], top: 32, rowH: 46, headY: 14, rows: [
    ['The currency', ['rises: €1 buys more', 'dollars (1.10 to 1.20)'], ['falls: €1 buys fewer', 'dollars (1.10 to 1.00)']],
    ['Exports abroad', ['dearer: fewer sold'], ['cheaper: more sold']],
    ['Imports at home', ['cheaper: more bought'], ['dearer: fewer bought']],
    ['Often caused by', ['higher interest rates,', 'strong export demand'], ['lower interest rates,', 'weak export demand']],
    ['Good for', ['importers, holidaymakers', 'abroad'], ['exporters, tourism', 'industries']]] }) +
    T(2, 288, 'HL: a depreciation helps the current account only if PEDx + PEDm > 1.', 'pf-c'));

  const fxChain = svg(640, 208, 'Chain: higher interest rates bring hot money in, demand for the currency rises, the currency appreciates, exports become dearer and imports cheaper', (() => {
    const bx = [['Interest rates', ['rise in the', 'country']], ['Hot money in', ['savers need the', 'currency to deposit']], ['D shifts right', ['more demand at', 'every rate']], ['Appreciation', ['the exchange', 'rate rises']]];
    let s = '';
    bx.forEach((b, i) => {
      const x = i * 168, f = i === 3;
      s += R(x, 0, 136, 78, f ? 'pf-foc' : 'pf-box') + T(x + 12, 20, b[0], f ? 'pf-f' : 'pf-n') + TL(x + 12, 42, b[1], 'pf-s', 'start', 16);
      if (i < 3) s += Arr([[x + 136, 39], [x + 168, 39]]);
    });
    s += Arr([[572, 78], [572, 118]]) + T(638, 134, 'Exports dearer abroad, imports cheaper at home.', 'pf-t', 'end');
    s += T(638, 154, 'The current account tends to worsen.', 'pf-s', 'end');
    s += L(0, 176, 640, 176) + T(2, 198, 'Mirror image: lower rates, money leaves, S shifts right, the currency depreciates.', 'pf-c');
    return s;
  })());

  /* ---------------- Marshall-Lerner and the J-curve ---------------- */
  const mlLine = svg(640, 196, 'Marshall–Lerner: below a sum of 1 a depreciation leaves the balance worse; above 1 it improves, shown with two worked sums', (() => {
    const X = v => 20 + v * 300;
    let s = Arr([[16, 84], [632, 84]]) + T(2, 64, 'PEDx + PEDm', 'pf-lab');
    [0, 1, 2].forEach(v => { s += L(X(v), 78, X(v), 90, 'pf-ink') + T(X(v), 104, String(v), v === 1 ? 'pf-f' : 'pf-lab', 'middle'); });
    s += T(170, 26, 'Condition fails', 'pf-n', 'middle') + T(170, 46, 'volumes react too little', 'pf-s', 'middle');
    s += T(470, 26, 'Condition holds', 'pf-f', 'middle') + T(470, 46, 'volumes react enough: balance improves', 'pf-s', 'middle');
    [[0.7, 'PEDx 0.4 + PEDm 0.3', '= 0.7: stays worse'], [1.5, 'PEDx 0.8 + PEDm 0.7', '= 1.5: improves']].forEach(e => {
      s += C(X(e[0]), 84, 5, e[0] > 1 ? 'pf-dotf' : 'pf-dot') + L(X(e[0]), 92, X(e[0]), 118, 'pf-ink') + T(X(e[0]), 134, e[1], 'pf-n', 'middle') + T(X(e[0]), 154, e[2], 'pf-s', 'middle');
    });
    s += T(2, 186, 'Condition: PEDx + PEDm > 1.', 'pf-c');
    return s;
  })());

  const jSteps = svg(640, 198, 'The J-curve in three stages: right after depreciation prices jump but volumes do not, then volumes respond', (() => {
    const st = [['Right after', ['import prices jump at', 'once; volumes barely', 'move, so the bill rises']], ['Months later', ['contracts end; buyers', 'and sellers switch;', 'the dip bottoms out']], ['Long run', ['volumes respond (demand', 'is elastic); balance ends', 'above its start if sum > 1']]];
    let s = L(106, 22, 534, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 106 + i * 214, f = i === 0;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 80, c[1], 'pf-s', 'middle');
    });
    s += L(0, 142, 640, 142);
    s += T(2, 168, 'Why', 'pf-c') + T(60, 168, 'Short-run demand is inelastic; long-run demand is elastic.');
    return s;
  })());

  const jNums = svg(640, 248, 'Illustrative numbers: a 10 percent depreciation turns a deficit of 10 into 21 in the short run, then a surplus of 1', (() => {
    const X = [418, 520, 632];
    const rows = [['Exports (home currency)', '100', '100', '110'], ['Imports (home currency)', '110', '121', '109'], ['Current account balance', '−10', '−21', '+1']];
    let s = '';
    ['Before', 'Short run', 'Long run'].forEach((h, i) => { s += T(X[i], 12, h, 'pf-hd', 'end'); });
    ['', 'volumes unchanged', 'volumes ±10%'].forEach((h, i) => { if (h) s += T(X[i], 31, h, 'pf-lab', 'end'); });
    s += L(0, 44, 640, 44, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 44 + i * 40, last = i === 2;
      s += T(2, y + 20, r[0], last ? 'pf-n' : 'pf-t');
      [1, 2, 3].forEach(k => { s += T(X[k - 1], y + 20, r[k], last && k > 1 ? 'pf-f' : 'pf-t', 'end'); });
      s += L(0, y + 40, 640, y + 40);
    });
    s += T(2, 190, 'Short run: import prices rise 10 percent at once, exports earn the same, so the deficit grows.', 'pf-c');
    s += T(2, 210, 'Long run: exports and imports each change by 10 percent in volume (PEDx + PEDm = 2).', 'pf-c');
    s += T(2, 234, 'Made-up figures to show the shape, not real data.', 'pf-s');
    return s;
  })());

  window.PACK_FIGS.nine = [
    { at: 'The nine concepts', kind: 'svg', svg: nineLanes, cap: 'Scarcity and choice are the problem; efficiency, equity, well-being and sustainability are the tests; change, interdependence and intervention describe the real world.' },
    { at: 'The nine concepts', kind: 'svg', svg: equity, cap: 'Equality is the same for everyone. Equity is fairness, so it can mean unequal help for unequal need.' },
    S('intro', 4, 'The nine concepts', 'Scarcity forces choices, and every choice has an opportunity cost.', 'Slide defining the economic problem, scarcity and opportunity cost'),
    S('intro', 6, 'The nine concepts', 'Every system answers what, how and for whom; the free market and planned economy answer differently.', 'Slide showing the three questions every economic system answers'),
  ];

  window.PACK_FIGS.method = [
    { at: 'Positive and normative', kind: 'svg', svg: posNorm, cap: 'Test it by asking whether evidence could prove it true or false. If yes it is positive; if it is a value judgement it is normative.' },
    { at: 'Hypotheses', kind: 'svg', svg: steps, cap: 'Economists cannot run lab experiments on whole economies, so they test hypotheses against data while holding other things constant.' },
    S('method', 3, 'Positive and normative', 'A positive statement can be tested against evidence, such as inequality data.', 'Slide on positive economics with a quote about economic growth and income inequality'),
  ];

  window.PACK_FIGS.thought = [
    { at: 'Key thinkers', kind: 'svg', svg: schools, cap: 'Classical thinkers trust the market, Keynes wanted government to manage demand, and monetarists focus on the money supply.' },
    { at: 'Key thinkers', kind: 'svg', svg: spectrum, cap: 'Place each thinker between market and state. Behavioural and doughnut economics ask a different question about how people decide and where the limits lie.' },
    S('method', 5, 'Key thinkers', 'Keynes and Friedman: demand management against control of the money supply.', 'Slide with photographs and notes on Keynes and the monetarist Milton Friedman'),
    S('method', 6, 'Key thinkers', 'Thaler and nudge theory: people are influenced by psychology, so they are not always rational.', 'Slide on behavioural economics and Richard Thaler with a nudge example'),
    S('method', 8, 'Key thinkers', 'Dambisa Moyo: rising inequality and scarcity; schooling as a long-term answer.', 'Slide on the economist Dambisa Moyo'),
  ];

  window.PACK_FIGS.fop = [
    { at: 'Key terms', kind: 'svg', svg: factors, cap: 'Four factors, four rewards: land earns rent, labour wages, capital interest and entrepreneurship profit.' },
    { at: 'The four sectors', kind: 'svg', svg: sectors, cap: 'The same product passes from raw materials to making, selling and the research behind it.' },
    { at: 'The four sectors', kind: 'svg', svg: valueAdded, cap: 'Value added is the price of the output minus the cost of the inputs.' },
    S('fop', 1, 'Key terms', 'Key terms table: adding value, production, entrepreneurship and more.', 'Slide with a table of key terms and definitions for factors of production'),
  ];

  window.PACK_FIGS.tariff = [
    { at: 'Key idea', kind: 'svg', svg: tariffWho, cap: 'Producers and the government gain; consumers and foreign exporters lose, and society ends up worse off.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: tariffNums, cap: 'Read the diagram as numbers: output up, consumption down, imports halved, revenue is the rectangle and loss the two triangles.' },
    { at: 'Examiner tips', kind: 'svg', svg: tariffCase, cap: 'Use these to evaluate: a tariff protects some groups at the cost of others.' },
  ];

  window.PACK_FIGS.quota = [
    { at: 'Key idea', kind: 'svg', svg: tariffVsQuota, cap: 'Same effect on price and imports; the difference is who keeps the rectangle and whether the limit is fixed.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: rectOwner, cap: 'The rectangle is the quota rent. Who owns it depends on how the licences are handed out.' },
  ];

  window.PACK_FIGS.fx = [
    { at: 'Key idea', kind: 'svg', svg: fxSources, cap: 'Demand for a currency comes from foreigners wanting to buy from us or invest here; supply comes from us buying abroad.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: fxChain, cap: 'The common exam chain: higher interest rates lead to hot money, more demand and appreciation.' },
    { at: 'Examiner tips', kind: 'svg', svg: appDep, cap: 'A strong currency makes exports dearer and imports cheaper; a weak currency does the opposite. HL: Marshall–Lerner decides if depreciation helps the balance.' },
  ];

  window.PACK_FIGS.jcurve = [
    { at: 'Key idea', kind: 'svg', svg: mlLine, cap: 'HL: the condition PEDx + PEDm > 1 is what lets a depreciation improve the current account.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: jSteps, cap: 'HL: the J shape comes from slow quantities. Prices change at once; volumes catch up later.' },
    { at: 'Examiner tips', kind: 'svg', svg: jNums, cap: 'HL: with made-up numbers, the balance first worsens, then ends better than where it started.' },
  ];
})();
