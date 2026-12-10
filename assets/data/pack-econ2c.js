// Revision pack figures for Economics microeconomics part C (HL theory of the firm and market structures).
// See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('econ', deck, n, at, cap, alt);
  const M = '−', X = '×', D = '÷';

  // A row-per-measure number table: columns are centred at cx(i); rows are [label, [values], focalIndex].
  const numTable = (o) => {
    let s = '';
    o.heads.forEach((h, i) => { s += T(o.cx(i), o.headY, h, 'pf-hd', 'middle'); });
    s += L(0, o.top, 640, o.top, 'pf-ink');
    o.rows.forEach((r, ri) => {
      const y = o.top + ri * o.rowH, cy = y + o.rowH / 2;
      s += T(2, cy, r[0], 'pf-c');
      r[1].forEach((v, i) => { s += T(o.cx(i), cy, v, i === r[2] ? 'pf-f' : 'pf-t', 'middle'); });
      s += L(0, y + o.rowH, 640, y + o.rowH);
    });
    return s;
  };

  // ---------------------------------------------------------------- costs
  // Worked cost table: every curve from one set of numbers.
  const costTable = svg(640, 278, 'Worked table of fixed, variable, total, average and marginal cost for one to six units', (() => {
    const vc = [40, 70, 90, 120, 170, 240], fc = 120;
    const tc = vc.map(v => v + fc), q = [1, 2, 3, 4, 5, 6];
    const afc = q.map(n => fc / n), avc = q.map((n, i) => vc[i] / n), atc = q.map((n, i) => tc[i] / n);
    const mc = tc.map((t, i) => t - (i ? tc[i - 1] : fc));
    const cols = [['Q', ''], ['FC', ''], ['VC', ''], ['TC', 'FC + VC'], ['AFC', 'FC ' + D + ' Q'], ['AVC', 'VC ' + D + ' Q'], ['ATC', 'TC ' + D + ' Q'], ['MC', 'ΔTC ' + D + ' ΔQ']];
    const cx = i => 40 + i * 80;
    let s = cols.map((c, i) => T(cx(i), 12, c[0], 'pf-hd', 'middle') + T(cx(i), 32, c[1], 'pf-lab', 'middle')).join('') + L(0, 46, 640, 46, 'pf-ink');
    q.forEach((n, k) => {
      const y = 46 + k * 26, cy = y + 13;
      const row = [n, fc, vc[k], tc[k], afc[k], avc[k], atc[k], mc[k]];
      row.forEach((v, i) => { s += T(cx(i), cy, String(v), i === 0 ? 'pf-n' : (i === 6 && k === 4 ? 'pf-f' : 'pf-t'), 'middle'); });
      s += L(0, y + 26, 640, y + 26);
    });
    s += T(2, 226, 'Fixed cost is 120 at every output. MC is the extra cost of one more unit.', 'pf-c');
    s += T(2, 248, 'At the 5th unit MC (50) is below ATC, so ATC falls to 58; at the 6th, MC (70) is above it.', 'pf-c');
    return s;
  })());

  // The MC rule as a spectrum along output.
  const mcRule = svg(640, 222, 'Marginal cost below average cost pulls the average down, above it pulls the average up, and MC cuts ATC at its minimum', (() => {
    let s = T(2, 12, 'Output', 'pf-lab') + Arr([[56, 12], [636, 12]]);
    s += L(150, 12, 150, 44) + L(396, 12, 396, 44) + L(566, 12, 566, 44);
    s += R(0, 44, 300, 100, 'pf-box') + R(312, 44, 168, 100, 'pf-foc') + R(492, 44, 148, 100, 'pf-box');
    s += T(16, 66, 'MC below ATC', 'pf-n') + TL(16, 90, ['ATC falls.', 'Unit 5: MC is 50, so ATC', 'drops from 60 to 58.'], 'pf-s', 'start', 17);
    s += T(328, 66, 'MC = ATC', 'pf-f') + TL(328, 90, ['ATC is at its', 'lowest point.'], 'pf-s');
    s += T(508, 66, 'MC above ATC', 'pf-n') + TL(508, 90, ['ATC rises.', 'Unit 6: MC 70.'], 'pf-s');
    s += T(2, 182, 'Why', 'pf-c') + T(52, 182, 'Like a class average: a mark below it pulls it down, a mark above pulls it up.', 'pf-t');
    s += T(2, 206, 'Same rule for AVC: MC cuts AVC at its lowest point too.', 'pf-c');
    return s;
  })());

  // Fixed against variable costs.
  const fixVar = svg(640, 286, 'Fixed costs do not change with output; variable costs rise with output; total cost is the two added together', (() => {
    let s = T(0, 12, 'Fixed costs (FC)', 'pf-hd') + T(336, 12, 'Variable costs (VC)', 'pf-hd');
    s += T(2, 36, 'do not change with output', 'pf-c') + T(338, 36, 'rise as output rises', 'pf-c');
    s += L(0, 52, 640, 52, 'pf-ink') + L(320, 8, 320, 190);
    ['Rent on the factory', 'Insurance', 'Salaries of managers', 'Interest on loans', 'Depreciation of machines'].forEach((t, i) => { s += T(2, 74 + i * 26, t); });
    ['Raw materials', 'Energy used by the machines', 'Piece-rate wages', 'Packaging', 'Delivery costs'].forEach((t, i) => { s += T(338, 74 + i * 26, t); });
    s += R(130, 206, 380, 34, 'pf-foc') + T(320, 223, 'Total cost = fixed cost + variable cost', 'pf-f', 'middle');
    s += T(2, 264, 'In the long run there are no fixed costs: every factor can be changed.', 'pf-c');
    return s;
  })());

  // ---------------------------------------------------------------- lrac
  const srLr = svg(640, 270, 'Short run against long run: fixed factors, cost curve, reason for the U shape and an example', (() => {
    let s = grid({ colX: [140, 390], heads: ['Short run', 'Long run'], top: 32, rowH: 46, headY: 14, rows: [
      ['Factors', ['at least one is fixed', '(usually capital)'], ['all factors can', 'be changed']],
      ['Cost curve', ['SRAC, one for each', 'plant size'], ['LRAC: the envelope of', 'all the SRAC curves']],
      ['Why it is U-shaped', ['diminishing', 'marginal returns'], ['economies, then', 'diseconomies of scale']],
      ['Example', ['one oven: hire', 'more bakers'], ['build a bigger bakery', 'or buy more ovens']]] });
    s += T(2, 250, 'Do not mix them up: diminishing returns is short run; diseconomies of scale is long run.', 'pf-c');
    return s;
  })());

  const scaleTypes = svg(640, 238, 'Internal economies of scale, external economies of scale and diseconomies of scale compared', (() => {
    const cols = [
      [0, 'Internal economies', 'as the firm grows', ['Technical: bigger machines', 'Purchasing: bulk discounts', 'Financial: cheaper loans', 'Managerial: specialists', 'Spreading fixed costs'], 'move down along the LRAC', 'pf-c'],
      [244, 'External economies', 'as the industry grows', ['Skilled labour pool nearby', 'Suppliers set up close by', 'Better roads and ports', 'Colleges train the skills'], 'shift the whole LRAC down', 'pf-f'],
      [468, 'Diseconomies', 'as the firm grows too big', ['Coordination gets harder', 'Communication slows', 'Staff feel remote', 'Control costs more'], 'move up along the LRAC', 'pf-c']];
    let s = '';
    cols.forEach(c => {
      s += T(c[0], 12, c[1], 'pf-hd') + T(c[0] + 2, 34, c[2], 'pf-c') + L(c[0], 50, c[0] + 170, 50, 'pf-ink');
      c[3].forEach((t, i) => { s += T(c[0], 72 + i * 24, t, 'pf-s'); });
      s += T(c[0] + 2, 212, c[4], c[5]);
    });
    s += L(230, 8, 230, 226) + L(454, 8, 454, 226);
    return s;
  })());

  const scaleWorked = svg(640, 226, 'Worked example: average cost falls with output, is lowest around 400 to 600 units, then rises', (() => {
    const cx = i => 170 + i * 105;
    let s = '';
    s += L(cx(0) - 20, 36, cx(2) - 4, 36, 'pf-ink') + T((cx(0) + cx(2)) / 2 - 12, 20, 'economies of scale', 'pf-s', 'middle');
    s += L(cx(2) + 4, 36, cx(3) + 20, 36, 'pf-ink') + TL((cx(2) + cx(3)) / 2 + 12, 10, ['minimum', 'efficient scale'], 'pf-f', 'middle', 16);
    s += L(cx(3) + 28, 36, cx(4) + 22, 36, 'pf-ink') + T(cx(4) + 22, 20, 'diseconomies', 'pf-s', 'end');
    s += numTable({ cx, heads: [], headY: 0, top: 48, rowH: 40, rows: [
      ['Output (units)', ['100', '200', '400', '600', '800']],
      ['Total cost ($)', ['5,000', '8,000', '12,000', '18,000', '28,800']],
      ['Average cost ($)', ['50', '40', '30', '30', '36'], 2]] });
    s += T(2, 190, 'Average cost = total cost ' + D + ' output. Lowest at 30, then it rises to 36.', 'pf-c');
    s += T(2, 212, 'The lowest point on the LRAC is the minimum efficient scale.', 'pf-c');
    return s;
  })());

  // ---------------------------------------------------------------- prod
  const prodTable = svg(640, 252, 'Worked table: total, average and marginal product for one to seven workers', (() => {
    const tp = [0, 10, 30, 51, 64, 75, 84, 91];
    const w = [1, 2, 3, 4, 5, 6, 7];
    const ap = w.map(n => tp[n] / n), mp = w.map(n => tp[n] - tp[n - 1]);
    const cx = i => 196 + i * 62;
    let s = T(2, 12, 'Workers', 'pf-c') + w.map((n, i) => T(cx(i), 12, String(n), 'pf-hd', 'middle')).join('');
    s += numTable({ cx, heads: [], headY: 0, top: 28, rowH: 34, rows: [
      ['Total product', w.map(n => String(tp[n]))],
      ['AP = TP ' + D + ' workers', ap.map(String), 2],
      ['MP = ΔTP ' + D + ' Δworkers', mp.map(String), 2]] });
    s += T(2, 150, 'MP of the 4th worker', 'pf-n') + T(196, 150, '64 ' + M + ' 51 = 13', 'pf-t');
    s += T(2, 174, 'AP of 5 workers', 'pf-n') + T(196, 174, '75 ' + D + ' 5 = 15', 'pf-t');
    s += T(2, 206, 'MP peaks at the 3rd worker (21): diminishing returns begin with the 4th.', 'pf-c');
    s += T(2, 228, 'MP then falls below AP (13 against 17), so AP starts to fall.', 'pf-c');
    return s;
  })());

  const prodCost = svg(640, 272, 'Production mirrors cost: rising marginal product means falling marginal cost, and the peak of average product is the minimum of AVC', (() => {
    let s = T(0, 12, 'Production (output per worker)', 'pf-hd') + T(640, 12, 'Costs (per unit)', 'pf-hd', 'end');
    const rows = [
      ['MP is rising', ['each extra worker', 'adds more output'], 'MC is falling', ['each extra unit', 'costs less to make']],
      ['MP is falling', ['diminishing marginal', 'returns have begun'], 'MC is rising', ['each extra unit', 'costs more to make']],
      ['MP = AP', ['AP is at its peak'], 'MC = AVC', ['AVC is at its minimum']]];
    rows.forEach((r, i) => {
      const y = 34 + i * 72, f = i === 2;
      s += R(0, y, 220, 62, f ? 'pf-foc' : 'pf-box') + T(12, y + 16, r[0], f ? 'pf-f' : 'pf-n') + TL(12, y + 36, r[1], 'pf-s', 'start', 15);
      s += T(320, y + 23, 'so', 'pf-lab', 'middle') + Arr([[220, y + 31], [420, y + 31]]);
      s += R(420, y, 220, 62, f ? 'pf-foc' : 'pf-box') + T(432, y + 16, r[2], f ? 'pf-f' : 'pf-n') + TL(432, y + 36, r[3], 'pf-s', 'start', 15);
    });
    s += T(2, 258, 'The U-shape of the cost curves comes from diminishing returns. It is a short-run idea.', 'pf-c');
    return s;
  })());

  // ---------------------------------------------------------------- revenue
  const revTable = svg(640, 214, 'Worked table: price, total revenue and marginal revenue as quantity rises from one to eight', (() => {
    const q = [1, 2, 3, 4, 5, 6, 7, 8], p = q.map(n => 10 - n), tr = q.map((n, i) => p[i] * n);
    const mr = tr.map((t, i) => t - (i ? tr[i - 1] : 0));
    const f = n => (n < 0 ? M + Math.abs(n) : String(n));
    const cx = i => 168 + i * 66;
    let s = T(2, 12, 'Quantity sold', 'pf-c') + q.map((n, i) => T(cx(i), 12, String(n), 'pf-hd', 'middle')).join('');
    s += numTable({ cx, heads: [], headY: 0, top: 28, rowH: 34, rows: [
      ['Price = AR', p.map(String)],
      ['TR = P ' + X + ' Q', tr.map(String), 4],
      ['MR = ΔTR ' + D + ' ΔQ', mr.map(f)]] });
    s += T(2, 150, 'Price falls by 1 for each extra unit: AR is the demand curve.', 'pf-c');
    s += T(2, 172, 'MR falls by 2 each time, twice as fast as AR.', 'pf-c');
    s += T(2, 194, 'TR peaks at 25, just where MR turns negative.', 'pf-c');
    return s;
  })());

  const revElast = svg(640, 266, 'Where on the demand curve a firm is: marginal revenue, elasticity, effect on total revenue and what to do', (() => {
    let s = T(130, 12, 'Upper half of D', 'pf-lab') + T(636, 12, 'Lower half of D', 'pf-lab', 'end') + Arr([[130, 28], [636, 28]]);
    s += grid({ colX: [130, 250, 370, 510], heads: ['MR is', 'Demand is', 'TR when Q rises', 'To raise TR'], top: 74, rowH: 54, headY: 54, rows: [
      ['High price', ['positive'], ['elastic', 'PED > 1'], ['TR rises'], ['cut the price']],
      ['Midpoint', ['zero'], ['unit elastic', 'PED = 1'], ['TR is at its', 'maximum'], ['stay here']],
      ['Low price', ['negative'], ['inelastic', 'PED < 1'], ['TR falls'], ['raise the price']]] });
    s += T(2, 252, 'Revenue is not profit: profit = TR ' + M + ' TC.', 'pf-c');
    return s;
  })());

  // ---------------------------------------------------------------- perfcomp
  const pcMap = svg(640, 258, 'Perfect competition: each assumption and what follows from it', (() => {
    let s = T(0, 12, 'Assumption', 'pf-hd') + T(640, 12, 'What follows', 'pf-hd', 'end');
    const rows = [
      ['Many small firms', 'Each firm is a price taker:', 'P = AR = MR', true],
      ['Identical product', 'No brands, no loyalty:', 'buyers switch freely', false],
      ['Free entry and exit', 'Supernormal profit is competed', 'away: normal profit in the long run', true],
      ['Perfect information', 'One price across the market', '', false]];
    rows.forEach((r, i) => {
      const y = 30 + i * 56;
      s += R(0, y, 210, 42, r[3] ? 'pf-foc' : 'pf-box') + T(14, y + 21, r[0], r[3] ? 'pf-f' : 'pf-n');
      s += Arr([[210, y + 21], [300, y + 21]]);
      s += T(312, y + (r[2] ? 13 : 21), r[1], 'pf-t') + (r[2] ? T(312, y + 31, r[2], 'pf-t') : '');
    });
    return s;
  })());

  const pcPrice = svg(640, 290, 'Perfect competitive firm: what happens at each price level compared with ATC and AVC', (() => {
    let s = T(128, 12, 'High price', 'pf-lab') + T(636, 12, 'Low price', 'pf-lab', 'end') + Arr([[128, 28], [636, 28]]);
    s += grid({ colX: [128, 258, 390, 520], heads: ['P above ATC', 'P = ATC', 'AVC < P < ATC', 'P below AVC'], top: 74, rowH: 50, headY: 54, rows: [
      ['Profit', ['supernormal'], ['normal'], ['a loss'], ['a bigger loss']],
      ['Short run', ['produce at', 'MC = MR'], ['produce at', 'MC = MR'], ['keep producing:', 'covers AVC'], ['shut down']],
      ['Long run', ['firms enter,', 'price falls'], ['equilibrium:', 'P = min ATC'], ['firms leave,', 'price rises'], ['all firms', 'leave']]] });
    s += T(2, 266, 'Short run: shut down if P < AVC. Long run: leave if P < ATC.', 'pf-c');
    return s;
  })());

  const pcAdjust = svg(640, 236, 'Perfect competition adjusts in the long run: entry removes supernormal profit, exit removes losses', (() => {
    const lane = (y, label, steps, last) => {
      let s = T(2, y, label, 'pf-c');
      steps.forEach((t, i) => {
        const x = i * 132, f = i === 4;
        s += R(x, y + 16, 112, 56, f ? 'pf-foc' : 'pf-box') + TL(x + 10, y + 32, t, f ? 'pf-f' : 'pf-s', 'start', 16);
        if (i < 4) s += Arr([[x + 112, y + 44], [x + 132, y + 44]]);
      });
      return s;
    };
    return lane(10, 'Supernormal profit', [['Price is above', 'ATC, so profit', 'is supernormal'], ['New firms', 'enter the market'], ['Market supply', 'shifts right'], ['Price falls'], ['P = min ATC:', 'normal profit']]) +
      lane(116, 'Losses', [['Price is below', 'ATC, so firms', 'make a loss'], ['Some firms', 'leave the market'], ['Market supply', 'shifts left'], ['Price rises'], ['P = min ATC:', 'normal profit']]);
  })());

  // ---------------------------------------------------------------- imperfect
  const structures = svg(640, 408, 'Perfect competition, monopolistic competition, oligopoly and monopoly compared on eight features', (() => {
    let s = T(96, 12, 'Less market power', 'pf-lab') + T(636, 12, 'More market power', 'pf-lab', 'end') + Arr([[96, 28], [636, 28]]);
    s += grid({ colX: [96, 232, 366, 506], heads: ['Perfect', 'Monopolistic', 'Oligopoly', 'Monopoly'], top: 70, rowH: 40, headY: 52, rows: [
      ['Firms', ['many'], ['many'], ['a few'], ['one']],
      ['Product', ['identical'], ['differentiated'], ['either'], ['unique']],
      ['Barriers', ['none'], ['low'], ['high'], ['very high']],
      ['Price', ['price taker'], ['some power'], ['interdependent'], ['price maker']],
      ['Demand', ['horizontal'], ['downward,', 'fairly elastic'], ['kinked', '(standard model)'], ['downward', '(market demand)']],
      ['Profit (LR)', ['normal'], ['normal'], ['abnormal', 'possible'], ['abnormal']],
      ['Efficiency', ['both, in the', 'long run'], ['neither:', 'spare capacity'], ['usually', 'neither'], ['usually', 'neither']],
      ['Example', ['wheat farming'], ['salons,', 'restaurants'], ['airlines,', 'mobile networks'], ['patent holders,', 'local utilities']]] });
    return s;
  })());

  const whichStructure = svg(640, 308, 'Which market structure? Three questions in order: one seller, a few interdependent firms, differentiated products', (() => {
    const Q = [['Is there only one seller?', 'Monopoly', 'one firm; barriers; price maker', false],
      ['A few large firms that watch each other?', 'Oligopoly', 'interdependent; kinked demand', true],
      ['Many firms, differentiated products?', 'Monopolistic competition', 'low barriers; normal profit in LR', false]];
    let s = '';
    Q.forEach((q, i) => {
      const y = 8 + i * 84;
      s += R(0, y, 320, 44, 'pf-box') + T(14, y + 22, q[0], 'pf-t');
      s += T(350, y + 12, 'yes', 'pf-lab', 'middle') + Arr([[320, y + 22], [380, y + 22]]);
      s += R(380, y, 260, 44, q[3] ? 'pf-foc' : 'pf-box') + T(392, y + 15, q[1], q[3] ? 'pf-f' : 'pf-n') + T(392, y + 32, q[2], 'pf-s');
      s += T(166, y + 66, 'no', 'pf-lab') + Arr([[160, y + 44], [160, y + 84]]);
    });
    s += R(0, 260, 320, 44, 'pf-soft') + T(14, 282, 'Many firms, identical product', 'pf-t');
    s += Arr([[320, 282], [380, 282]]) + R(380, 260, 260, 44, 'pf-box') + T(392, 275, 'Perfect competition', 'pf-n') + T(392, 292, 'price takers; P = MC in LR', 'pf-s');
    return s;
  })());

  const impEval = svg(640, 190, 'Possible benefits and costs of imperfect competition and the usual responses', (() => {
    let s = T(0, 12, 'Possible benefits', 'pf-hd') + T(336, 12, 'Possible costs', 'pf-hd') + L(0, 30, 640, 30, 'pf-ink') + L(320, 8, 320, 134);
    ['Economies of scale lower costs', 'Profit funds research (dynamic efficiency)', 'More variety for consumers'].forEach((t, i) => { s += T(2, 52 + i * 26, t); });
    ['Higher price, lower output', 'Allocative inefficiency: P > MC', 'X-inefficiency: less pressure on costs', 'More unequal incomes'].forEach((t, i) => { s += T(338, 52 + i * 26, t); });
    s += L(0, 146, 640, 146) + T(2, 168, 'Responses', 'pf-c') + T(96, 168, 'competition policy, price caps, merger control, nationalisation');
    return s;
  })());

  // ---------------------------------------------------------------- moncomp
  const mcLanes = svg(640, 252, 'Monopolistic competition in the long run: abnormal profit attracts entry, losses cause exit, both end at normal profit', (() => {
    const lane = (y, label, steps) => {
      let s = T(2, y, label, 'pf-c');
      steps.forEach((t, i) => {
        const x = i * 166.67, f = i === 3;
        s += R(x, y + 16, 140, 66, f ? 'pf-foc' : 'pf-box') + TL(x + 10, y + 36, t, f ? 'pf-f' : 'pf-s', 'start', 16);
        if (i < 3) s += Arr([[x + 140, y + 49], [x + 166.67, y + 49]]);
      });
      return s;
    };
    return lane(10, 'Short run: abnormal profit', [['AR above ATC:', 'abnormal profit'], ['No barriers, so', 'new firms enter'], ['Demand for each', 'firm shifts left', 'and flattens'], ['AR = ATC:', 'normal profit']]) +
      lane(124, 'Short run: a loss', [['AR below ATC:', 'a loss'], ['Some firms', 'leave the market'], ['Demand for each', 'firm shifts right', 'and steepens'], ['AR = ATC:', 'normal profit']]) +
      T(2, 238, 'Same story as perfect competition, but each firm keeps a downward-sloping demand curve.', 'pf-c');
  })());

  const mcVsPc = svg(640, 314, 'Perfect competition and monopolistic competition compared: both earn normal profit but only one is efficient', (() => {
    let s = grid({ colX: [150, 390], heads: ['Perfect competition', 'Monopolistic competition'], top: 32, rowH: 40, headY: 14, rows: [
      ['Product', ['identical'], ['differentiated: brand, location']],
      ['Demand curve', ['horizontal: price taker'], ['downward, fairly elastic']],
      ['Barriers to entry', ['none'], ['none or low']],
      ['Long-run profit', ['normal'], ['normal']],
      ['Price against MC', ['P = MC'], ['P > MC']],
      ['Long-run output', ['at minimum ATC'], ['below minimum ATC: spare capacity']]] });
    s += T(2, 290, 'Both end at normal profit; only perfect competition is allocatively and productively efficient.', 'pf-c');
    return s;
  })());

  const mcProfit = svg(640, 232, 'Abnormal profit and loss for a monopolistically competitive firm with a worked hairdresser example', grid({ colX: [140, 390], heads: ['Abnormal profit', 'Loss'], top: 32, rowH: 48, headY: 14, rows: [
    ['Test', ['AR above ATC'], ['AR below ATC']],
    ['Size', ['(AR ' + M + ' ATC) ' + X + ' Q'], ['(ATC ' + M + ' AR) ' + X + ' Q']],
    ['Example', ['AR $40, ATC $30, Q 250:', '$2,500 profit'], ['AR $30, ATC $35, Q 150:', '$750 loss']],
    ['Then', ['new firms enter,', 'demand shifts left'], ['firms leave,', 'demand shifts right']]] }));

  // ---------------------------------------------------------------- monopoly
  const monoWorked = svg(640, 292, 'Worked monopoly example: demand P = 100 minus Q, MC = 20; monopoly output 40 at price 60 against competitive output 80', (() => {
    const st = [
      ['Demand and MR', 'P = 100 ' + M + ' Q, so MR = 100 ' + M + ' 2Q', '', false],
      ['Profit-maximising output', 'MR = MC: 100 ' + M + ' 2Q = 20', 'Q = 40', false],
      ['Price from the demand curve', 'P = 100 ' + M + ' 40', 'P = 60', true],
      ['Supernormal profit', '(60 ' + M + ' 20) ' + X + ' 40', '$1,600', false],
      ['Competitive output', 'P = MC: 100 ' + M + ' Q = 20', 'Q = 80', false],
      ['Deadweight loss', '½ ' + X + ' (60 ' + M + ' 20) ' + X + ' (80 ' + M + ' 40)', '$800', true]];
    let s = T(2, 10, 'Take MC = ATC = 20 at every output.', 'pf-c') + L(14, 40, 14, 40 + 5 * 42, 'pf-ink');
    st.forEach((r, i) => {
      const y = 40 + i * 42;
      s += C(14, y, 11, r[3] ? 'pf-dotf' : 'pf-dot') + T(14, y + 1, String(i + 1), r[3] ? 'pf-f' : 'pf-n', 'middle');
      s += T(40, y, r[0], 'pf-n') + T(250, y, r[1], 'pf-t') + T(636, y, r[2], r[3] ? 'pf-f' : 'pf-n', 'end');
      if (i < 5) s += L(40, y + 21, 640, y + 21);
    });
    s += T(2, 282, 'The monopolist sells less (40 against 80) at a higher price (60 against 20).', 'pf-c');
    return s;
  })());

  const monoVsPc = svg(640, 330, 'Monopoly compared with long-run perfect competition: price, output, profit and efficiency', (() => {
    let s = grid({ colX: [140, 390], heads: ['Perfect competition (LR)', 'Monopoly'], top: 32, rowH: 48, headY: 14, rows: [
      ['Price', ['= MC: allocatively', 'efficient'], ['above MC (P > MC):', 'not allocatively efficient']],
      ['Output', ['higher'], ['lower: output is restricted']],
      ['Profit', ['normal only'], ['supernormal, protected', 'by barriers to entry']],
      ['Costs', ['at minimum ATC'], ['may be higher: less', 'pressure to cut costs']],
      ['Innovation', ['little spare profit', 'to fund it'], ['profit can fund R&D;', 'economies of scale']]] });
    s += T(2, 296, 'For: scale economies, innovation. Against: high price, deadweight loss. Fix: price caps.', 'pf-c');
    return s;
  })());

  // ---------------------------------------------------------------- oligopoly
  const kinkLogic = svg(640, 264, 'Kinked demand: rivals ignore a price rise but match a price cut, so demand is elastic above the kink and inelastic below it', (() => {
    let s = T(0, 12, 'Your move', 'pf-lab') + T(206, 12, 'What rivals do', 'pf-lab') + T(464, 12, 'Result for you', 'pf-lab');
    const rows = [
      ['You raise price', ['Rivals do not follow:', 'they keep their prices'], ['You lose many customers:', 'demand is elastic', 'above the kink']],
      ['You cut price', ['Rivals match the cut', 'to keep their share'], ['You gain few customers:', 'demand is inelastic', 'below the kink']]];
    rows.forEach((r, i) => {
      const y = 30 + i * 80;
      s += R(0, y, 150, 62, 'pf-box') + T(14, y + 31, r[0], 'pf-n');
      s += Arr([[150, y + 31], [200, y + 31]]);
      s += R(200, y, 210, 62, 'pf-box') + TL(212, y + 22, r[1], 'pf-s', 'start', 17);
      s += Arr([[410, y + 31], [456, y + 31]]);
      s += R(456, y, 184, 62, 'pf-box') + TL(466, y + 15, r[2], 'pf-s', 'start', 16);
    });
    s += R(0, 198, 640, 46, 'pf-foc') + T(320, 221, 'Kink at today’s price: MR has a gap, so a cost change leaves price unchanged.', 'pf-f', 'middle');
    return s;
  })());

  const concRatio = svg(640, 226, 'Four-firm concentration ratio worked example: shares of 30, 25, 20 and 10 percent give 85 percent', (() => {
    const segs = [['A 30%', 180], ['B 25%', 150], ['C 20%', 120], ['D 10%', 60]];
    let s = T(2, 12, 'Four-firm concentration ratio: the combined market share of the largest four firms.', 'pf-c');
    let x = 20;
    segs.forEach(g => { s += R(x, 32, g[1], 44, 'pf-box') + T(x + g[1] / 2, 55, g[0], 'pf-n', 'middle'); x += g[1]; });
    s += R(x, 32, 90, 44, 'pf-soft') + T(x + 45, 55, 'others 15%', 'pf-s', 'middle');
    s += L(20, 92, 530, 92, 'pf-ink') + L(20, 86, 20, 92, 'pf-ink') + L(530, 86, 530, 92, 'pf-ink');
    s += T(275, 108, 'the largest four firms', 'pf-s', 'middle');
    s += T(2, 148, 'Worked', 'pf-c') + T(80, 148, 'CR4 = 30 + 25 + 20 + 10 =', 'pf-n') + T(284, 148, '85%', 'pf-big');
    s += T(2, 184, 'A high ratio means a few firms dominate: an oligopoly.', 'pf-t');
    s += T(2, 208, 'Class examples: sugar 99%, tobacco 99%, gas distribution 82%, confectionery 81%.', 'pf-c');
    return s;
  })());

  const oligoChain = svg(640, 226, 'Oligopoly: few large firms and high barriers make firms interdependent, which leads to sticky prices, non-price competition or collusion', (() => {
    let s = R(0, 80, 170, 64, 'pf-box') + TL(12, 102, ['Few large firms', 'and high barriers', 'to entry'], 'pf-s', 'start', 17);
    s += Arr([[170, 112], [210, 112]]);
    s += R(210, 80, 170, 64, 'pf-foc') + T(222, 98, 'Interdependence', 'pf-f') + TL(222, 118, ['each firm must guess', 'its rivals’ reaction'], 'pf-s', 'start', 15);
    const out = [['Sticky prices', 'kinked demand curve'], ['Non-price competition', 'ads, quality, branding'], ['Collusion', 'fix price or output']];
    out.forEach((o, i) => {
      const y = 8 + i * 78, cy = y + 26;
      s += R(440, y, 200, 52, 'pf-box') + T(452, y + 18, o[0], 'pf-n') + T(452, y + 37, o[1], 'pf-s');
      s += Arr(i === 1 ? [[380, 112], [440, 112]] : [[380, 112], [410, 112], [410, cy], [440, cy]]);
    });
    return s;
  })());

  // ---------------------------------------------------------------- gametheory
  const payoff = svg(640, 262, 'Prisoner’s dilemma payoff matrix for two firms with the Nash equilibrium where both cut price', (() => {
    let s = T(2, 12, 'Payoffs in $m, written A then B.', 'pf-c');
    s += T(198, 44, 'B keeps price high', 'pf-n', 'middle') + T(336, 44, 'B cuts price', 'pf-n', 'middle');
    s += T(2, 100, 'A keeps', 'pf-n') + T(2, 117, 'price high', 'pf-n') + T(2, 182, 'A cuts', 'pf-n') + T(2, 199, 'price', 'pf-n');
    const cell = (x, y, a, b, f) => R(x, y, 130, 72, f ? 'pf-foc' : 'pf-box') + T(x + 65, y + 30, 'A: $' + a + 'm', f ? 'pf-f' : 'pf-t', 'middle') + T(x + 65, y + 50, 'B: $' + b + 'm', f ? 'pf-f' : 'pf-t', 'middle');
    s += cell(132, 62, 10, 10, false) + cell(270, 62, 2, 14, false) + cell(132, 142, 14, 2, false) + cell(270, 142, 5, 5, true);
    s += T(336, 228, 'Nash equilibrium', 'pf-f', 'middle');
    s += TL(430, 76, ['If B keeps price high,', 'A cuts: 14 beats 10.'], 'pf-s') + TL(430, 124, ['If B cuts price,', 'A cuts: 5 beats 2.'], 'pf-s');
    s += TL(430, 172, ['So cutting is a dominant', 'strategy for both firms.'], 'pf-t');
    s += T(2, 250, 'Both would earn $10m by keeping price high, but each is tempted to cut.', 'pf-c');
    return s;
  })());

  const cartel = svg(640, 262, 'How a cartel forms and breaks down, and what helps collusion last', (() => {
    const st = [['Firms agree', ['both keep price high:', '$10m each']], ['Temptation', ['one cheats and cuts:', '$14m for it, $2m for rival']], ['Breakdown', ['both cut price:', '$5m each']]];
    let s = L(100, 22, 540, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 100 + i * 220, f = i === 2;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 56, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 77, c[1], 'pf-s', 'middle');
    });
    s += L(0, 120, 640, 120) + L(320, 128, 320, 252);
    s += T(0, 140, 'What helps collusion last', 'pf-n') + T(336, 140, 'What makes it fall apart', 'pf-n');
    ['Few firms, similar costs', 'High barriers to entry', 'Transparent prices', 'Repeated dealings and punishment'].forEach((t, i) => { s += T(2, 168 + i * 24, t, 'pf-s'); });
    ['Each firm gains by cheating', 'Rivals are hard to monitor', 'Many firms, different costs', 'Open collusion is illegal'].forEach((t, i) => { s += T(338, 168 + i * 24, t, 'pf-s'); });
    return s;
  })());

  // ---------------------------------------------------------------- registry
  window.PACK_FIGS.costs = [
    { at: 'Key idea', kind: 'svg', svg: costTable, cap: 'One set of numbers gives every cost curve: AFC, AVC, ATC are the totals divided by output, MC is the extra cost of the last unit.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: mcRule, cap: 'MC pulls the average towards itself. That is why MC cuts ATC and AVC at their lowest points.' },
    { at: 'Examiner tips', kind: 'svg', svg: fixVar, cap: 'Sort every cost into fixed or variable first: the short run has fixed costs, the long run does not.' }
  ];
  window.PACK_FIGS.lrac = [
    { at: 'Key idea', kind: 'svg', svg: srLr, cap: 'Short run: one factor is fixed and diminishing returns shape the curve. Long run: all factors change and scale shapes the curve.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: scaleTypes, cap: 'Internal economies are a move along the LRAC; external economies shift the whole curve down. Diseconomies are a move up the curve.' },
    { at: 'Examiner tips', kind: 'svg', svg: scaleWorked, cap: 'Average cost falls, bottoms out at the minimum efficient scale, then rises. Read the three zones off the numbers.' }
  ];
  window.PACK_FIGS.prod = [
    { at: 'Key idea', kind: 'svg', svg: prodTable, cap: 'AP is total product divided by workers; MP is the extra output from the last worker. MP peaks first, then cuts AP at its peak.' },
    S('prod', 5, 'Constructing the diagram', 'MP rises, peaks, then falls through the peak of AP.', 'Class slide with the marginal product and average product curves and key terms'),
    { at: 'Examiner tips', kind: 'svg', svg: prodCost, cap: 'Production and cost are mirror images: when MP rises, MC falls; when MP falls, MC rises.' }
  ];
  window.PACK_FIGS.revenue = [
    { at: 'Key idea', kind: 'svg', svg: revTable, cap: 'Price (AR) falls by 1 per unit, MR falls by 2. TR is highest where MR crosses zero.' },
    S('revenue', 5, 'Constructing the diagram', 'TR, AR and MR drawn together: TR peaks where MR = 0, which is also where PED = 1.', 'Class slide showing total revenue, average revenue and marginal revenue curves with elasticity'),
    { at: 'Examiner tips', kind: 'svg', svg: revElast, cap: 'MR positive means demand is elastic, so cutting price raises revenue. MR negative means inelastic: raise the price instead.' }
  ];
  window.PACK_FIGS.perfcomp = [
    { at: 'Key idea', kind: 'svg', svg: pcMap, cap: 'Each assumption has a consequence. Learn the link: many small firms means price taker, so P = AR = MR.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: pcPrice, cap: 'Compare the market price with ATC and AVC to decide: profit, keep producing, or shut down.' },
    { at: 'Examiner tips', kind: 'svg', svg: pcAdjust, cap: 'Entry and exit push price back to the minimum of ATC, so the long run always ends at normal profit.' },
    S('perfcomp', 1, 'Examiner tips', 'The firm and the market for perfect competition on one page.', 'Class slide with the perfect competition firm and market diagrams')
  ];
  window.PACK_FIGS.imperfect = [
    { at: 'Comparing the four market structures', kind: 'svg', svg: structures, cap: 'The four structures in one grid. Read down a column to learn one structure, across a row to compare them.' },
    { at: 'What makes competition imperfect', kind: 'svg', svg: whichStructure, cap: 'Ask the questions in this order: one seller, a few interdependent firms, differentiated products, otherwise perfect competition.' },
    { at: 'Evaluating imperfect competition', kind: 'svg', svg: impEval, cap: 'Evaluate with both sides: scale and innovation against higher prices and inefficiency.' },
    S('imperfect', 11, 'Evaluating imperfect competition', 'Practice: monopolistic competition in profit, loss and the long run, and an allocatively efficient firm.', 'Class worksheet with four diagrams to complete for monopolistic competition and perfect competition')
  ];
  window.PACK_FIGS.moncomp = [
    { at: 'Key idea', kind: 'svg', svg: mcLanes, cap: 'Entry and exit are free, so profit and losses both disappear: the firm ends at AR = ATC, normal profit.' },
    { at: 'Constructing the diagram', kind: 'svg', svg: mcVsPc, cap: 'The one difference that matters: a downward-sloping demand curve, so P > MC and output is below the minimum of ATC.' },
    { at: 'Examiner tips', kind: 'svg', svg: mcProfit, cap: 'Profit or loss is always (AR minus ATC) times Q: the rectangle between the price and the cost curve.' },
    S('moncomp', 3, 'Constructing the diagram', 'Abnormal profit and loss diagrams with the hairdresser example.', 'Class slide with monopolistic competition abnormal profit and loss diagrams and worked calculations')
  ];
  window.PACK_FIGS.monopoly = [
    { at: 'Key idea', kind: 'svg', svg: monoWorked, cap: 'Follow the six steps in order: MR = MC for output, up to demand for price, then profit and the deadweight loss.' },
    S('monopoly', 3, 'Constructing the diagram', 'Monopoly diagram with the profit-maximising and revenue-maximising points marked.', 'Class slide with monopoly demand, MR, MC and AC curves with labelled prices and quantities'),
    { at: 'Examiner tips', kind: 'svg', svg: monoVsPc, cap: 'Against perfect competition the monopolist charges more and sells less, but may gain scale economies and fund innovation.' }
  ];
  window.PACK_FIGS.oligopoly = [
    { at: 'Key idea', kind: 'svg', svg: kinkLogic, cap: 'The kink comes from the reaction of rivals: they ignore a rise but match a cut, so nobody gains by moving price.' },
    S('oligopoly', 8, 'Constructing the diagram', 'The kinked demand curve with the gap in MR.', 'Class slide with the kinked demand curve and marginal revenue gap for an oligopoly'),
    { at: 'Constructing the diagram', kind: 'svg', svg: concRatio, cap: 'Concentration ratio: add up the market shares of the largest firms. A high figure means an oligopoly.' },
    { at: 'Examiner tips', kind: 'svg', svg: oligoChain, cap: 'Interdependence is the key idea: it explains sticky prices, non-price competition and the temptation to collude.' }
  ];
  window.PACK_FIGS.gametheory = [
    { at: 'The prisoner', kind: 'svg', svg: payoff, cap: 'Cutting price is each firm’s best reply whatever the rival does, so both cut and end at $5m each: the Nash equilibrium.' },
    S('imperfect', 2, 'The prisoner', 'The same game from class with two airlines (the class slide uses $15m for the cheating payoff, the notes use $14m).', 'Class slide with a payoff matrix for two airlines choosing high or low price'),
    { at: 'Collusion and cartels', kind: 'svg', svg: cartel, cap: 'A cartel is stable only while cheating is hard to do and easy to punish. Otherwise it slides back to the dilemma.' }
  ];
})();
