// Step-by-step IB calculators. Each calculator lists its inputs and returns the working, line by line,
// so students see how the answer is reached. addTopicCalcs(id) places them on topic pages and formula sheets.
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => { const n = parseFloat(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : NaN; };
  const list = v => String(v).split(/[,;\s]+/).filter(Boolean).map(num);
  const f = (x, d = 2) => Number.isFinite(x) ? x.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : 'not defined';
  const pct = (x, d = 2) => Number.isFinite(x) ? f(x, d) + '%' : 'not defined';
  const bad = (msg, field) => ({ error: msg, field: field || '' });

  // Each entry: title, subject, topics, formula (plain text), fields [key, label, default], calc(values) -> {steps:[[what, working, result]], answer, note, svg}
  const CALCS = {
    elasticity: {
      title: 'Elasticity (PED, YED, PES, XED)', subj: 'econ', topics: ['ped', 'tr', 'yed', 'pes'],
      formula: 'Elasticity = % change in quantity / % change in the cause (price or income)',
      tex: 'PED = \\dfrac{\\%\\Delta Q_d}{\\%\\Delta P} \\quad YED = \\dfrac{\\%\\Delta Q_d}{\\%\\Delta Y}',
      fields: [['kind', 'Type (PED, YED, PES or XED)', 'PED'], ['x1', 'Original price or income', '10'], ['x2', 'New price or income', '12'], ['q1', 'Original quantity', '100'], ['q2', 'New quantity', '80']],
      calc(v) {
        const kind = String(v.kind).trim().toUpperCase(), x1 = num(v.x1), x2 = num(v.x2), q1 = num(v.q1), q2 = num(v.q2);
        if (!['PED', 'YED', 'PES', 'XED'].includes(kind)) return bad('Type must be PED, YED, PES or XED.');
        if ([x1, x2, q1, q2].some(isNaN) || x1 === 0 || q1 === 0) return bad('Enter numbers, and the original values cannot be 0.');
        if (x1 === x2) return bad('The new value must differ from the original, or there is no change to measure.', 'x2');
        const dq = (q2 - q1) / q1 * 100, dx = (x2 - x1) / x1 * 100, e = dq / dx;
        const cause = kind === 'YED' ? 'income' : (kind === 'XED' ? 'price of the other good' : 'price');
        let read = '';
        const unit = Math.abs(Math.abs(e) - 1) < 1e-9; // exactly 1 (allowing for rounding) is the boundary, not either side
        if (kind === 'PED') { const a = Math.abs(e); read = unit ? 'Unit elastic.' : a > 1 ? 'Elastic: buyers react strongly.' : 'Inelastic: buyers hardly react.'; }
        if (kind === 'YED') read = Math.abs(e) < 1e-9 ? 'Zero YED: demand is perfectly income inelastic, neither rising nor falling as income changes.' : e < 0 ? 'Inferior good: demand falls as income rises.' : Math.abs(e - 1) < 1e-9 ? 'Unit income elastic: demand grows at the same rate as income, the boundary between a necessity and a luxury.' : e > 1 ? 'Normal luxury good: demand grows faster than income.' : 'Normal necessity: demand rises less than income.';
        if (kind === 'PES') read = unit ? 'Unit elastic supply.' : e > 1 ? 'Elastic supply.' : 'Inelastic supply.';
        if (kind === 'XED') read = e > 0 ? 'Substitutes: positive XED.' : e < 0 ? 'Complements: negative XED.' : 'Unrelated goods.';
        return { steps: [
          ['% change in quantity', '(' + f(q2) + ' minus ' + f(q1) + ') / ' + f(q1) + ' x 100', pct(dq)],
          ['% change in ' + cause, '(' + f(x2) + ' minus ' + f(x1) + ') / ' + f(x1) + ' x 100', pct(dx)],
          [kind, pct(dq) + ' / ' + pct(dx), f(e, 3)]],
          answer: kind + ' = ' + f(e, 2) + (kind === 'PED' ? ' (read as ' + f(Math.abs(e), 2) + ')' : ''), note: read };
      }
    },
    tax: {
      title: 'Indirect tax: incidence, revenue and welfare loss', subj: 'econ', topics: ['tax', 'subsidy'],
      formula: 'Linear curves: Qd = a minus bP, Qs = c + dP. A specific tax t shifts supply up by t.',
      tex: 'Q_d = a - bP \\quad Q_s = c + d(P - t)',
      fields: [['a', 'Demand: a in Qd = a minus bP', '120'], ['b', 'Demand: b', '2'], ['c', 'Supply: c in Qs = c + dP', '0'], ['d', 'Supply: d', '2'], ['t', 'Tax per unit (use a negative number for a subsidy)', '6']],
      calc(v) {
        const a = num(v.a), b = num(v.b), c = num(v.c), d = num(v.d), t = num(v.t);
        if ([a, b, c, d, t].some(isNaN) || b <= 0 || d <= 0) return bad('Enter numbers, with b and d above 0.');
        const p0 = (a - c) / (b + d), q0 = a - b * p0;
        const pc = (a - c + d * t) / (b + d), pp = pc - t, q1 = a - b * pc;
        if (q1 < 0 || q0 < 0) return bad('These numbers give a negative quantity. Try smaller values.');
        if (p0 < 0 || pc < 0 || pp < 0) return bad('These numbers give a negative price. Try smaller values.');
        const rev = t * q1, cons = (pc - p0) * q1, prod = (p0 - pp) * q1, dwl = 0.5 * Math.abs(t) * Math.abs(q0 - q1);
        const sub = t < 0;
        return { steps: [
          ['Free market price', 'a minus bP = c + dP, so P = (a minus c) / (b + d) = (' + f(a) + ' minus ' + f(c) + ') / (' + f(b) + ' + ' + f(d) + ')', f(p0)],
          ['Free market quantity', f(a) + ' minus ' + f(b) + ' x ' + f(p0), f(q0)],
          ['Price consumers pay', 'a minus bP = c + d(P minus t), so P = (a minus c + dt) / (b + d)', f(pc)],
          [sub ? 'Price producers receive (with the subsidy)' : 'Price producers keep', sub ? f(pc) + ' + ' + f(Math.abs(t)) : f(pc) + ' minus ' + f(t), f(pp)],
          ['New quantity', f(a) + ' minus ' + f(b) + ' x ' + f(pc), f(q1)],
          [sub ? 'Government spending on the subsidy' : 'Government tax revenue', f(Math.abs(t)) + ' x ' + f(q1), f(Math.abs(rev))],
          // With a subsidy the consumer price falls and the producer price rises, so the working is written the other way round to stay positive.
          // These two shares add up to the subsidy spending; the welfare gains are smaller by the welfare loss below.
          [sub ? 'Share of the subsidy passed to consumers' : 'Paid by consumers', sub ? '(' + f(p0) + ' minus ' + f(pc) + ') x ' + f(q1) : '(' + f(pc) + ' minus ' + f(p0) + ') x ' + f(q1), f(Math.abs(cons))],
          [sub ? 'Share of the subsidy kept by producers' : 'Paid by producers', sub ? '(' + f(pp) + ' minus ' + f(p0) + ') x ' + f(q1) : '(' + f(p0) + ' minus ' + f(pp) + ') x ' + f(q1), f(Math.abs(prod))],
          ['Welfare loss (triangle)', '0.5 x ' + f(Math.abs(t)) + ' x (' + f(Math.max(q0, q1)) + ' minus ' + f(Math.min(q0, q1)) + ')', f(dwl)]],
          answer: (sub ? 'Subsidy' : 'Tax') + ': price to consumers ' + f(pc) + ', quantity ' + f(q1), note: sub ? 'Consumers and producers share the subsidy; the split depends on the slopes (elasticities).' : 'The side with the steeper (less elastic) curve pays more of the tax.' };
      }
    },
    multiplier: {
      title: 'Keynesian multiplier', subj: 'econ', topics: ['multiplier', 'adas-k'],
      formula: 'k = 1 / (1 minus MPC) = 1 / (MPS + MPT + MPM); change in real GDP = k x change in injection',
      tex: 'k = \\dfrac{1}{1 - MPC} = \\dfrac{1}{MPS + MPT + MPM}',
      fields: [['mps', 'MPS (marginal propensity to save)', '0.1'], ['mpt', 'MPT (marginal propensity to tax)', '0.1'], ['mpm', 'MPM (marginal propensity to import)', '0.05'], ['inj', 'Change in injection (I, G or X)', '100']],
      calc(v) {
        const s = num(v.mps), t = num(v.mpt), m = num(v.mpm), inj = num(v.inj);
        if ([s, t, m, inj].some(isNaN)) return bad('Enter numbers.');
        if (s < 0) return bad('MPS cannot be negative.', 'mps');
        if (t < 0) return bad('MPT cannot be negative.', 'mpt');
        if (m < 0) return bad('MPM cannot be negative.', 'mpm');
        const mpw = s + t + m;
        if (mpw <= 0 || mpw > 1) return bad('MPS + MPT + MPM must be above 0 and no more than 1.');
        const k = 1 / mpw;
        return { steps: [
          ['Total leakages (MPW)', f(s, 3) + ' + ' + f(t, 3) + ' + ' + f(m, 3), f(mpw, 3)],
          ['MPC (domestic spending)', '1 minus ' + f(mpw, 3), f(1 - mpw, 3)],
          ['Multiplier k', '1 / ' + f(mpw, 3), f(k, 3)],
          ['Change in real GDP', f(k, 3) + ' x ' + f(inj), f(k * inj)]],
          answer: 'k = ' + f(k, 2) + ', so GDP changes by ' + f(k * inj), note: 'Bigger leakages mean a smaller multiplier.' };
      }
    },
    cpi: {
      title: 'Price index and inflation (CPI)', subj: 'econ', topics: ['adas-n'],
      formula: 'Index = cost of basket this year / cost in base year x 100; inflation = (new index minus old index) / old index x 100',
      tex: '\\text{Index} = \\dfrac{\\text{cost of basket now}}{\\text{cost in base year}} \\times 100',
      fields: [['base', 'Base year prices (comma separated)', '2, 5, 10'], ['now', 'This year prices (same order)', '2.2, 5.5, 10.5'], ['w', 'Quantities in the basket (same order)', '50, 30, 20']],
      calc(v) {
        const p0 = list(v.base), p1 = list(v.now), w = list(v.w);
        if (!p0.length || p0.length !== p1.length || p0.length !== w.length || [...p0, ...p1, ...w].some(isNaN)) return bad('Enter three lists of the same length.');
        const c0 = p0.reduce((s, p, i) => s + p * w[i], 0), c1 = p1.reduce((s, p, i) => s + p * w[i], 0);
        if (c0 === 0) return bad('The base year basket cannot cost 0.');
        const idx = c1 / c0 * 100;
        return { steps: [
          ['Base year basket cost', p0.map((p, i) => f(p) + ' x ' + f(w[i])).join(' + '), f(c0)],
          ['This year basket cost', p1.map((p, i) => f(p) + ' x ' + f(w[i])).join(' + '), f(c1)],
          ['Price index', f(c1) + ' / ' + f(c0) + ' x 100', f(idx)],
          ['Inflation since the base year', '(' + f(idx) + ' minus 100) / 100 x 100', pct(idx - 100)]],
          answer: 'Index = ' + f(idx, 1) + ', inflation = ' + pct(idx - 100, 1), note: 'The base year always has an index of 100.' };
      }
    },
    realgdp: {
      title: 'Real GDP and growth', subj: 'econ', topics: ['cycle'],
      formula: 'Real GDP = nominal GDP / price index x 100; growth = (new real GDP minus old) / old x 100',
      tex: '\\text{Real GDP} = \\dfrac{\\text{Nominal GDP}}{\\text{price index}} \\times 100',
      fields: [['n1', 'Nominal GDP, year 1', '500'], ['i1', 'Price index, year 1', '100'], ['n2', 'Nominal GDP, year 2', '560'], ['i2', 'Price index, year 2', '105']],
      calc(v) {
        const n1 = num(v.n1), i1 = num(v.i1), n2 = num(v.n2), i2 = num(v.i2);
        if ([n1, i1, n2, i2].some(isNaN) || i1 <= 0 || i2 <= 0) return bad('Enter numbers, with price indices above 0.');
        if (n1 <= 0) return bad('Nominal GDP in year 1 must be above 0.', 'n1');
        const r1 = n1 / i1 * 100, r2 = n2 / i2 * 100, g = (r2 - r1) / r1 * 100, gn = (n2 - n1) / n1 * 100;
        return { steps: [
          ['Real GDP, year 1', f(n1) + ' / ' + f(i1) + ' x 100', f(r1)],
          ['Real GDP, year 2', f(n2) + ' / ' + f(i2) + ' x 100', f(r2)],
          ['Nominal growth', '(' + f(n2) + ' minus ' + f(n1) + ') / ' + f(n1) + ' x 100', pct(gn)],
          ['Real growth', '(' + f(r2) + ' minus ' + f(r1) + ') / ' + f(r1) + ' x 100', pct(g)]],
          answer: 'Real growth = ' + pct(g, 2), note: 'Real growth strips out inflation, so it shows the true change in output.' };
      }
    },
    gini: {
      title: 'Lorenz curve and Gini coefficient', subj: 'econ', topics: ['lorenz', 'equity'],
      formula: 'Gini = area between equality line and Lorenz curve / area under the equality line',
      tex: '\\text{Gini} = \\dfrac{A}{A + B}',
      fields: [['q', 'Income share of each quintile, poorest first (%)', '5, 10, 15, 25, 45']],
      calc(v) {
        const s0 = list(v.q);
        if (s0.length < 2 || s0.some(isNaN) || s0.some(x => x < 0)) return bad('Enter at least two shares, poorest group first.');
        if (s0.some((x, i) => i > 0 && x < s0[i - 1])) return bad('List the shares from the poorest group to the richest, so each share is at least as big as the one before.', 'q');
        const tot = s0.reduce((a, b) => a + b, 0);
        if (Math.abs(tot - 100) > 0.5) return bad('The shares should add up to 100 (they add up to ' + f(tot) + ').');
        // Rescale rounded shares (for example 100.4) to exactly 100, so the Lorenz curve ends on the diagonal and Gini stays between 0 and 1.
        const s = s0.map(x => x * 100 / tot);
        let cy = 0; const pts = [[0, 0]]; s.forEach((x, i) => { cy += x; pts.push([(i + 1) / s.length * 100, cy]); });
        let B = 0; for (let i = 1; i < pts.length; i++) B += (pts[i][0] - pts[i - 1][0]) * (pts[i][1] + pts[i - 1][1]) / 2;
        const g = (5000 - B) / 5000;
        const W = 220, H = 220, sx = x => 30 + x / 100 * (W - 40), sy = y => H - 20 - y / 100 * (H - 30);
        const svg = '<svg class="calc-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Lorenz curve"><line x1="' + sx(0) + '" y1="' + sy(0) + '" x2="' + sx(100) + '" y2="' + sy(100) + '" class="calc-ln2"/><polygon points="' + pts.map(p => sx(p[0]) + ',' + sy(p[1])).join(' ') + ' ' + sx(100) + ',' + sy(100) + '" class="calc-area"/><polyline points="' + pts.map(p => sx(p[0]) + ',' + sy(p[1])).join(' ') + '" class="calc-ln"/><line x1="' + sx(0) + '" y1="' + sy(0) + '" x2="' + sx(100) + '" y2="' + sy(0) + '" class="calc-ax"/><line x1="' + sx(0) + '" y1="' + sy(0) + '" x2="' + sx(0) + '" y2="' + sy(100) + '" class="calc-ax"/><text x="' + sx(50) + '" y="' + (H - 4) + '" class="calc-tx">% of population</text><text x="8" y="' + sy(50) + '" class="calc-tx" transform="rotate(-90 8 ' + sy(50) + ')">% of income</text></svg>';
        return { steps: [
          ['Cumulative income shares', s.map(x => f(x)).join(', '), pts.slice(1).map(p => f(p[1])).join(', ')],
          ['Area under Lorenz curve (B)', 'sum of trapezia', f(B)],
          ['Area under equality line', '0.5 x 100 x 100', '5,000'],
          ['Gini', '(5,000 minus ' + f(B) + ') / 5,000', f(g, 3)]],
          answer: 'Gini = ' + f(g, 2), note: '0 means everyone has the same income; closer to 1 means more unequal.', svg };
      }
    },
    breakeven: {
      title: 'Break-even analysis', subj: 'biz', topics: ['b55'],
      formula: 'Contribution per unit = price minus variable cost; break-even = fixed costs / contribution per unit',
      tex: 'Q = \\dfrac{FC}{P - VC}',
      fields: [['fc', 'Fixed costs', '20000'], ['p', 'Price per unit', '25'], ['vc', 'Variable cost per unit', '15'], ['q', 'Expected sales (units)', '3000'], ['tp', 'Target profit (optional)', '5000']],
      calc(v) {
        const fc = num(v.fc), p = num(v.p), vc = num(v.vc), q = num(v.q), tp = num(v.tp) || 0;
        if ([fc, p, vc, q].some(isNaN)) return bad('Enter numbers.');
        if (fc < 0) return bad('Fixed costs cannot be negative.', 'fc');
        if (q < 0) return bad('Expected sales cannot be negative.', 'q');
        const c = p - vc;
        if (c <= 0) return bad('Price must be above variable cost, or the business can never break even.');
        // Snap results within rounding error of a whole number (100 / 0.1 gives 1000.0000000001), so every step uses the same units.
        const snap = x => Math.abs(x - Math.round(x)) < 1e-9 * Math.max(1, Math.abs(x)) ? Math.round(x) + 0 : x;
        const be = snap(fc / c), beU = Math.ceil(be), mos = snap(q - beU), profit = snap(c * q - fc), tq = snap((fc + tp) / c);
        const W = 300, H = 200, maxQ = Math.max(q, be, 1) * 1.3, maxY = Math.max(p * maxQ, fc + vc * maxQ, 1) * 1.05;
        const X = x => 34 + x / maxQ * (W - 44), Y = y => H - 22 - y / maxY * (H - 34);
        const svg = '<svg class="calc-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Break-even chart"><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(maxQ) + '" y2="' + Y(0) + '" class="calc-ax"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(0) + '" y2="' + Y(maxY) + '" class="calc-ax"/>' +
          '<line x1="' + X(0) + '" y1="' + Y(fc) + '" x2="' + X(maxQ) + '" y2="' + Y(fc) + '" class="calc-ln3"/><line x1="' + X(0) + '" y1="' + Y(fc) + '" x2="' + X(maxQ) + '" y2="' + Y(fc + vc * maxQ) + '" class="calc-ln2"/><line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(maxQ) + '" y2="' + Y(p * maxQ) + '" class="calc-ln"/>' +
          '<line x1="' + X(be) + '" y1="' + Y(0) + '" x2="' + X(be) + '" y2="' + Y(p * be) + '" class="calc-dash"/><circle cx="' + X(be) + '" cy="' + Y(p * be) + '" r="3.5" class="calc-pt"/>' +
          '<text x="' + (X(maxQ) - 2) + '" y="' + (Y(p * maxQ) - 4) + '" class="calc-tx" text-anchor="end">Revenue</text><text x="' + (X(maxQ) - 2) + '" y="' + (Y(fc + vc * maxQ) + 12) + '" class="calc-tx" text-anchor="end">Total cost</text><text x="' + (X(maxQ) - 2) + '" y="' + (Y(fc) - 4) + '" class="calc-tx" text-anchor="end">Fixed cost</text><text x="' + X(be) + '" y="' + (H - 6) + '" class="calc-tx" text-anchor="middle">BEQ ' + f(beU, 0) + '</text></svg>';
        return { steps: [
          ['Contribution per unit', f(p) + ' minus ' + f(vc), f(c)],
          ['Break-even quantity', f(fc) + ' / ' + f(c), (be === beU ? f(be, 0) + ' units' : f(be) + ' (round up to ' + f(beU, 0) + ' units)')],
          ['Break-even revenue', f(beU, 0) + ' x ' + f(p), f(beU * p)],
          ['Margin of safety', f(q) + ' minus ' + f(beU, 0), f(mos, 0) + ' units'],
          ['Profit at expected sales', f(c) + ' x ' + f(q) + ' minus ' + f(fc), f(profit)],
          ['Output for target profit', '(' + f(fc) + ' + ' + f(tp) + ') / ' + f(c), f(Math.ceil(tq), 0) + ' units']],
          answer: 'Break-even at ' + f(beU, 0) + ' units', note: profit > 0 ? 'Expected sales are above break-even, so the business makes a profit.' : profit === 0 ? 'Expected sales equal the break-even quantity, so the business breaks even (no profit, no loss).' : 'Expected sales are below break-even, so the business makes a loss.', svg };
      }
    },
    invest: {
      title: 'Investment appraisal: payback, ARR and NPV', subj: 'biz', topics: ['b38'],
      formula: 'ARR = (total net returns minus cost) / years / cost x 100; NPV = sum of discounted cash flows minus cost',
      tex: 'ARR = \\dfrac{(\\text{total returns} - \\text{cost}) \\div \\text{years}}{\\text{cost}} \\times 100',
      fields: [['cost', 'Initial cost', '50000'], ['cf', 'Net cash flow each year (comma separated)', '15000, 20000, 20000, 15000'], ['r', 'Discount rate (%)', '8']],
      calc(v) {
        const cost = num(v.cost), cf = list(v.cf), r = num(v.r);
        if (isNaN(cost) || cost <= 0 || !cf.length || cf.some(isNaN) || isNaN(r)) return bad('Enter the cost, a list of yearly cash flows and a rate.');
        if (r <= -100) return bad('The discount rate must be above -100%.', 'r');
        let cum = -cost, pb = null; const steps = [];
        cf.forEach((x, i) => { const prev = cum; cum += x; if (pb === null && cum >= 0) pb = i + (-prev) / x; steps.push(['Cumulative cash flow, year ' + (i + 1), f(prev) + ' + ' + f(x), f(cum)]); });
        const total = cf.reduce((a, b) => a + b, 0), arr = (total - cost) / cf.length / cost * 100;
        let pv = 0; const dsteps = cf.map((x, i) => { const df = 1 / Math.pow(1 + r / 100, i + 1); pv += x * df; return ['Present value, year ' + (i + 1), f(x) + ' x ' + f(df, 3), f(x * df)]; });
        const npv = pv - cost;
        let pbY = pb === null ? 0 : Math.floor(pb), pbM = pb === null ? 0 : Math.round((pb - pbY) * 12);
        if (pbM === 12) { pbY += 1; pbM = 0; }
        const pbTxt = pb === null ? 'not within the years given' : pbY + ' years ' + pbM + ' months';
        return { steps: [...steps, ['Payback period', 'year the cumulative total turns positive', pbTxt],
          ['Average yearly profit', '(' + f(total) + ' minus ' + f(cost) + ') / ' + cf.length, f((total - cost) / cf.length)],
          ['ARR', f((total - cost) / cf.length) + ' / ' + f(cost) + ' x 100', pct(arr)], ...dsteps,
          ['NPV', f(pv) + ' minus ' + f(cost), f(npv)]],
          answer: 'Payback ' + pbTxt + ', ARR ' + pct(arr, 1) + ', NPV ' + f(npv, 0), note: Math.abs(npv) < 0.005 ? 'An NPV of zero means the project earns exactly the discount rate.' : npv > 0 ? 'A positive NPV means the project earns more than the discount rate.' : 'A negative NPV means the project earns less than the discount rate.' };
      }
    },
    cashflow: {
      title: 'Cash flow forecast', subj: 'biz', topics: ['b37'],
      formula: 'Net cash flow = cash in minus cash out; closing balance = opening balance + net cash flow',
      tex: '\\text{closing balance} = \\text{opening balance} + \\text{cash in} - \\text{cash out}',
      fields: [['open', 'Opening balance', '2000'], ['inn', 'Cash in each month (comma separated)', '8000, 9000, 6000, 12000'], ['out', 'Cash out each month (comma separated)', '9000, 8500, 9000, 9500']],
      calc(v) {
        let bal = num(v.open); const ins = list(v.inn), outs = list(v.out);
        if (isNaN(bal) || !ins.length || ins.length !== outs.length || [...ins, ...outs].some(isNaN)) return bad('Enter an opening balance and two lists of the same length.');
        const steps = []; let low = bal, lowM = 0;
        ins.forEach((x, i) => { const net = x - outs[i], o = bal; bal += net; steps.push(['Month ' + (i + 1), 'open ' + f(o) + ' + (' + f(x) + ' minus ' + f(outs[i]) + ')', 'net ' + f(net) + ', close ' + f(bal)]); if (bal < low) { low = bal; lowM = i + 1; } });
        return { steps, answer: 'Closing balance after ' + ins.length + ' months: ' + f(bal), note: low < 0 ? 'The balance goes negative in month ' + lowM + ' (' + f(low) + '). The business needs an overdraft or must chase debtors.' : 'The balance stays positive throughout.' };
      }
    },
    ratios: {
      title: 'Profitability and liquidity ratios', subj: 'biz', topics: ['b35'],
      formula: 'GPM = gross profit / revenue x 100; PM = PBIT / revenue x 100; ROCE = PBIT / capital employed x 100; current ratio = CA / CL; acid test = (CA minus stock) / CL',
      tex: 'GPM = \\dfrac{\\text{gross profit}}{\\text{revenue}} \\times 100 \\quad \\text{current ratio} = \\dfrac{CA}{CL}',
      fields: [['rev', 'Sales revenue', '200000'], ['cogs', 'Cost of sales', '120000'], ['exp', 'Expenses (overheads)', '50000'], ['ce', 'Capital employed (non-current liabilities + equity)', '150000'], ['ca', 'Current assets', '40000'], ['stock', 'Stock (inventory)', '15000'], ['cl', 'Current liabilities', '25000']],
      calc(v) {
        const rev = num(v.rev), cogs = num(v.cogs), exp = num(v.exp), ce = num(v.ce), ca = num(v.ca), st = num(v.stock), cl = num(v.cl);
        if ([rev, cogs, exp, ce, ca, st, cl].some(isNaN) || rev <= 0 || ce <= 0 || cl <= 0) return bad('Enter numbers; revenue, capital employed and current liabilities must be above 0.');
        const gp = rev - cogs, pbit = gp - exp;
        return { steps: [
          ['Gross profit', f(rev) + ' minus ' + f(cogs), f(gp)],
          ['Gross profit margin', f(gp) + ' / ' + f(rev) + ' x 100', pct(gp / rev * 100)],
          ['Profit before interest and tax', f(gp) + ' minus ' + f(exp), f(pbit)],
          ['Profit margin', f(pbit) + ' / ' + f(rev) + ' x 100', pct(pbit / rev * 100)],
          ['ROCE', f(pbit) + ' / ' + f(ce) + ' x 100', pct(pbit / ce * 100)],
          ['Current ratio', f(ca) + ' / ' + f(cl), f(ca / cl) + ' : 1'],
          ['Acid test ratio', '(' + f(ca) + ' minus ' + f(st) + ') / ' + f(cl), f((ca - st) / cl) + ' : 1']],
          answer: 'ROCE ' + pct(pbit / ce * 100, 1) + ', current ratio ' + f(ca / cl) + ' : 1', note: 'A current ratio between about 1.5 and 2 is usually seen as healthy; an acid test below 1 can be a warning sign.' };
      }
    },
    efficiency: {
      title: 'Efficiency ratios (HL)', subj: 'biz', topics: ['b36'],
      formula: 'Stock turnover = cost of sales / average stock; debtor days = debtors / revenue x 365; creditor days = creditors / cost of sales x 365; gearing = non-current liabilities / capital employed x 100',
      tex: '\\text{stock turnover} = \\dfrac{\\text{cost of sales}}{\\text{average stock}} \\quad \\text{debtor days} = \\dfrac{\\text{debtors}}{\\text{revenue}} \\times 365',
      fields: [['cogs', 'Cost of sales', '120000'], ['s1', 'Opening stock', '14000'], ['s2', 'Closing stock', '16000'], ['rev', 'Sales revenue', '200000'], ['deb', 'Debtors (trade receivables)', '20000'], ['cred', 'Creditors (trade payables)', '15000'], ['ncl', 'Non-current liabilities', '60000'], ['ce', 'Capital employed', '150000']],
      calc(v) {
        const c = num(v.cogs), s1 = num(v.s1), s2 = num(v.s2), rev = num(v.rev), deb = num(v.deb), cred = num(v.cred), ncl = num(v.ncl), ce = num(v.ce);
        if ([c, s1, s2, rev, deb, cred, ncl, ce].some(isNaN) || c <= 0 || rev <= 0 || ce <= 0) return bad('Enter numbers above 0.');
        if (s1 < 0 || s2 < 0 || s1 + s2 <= 0) return bad('Stock cannot be negative, and opening plus closing stock must be above 0.', s1 < 0 ? 's1' : 's2');
        const avg = (s1 + s2) / 2, times = c / avg;
        return { steps: [
          ['Average stock', '(' + f(s1) + ' + ' + f(s2) + ') / 2', f(avg)],
          ['Stock turnover (times)', f(c) + ' / ' + f(avg), f(times) + ' times a year'],
          ['Stock turnover (days)', f(avg) + ' / ' + f(c) + ' x 365', f(avg / c * 365, 1) + ' days'],
          ['Debtor days', f(deb) + ' / ' + f(rev) + ' x 365', f(deb / rev * 365, 1) + ' days'],
          ['Creditor days', f(cred) + ' / ' + f(c) + ' x 365', f(cred / c * 365, 1) + ' days'],
          ['Gearing', f(ncl) + ' / ' + f(ce) + ' x 100', pct(ncl / ce * 100)]],
          answer: 'Gearing ' + pct(ncl / ce * 100, 1) + ', debtor days ' + f(deb / rev * 365, 0), note: 'Gearing above 50% is usually called highly geared: more debt and more risk.' };
      }
    },
    accounts: {
      title: 'Final accounts sandbox', subj: 'biz', topics: ['b34'],
      formula: 'Profit for the period = revenue minus cost of sales minus expenses minus interest minus tax; net assets = total assets minus total liabilities = equity',
      tex: '\\text{net assets} = \\text{total assets} - \\text{total liabilities} = \\text{equity}',
      fields: [['rev', 'Sales revenue', '300000'], ['cogs', 'Cost of sales', '180000'], ['exp', 'Expenses', '60000'], ['int', 'Interest', '5000'], ['tax', 'Tax', '11000'], ['div', 'Dividends paid', '10000'], ['nca', 'Non-current assets (after depreciation)', '200000'], ['ca', 'Current assets (cash + debtors + stock)', '60000'], ['cl', 'Current liabilities', '30000'], ['ncl', 'Non-current liabilities', '80000'], ['sc', 'Share capital', '100000'], ['re0', 'Retained earnings brought forward', '16000']],
      calc(v) {
        const k = ['rev', 'cogs', 'exp', 'int', 'tax', 'div', 'nca', 'ca', 'cl', 'ncl', 'sc', 're0'].map(x => num(v[x]));
        if (k.some(isNaN)) return bad('Enter a number in every box (0 is fine).');
        const [rev, cogs, exp, int, tax, div, nca, ca, cl, ncl, sc, re0] = k;
        const gp = rev - cogs, pbit = gp - exp, pbt = pbit - int, pat = pbt - tax, ret = pat - div, re1 = re0 + ret;
        const na = nca + ca - cl - ncl, eq = sc + re1, diff = na - eq;
        return { steps: [
          ['Gross profit', f(rev) + ' minus ' + f(cogs), f(gp)],
          ['Profit before interest and tax', f(gp) + ' minus ' + f(exp), f(pbit)],
          ['Profit before tax', f(pbit) + ' minus ' + f(int), f(pbt)],
          ['Profit for the period', f(pbt) + ' minus ' + f(tax), f(pat)],
          ['Retained profit this year', f(pat) + ' minus ' + f(div) + ' dividends', f(ret)],
          ['Net assets', f(nca) + ' + ' + f(ca) + ' minus ' + f(cl) + ' minus ' + f(ncl), f(na)],
          ['Equity', f(sc) + ' share capital + ' + f(re1) + ' retained earnings', f(eq)],
          ['Check: net assets minus equity', f(na) + ' minus ' + f(eq), f(diff)]],
          answer: 'Profit for the period ' + f(pat) + '; net assets ' + f(na), note: Math.abs(diff) < 0.5 ? 'The balance sheet balances.' : 'The balance sheet does not balance yet: change the figures until net assets equal equity.' };
      }
    },
    lincoln: {
      title: 'Lincoln Index (capture, mark, recapture)', subj: 'ess', topics: ['e21'],
      formula: 'N = (n1 × n2) ÷ m2',
      tex: 'N = \\dfrac{n_1 \\times n_2}{m_2}',
      fields: [['m', 'Marked in the first sample', '40', 'n_1', 'animals'], ['c', 'Caught in the second sample', '50', 'n_2', 'animals'], ['r', 'Marked animals recaptured', '8', 'm_2', 'animals']],
      help: { m: 'Caught, marked and released.', c: 'All animals in the second catch.', r: 'Second-catch animals that carry a mark.' },
      checks: ['No births, deaths or migration between samples', 'Marks do not harm the animal or fall off', 'Marked animals mix back into the population', 'Every animal has the same chance of being caught'],
      calc(v) {
        const m = num(v.m), c = num(v.c), r = num(v.r);
        if (isNaN(m) || m <= 0) return bad('Enter how many animals you marked (above 0).', 'm');
        if (isNaN(c) || c <= 0) return bad('Enter how many animals you caught the second time (above 0).', 'c');
        if (isNaN(r) || r <= 0) return bad('m₂ must be at least 1, otherwise the population cannot be estimated.', 'r');
        if (r > c) return bad('m₂ cannot be larger than n₂: you cannot recapture more marked animals than you caught.', 'r');
        if (r > m) return bad('m₂ cannot be larger than n₁: only ' + f(m) + ' animals carry a mark.', 'r');
        const n = m * c / r, rn = Math.round(n);
        return { steps: [['Substitute into the formula', 'N = (' + f(m) + ' × ' + f(c) + ') ÷ ' + f(r), ''], ['Multiply the two catches', f(m) + ' × ' + f(c) + ' = ' + f(m * c), ''], ['Divide by the recaptures', f(m * c) + ' ÷ ' + f(r) + ' = ' + f(n, 1), f(n, 1)]],
          answer: 'Estimated population about ' + f(rn, 0), big: f(rn, 0), unit: 'individuals', read: 'Estimated population: about ' + f(rn, 0) + ' individuals', note: 'The estimate is only valid if the assumptions above hold.' };
      }
    },
    simpson: {
      title: "Simpson's diversity index", subj: 'ess', topics: ['e21'],
      formula: 'D = N(N minus 1) / sum of n(n minus 1)',
      tex: 'D = \\dfrac{N(N-1)}{\\sum n(n-1)}',
      fields: [['n', 'Individuals of each species', '10, 8, 6, 3, 1', 'n', 'comma separated']],
      help: { n: 'One count per species, for example 10, 8, 6, 3, 1.' },
      calc(v) {
        const ns = list(v.n);
        if (!ns.length || ns.some(x => isNaN(x) || x < 0 || Math.round(x) !== x)) return bad('Enter whole numbers separated by commas.', 'n');
        const N = ns.reduce((a, b) => a + b, 0), sum = ns.reduce((a, n) => a + n * (n - 1), 0);
        if (N < 2 || sum === 0) return bad('Need at least two individuals of one species.', 'n');
        const D = N * (N - 1) / sum, S = ns.filter(x => x > 0).length, even = N / S;
        const max = even > 1 ? (N - 1) / (even - 1) : D;
        return { steps: [
          ['Total individuals N', ns.map(x => f(x)).join(' + ') + ' = ' + f(N), f(N)],
          ['Sum of n(n minus 1)', ns.map(n => f(n) + ' x ' + f(n - 1)).join(' + ') + ' = ' + f(sum), f(sum)],
          ['Substitute into the formula', 'D = ' + f(N) + ' x ' + f(N - 1) + ' / ' + f(sum) + ' = ' + f(D, 2), f(D, 2)]],
          answer: 'D = ' + f(D, 2), big: f(D, 2), unit: 'D', read: 'Diversity index D = ' + f(D, 2) + ' across ' + S + ' species (the highest possible here is about ' + f(Math.max(max, D), 1) + ').',
          meter: { value: D, min: 1, max: Math.max(max, D), low: 'Low diversity', high: 'High diversity' },
          note: 'A higher D means higher diversity: more species, more evenly spread. Compare D between sites, not on its own.' };
      }
    },
    productivity: {
      title: 'Productivity: NPP, GSP and NSP', subj: 'ess', topics: ['e22'],
      formula: 'NPP = GPP minus R; GSP = food eaten minus faecal loss; NSP = GSP minus R',
      tex: 'NPP = GPP - R \\quad NSP = GSP - R',
      fields: [['gpp', 'GPP (plants)', '20000'], ['rp', 'Respiration by plants', '12000'], ['food', 'Food eaten by consumers', '3000'], ['faeces', 'Faecal loss', '1200'], ['rc', 'Respiration by consumers', '1400']],
      calc(v) {
        const g = num(v.gpp), rp = num(v.rp), food = num(v.food), fa = num(v.faeces), rc = num(v.rc);
        if ([g, rp, food, fa, rc].some(isNaN)) return bad('Enter numbers.');
        if (food <= 0) return bad('Food eaten by consumers must be above 0.', 'food');
        const npp = g - rp, gsp = food - fa, nsp = gsp - rc;
        return { steps: [
          ['NPP', f(g) + ' minus ' + f(rp), f(npp)],
          ['GSP (assimilation)', f(food) + ' minus ' + f(fa), f(gsp)],
          ['NSP', f(gsp) + ' minus ' + f(rc), f(nsp)],
          ['Efficiency of the consumer', f(nsp) + ' / ' + f(food) + ' x 100', pct(nsp / food * 100)]],
          answer: 'NPP ' + f(npp) + ', NSP ' + f(nsp), note: 'Units are the same throughout, for example kJ per square metre per year.' };
      }
    }
  };

  // ---------- Card UI: header, typeset formula, labelled fields, assumptions, result card, numbered working ----------
  const PURPOSE = {
    elasticity: 'How strongly quantity reacts to a change in price or income.',
    tax: 'Who pays an indirect tax or gains from a subsidy, and the welfare loss.',
    multiplier: 'How much real GDP changes after a change in an injection.',
    cpi: 'Turn a basket of prices into an index and an inflation rate.',
    realgdp: 'Remove inflation from GDP and find real growth.',
    gini: 'Measure income inequality from quintile shares.',
    breakeven: 'Units needed to cover costs, and the margin of safety.',
    invest: 'Compare an investment with payback, ARR and NPV.',
    cashflow: 'Month-by-month closing balances from cash in and out.',
    ratios: 'Profitability and liquidity from the final accounts.',
    efficiency: 'How well stock, debtors and creditors are managed.',
    accounts: 'Build the income statement and balance sheet totals.',
    lincoln: 'Estimate the size of a mobile animal population.',
    simpson: 'Compare how diverse two or more sites are.',
    productivity: 'Energy left for growth at each trophic level.'
  };
  // Symbol badges (TeX) for fields that have a standard symbol.
  const SYM = {
    elasticity: { x1: 'P_1', x2: 'P_2', q1: 'Q_1', q2: 'Q_2' },
    tax: { a: 'a', b: 'b', c: 'c', d: 'd', t: 't' },
    multiplier: { mps: 'MPS', mpt: 'MPT', mpm: 'MPM', inj: '\\Delta J' },
    realgdp: { n1: 'Y_1', i1: 'I_1', n2: 'Y_2', i2: 'I_2' },
    breakeven: { fc: 'FC', p: 'P', vc: 'VC', q: 'Q', tp: '\\pi' },
    invest: { r: 'r' },
    ratios: { ca: 'CA', cl: 'CL', ce: 'CE' },
    productivity: { gpp: 'GPP', rp: 'R_p', rc: 'R_c' }
  };
  const ICON = { econ: '<path d="M4 19V5M4 19h16M7 15l4-4 3 3 5-6"/>', biz: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 13h5"/>', ess: '<path d="M12 20c-5-3-7-7-7-11a7 7 0 0 1 14 0c0 4-2 8-7 11z"/><path d="M12 20V10"/>' };
  const tx = (src, d) => (window.MATH ? MATH.tex(src, d) : esc(src));
  const ex = s => (window.MATH ? MATH.expr(s) : esc(s));
  const fieldId = (id, k) => 'calc-' + id + '-' + k;

  function fieldHTML(id, c, fld) {
    const [k, label, def, sym0, unit0] = fld;
    const acr = /^([A-Z]{2,4}) \((.+)\)$/.exec(label);
    const sym = sym0 || (SYM[id] && SYM[id][k]) || (acr ? acr[1] : '');
    const name = acr ? acr[2].charAt(0).toUpperCase() + acr[2].slice(1) : label.replace(/ \(comma separated\)$/i, '');
    const list = /comma separated|\(same order\)|each (year|month)/i.test(label);
    const unit = unit0 || (/\(%\)$/.test(label) ? '%' : '');
    const help = (c.help && c.help[k]) || (list ? 'Separate values with commas.' : '');
    const fid = fieldId(id, k);
    return '<div class="fld">' +
      '<label class="fld-l" for="' + fid + '">' + (sym ? '<span class="sym">' + tx(sym) + '</span>' : '') + '<span>' + esc(name) + '</span></label>' +
      '<div class="inp' + (unit ? ' has-unit' : '') + '"><input id="' + fid + '" type="text" inputmode="' + (list || k === 'kind' ? 'text' : 'decimal') + '" data-k="' + k + '" data-def="' + esc(def) + '" value="' + esc(def) + '" autocomplete="off" spellcheck="false" aria-describedby="' + fid + '-h ' + fid + '-e">' + (unit ? '<span class="inp-unit" aria-hidden="true">' + esc(unit) + '</span>' : '') + '</div>' +
      '<p class="fld-h" id="' + fid + '-h">' + esc(help) + '</p><p class="fld-e" id="' + fid + '-e" role="alert" hidden></p></div>';
  }
  function calcHTML(id) {
    const c = CALCS[id];
    const cols = c.fields.length >= 3 ? ' cols-3' : (c.fields.length === 2 ? ' cols-2' : ' cols-1');
    return '<article class="calc ui-card" data-calc="' + id + '" aria-labelledby="calc-' + id + '-t">' +
      '<header class="calc-hd"><span class="calc-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICON[c.subj] || ICON.econ) + '</svg></span>' +
      '<div class="calc-hd-t"><h4 class="calc-t" id="calc-' + id + '-t">' + esc(c.title) + '</h4><p class="calc-purpose">' + esc(PURPOSE[id] || '') + '</p></div>' +
      '<div class="calc-acts"><button type="button" class="ui-btn ui-btn-ter" data-calc-act="example">Use example</button><button type="button" class="ui-btn ui-btn-sec" data-calc-act="reset">Reset</button></div></header>' +
      '<div class="calc-formula" aria-label="Formula">' + tx(c.tex || c.formula, true) + '</div>' +
      '<div class="calc-in' + cols + '">' + c.fields.map(fl => fieldHTML(id, c, fl)).join('') + '</div>' +
      (c.checks ? '<fieldset class="calc-checks"><legend>Assumptions <span>Untick any that do not hold</span></legend><div class="chk-list">' + c.checks.map((t, i) => '<label class="chk"><input type="checkbox" data-chk="' + i + '" checked><span class="chk-box" aria-hidden="true"></span><span>' + esc(t) + '</span></label>').join('') + '</div></fieldset><div class="ui-banner is-warning calc-warn" role="status" hidden></div>' : '') +
      '<div class="calc-out" aria-live="polite"></div></article>';
  }
  function meterHTML(m) {
    const span = m.max - m.min || 1, pos = Math.max(0, Math.min(1, (m.value - m.min) / span)) * 100;
    return '<div class="calc-meter" role="meter" aria-valuemin="' + m.min + '" aria-valuemax="' + f(m.max, 2) + '" aria-valuenow="' + f(m.value, 2) + '" aria-label="Diversity from low to high"><div class="mtr-track"><span class="mtr-fill" style="width:' + pos.toFixed(1) + '%"></span><span class="mtr-dot" style="left:' + pos.toFixed(1) + '%"></span></div><div class="mtr-lbl"><span>' + esc(m.low) + ' (' + f(m.min, 0) + ')</span><span>' + esc(m.high) + ' (' + f(m.max, 1) + ')</span></div></div>';
  }
  function examHTML(c, r) {
    const lines = r.steps.map(s => '<li><span class="ex-l">' + esc(s[0]) + '</span>' + ex(s[1]) + (s[2] && !String(s[1]).includes('= ' + s[2]) ? ' ' + ex('= ' + s[2]) : '') + '</li>').join('');
    return '<details class="calc-exam"><summary>Show exam-style answer</summary><div class="ex-body"><p class="ex-h">Working, set out the way the mark scheme expects</p><ol>' + lines + '</ol>' +
      '<p class="ex-ans"><b>Answer:</b> ' + esc(r.read || r.answer) + '</p>' +
      '<p class="ex-marks"><span class="mk">M1</span> correct substitution shown <span class="mk">A1</span> correct answer with units' + (c.checks ? ' <span class="mk">R1</span> one valid assumption stated' : '') + '</p></div></details>';
  }
  function resultHTML(c, r) {
    const big = r.big !== undefined ? '<p class="calc-big"><span class="calc-num">' + esc(r.big) + '</span>' + (r.unit ? '<span class="calc-unit">' + esc(r.unit) + '</span>' : '') + '</p>' : '<p class="calc-big is-text">' + esc(r.answer) + '</p>';
    const steps = r.steps.map((s, i) => '<li class="step' + (i === r.steps.length - 1 ? ' is-final' : '') + '"><span class="step-n" aria-hidden="true">' + (i + 1) + '</span><div class="step-b"><p class="step-l">' + esc(s[0]) + '</p><div class="step-m">' + ex(s[1]) + '</div></div>' + (s[2] ? '<span class="step-r">' + esc(s[2]) + '</span>' : '') + '</li>').join('');
    return '<div class="calc-res"><p class="calc-res-k">Result</p>' + big + (r.read ? '<p class="calc-read">' + esc(r.read) + '</p>' : '') + (r.meter ? meterHTML(r.meter) : '') + '</div>' +
      '<div class="calc-work"><h5>Working</h5><ol class="calc-steps">' + steps + '</ol>' + (r.note ? '<p class="calc-note">' + esc(r.note) + '</p>' : '') + (r.svg || '') + examHTML(c, r) + '</div>';
  }
  // Remove every error marker: field messages, aria-invalid and the banner above the result.
  function clearErrs(box) {
    box.querySelectorAll('.fld-e').forEach(e => { e.hidden = true; e.textContent = ''; });
    box.querySelectorAll('[data-k]').forEach(i => i.removeAttribute('aria-invalid'));
    const b = box.querySelector('.calc-err'); if (b) b.remove();
  }
  function run(box) {
    const id = box.getAttribute('data-calc'), c = CALCS[id], v = {};
    box.querySelectorAll('[data-k]').forEach(i => { v[i.getAttribute('data-k')] = i.value; });
    const out = box.querySelector('.calc-out'); let r;
    if ([...box.querySelectorAll('[data-k]')].some(i => !i.value.trim() && i.getAttribute('data-k') !== 'tp')) {
      clearErrs(box);
      out.classList.remove('is-stale'); out.hidden = false; out.innerHTML = '<p class="calc-empty">Fill in every box to see the working.</p>';
      if (window.applyLang) applyLang(out); return;
    }
    try { r = c.calc(v); } catch (e) { r = bad('Those numbers could not be worked out. Check each box.'); }
    clearErrs(box);
    if (r.error) {
      const inp = r.field && box.querySelector('[data-k="' + r.field + '"]');
      if (inp) { inp.setAttribute('aria-invalid', 'true'); const e = box.querySelector('#' + inp.id + '-e'); if (e) { e.textContent = r.error; e.hidden = false; } }
      // Never leave the previous answer on screen next to an error: replace it with the message.
      out.classList.remove('is-stale'); out.hidden = false;
      out.innerHTML = '<p class="calc-empty" role="alert">' + esc(inp ? 'Fix the highlighted box to see the working.' : r.error) + '</p>';
      if (window.applyLang) applyLang(box);
      return;
    }
    out.classList.remove('is-stale'); out.hidden = false;
    const warn = box.querySelector('.calc-warn');
    if (c.checks && warn) {
      const broken = [...box.querySelectorAll('[data-chk]')].filter(x => !x.checked).map(x => c.checks[+x.getAttribute('data-chk')]);
      warn.hidden = !broken.length;
      warn.innerHTML = broken.length ? '<b>This estimate is unreliable.</b> Broken assumption' + (broken.length > 1 ? 's' : '') + ': ' + broken.map(b => esc(b.charAt(0).toLowerCase() + b.slice(1))).join('; ') + '.' : '';
      if (broken.length && window.applyLang) applyLang(warn);
    }
    out.innerHTML = resultHTML(c, r);
    if (window.applyLang) applyLang(box);
  }
  const timers = new WeakMap();
  const later = box => { clearTimeout(timers.get(box)); timers.set(box, setTimeout(() => run(box), 160)); };
  document.addEventListener('input', e => { const box = e.target.closest && e.target.closest('.calc[data-calc]'); if (box) later(box); });
  document.addEventListener('change', e => { const box = e.target.closest && e.target.closest('.calc[data-calc]'); if (box) run(box); });
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-calc-act]'); if (!b) return;
    const box = b.closest('.calc[data-calc]'); if (!box) return;
    const act = b.getAttribute('data-calc-act');
    box.querySelectorAll('[data-k]').forEach(i => { i.value = act === 'example' ? i.getAttribute('data-def') : ''; });
    box.querySelectorAll('[data-chk]').forEach(x => { x.checked = true; });
    if (act === 'reset') { clearErrs(box); const out = box.querySelector('.calc-out'); out.innerHTML = '<p class="calc-empty">Fill in the boxes to see the working.</p>'; out.classList.remove('is-stale'); out.hidden = false; if (window.applyLang) applyLang(out); const w = box.querySelector('.calc-warn'); if (w) w.hidden = true; const first = box.querySelector('[data-k]'); if (first) first.focus(); return; }
    run(box);
  });

  window.CALCS = CALCS;
  // The maths drill shows the same working as the calculator for the numbers it generated.
  window.CALC_WORK = function (key, v) {
    const c = CALCS[key], r = c && c.calc(v);
    return r && !r.error ? resultHTML(c, r) : '';
  };
  // Topic pages get their calculators after the Summary; formula sheets get every calculator for that subject.
  window.addTopicCalcs = function (id) {
    const main = document.getElementById('main'); if (!main || main.querySelector('.calc[data-calc]')) return;
    const sheet = { formulas: 'econ', bizformulas: 'biz', essformulas: 'ess' }[id];
    const ids = Object.keys(CALCS).filter(k => sheet ? CALCS[k].subj === sheet : CALCS[k].topics.includes(id));
    if (!ids.length) return;
    const html = '<section class="calc-sec"><div class="calc-sec-hd"><h3>' + (ids.length > 1 ? 'Calculators' : 'Calculator') + '</h3><p class="calc-intro">Change any number and the working updates as you type.</p></div><div class="calc-list">' + ids.map(calcHTML).join('') + '</div></section>';
    const art = main.querySelector('article.art') || main.querySelector('.card') || main;
    const secs = [...art.querySelectorAll(':scope > section')];
    const sum = secs.find(s => /^summary/i.test(((s.querySelector('h2,h3') || {}).textContent || '').trim()));
    // Topic pages are built from full-width bands: give the calculators their own band and container.
    const placed = art.classList.contains('rv-topic') ? '<section class="rv-band calc-band"><div class="rv-wrap">' + html + '</div></section>' : html;
    if (sum) sum.insertAdjacentHTML('afterend', placed); else art.insertAdjacentHTML('beforeend', placed);
    if (window.applyLang) applyLang(main.querySelector('.calc-sec'));
    main.querySelectorAll('.calc[data-calc]').forEach(run);
  };
})();
