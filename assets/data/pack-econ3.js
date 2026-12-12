// Revision pack figures for Economics unit 3 (macroeconomics). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('econ', deck, n, at, cap, alt);
  const KEY = 'Key idea', TIPS = 'Examiner tips';

  // A cause-and-effect lane: label on the left, steps joined by arrows. The last step is the focal one.
  const lane = (label, sub, y, cx, steps) => {
    const hw = st => Math.max(st[0].length * 7.6, st[1].length * 6.9) / 2;
    let s = T(2, y - 8, label, 'pf-c') + T(2, y + 10, sub, 'pf-s');
    steps.forEach((st, i) => {
      const last = i === steps.length - 1;
      s += T(cx[i], y - 8, st[0], last ? 'pf-f' : 'pf-n', 'middle') + T(cx[i], y + 10, st[1], 'pf-s', 'middle');
      if (!last) { const mid = (cx[i] + hw(st) + cx[i + 1] - hw(steps[i + 1])) / 2; s += Arr([[mid - 11, y], [mid + 11, y]]); }
    });
    return s;
  };

  // ---------- AD-AS (Keynesian) ----------
  // The three ranges of the Keynesian AS curve, from spare capacity to full capacity.
  const kRanges = svg(640, 300, 'Keynesian AS has three ranges: flat with spare capacity, rising as bottlenecks appear, vertical at full employment', (() => {
    let s = T(130, 12, 'Spare capacity', 'pf-lab') + T(636, 12, 'Full capacity', 'pf-lab', 'end') + Arr([[130, 28], [636, 28]]);
    s += grid({ colX: [130, 300, 470], heads: ['Flat range', 'Intermediate range', 'Vertical (at Yf)'], top: 70, rowH: 40, headY: 54, rows: [
      ['AS curve', ['horizontal'], ['rising'], ['vertical']],
      ['Spare capacity', ['plenty'], ['some; shortages start'], ['none']],
      ['AD rises: output', ['rises a lot'], ['rises less'], ['no change']],
      ['AD rises: prices', ['no change'], ['start to rise'], ['rise: demand-pull']],
      ['Best policy', ['expansionary fiscal'], ['fiscal, with care'], ['contractionary']]] });
    s += T(2, 292, 'Keynesians say an economy can sit in the flat range, with high unemployment, for years.', 'pf-c');
    return s;
  })());

  // The two schools side by side.
  const schools = svg(640, 330, 'Keynesian and neoclassical views compared: long-run AS, self-correction, wages, unemployment and the role of government', (() => {
    let s = grid({ colX: [124, 384], heads: ['Keynesian', 'Neoclassical (monetarist)'], top: 32, rowH: 44, headY: 14, rows: [
      ['Long-run AS', ['reverse L: flat, then', 'vertical at Yf'], ['vertical at full', 'employment']],
      ['The economy', ['can stay below Yf', 'for years'], ['self-corrects back', 'to Yf']],
      ['Wages and prices', ['sticky downwards'], ['flexible']],
      ['Unemployment', ['demand-deficient', 'unemployment can persist'], ['only the natural rate', 'in the long run']],
      ['Government', ['active: spend more or', 'cut taxes'], ['small: improve the', 'supply side']],
      ['Favoured policy', ['demand-side, fiscal first'], ['supply-side; steady money', 'supply']]] });
    s += T(2, 318, 'Both agree that in the short run a change in AD changes real output.', 'pf-c');
    return s;
  })());

  // AD = C + I + G + (X - M) and what moves each part.
  const adParts = svg(640, 306, 'AD is consumption plus investment plus government spending plus net exports; what makes each rise or fall', (() => {
    let s = T(2, 20, 'AD = C + I + G + (X − M)', 'pf-big') + T(2, 48, 'A change in the price level moves you along AD; any other change shifts the whole curve.', 'pf-c');
    s += grid({ colX: [124, 384], heads: ['Rises when', 'Falls when'], top: 92, rowH: 46, headY: 76, rows: [
      ['Consumption', ['confidence, wealth and', 'lower interest rates'], ['higher taxes or', 'higher interest rates']],
      ['Investment', ['business confidence,', 'lower interest rates'], ['high interest rates,', 'low confidence']],
      ['Government', ['more public spending'], ['spending cuts']],
      ['Net exports', ['foreign growth,', 'weaker currency'], ['stronger currency,', 'foreign recession']]] });
    return s;
  })());

  window.PACK_FIGS['adas-k'] = [
    { at: KEY, kind: 'svg', svg: kRanges, cap: 'The three ranges of the Keynesian AS curve. The same rise in AD does very different things depending on how much spare capacity there is.' },
    { at: KEY, kind: 'svg', svg: adParts, cap: 'AD is C + I + G + (X − M). Learn one reason for a rise and one for a fall in each part; these are your reasons for shifting AD.' },
    { at: KEY, kind: 'svg', svg: schools, cap: 'Keynesian and neoclassical views side by side. Most evaluation questions come down to this comparison.' },
    S('adas-k', 31, KEY, 'Keynesian against neoclassical: the table from class', 'Table comparing the Keynesian and monetarist views on fiscal policy, wage rigidity, unemployment, the Phillips curve, government borrowing and crowding out'),
    S('adas-k', 36, TIPS, 'The three Keynesian scenarios: a deflationary gap, an inflationary gap and full employment', 'Six small AD-AS diagrams showing the gaps on the Keynesian AS curve'),
    S('adas-k', 37, TIPS, 'The ratchet effect: prices rise when AD rises but do not fall again when AD falls', 'Two Keynesian diagrams showing price levels rising with AD but staying put when AD falls')
  ];

  // ---------- AD-AS (neoclassical) ----------
  // Long-run adjustment after a rise in AD, as a numbered rail.
  const adjust = svg(640, 212, 'After AD rises, output goes above full employment, wages rise, SRAS shifts left and output returns to Yf at a higher price level', (() => {
    const st = [['AD rises', ['output goes above Yf;', 'prices rise']], ['Wages chase prices', ['labour is scarce;', 'workers push up pay']],
      ['SRAS shifts left', ['costs of production', 'have risen']], ['Back at Yf', ['same output, but a', 'higher price level']]];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160, f = i === 3;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(0, 120, 640, 120);
    s += T(2, 144, 'Above Yf', 'pf-c') + T(96, 144, 'inflationary gap: wages rise, SRAS shifts left back to Yf.');
    s += T(2, 170, 'Below Yf', 'pf-c') + T(96, 170, 'recessionary gap: wages fall (slowly), SRAS shifts right.');
    s += T(2, 196, 'Result', 'pf-c') + T(96, 196, 'in the long run output depends on factors of production, not on AD.');
    return s;
  })());

  // What shifts SRAS and what shifts LRAS.
  const shifters = svg(640, 270, 'SRAS shifts with costs of production; LRAS shifts with the quantity and quality of factors of production', (() => {
    const col = (x, title, sub, rows) => {
      let s = T(x, 12, title, 'pf-hd') + T(x + 302, 12, sub, 'pf-lab', 'end') + L(x, 30, x + 304, 30, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 30 + i * 40;
        s += T(x, y + 15, r[0], 'pf-n') + T(x, y + 31, r[1], 'pf-s') + L(x, y + 40, x + 304, y + 40);
      });
      return s;
    };
    let s = col(0, 'SRAS shifts', 'costs of production', [['Wages rise', 'SRAS shifts left'], ['Oil price falls', 'SRAS shifts right'],
      ['Higher indirect tax', 'SRAS shifts left'], ['Subsidy to firms', 'SRAS shifts right'], ['Poor harvest', 'SRAS shifts left']]);
    s += col(336, 'LRAS shifts', 'productive capacity', [['Larger labour force', 'more labour: LRAS shifts right'], ['More capital goods', 'more capital: LRAS shifts right'],
      ['New technology', 'LRAS shifts right'], ['Better education and training', 'better labour: LRAS shifts right'], ['War or natural disaster', 'capital lost: LRAS shifts left']]);
    s += T(2, 258, 'Memory hook: SRAS is about costs now; LRAS is about what the economy can make.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS['adas-n'] = [
    { at: KEY, kind: 'svg', svg: adjust, cap: 'Why the long-run curve is vertical: any boost to AD is eaten up by higher wages and costs, so output returns to Yf and only the price level has risen.' },
    { at: KEY, kind: 'svg', svg: shifters, cap: 'SRAS and LRAS are easy to mix up. Costs move SRAS; the quantity or quality of factors moves LRAS.' },
    S('adas-n', 37, KEY, 'The classical diagram built up step by step: in the long run workers will not accept the extra overtime, so only prices rise', 'Classical AD-AS diagram with a vertical LRAS, two SRAS curves and AD, showing the move from the short run to the long run'),
    S('adas-k', 25, TIPS, 'The neoclassical view in brief: AD rises, but output cannot rise past the vertical LRAS, so only the price level moves', 'Summary text and a diagram with vertical LRAS and two AD curves')
  ];

  // ---------- Keynesian multiplier ----------
  // The formula and a worked example.
  const mFormula = svg(640, 258, 'Multiplier k equals one divided by one minus MPC, equals one divided by MPW; worked example with MPC 0.75 and an $8bn investment rise', (() => {
    let s = T(2, 40, 'Multiplier k =', 'pf-n');
    s += T(150, 24, '1', 'pf-t', 'middle') + L(122, 40, 178, 40, 'pf-ink') + T(150, 57, '1 − MPC', 'pf-t', 'middle');
    s += T(204, 40, '=', 'pf-n', 'middle');
    s += T(252, 24, '1', 'pf-t', 'middle') + L(228, 40, 276, 40, 'pf-ink') + T(252, 57, 'MPW', 'pf-t', 'middle');
    s += TL(312, 30, ['MPW = MPS + MPT + MPM', 'saved, taxed or spent on imports'], 'pf-s');
    s += L(0, 86, 640, 86);
    s += T(2, 110, 'Example', 'pf-c') + T(96, 110, 'MPC is 0.75 and investment rises by $8bn.', 'pf-s');
    s += T(96, 142, 'k = 1 ÷ (1 − 0.75) = 1 ÷ 0.25 =', 'pf-n') + T(292, 142, '4', 'pf-n');
    s += T(96, 174, 'Change in GDP = k × ΔI = 4 × $8bn =', 'pf-n') + T(348, 174, '$32bn', 'pf-big');
    s += L(0, 200, 640, 200);
    s += T(2, 222, 'Check', 'pf-c') + T(96, 222, 'The final rise ($32bn) is four times the first injection ($8bn).', 'pf-s');
    s += T(2, 246, 'Reverse', 'pf-c') + T(96, 246, 'A fall in injections cuts GDP by k times as much.', 'pf-s');
    return s;
  })());

  // Rounds of spending shrinking by the MPC each time.
  const mRounds = svg(640, 272, 'An injection of $100m with MPC 0.8: each round of spending is 0.8 of the one before, totalling $500m', (() => {
    let s = T(0, 12, 'Round', 'pf-lab') + T(110, 12, 'Spending passed on: 0.8 of the round before', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    [100, 80, 64, 51, 41].forEach((v, i) => {
      const y = 38 + i * 32, w = v * 3;
      s += T(0, y + 11, i === 0 ? 'Injection' : 'Round ' + (i + 1), 'pf-n') + R(110, y, w, 22, i === 0 ? 'pf-box' : 'pf-soft') + T(110 + w + 8, y + 11, '$' + v + 'm', 'pf-s');
    });
    s += T(110, 204, 'and so on, getting smaller each time', 'pf-c');
    s += L(0, 224, 640, 224, 'pf-ink');
    s += T(0, 248, 'Total', 'pf-n') + T(110, 248, '$100m × 1 ÷ (1 − 0.8) = $100m × 5 =', 'pf-s') + T(366, 248, '$500m', 'pf-big');
    return s;
  })());

  // Leakages weaken the multiplier.
  const mLeak = svg(640, 270, 'Two economies with the same injection: the one with more leakages has a smaller multiplier', (() => {
    let s = grid({ colX: [170, 380], heads: ['Few leakages', 'Many leakages'], top: 32, rowH: 34, headY: 14, rows: [
      ['MPS (saved)', ['0.2'], ['0.1']],
      ['MPT (taxed)', ['0'], ['0.2']],
      ['MPM (imports)', ['0'], ['0.2']],
      ['MPW (the sum)', ['0.2'], ['0.5']],
      ['k = 1 ÷ MPW', ['5'], ['2']],
      ['$10bn injection', ['GDP rises $50bn'], ['GDP rises $20bn']]] });
    s += T(2, 256, 'The more income leaks out of the circular flow, the weaker the multiplier.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.multiplier = [
    { at: KEY, kind: 'svg', svg: mFormula, cap: 'HL: The multiplier formula with a worked example. Two forms of the same thing: 1 ÷ (1 − MPC) and 1 ÷ MPW.' },
    { at: KEY, kind: 'svg', svg: mRounds, cap: 'HL: Why the final rise is bigger than the first. Each round of spending becomes someone’s income and is partly spent again.' },
    { at: KEY, kind: 'svg', svg: mLeak, cap: 'HL: Savings, taxes and imports are leakages. The more of each extra dollar that leaks out, the smaller the multiplier.' },
    S('cycle', 19, TIPS, 'The circular flow of income: leakages (saving, taxes, imports) leave it and injections (investment, government spending, exports) enter it', 'Circular flow diagram with consumers and firms, and leakages and injections listed beside it')
  ];

  // ---------- Business cycle ----------
  const phases = svg(640, 292, 'The four phases of the business cycle compared: real GDP, unemployment, inflation, output gap and confidence', (() => {
    let s = grid({ colX: [118, 252, 386, 520], heads: ['Expansion', 'Peak', 'Contraction', 'Trough'], top: 32, rowH: 44, headY: 14, rows: [
      ['Real GDP', ['rising'], ['highest point'], ['falling'], ['lowest point']],
      ['Unemployment', ['falling'], ['lowest'], ['rising'], ['highest']],
      ['Inflation', ['rising'], ['highest'], ['falling'], ['lowest']],
      ['Output gap', ['gap closes, then', 'turns positive'], ['positive (above', 'trend)'], ['gap shrinks, then', 'turns negative'], ['negative (below', 'trend)']],
      ['Confidence', ['rising'], ['very high'], ['falling'], ['very low']]] });
    s += T(2, 278, 'A recession is usually two quarters in a row of falling real GDP.', 'pf-c');
    return s;
  })());

  const gapFig = svg(640, 320, 'Output gap is actual GDP minus potential GDP; positive gap means inflation pressure, negative gap means spare capacity', (() => {
    let s = T(2, 18, 'Output gap =', 'pf-n') + T(116, 18, 'actual GDP − potential GDP');
    s += T(2, 50, 'Example', 'pf-c') + T(96, 50, 'actual $105bn, potential $100bn: gap =', 'pf-s') + T(352, 50, '+$5bn', 'pf-big');
    s += L(0, 76, 640, 76);
    s += grid({ colX: [120, 380], heads: ['Positive gap', 'Negative gap'], top: 112, rowH: 40, headY: 94, rows: [
      ['Actual GDP', ['above potential'], ['below potential']],
      ['Resources', ['used beyond normal levels'], ['spare capacity']],
      ['Inflation', ['pressure builds'], ['low; deflation risk']],
      ['Unemployment', ['below the natural rate'], ['cyclical unemployment']],
      ['Fitting policy', ['contractionary'], ['expansionary']]] });
    return s;
  })());

  window.PACK_FIGS.cycle = [
    { at: KEY, kind: 'svg', svg: phases, cap: 'What happens in each phase of the cycle. Learn the pattern once: the peak and trough are mirror images.' },
    { at: KEY, kind: 'svg', svg: gapFig, cap: 'The output gap compares actual GDP with the trend. Positive means an overheating economy; negative means spare capacity.' },
    S('cycle', 17, KEY, 'The business cycle drawn with the peaks, recessions, troughs and recoveries labelled', 'A wave of real GDP over time with peaks, recessions, troughs and expansions labelled'),
    S('cycle', 18, TIPS, 'The cycle against the long-term trend: short-term fluctuations around potential output', 'Business cycle diagram with the actual output line wobbling around the long-term growth trend, with notes on each phase')
  ];

  // ---------- Phillips curve ----------
  const srlr = svg(640, 300, 'Short-run and long-run Phillips curves compared', (() => {
    let s = grid({ colX: [120, 370], heads: ['Short-run (SRPC)', 'Long-run (LRPC)'], top: 32, rowH: 46, headY: 14, rows: [
      ['Shape', ['downward sloping'], ['vertical at the NRU']],
      ['Shows', ['a trade-off: lower unemployment', 'costs higher inflation'], ['no trade-off: unemployment', 'returns to the NRU']],
      ['Expectations', ['expected inflation held', 'constant'], ['workers adjust expectations', 'to actual inflation']],
      ['Moves when', ['AD changes: you move along', 'the curve'], ['supply-side change: the', 'NRU itself shifts']],
      ['AD-AS link', ['upward-sloping SRAS'], ['vertical LRAS']]] });
    s += T(2, 288, 'NRU = natural rate of unemployment, when only frictional and structural unemployment remain.', 'pf-c');
    return s;
  })());

  const expectChain = svg(640, 240, 'A rise in AD lowers unemployment but raises inflation; workers then expect more inflation, the SRPC shifts up and unemployment returns to the NRU', (() => {
    const box = (x, y, name, lines, cls) => R(x, y, 180, 66, cls) + T(x + 12, y + 18, name, cls === 'pf-foc' ? 'pf-f' : 'pf-n') + TL(x + 12, y + 36, lines, 'pf-s', 'start', 15);
    let s = box(0, 14, 'AD rises', ['unemployment falls', 'below the NRU'], 'pf-box') + box(230, 14, 'Inflation rises', ['wages and prices', 'climb'], 'pf-box') + box(460, 14, 'Workers expect more', ['inflation and ask', 'for higher pay'], 'pf-box');
    s += Arr([[180, 47], [230, 47]]) + Arr([[410, 47], [460, 47]]);
    s += Arr([[550, 80], [550, 100], [90, 100], [90, 124]]);
    s += box(0, 124, 'SRPC shifts up', ['more inflation at', 'every unemployment rate'], 'pf-box') + box(230, 124, 'Back at the NRU', ['inflation stays high;', 'the trade-off is gone'], 'pf-box') + box(460, 124, 'The LRPC is vertical', ['no lasting trade-off', 'in the long run'], 'pf-foc');
    s += Arr([[180, 157], [230, 157]]) + Arr([[410, 157], [460, 157]]);
    s += T(2, 224, 'Only surprise inflation lowers unemployment; expected inflation just shifts the SRPC up.', 'pf-c');
    return s;
  })());

  const phMoves = svg(640, 274, 'What moves the Phillips curve and what happens to unemployment and inflation', (() => {
    const rows = [['AD rises', 'more G, lower interest rates', ['move up and left along', 'the SRPC'], ['unemployment falls,', 'inflation rises'], false],
      ['AD falls', 'spending cuts, higher rates', ['move down and right along', 'the SRPC'], ['unemployment rises,', 'inflation falls'], false],
      ['Expected inflation rises', 'workers ask for more pay', ['the SRPC shifts up'], ['more inflation at every', 'unemployment rate'], true],
      ['Cost shock', 'such as an oil price rise', ['the SRPC shifts up'], ['stagflation: inflation and', 'unemployment both high'], false],
      ['Supply-side success', 'training, flexible labour', ['the LRPC shifts left'], ['lower NRU, without', 'extra inflation'], false]];
    let s = T(0, 12, 'Cause', 'pf-lab') + T(250, 12, 'On the graph', 'pf-lab') + T(450, 12, 'Result', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 48;
      s += T(0, y + 16, r[0], r[4] ? 'pf-f' : 'pf-n') + T(0, y + 34, r[1], 'pf-s') + TL(250, r[2].length > 1 ? y + 16 : y + 24, r[2], 'pf-s') + TL(450, y + 16, r[3], 'pf-s') + L(0, y + 48, 640, y + 48);
    });
    return s;
  })());

  window.PACK_FIGS.phillips = [
    { at: KEY, kind: 'svg', svg: srlr, cap: 'HL: The short-run and long-run Phillips curves side by side.' },
    { at: KEY, kind: 'svg', svg: expectChain, cap: 'HL: Why the long-run curve is vertical, as a chain. Follow the arrows from AD rising to the LRPC.' },
    { at: TIPS, kind: 'svg', svg: phMoves, cap: 'HL: Moving along the curve and shifting the curve are different things. Learn what causes each.' },
    S('phillips', 15, TIPS, 'HL: Real data, UK unemployment and inflation since 2000: the two do not always move in opposite directions', 'Line chart of UK unemployment and inflation rates over time')
  ];

  // ---------- Lorenz curve and Gini ----------
  const giniWork = svg(640, 250, 'Worked example: income shares of five groups give a Gini coefficient of 0.38 using areas A and B', (() => {
    const cx = [220, 310, 400, 490, 580];
    let s = '';
    ['Poorest 20%', '2nd', '3rd', '4th', 'Richest 20%'].forEach((h, i) => { s += T(cx[i], 14, h, 'pf-lab', 'middle'); });
    s += L(0, 30, 640, 30, 'pf-ink');
    s += T(2, 50, 'Income share', 'pf-c');
    ['5%', '10%', '15%', '25%', '45%'].forEach((v, i) => { s += T(cx[i], 50, v, 'pf-t', 'middle'); });
    s += L(0, 68, 640, 68);
    s += T(2, 88, 'Cumulative share', 'pf-c');
    ['5%', '15%', '30%', '55%', '100%'].forEach((v, i) => { s += T(cx[i], 88, v, 'pf-t', 'middle'); });
    s += L(0, 106, 640, 106, 'pf-ink');
    s += T(2, 130, 'Area B', 'pf-c') + T(96, 130, 'under the curve = 0.2 × (0.025 + 0.10 + 0.225 + 0.425 + 0.775) = 0.31', 'pf-s');
    s += T(2, 156, 'Area A', 'pf-c') + T(96, 156, 'A + B is 0.5 (the triangle under the line), so A = 0.5 − 0.31 = 0.19', 'pf-s');
    s += L(0, 176, 640, 176);
    s += T(2, 202, 'Gini', 'pf-c') + T(96, 202, 'A ÷ (A + B) = 0.19 ÷ 0.5 =', 'pf-n') + T(296, 202, '0.38', 'pf-big');
    s += T(2, 236, 'Each slice of B is the average of two cumulative shares times 0.2.', 'pf-c');
    return s;
  })());

  const giniScale = svg(640, 276, 'Gini coefficient scale from 0, perfect equality, to 1, one household has all the income; a curve nearer the line means a lower Gini', (() => {
    const X = g => 40 + g * 560;
    let s = T(40, 12, 'More equal', 'pf-lab') + T(600, 12, 'More unequal', 'pf-lab', 'end') + Arr([[40, 28], [600, 28]]);
    s += L(40, 104, 600, 104, 'pf-ink');
    [0, 0.25, 0.5, 0.75, 1].forEach(g => { s += L(X(g), 99, X(g), 109, 'pf-ink') + T(X(g), 122, String(g), 'pf-lab', 'middle'); });
    s += C(X(0), 104, 5, 'pf-dot') + C(X(0.3), 104, 5, 'pf-dot') + C(X(0.45), 104, 6, 'pf-dotf') + C(X(1), 104, 5, 'pf-dot');
    s += T(2, 56, 'Perfect equality', 'pf-n') + T(2, 74, 'the curve is the line', 'pf-s');
    s += T(X(0.45), 56, 'Quite unequal', 'pf-f', 'middle') + T(X(0.45), 74, 'e.g. a Gini of 0.45', 'pf-s', 'middle');
    s += T(638, 56, 'Perfect inequality', 'pf-n', 'end') + T(638, 74, 'one household has all the income', 'pf-s', 'end');
    s += L(X(0.3), 110, X(0.3), 146, 'pf-rule') + T(X(0.3), 158, 'Moderate inequality', 'pf-n', 'middle') + T(X(0.3), 176, 'e.g. a Gini of 0.3', 'pf-s', 'middle');
    s += L(0, 204, 640, 204);
    s += T(2, 228, 'Curve moves toward the line', 'pf-c') + T(212, 228, 'Gini falls: progressive taxes, benefits, education.', 'pf-s');
    s += T(2, 256, 'Curve bows away from it', 'pf-c') + T(212, 256, 'Gini rises: regressive taxes, unemployment, wealth gaps.', 'pf-s');
    return s;
  })());

  window.PACK_FIGS.lorenz = [
    { at: KEY, kind: 'svg', svg: giniWork, cap: 'Gini from a Lorenz curve, worked through with five income groups. The Gini is area A divided by A + B.' },
    { at: KEY, kind: 'svg', svg: giniScale, cap: 'Reading a Gini coefficient: 0 is perfect equality, 1 is perfect inequality, and a policy that narrows the gap lowers it.' },
    S('lorenz', 15, KEY, 'Gini on two shapes: a bowed curve gives a Gini between 0 and 1; one household with everything gives 1', 'Two Lorenz diagrams with shaded areas labelled 0 less than Gini less than 1 and Gini equals 1'),
    S('lorenz', 24, KEY, 'The Lorenz curve and Gini coefficient as defined on your class slide, with the formula A divided by A plus B', 'Slide defining the Lorenz curve and the Gini coefficient with a chart of several Lorenz curves'),
    S('lorenz', 16, TIPS, 'Comparing two countries: the curve that bows further from the line of equality has the higher Gini', 'Lorenz curves for Bolivia and Thailand against the line of absolute equality')
  ];

  // ---------- Fiscal policy ----------
  const fiscalChain = svg(640, 192, 'Expansionary fiscal policy raises spending, the multiplier works and AD shifts right; contractionary policy does the reverse', (() => {
    const cx = [175, 305, 440, 580];
    let s = lane('Expansionary', 'in a recession', 40, cx, [['More G or', 'lower taxes'], ['Spending', 'C and G rise'], ['Multiplier', 'more rounds'], ['AD shifts right', 'GDP up, jobs up']]);
    s += L(0, 76, 640, 76);
    s += lane('Contractionary', 'against inflation', 112, cx, [['Less G or', 'higher taxes'], ['Spending', 'C and G fall'], ['Multiplier', 'works in reverse'], ['AD shifts left', 'inflation eases']]);
    s += L(0, 148, 640, 148);
    s += T(2, 172, 'Budget', 'pf-c') + T(96, 172, 'expansionary policy pushes it toward deficit; contractionary toward surplus.', 'pf-s');
    return s;
  })());

  const stab = svg(640, 298, 'Discretionary fiscal policy is a decision; automatic stabilisers act without one', (() => {
    let s = grid({ colX: [100, 370], heads: ['Discretionary', 'Automatic stabilisers'], top: 32, rowH: 46, headY: 14, rows: [
      ['Decision', ['government chooses to', 'change G or taxes'], ['built in: acts with no', 'new decision']],
      ['Examples', ['road building; a tax cut', 'in a recession'], ['progressive income tax;', 'unemployment benefits']],
      ['Speed', ['slow: time lags'], ['immediate']],
      ['Strength', ['can be large and targeted'], ['weak: only softens the cycle']],
      ['In a boom', ['cut G or raise taxes'], ['tax receipts rise, benefit', 'payments fall']]] });
    s += T(2, 286, 'In a recession the stabilisers push the budget toward deficit with no new decision.', 'pf-c');
    return s;
  })());

  const taxTypes = svg(640, 270, 'Progressive, proportional and regressive taxes compared, with the tax paid by a $20,000 and an $80,000 earner', (() => {
    let s = grid({ colX: [120, 270, 430], heads: ['Progressive', 'Proportional', 'Regressive'], top: 32, rowH: 40, headY: 14, rows: [
      ['Tax rate', ['rises with income'], ['stays the same'], ['falls with income']],
      ['On $20,000', ['10% = $2,000'], ['20% = $4,000'], ['15% = $3,000']],
      ['On $80,000', ['30% = $24,000'], ['20% = $16,000'], ['5% = $4,000']],
      ['Inequality', ['narrows it'], ['neutral'], ['widens it']],
      ['Example', ['income tax bands'], ['a flat tax'], ['tobacco duty']]] });
    s += T(2, 258, 'Direct taxes are paid on income or profit; indirect taxes are paid on spending.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.fiscal = [
    { at: KEY, kind: 'svg', svg: fiscalChain, cap: 'Transmission chains for fiscal policy. Name the tool, the part of AD it moves, then the effect on output, jobs and prices.' },
    { at: KEY, kind: 'svg', svg: stab, cap: 'Discretionary policy against automatic stabilisers: one is a decision, the other is built into the tax and benefit system.' },
    { at: KEY, kind: 'svg', svg: taxTypes, cap: 'Three kinds of tax by how the share of income paid changes as income rises.' },
    S('fiscal', 24, KEY, 'Fiscal policy on a Keynesian AD-AS diagram: a recessionary gap closed by expansion, an inflationary gap by contraction', 'Two Keynesian AD-AS diagrams, expansionary policy for a recessionary gap and contractionary policy for an inflationary gap'),
    S('fiscal', 28, KEY, 'Built-in stability: tax revenue rises and falls with GDP, so the budget moves toward surplus in a boom and deficit in a slump', 'Graph of government expenditure and tax revenue against real GDP showing a deficit at low GDP and a surplus at high GDP'),
    S('fiscal', 71, TIPS, 'Crowding out: the more it happens, the less effective expansionary fiscal policy is', 'AD-AS diagram with three AD curves for zero, incomplete and complete crowding out'),
    S('fiscal', 56, TIPS, 'The new classical view: expansionary fiscal policy fails if people expect higher taxes later', 'Two AD-AS diagrams showing the new classical view of expansionary fiscal policy')
  ];

  // ---------- Monetary policy ----------
  const monChain = svg(640, 192, 'A cut in the interest rate makes borrowing cheaper, consumption and investment rise and AD shifts right; a rise does the reverse', (() => {
    const cx = [175, 305, 440, 580];
    let s = lane('Rate cut', 'to boost demand', 40, cx, [['Cut the', 'policy rate'], ['Loans cheaper', 'saving pays less'], ['C and I rise', 'AD shifts right'], ['GDP up, jobs up', 'inflation may rise']]);
    s += L(0, 76, 640, 76);
    s += lane('Rate rise', 'to cool inflation', 112, cx, [['Raise the', 'policy rate'], ['Loans dearer', 'saving pays more'], ['C and I fall', 'AD shifts left'], ['Inflation eases', 'growth slows']]);
    s += L(0, 148, 640, 148);
    s += T(2, 172, 'Also', 'pf-c') + T(96, 172, 'a lower rate tends to weaken the currency, which can help exports.', 'pf-s');
    return s;
  })());

  const monTools = svg(640, 250, 'The central bank’s tools and how each is used to expand or contract demand', (() => {
    let s = grid({ colX: [140, 390], heads: ['To expand demand', 'To reduce demand'], top: 32, rowH: 44, headY: 14, rows: [
      ['Policy rate', ['lower it'], ['raise it']],
      ['Open market ops', ['buy bonds: money', 'supply rises'], ['sell bonds: money', 'supply falls']],
      ['Reserve ratio', ['lower it: banks can', 'lend more'], ['raise it: banks must', 'lend less']],
      ['Quantitative easing', ['buy assets in bulk in', 'a crisis'], ['quantitative tightening:', 'sell or run down assets']]] });
    s += T(2, 238, 'Each tool changes the money supply or its price, and so the interest rate.', 'pf-c');
    return s;
  })());

  const monFis = svg(640, 262, 'Monetary and fiscal policy compared: who decides, tools, timing, weak spot and targets', (() => {
    let s = grid({ colX: [120, 380], heads: ['Monetary', 'Fiscal'], top: 32, rowH: 46, headY: 14, rows: [
      ['Who decides', ['independent central bank'], ['elected government']],
      ['Main tools', ['interest rate, money supply'], ['G and taxation']],
      ['Timing', ['quick to change; effect', 'takes 12 to 18 months'], ['slow to decide and', 'slow to take effect']],
      ['Weak spot', ['weak in a deep slump:', 'people will not borrow'], ['crowding out; builds', 'government debt']],
      ['Targets', ['inflation, often about 2%'], ['jobs, growth, fairness']]] });
    return s;
  })());

  window.PACK_FIGS.monetary = [
    { at: KEY, kind: 'svg', svg: monChain, cap: 'The transmission chain for monetary policy. Interest rate, then borrowing and spending, then AD, then output, jobs and inflation.' },
    { at: KEY, kind: 'svg', svg: monTools, cap: 'The four tools, each with its expansionary and contractionary use.' },
    { at: KEY, kind: 'svg', svg: monFis, cap: 'Monetary against fiscal policy. Useful for any question that asks you to compare or evaluate the two.' },
    S('monetary', 6, KEY, 'The money market: the interest rate is set where money demand meets a fixed money supply', 'Money market diagram with vertical money supply, downward money demand and the equilibrium interest rate'),
    S('monetary', 11, KEY, 'Expansionary monetary policy in three linked diagrams: more money, lower interest rate, higher AD', 'Money market, loanable funds and AD-AS diagrams linked together for expansionary monetary policy'),
    S('monetary', 15, TIPS, 'The three tools ranked by how often they are used: open market operations most, reserve ratio rarely, discount rate sometimes', 'Table of the relative importance of open market operations, the reserve ratio and the discount rate')
  ];

  // ---------- Supply-side policies ----------
  const dsVsSs = svg(640, 298, 'Demand-side policies shift AD in the short run; supply-side policies shift LRAS in the long run', (() => {
    let s = grid({ colX: [100, 370], heads: ['Demand-side', 'Supply-side'], top: 32, rowH: 46, headY: 14, rows: [
      ['Shifts', ['AD'], ['LRAS (and SRAS)']],
      ['Main tools', ['fiscal and monetary', 'policy'], ['tax reform, training,', 'deregulation, infrastructure']],
      ['Aim', ['close an output gap', 'in the short run'], ['raise potential output', 'in the long run']],
      ['Price level', ['rises when AD rises', 'near full employment'], ['falls, or rises less:', 'growth without inflation']],
      ['Speed', ['fairly quick'], ['slow: time lags of years']]] });
    s += T(2, 286, 'Some supply-side spending, such as schools and roads, also lifts AD in the short run.', 'pf-c');
    return s;
  })());

  const mktInt = svg(640, 290, 'Market-based supply-side policies let markets work more freely; interventionist ones have the government invest directly', (() => {
    const col = (x, title, sub, rows) => {
      let s = T(x, 12, title, 'pf-hd') + T(x + 302, 12, sub, 'pf-lab', 'end') + L(x, 30, x + 304, 30, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 30 + i * 40;
        s += T(x, y + 15, r[0], 'pf-n') + T(x, y + 31, r[1], 'pf-s') + L(x, y + 40, x + 304, y + 40);
      });
      return s;
    };
    let s = col(0, 'Market-based', 'government steps back', [['Lower taxes', 'more reward for working, investing'], ['Labour market reform', 'weaker unions and minimum wage rules'],
      ['Deregulation', 'less red tape, more competition'], ['Privatisation', 'the profit motive cuts costs'], ['Trade liberalisation', 'cheaper inputs, more competition']]);
    s += col(336, 'Interventionist', 'government invests', [['Education and training', 'better quality of labour'], ['Healthcare', 'a healthier, more productive workforce'],
      ['Infrastructure', 'roads, ports and broadband cut costs'], ['Research and development', 'new technology, higher productivity']]);
    s += T(2, 278, 'Market-based costs the budget less; interventionist spending is costly but targets weak spots.', 'pf-c');
    return s;
  })());

  const policyFactor = svg(640, 240, 'Each supply-side policy improves a factor of production, and together they shift LRAS to the right', (() => {
    const rows = [['Quality of labour', 'training, education, health'], ['Quantity of labour', 'lower income tax, reform'], ['Capital', 'investment incentives, roads'],
      ['Technology', 'R&D spending, trade opening'], ['Competition', 'deregulation, privatisation']];
    let s = T(2, 12, 'Factor improved', 'pf-lab') + T(148, 12, 'Policies that do it', 'pf-lab') + L(0, 26, 640, 26, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 48 + i * 36;
      s += T(2, y, r[0], 'pf-n') + T(148, y, r[1], 'pf-s') + L(366, y, 436, y, 'pf-ink');
    });
    s += L(436, 48, 436, 192, 'pf-ink') + Arr([[436, 120], [474, 120]]);
    s += R(476, 84, 162, 72, 'pf-foc') + T(557, 108, 'LRAS shifts right', 'pf-f', 'middle') + TL(557, 128, ['more output without', 'extra inflation'], 'pf-s', 'middle', 15);
    s += T(2, 232, 'Cap the answer with an evaluation point: time lags, cost to the budget, or effects on inequality.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.supplyside = [
    { at: KEY, kind: 'svg', svg: dsVsSs, cap: 'Demand-side and supply-side policies compared. The key difference: which curve moves, and how quickly.' },
    { at: KEY, kind: 'svg', svg: mktInt, cap: 'Market-based and interventionist policies, each with its reason. Name which kind you are discussing in the exam.' },
    { at: KEY, kind: 'svg', svg: policyFactor, cap: 'Link every policy to the factor of production it improves; that is the step that earns marks.' },
    S('supplyside', 4, KEY, 'Supply-side policies in brief: market-based and interventionist, and the LRAS shift they aim for', 'Notes on supply-side policies with a diagram of AD, SRAS and two LRAS curves'),
    S('supplyside', 3, KEY, 'Market-based against interventionist policies, with examples, strengths and weaknesses', 'Two tables of market-based and interventionist supply-side policies'),
    S('supplyside', 11, TIPS, 'Evaluating supply-side policies: advantages and disadvantages', 'Table of advantages and disadvantages of supply-side policies')
  ];
})();
