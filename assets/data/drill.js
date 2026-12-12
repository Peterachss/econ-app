// Maths drill: endless exam-style calculation questions for Paper 2 and Paper 3 practice.
// Every question is built from one of the step-by-step calculators in calc.js: the drill picks fresh, tidy
// numbers, runs the calculator, and asks for one value from its working. So the answer, the hint and the
// worked solution always come from the same calculation the topic pages show.
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = 'econ-drill-v1';
  const fmt = (x, d = 2) => Number(x).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  // Money shows cents only when there are some: $8, $4.80.
  const money = x => { const a = Math.abs(x), t = Number.isInteger(a) ? fmt(a) : a.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); return (x < 0 ? '−$' : '$') + t; };
  const signed = x => (x < 0 ? '−' + fmt(-x) : fmt(x)); // true minus sign for equations shown to students
  const firstNum = s => { const m = String(s).replace(/[,$£€\s]/g, '').replace(/−/g, '-').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };

  // Random helpers take the generator as an argument so tests can replay a fixed seed.
  const ri = (R, a, b) => a + Math.floor(R() * (b - a + 1));
  const pick = (R, a) => a[Math.floor(R() * a.length)];
  const mulberry = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // Find a step by its label and read the number in its result.
  const stepOf = (r, re) => (r.steps || []).find(s => re.test(s[0]));
  const fromStep = re => r => { const s = stepOf(r, re); return s ? { ans: firstNum(s[2]), shown: s[2] } : null; };
  // A business cannot sell part of a unit, so break-even style answers are rounded up to a whole unit.
  const fromStepUp = re => r => { const s = stepOf(r, re), n = s ? Math.ceil(firstNum(s[2]) - 1e-9) : NaN; return s ? { ans: n, shown: fmt(n) + ' units' } : null; };

  // Percentage changes the drill uses, so new values stay tidy.
  const PCT_UP = [10, 20, 25, 50], PCT_ANY = [-40, -30, -25, -20, -10, 10, 20, 25, 30, 40];
  const chg = (x, p) => Math.round(x * (100 + p)) / 100;
  const verb = (a, b) => (b > a ? 'rises' : 'falls');

  function elasticGen(kind) {
    return R => {
      const x1 = 4 * ri(R, 2, 15), px = kind === 'PES' ? pick(R, PCT_UP) : pick(R, PCT_ANY.filter(p => kind !== 'YED' || Math.abs(p) <= 25)), x2 = chg(x1, px);
      let pq = pick(R, PCT_ANY);
      if (kind === 'PED' && Math.sign(pq) === Math.sign(px)) pq = -pq; // demand slopes down
      if (kind === 'PES' && pq < 0) pq = -pq;
      const q1 = 20 * ri(R, 5, 40), q2 = chg(q1, pq);
      const what = {
        PED: ['The price of a good', 'quantity demanded', 'price elasticity of demand (PED)'],
        YED: ['Average household income', 'quantity demanded of a good', 'income elasticity of demand (YED)'],
        XED: ['The price of good Y', 'quantity demanded of good X', 'cross price elasticity of demand (XED) of good X with respect to the price of good Y'],
        PES: ['The price of a good', 'quantity supplied', 'price elasticity of supply (PES)']
      }[kind];
      const range = money(x1) + ' to ' + money(x2) + (kind === 'YED' ? ' a week' : '');
      return { v: { kind, x1: String(x1), x2: String(x2), q1: String(q1), q2: String(q2) },
        q: what[0] + ' ' + verb(x1, x2) + ' from ' + range + ', and ' + what[1] + ' ' + verb(q1, q2) + ' from ' + fmt(q1) + ' to ' + fmt(q2) + ' units. Calculate the ' + what[2] + '.' };
    };
  }

  // Linear market used by the tax and subsidy questions: whole-number prices before and after.
  function marketGen(R, subsidy) {
    for (let i = 0; i < 50; i++) {
      const b = ri(R, 1, 4), d = ri(R, 1, 4), p0 = ri(R, 10, 40), q0 = 10 * ri(R, 4, 12);
      const a = q0 + b * p0, c = q0 - d * p0, t = (b + d) * ri(R, 1, 3);
      const pc = subsidy ? p0 - d * t / (b + d) : p0 + d * t / (b + d), pp = subsidy ? pc + t : pc - t, q1 = a - b * pc;
      if (q1 > 0 && pc > 0 && pp > 0) return { a, b, c, d, t };
    }
    return { a: 120, b: 2, c: 0, d: 2, t: 6 };
  }
  function marketQ(m, subsidy, ask) {
    const dP = (m.d === 1 ? '' : m.d) + 'P', sup = m.c === 0 ? dP : signed(m.c) + ' + ' + dP;
    return { v: { a: String(m.a), b: String(m.b), c: String(m.c), d: String(m.d), t: String(subsidy ? -m.t : m.t) },
      q: 'In a market, demand is Q<sub>d</sub> = ' + m.a + ' − ' + (m.b === 1 ? '' : m.b) + 'P and supply is Q<sub>s</sub> = ' + sup + ' (P in $, Q in units). The government ' + (subsidy ? 'grants a subsidy' : 'imposes a specific tax') + ' of ' + money(m.t) + ' per unit. ' + ask };
  }

  // Five rising quintile shares that add up to 100.
  function shares(R) {
    for (let i = 0; i < 50; i++) {
      const a = ri(R, 3, 8), b = a + ri(R, 2, 6), c = b + ri(R, 2, 7), d = c + ri(R, 3, 10), e = 100 - a - b - c - d;
      if (e > d) return [a, b, c, d, e];
    }
    return [5, 10, 15, 25, 45];
  }

  // Four yearly net cash flows that pay the cost back before the end of year 4.
  function cashFlows(R, cost) {
    for (let i = 0; i < 50; i++) {
      const cf = [0, 0, 0, 0].map(() => 1000 * ri(R, Math.max(1, Math.round(cost / 5000)), Math.max(2, Math.round(cost / 2500))));
      const tot = cf.reduce((s, x) => s + x, 0);
      if (tot > cost * 1.1 && cf[0] < cost) return cf;
    }
    return [15000, 20000, 20000, 15000];
  }

  // Payback is asked in years (2 d.p.); the calculator shows years and months.
  function paybackYears(v) {
    const cost = firstNum(v.cost), cf = String(v.cf).split(',').map(firstNum); let left = cost;
    for (let i = 0; i < cf.length; i++) { if (left <= cf[i]) return i + left / cf[i]; left -= cf[i]; }
    return NaN;
  }

  function cpiGen(R, ask) {
    const base = [0, 0, 0].map(() => ri(R, 2, 20)), now = base.map(p => chg(p, pick(R, [-10, 0, 5, 10, 15, 20, 25]))), w = [0, 0, 0].map(() => 10 * ri(R, 1, 6));
    return { v: { base: base.join(', '), now: now.join(', '), w: w.join(', ') },
      q: 'A basket holds three goods, bought in quantities of ' + w.join(', ') + ' units. Their base-year prices were ' + base.map(money).join(', ') + ' and this year they cost ' + now.map(money).join(', ') + '. ' + ask };
  }
  function gdpGen(R, ask) {
    const n1 = 10 * ri(R, 30, 90), i2 = 100 + pick(R, [2, 3, 4, 5, 6, 8, 10]), n2 = Math.round(n1 * (1 + ri(R, 3, 14) / 100));
    return { v: { n1: String(n1), i1: '100', n2: String(n2), i2: String(i2) },
      q: 'Nominal GDP was $' + fmt(n1) + ' bn in year 1 (price index 100) and $' + fmt(n2) + ' bn in year 2 (price index ' + i2 + '). ' + ask };
  }
  function beGen(R, ask) {
    const p = ri(R, 8, 60), vc = ri(R, 2, p - 2), fc = 1000 * ri(R, 5, 60), be = Math.ceil(fc / (p - vc));
    const q = Math.round(be * (1 + ri(R, 10, 60) / 100) / 10) * 10, tp = 1000 * ri(R, 2, 20);
    return { v: { fc: String(fc), p: String(p), vc: String(vc), q: String(q), tp: String(tp) },
      q: 'A business sells its product for ' + money(p) + '. Variable cost is ' + money(vc) + ' per unit and fixed costs are ' + money(fc) + '. Expected sales are ' + fmt(q) + ' units and the target profit is ' + money(tp) + '. ' + ask };
  }
  function invGen(R, ask) {
    const cost = 10000 * ri(R, 2, 10), cf = cashFlows(R, cost), r = pick(R, [5, 6, 8, 10]);
    return { v: { cost: String(cost), cf: cf.join(', '), r: String(r) },
      q: 'A project costs ' + money(cost) + ' and is expected to bring net cash flows of ' + cf.map(money).join(', ') + ' in years 1 to 4. The discount rate is ' + r + '%. ' + ask };
  }
  function ratioGen(R, ask) {
    const rev = 10000 * ri(R, 10, 50), cogs = Math.round(rev * ri(R, 40, 70) / 100 / 1000) * 1000, exp = Math.round((rev - cogs) * ri(R, 30, 70) / 100 / 1000) * 1000;
    const ce = 10000 * ri(R, 5, 30), cl = 1000 * ri(R, 10, 40), ca = Math.round(cl * ri(R, 80, 250) / 100 / 1000) * 1000, stock = Math.round(ca * ri(R, 20, 50) / 100 / 1000) * 1000;
    return { v: { rev: String(rev), cogs: String(cogs), exp: String(exp), ce: String(ce), ca: String(ca), stock: String(stock), cl: String(cl) },
      q: 'Extracts from a company’s accounts: sales revenue ' + money(rev) + ', cost of sales ' + money(cogs) + ', expenses ' + money(exp) + ', capital employed ' + money(ce) + ', current assets ' + money(ca) + ' (of which stock ' + money(stock) + '), current liabilities ' + money(cl) + '. ' + ask };
  }
  function effGen(R, ask) {
    const rev = 10000 * ri(R, 10, 50), cogs = Math.round(rev * ri(R, 40, 70) / 100 / 1000) * 1000, s1 = 1000 * ri(R, 5, 25), s2 = 1000 * ri(R, 5, 25);
    const deb = 1000 * ri(R, 5, 30), cred = 1000 * ri(R, 5, 30), ce = 10000 * ri(R, 5, 30), ncl = Math.round(ce * ri(R, 10, 70) / 100 / 1000) * 1000;
    return { v: { cogs: String(cogs), s1: String(s1), s2: String(s2), rev: String(rev), deb: String(deb), cred: String(cred), ncl: String(ncl), ce: String(ce) },
      q: 'Extracts from a company’s accounts: sales revenue ' + money(rev) + ', cost of sales ' + money(cogs) + ', opening stock ' + money(s1) + ', closing stock ' + money(s2) + ', debtors ' + money(deb) + ', creditors ' + money(cred) + ', non-current liabilities ' + money(ncl) + ', capital employed ' + money(ce) + '. ' + ask };
  }
  function accGen(R, ask) {
    const rev = 10000 * ri(R, 20, 60), cogs = Math.round(rev * ri(R, 40, 65) / 100 / 1000) * 1000, exp = Math.round((rev - cogs) * ri(R, 30, 60) / 100 / 1000) * 1000;
    const int = 1000 * ri(R, 1, 8), tax = 1000 * ri(R, 2, 12), div = 1000 * ri(R, 2, 15);
    return { v: { rev: String(rev), cogs: String(cogs), exp: String(exp), int: String(int), tax: String(tax), div: String(div), nca: '200000', ca: '60000', cl: '30000', ncl: '80000', sc: '100000', re0: '16000' },
      q: 'For the year: sales revenue ' + money(rev) + ', cost of sales ' + money(cogs) + ', expenses ' + money(exp) + ', interest ' + money(int) + ', tax ' + money(tax) + ' and dividends ' + money(div) + '. ' + ask };
  }
  function prodGen(R, ask) {
    const gpp = 1000 * ri(R, 10, 40), rp = Math.round(gpp * ri(R, 40, 75) / 100 / 100) * 100, food = 100 * ri(R, 15, 60);
    const faeces = Math.round(food * ri(R, 20, 50) / 100 / 10) * 10, rc = Math.round((food - faeces) * ri(R, 50, 85) / 100 / 10) * 10;
    return { v: { gpp: String(gpp), rp: String(rp), food: String(food), faeces: String(faeces), rc: String(rc) },
      q: 'In a grassland, producers have a gross primary productivity of ' + fmt(gpp) + ' kJ m⁻² yr⁻¹ and lose ' + fmt(rp) + ' kJ m⁻² yr⁻¹ in respiration. A herbivore eats ' + fmt(food) + ' kJ m⁻² yr⁻¹ of plants, loses ' + fmt(faeces) + ' in faeces and ' + fmt(rc) + ' in respiration. ' + ask };
  }
  function multGen(R, withInj) {
    const [s, t, m] = [0, 0, 0].map(() => pick(R, [0.05, 0.1, 0.15, 0.2, 0.25])), inj = 10 * ri(R, 1, 10);
    return { v: { mps: String(s), mpt: String(t), mpm: String(m), inj: String(withInj ? inj : 100) },
      q: 'In an economy the marginal propensity to save is ' + s + ', the marginal rate of tax is ' + t + ' and the marginal propensity to import is ' + m + '. '
        + (withInj ? 'Government spending rises by $' + inj + ' bn. Calculate the final change in real GDP (in $ bn).' : 'Calculate the value of the multiplier.') };
  }
  function cashGen(R) {
    const open = 500 * ri(R, 2, 10), inn = [0, 0, 0, 0].map(() => 500 * ri(R, 10, 26)), out = [0, 0, 0, 0].map(() => 500 * ri(R, 10, 26)), n = ri(R, 2, 4);
    return { v: { open: String(open), inn: inn.join(', '), out: out.join(', '), month: n },
      q: 'A business has an opening cash balance of ' + money(open) + '. Its cash inflows for months 1 to 4 are ' + inn.map(money).join(', ') + ' and its cash outflows are ' + out.map(money).join(', ') + '. Calculate the closing balance at the end of month ' + n + '.' };
  }

  // Each type: calculator, subject, group (filter chip), label, generator, how to read the answer, marking options.
  // Options: dp (decimal places expected), int (exact whole number), roundUp (a part unit must be rounded up),
  // abs (either sign accepted), rel (relative tolerance), near (absolute tolerance), years (payback in years or years and months).
  const TYPES = [
    { id: 'ped', hint: 'PED = %ΔQd ÷ %ΔP, where %Δ = (new − old) ÷ old × 100.', calc: 'elasticity', subj: 'econ', group: 'Elasticity', label: 'PED from price and quantity changes', gen: elasticGen('PED'), read: fromStep(/^PED$/), opt: { dp: 2, abs: true } },
    { id: 'yed', hint: 'YED = %ΔQd ÷ %Δ income, where %Δ = (new − old) ÷ old × 100.', calc: 'elasticity', subj: 'econ', group: 'Elasticity', label: 'YED from income and quantity changes', gen: elasticGen('YED'), read: fromStep(/^YED$/), opt: { dp: 2 } },
    { id: 'xed', hint: 'XED = %ΔQd of good X ÷ %ΔP of good Y.', calc: 'elasticity', subj: 'econ', group: 'Elasticity', label: 'XED between two goods', gen: elasticGen('XED'), read: fromStep(/^XED$/), opt: { dp: 2 } },
    { id: 'pes', hint: 'PES = %ΔQs ÷ %ΔP, where %Δ = (new − old) ÷ old × 100.', calc: 'elasticity', subj: 'econ', group: 'Elasticity', label: 'PES from price and quantity changes', gen: elasticGen('PES'), read: fromStep(/^PES$/), opt: { dp: 2 } },
    { id: 'tax-pc', hint: 'Find the free market price first. The tax shifts supply up: producers keep P − tax, so set Qd = c + d(P − tax) and solve for P.', calc: 'tax', subj: 'econ', group: 'Tax and subsidy', label: 'Price consumers pay after a tax', gen: R => marketQ(marketGen(R, false), false, 'Calculate the price consumers pay after the tax.'), read: fromStep(/^Price consumers pay/), opt: { dp: 2 } },
    { id: 'tax-rev', hint: 'Find the quantity after the tax, then tax revenue = tax per unit × new quantity.', calc: 'tax', subj: 'econ', group: 'Tax and subsidy', label: 'Government tax revenue', gen: R => marketQ(marketGen(R, false), false, 'Calculate the government’s tax revenue.'), read: fromStep(/^Government tax revenue/), opt: { dp: 2 } },
    { id: 'tax-cons', hint: 'Consumers pay (new consumer price − old market price) on every unit sold after the tax.', calc: 'tax', subj: 'econ', group: 'Tax and subsidy', label: 'Tax revenue paid by consumers', gen: R => marketQ(marketGen(R, false), false, 'Calculate the amount of the tax revenue paid by consumers.'), read: fromStep(/^Paid by consumers/), opt: { dp: 2 } },
    { id: 'tax-dwl', hint: 'Welfare loss = ½ × tax × (quantity before − quantity after).', calc: 'tax', subj: 'econ', group: 'Tax and subsidy', label: 'Welfare loss from a tax', gen: R => marketQ(marketGen(R, false), false, 'Calculate the welfare (deadweight) loss caused by the tax.'), read: fromStep(/^Welfare loss/), opt: { dp: 2 } },
    { id: 'sub-cost', hint: 'The subsidy shifts supply down: producers receive P + subsidy. Find the new quantity, then cost = subsidy × new quantity.', calc: 'tax', subj: 'econ', group: 'Tax and subsidy', label: 'Cost of a subsidy to the government', gen: R => marketQ(marketGen(R, true), true, 'Calculate the cost of the subsidy to the government.'), read: fromStep(/^Government spending on the subsidy/), opt: { dp: 2 } },
    { id: 'mult-k', hint: 'k = 1 ÷ (MPS + MPT + MPM).', calc: 'multiplier', subj: 'econ', group: 'Multiplier', label: 'Value of the multiplier', gen: R => multGen(R, false), read: fromStep(/^Multiplier k/), opt: { dp: 2 } },
    { id: 'mult-gdp', hint: 'Change in real GDP = k × change in spending, where k = 1 ÷ (MPS + MPT + MPM).', calc: 'multiplier', subj: 'econ', group: 'Multiplier', label: 'Final change in real GDP', gen: R => multGen(R, true), read: fromStep(/^Change in real GDP/), opt: { dp: 2 } },
    { id: 'cpi-index', hint: 'Cost each basket (price × quantity, added up), then index = this year ÷ base year × 100.', calc: 'cpi', subj: 'econ', group: 'Price index and GDP', label: 'Price index from a basket', gen: R => cpiGen(R, 'Calculate the price index for this year (base year = 100).'), read: fromStep(/^Price index/), opt: { dp: 2 } },
    { id: 'cpi-infl', hint: 'Find the price index first (base year = 100), then inflation = index − 100, as a percentage.', calc: 'cpi', subj: 'econ', group: 'Price index and GDP', label: 'Inflation rate from a basket', gen: R => cpiGen(R, 'Calculate the rate of inflation since the base year.'), read: fromStep(/^Inflation since/), opt: { dp: 2 } },
    { id: 'real-gdp', hint: 'Real GDP = nominal GDP ÷ price index × 100.', calc: 'realgdp', subj: 'econ', group: 'Price index and GDP', label: 'Real GDP from nominal GDP', gen: R => gdpGen(R, 'Calculate real GDP in year 2 (in $ bn, at year 1 prices).'), read: fromStep(/^Real GDP, year 2/), opt: { dp: 2 } },
    { id: 'real-growth', hint: 'Turn both years into real GDP first, then growth = (year 2 − year 1) ÷ year 1 × 100.', calc: 'realgdp', subj: 'econ', group: 'Price index and GDP', label: 'Real GDP growth rate', gen: R => gdpGen(R, 'Calculate the real GDP growth rate between year 1 and year 2.'), read: fromStep(/^Real growth/), opt: { dp: 2 } },
    { id: 'gini', hint: 'Add up the shares cumulatively, find area B under the Lorenz curve (trapeziums 20 wide), then Gini = (5,000 − B) ÷ 5,000.', calc: 'gini', subj: 'econ', group: 'Inequality', label: 'Gini coefficient from income shares',
      gen: R => { const s = shares(R); return { v: { q: s.join(', ') }, q: 'The shares of national income received by each fifth of households, from poorest to richest, are ' + s.join('%, ') + '%. Using the areas under the Lorenz curve, calculate the Gini coefficient.' }; },
      read: fromStep(/^Gini$/), opt: { dp: 2 } },

    { id: 'be-q', hint: 'Break-even quantity = fixed costs ÷ contribution per unit (price − variable cost).', calc: 'breakeven', subj: 'biz', group: 'Break-even', label: 'Break-even quantity', gen: R => beGen(R, 'Calculate the break-even quantity.'), read: fromStepUp(/^Break-even quantity/), opt: { int: true, roundUp: true } },
    { id: 'be-mos', hint: 'Margin of safety = expected sales − break-even quantity.', calc: 'breakeven', subj: 'biz', group: 'Break-even', label: 'Margin of safety', gen: R => beGen(R, 'Calculate the margin of safety in units.'), read: fromStep(/^Margin of safety/), opt: { near: 1 } },
    { id: 'be-profit', hint: 'Profit = contribution per unit × sales − fixed costs.', calc: 'breakeven', subj: 'biz', group: 'Break-even', label: 'Profit at expected sales', gen: R => beGen(R, 'Calculate the profit (or loss) at the expected level of sales.'), read: fromStep(/^Profit at expected sales/), opt: { dp: 2 } },
    { id: 'be-target', hint: 'Output = (fixed costs + target profit) ÷ contribution per unit.', calc: 'breakeven', subj: 'biz', group: 'Break-even', label: 'Output for a target profit', gen: R => beGen(R, 'Calculate the output needed to reach the target profit.'), read: fromStepUp(/^Output for target profit/), opt: { int: true, roundUp: true } },
    { id: 'payback', hint: 'Add the cash flows year by year until they cover the cost. Part of a year = amount still needed ÷ that year’s cash flow.', calc: 'invest', subj: 'biz', group: 'Investment appraisal', label: 'Payback period', gen: R => invGen(R, 'Calculate the payback period. Give your answer in years to 2 decimal places, or as years and months.'),
      read: (r, v) => { const s = stepOf(r, /^Payback period/), y = paybackYears(v); return s ? { ans: y, shown: s[2] + ' (' + fmt(y) + ' years)' } : null; }, opt: { years: true } },
    { id: 'arr', hint: 'ARR = (total net cash flow − cost) ÷ number of years ÷ cost × 100.', calc: 'invest', subj: 'biz', group: 'Investment appraisal', label: 'Average rate of return (ARR)', gen: R => invGen(R, 'Calculate the average rate of return (ARR).'), read: fromStep(/^ARR$/), opt: { dp: 2 } },
    { id: 'npv', hint: 'Discount each year: cash flow × 1 ÷ (1 + r)ⁿ. NPV = sum of present values − cost.', calc: 'invest', subj: 'biz', group: 'Investment appraisal', label: 'Net present value (NPV)', gen: R => invGen(R, 'Calculate the net present value (NPV).'), read: fromStep(/^NPV$/), opt: { dp: 2, rel: 0.01 },
      // Discount factor tables give 3 decimal places, which can move the NPV by up to 0.0005 of each cash flow.
      slack: v => 0.0006 * String(v.cf).split(',').reduce((t, x) => t + Math.abs(firstNum(x)), 0) },
    { id: 'cash-close', hint: 'Closing balance = opening balance + inflows − outflows. Each month opens with last month’s closing balance.', calc: 'cashflow', subj: 'biz', group: 'Cash flow', label: 'Closing balance in a cash flow forecast', gen: cashGen,
      read: (r, v) => { const s = stepOf(r, new RegExp('^Month ' + v.month + '$')); const m = s && String(s[2]).replace(/,/g, '').match(/close (-?\d+(?:\.\d+)?)/); return m ? { ans: parseFloat(m[1]), shown: money(parseFloat(m[1])) } : null; }, opt: { dp: 2 } },
    { id: 'gpm', hint: 'Gross profit margin = (revenue − cost of sales) ÷ revenue × 100.', calc: 'ratios', subj: 'biz', group: 'Ratios', label: 'Gross profit margin', gen: R => ratioGen(R, 'Calculate the gross profit margin.'), read: fromStep(/^Gross profit margin/), opt: { dp: 2 } },
    { id: 'pm', hint: 'Profit margin = (gross profit − expenses) ÷ revenue × 100.', calc: 'ratios', subj: 'biz', group: 'Ratios', label: 'Profit margin', gen: R => ratioGen(R, 'Calculate the profit margin.'), read: fromStep(/^Profit margin/), opt: { dp: 2 } },
    { id: 'roce', hint: 'ROCE = profit before interest and tax ÷ capital employed × 100.', calc: 'ratios', subj: 'biz', group: 'Ratios', label: 'Return on capital employed (ROCE)', gen: R => ratioGen(R, 'Calculate the return on capital employed (ROCE).'), read: fromStep(/^ROCE/), opt: { dp: 2 } },
    { id: 'current', hint: 'Current ratio = current assets ÷ current liabilities.', calc: 'ratios', subj: 'biz', group: 'Ratios', label: 'Current ratio', gen: R => ratioGen(R, 'Calculate the current ratio (type the first number of x : 1).'), read: fromStep(/^Current ratio/), opt: { dp: 2 } },
    { id: 'acid', hint: 'Acid test = (current assets − stock) ÷ current liabilities.', calc: 'ratios', subj: 'biz', group: 'Ratios', label: 'Acid test ratio', gen: R => ratioGen(R, 'Calculate the acid test (quick) ratio (type the first number of x : 1).'), read: fromStep(/^Acid test/), opt: { dp: 2 } },
    { id: 'stock-times', hint: 'Stock turnover = cost of sales ÷ average stock, where average stock = (opening + closing) ÷ 2.', calc: 'efficiency', subj: 'biz', group: 'Ratios', label: 'Stock turnover (times)', gen: R => effGen(R, 'Calculate the stock turnover in times a year.'), read: fromStep(/^Stock turnover \(times\)/), opt: { dp: 2 } },
    { id: 'debtor', hint: 'Debtor days = debtors ÷ sales revenue × 365.', calc: 'efficiency', subj: 'biz', group: 'Ratios', label: 'Debtor days', gen: R => effGen(R, 'Calculate the debtor days.'), read: fromStep(/^Debtor days/), opt: { dp: 1 } },
    { id: 'gearing', hint: 'Gearing = non-current liabilities ÷ capital employed × 100.', calc: 'efficiency', subj: 'biz', group: 'Ratios', label: 'Gearing ratio', gen: R => effGen(R, 'Calculate the gearing ratio.'), read: fromStep(/^Gearing/), opt: { dp: 2 } },
    { id: 'pfp', hint: 'Gross profit − expenses = profit before interest and tax. Take off interest, then tax.', calc: 'accounts', subj: 'biz', group: 'Final accounts', label: 'Profit for the period', gen: R => accGen(R, 'Calculate the profit for the period.'), read: fromStep(/^Profit for the period/), opt: { dp: 2 } },
    { id: 'retained', hint: 'Find the profit for the period (after interest and tax), then take off dividends.', calc: 'accounts', subj: 'biz', group: 'Final accounts', label: 'Retained profit', gen: R => accGen(R, 'Calculate the retained profit for the year.'), read: fromStep(/^Retained profit/), opt: { dp: 2 } },

    { id: 'lincoln', hint: 'N = (n₁ × n₂) ÷ m₂.', calc: 'lincoln', subj: 'ess', group: 'Sampling', label: 'Lincoln Index population estimate',
      gen: R => { const m = 5 * ri(R, 4, 20), c = 5 * ri(R, 4, 20), r = ri(R, 2, Math.min(15, m, c)); return { v: { m: String(m), c: String(c), r: String(r) }, q: 'Students caught, marked and released ' + m + ' woodlice. A week later they caught ' + c + ' woodlice, of which ' + r + ' were marked. Use the Lincoln Index to estimate the population size.' }; },
      read: fromStep(/^Divide by the recaptures/), opt: { near: 0.5 } },
    { id: 'simpson', hint: 'Find N (all individuals) and Σn(n − 1) for each species, then D = N(N − 1) ÷ Σn(n − 1).', calc: 'simpson', subj: 'ess', group: 'Sampling', label: 'Simpson’s diversity index',
      gen: R => { const k = ri(R, 4, 6), n = Array.from({ length: k }, () => ri(R, 2, 15)); return { v: { n: n.join(', ') }, q: 'A quadrat survey found ' + k + ' species with these numbers of individuals: ' + n.join(', ') + '. Calculate Simpson’s diversity index, D = N(N − 1) ÷ Σn(n − 1).' }; },
      read: fromStep(/^Substitute into the formula/), opt: { dp: 2 } },
    { id: 'npp', hint: 'NPP = GPP − respiration by the producers.', calc: 'productivity', subj: 'ess', group: 'Productivity', label: 'Net primary productivity (NPP)', gen: R => prodGen(R, 'Calculate the net primary productivity (NPP).'), read: fromStep(/^NPP$/), opt: { dp: 2 } },
    { id: 'nsp', hint: 'NSP = food eaten − faeces − respiration.', calc: 'productivity', subj: 'ess', group: 'Productivity', label: 'Net secondary productivity (NSP)', gen: R => prodGen(R, 'Calculate the net secondary productivity (NSP) of the herbivore.'), read: fromStep(/^NSP$/), opt: { dp: 2 } },
    { id: 'ecoeff', hint: 'Find NSP (food − faeces − respiration), then efficiency = NSP ÷ food eaten × 100.', calc: 'productivity', subj: 'ess', group: 'Productivity', label: 'Efficiency of energy transfer', gen: R => prodGen(R, 'Calculate the efficiency of the herbivore: NSP as a percentage of the energy it ate.'), read: fromStep(/^Efficiency of the consumer/), opt: { dp: 2 } }
  ];
  const BY_ID = Object.fromEntries(TYPES.map(t => [t.id, t]));

  // Build one question. Retries until the calculator accepts the numbers and gives a readable answer.
  function make(type, R) {
    R = R || Math.random;
    const c = window.CALCS && window.CALCS[type.calc]; if (!c) return null;
    for (let i = 0; i < 40; i++) {
      const g = type.gen(R), r = c.calc(g.v); if (!r || r.error) continue;
      const a = type.read(r, g.v); if (!a || !Number.isFinite(a.ans)) continue;
      const slack = type.slack ? type.slack(g.v) : 0;
      if (slack && Math.abs(a.ans) <= 3 * slack) continue; // too close to zero for rounding to settle the sign
      const first = r.steps[0] || [];
      return { type: type.id, v: g.v, q: g.q, ans: a.ans, shown: a.shown, hint: type.hint || first[0] || '', slack };
    }
    return null;
  }

  // Read what the student typed: "2,000", "$7,937.76", "40%", "1.6 : 1", "2 years 9 months".
  function parseAnswer(s, opt) {
    const t = String(s || '').trim().toLowerCase().replace(/−/g, '-');
    if (!t) return NaN;
    if (opt && opt.years) { const y = t.match(/(\d+)\s*y/), m = t.match(/(\d+(?:\.\d+)?)\s*m/); if (m) return (y ? +y[1] : 0) + +m[1] / 12; }
    return firstNum(t);
  }

  // A value is right if it matches to the precision asked (2 d.p. by default) or to 3 significant figures.
  function check(qn, input) {
    const type = BY_ID[qn.type], opt = (type && type.opt) || {}, u = parseAnswer(input, opt), a = qn.ans;
    if (!Number.isFinite(u)) return { ok: false, empty: true, msg: 'Type a number, for example 12.5' };
    const near = x => {
      if (opt.int) return x === Math.round(a);
      if (opt.near !== undefined) return Math.abs(x - a) <= opt.near + 1e-9;
      if (opt.years) return Math.abs(x - a) <= 1 / 24 + 1e-9; // within half a month
      const dp = opt.dp === undefined ? 2 : opt.dp, diff = Math.abs(x - a);
      return diff <= 0.5 * Math.pow(10, -dp) + 1e-9 || diff <= (qn.slack || 0) || (a !== 0 && diff / Math.abs(a) <= (opt.rel || 0.005));
    };
    if (near(u)) return { ok: true, msg: 'Correct.' };
    if (a !== 0 && near(-u)) return opt.abs ? { ok: true, msg: 'Correct. PED is negative for a normal demand curve, and IB answers often give it as a positive number.' } : { ok: false, msg: 'Check the sign: the size is right but the sign is wrong.' };
    if (opt.roundUp && u < a && a - u < 1) return { ok: false, msg: 'Round up: the business cannot sell part of a unit, so it needs the next whole unit.' };
    const pctMix = Math.abs(u * 100 - a) <= Math.max(0.5, Math.abs(a) * 0.005) || Math.abs(u - a * 100) <= Math.max(0.5, Math.abs(a * 100) * 0.005);
    if (pctMix && a !== 0) return { ok: false, msg: 'Check the units: a percentage and a decimal may be mixed up.' };
    return { ok: false, msg: 'Not quite.' };
  }

  // ---- Practice page ---------------------------------------------------------------------------------------
  const S = { cur: null, res: null, input: '', group: 'all', focus: null, showHint: false, n: 0, right: 0, streak: 0 };
  const subj = () => (typeof MODE !== 'undefined' ? MODE : 'econ');
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* the drill still works without saved totals */ } };
  const groups = () => [...new Set(TYPES.filter(t => t.subj === subj()).map(t => t.group))];
  const typesFor = () => TYPES.filter(t => t.subj === subj() && (S.group === 'all' || t.group === S.group));

  function next() {
    S.res = null; S.input = ''; S.showHint = false;
    if (!groups().includes(S.group)) S.group = 'all';
    const pool = typesFor(), f = S.focus && BY_ID[S.focus];
    const t = f && f.subj === subj() ? f : pool[Math.floor(Math.random() * pool.length)];
    S.cur = t ? make(t) : null;
    if (S.cur) S.cur.subj = subj();
  }

  const workHTML = qn => (window.CALC_WORK ? window.CALC_WORK(BY_ID[qn.type].calc, qn.v) : '');

  function page(modes) {
    if (!S.cur || S.cur.subj !== subj()) next();
    const st = load()[subj()] || {}, qn = S.cur, t = qn && BY_ID[qn.type];
    const chips = '<div class="chips dr-chips">' + [['all', 'All']].concat(groups().map(g => [g, g])).map(g => '<button type="button" class="chip' + (S.group === g[0] && !S.focus ? ' on' : '') + '" data-dr-group="' + esc(g[0]) + '">' + esc(g[1]) + '</button>').join('') + '</div>';
    const stats = typeof pqStatsHTML === 'function' ? pqStatsHTML({ n: S.n, right: S.right, streak: S.streak, best: st.best || 0, prog: (S.n % 10) * 10, progLabel: (S.n % 10) + ' of 10 in this set' }) : '';
    const intro = '<p class="what">Exam-style calculations with new numbers every time. Work it out on paper, type your answer, then check the working. Give answers to 2 decimal places unless the question says otherwise.</p>';
    if (!qn) return '<div class="card notes pq-old">' + modes + intro + chips + '<p class="obj">No drill questions for this subject yet.</p></div>';
    const res = S.res, done = !!res && !res.empty;
    const result = !res ? '' : '<p class="dr-res" role="status">' + (done ? '<b>' + esc(res.msg) + '</b>' + (res.ok ? '' : ' The answer is <b>' + esc(qn.shown) + '</b>.') : esc(res.msg)) + '</p>';
    const hint = S.showHint && !done ? '<p class="dr-hint"><b>Hint:</b> ' + esc(qn.hint) + '</p>' : '';
    const work = done ? '<div class="dr-work">' + workHTML(qn) + '</div>' : '<button type="button" class="ui-btn ui-btn-sec dr-show" data-dr-work>Show working</button>';
    const card = '<div class="dr-card' + (done ? (res.ok ? ' is-ok' : ' is-bad') : '') + '">'
      + '<p class="dr-tag"><span>' + esc(t.group) + '</span>: <span>' + esc(t.label) + '</span></p>'
      + (S.focus ? '<p class="dr-focus">Practising one type from your mistakes. <button type="button" class="dr-unfocus" data-dr-unfocus>Mix all types</button></p>' : '')
      + '<p class="dr-q">' + qn.q + ' <span class="dr-marks">[2]</span></p>'
      + '<form class="dr-form" data-dr-form><label class="dr-lab" for="dr-in">Your answer</label><div class="dr-row"><input id="dr-in" class="dr-in" inputmode="decimal" autocomplete="off" spellcheck="false" value="' + esc(S.input) + '"' + (done ? ' readonly' : '') + '>'
      + (done ? '<button type="button" class="ui-btn ui-btn-pri" data-dr-next>Next question</button>' : '<button type="submit" class="ui-btn ui-btn-pri">Check</button><button type="button" class="ui-btn ui-btn-sec" data-dr-hint>Hint</button>') + '</div></form>'
      + result + hint + work + '</div>';
    return '<div class="card notes pq-old">' + modes + intro + stats + chips + card + '</div>';
  }

  const rerender = focusInput => {
    if (typeof show === 'function') show('quiz');
    if (focusInput) { const i = document.getElementById('dr-in'); if (i) i.focus(); }
  };
  function record(ok) {
    S.n++; if (ok) { S.right++; S.streak++; } else S.streak = 0;
    const all = load(), s = Object.assign({ n: 0, right: 0, best: 0 }, all[subj()]);
    s.n++; if (ok) s.right++; s.best = Math.max(s.best || 0, S.streak); all[subj()] = s; save(all);
    if (window.STUDY && STUDY.recordDrill) STUDY.recordDrill(S.cur.type, ok);
    // Leave the focused practice once that type has left the mistakes notebook.
    if (ok && S.focus === S.cur.type && window.STUDY && STUDY.misHas && !STUDY.misHas('drill:' + S.cur.type)) S.focus = null;
  }

  document.addEventListener('submit', e => {
    const f = e.target; if (!f.matches || !f.matches('[data-dr-form]')) return; e.preventDefault();
    if (!S.cur || (S.res && !S.res.empty)) return;
    const inp = document.getElementById('dr-in'); S.input = inp ? inp.value : '';
    S.res = check(S.cur, S.input); if (!S.res.empty) record(S.res.ok);
    rerender(S.res.empty);
  });
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const keep = () => { const i = document.getElementById('dr-in'); if (i) S.input = i.value; };
    const g = t.closest('[data-dr-group]');
    if (g) { S.group = g.getAttribute('data-dr-group'); S.focus = null; next(); rerender(); return; }
    if (t.closest('[data-dr-next]')) { next(); rerender(true); return; }
    if (t.closest('[data-dr-hint]')) { keep(); S.showHint = true; rerender(true); return; }
    // Revealing the working before answering counts as a miss, so the type comes back in Mistakes.
    if (t.closest('[data-dr-work]')) { keep(); if (S.cur && !S.res || S.res && S.res.empty) { S.res = { ok: false, msg: 'Worked answer shown.' }; record(false); } rerender(); return; }
    if (t.closest('[data-dr-unfocus]')) { S.focus = null; next(); rerender(); }
  });

  window.DRILL = {
    TYPES, make, check, parseAnswer, mulberry, page,
    label: id => (BY_ID[id] ? BY_ID[id].label : id),
    // From the mistakes notebook: practise one question type until it is right twice in a row.
    focus(id) { if (BY_ID[id]) { S.focus = id; S.cur = null; } }
  };
})();
