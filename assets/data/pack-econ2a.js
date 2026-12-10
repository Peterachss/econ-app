// Revision pack figures for Economics microeconomics part A (demand, supply, equilibrium, price mechanism,
// PPC, elasticities, Veblen goods). See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('econ', deck, n, at, cap, alt);
  const MINUS = '−', TIMES = '×', DIV = '÷';

  // ---- shared builders -------------------------------------------------------------------------

  // Movement along a curve against a shift of it: a two-column comparison grid.
  const moveShift = (label, curve, rows, note) => svg(640, 28 + rows.length * 52 + 40, label, (() => {
    let s = T(2, 12, 'Factor', 'pf-lab') + grid({ colX: [124, 384], heads: ['Movement along ' + curve, 'Shift of ' + curve], rows: rows, top: 28, rowH: 52, headY: 12 });
    return s + T(2, 28 + rows.length * 52 + 24, note, 'pf-c');
  })());

  // A 2 x 2 matrix: two column heads, two row labels (one or two lines), four cells [line1, line2, focal].
  const m2x2 = (label, heads, rowLabels, cells, notes) => svg(640, 194 + 20 * notes.length, label, (() => {
    let s = T(277, 12, heads[0], 'pf-hd', 'middle') + T(523, 12, heads[1], 'pf-hd', 'middle');
    [0, 1].forEach(r => {
      const y = 30 + r * 76, lab = [].concat(rowLabels[r]);
      s += TL(2, y + (lab.length > 1 ? 23 : 32), lab, 'pf-c', 'start', 18);
      [0, 1].forEach(c => {
        const cell = cells[r * 2 + c], x = c ? 406 : 160;
        s += R(x, y, 234, 64, cell[2] ? 'pf-foc' : 'pf-box') + T(x + 14, y + 23, cell[0], cell[2] ? 'pf-f' : 'pf-n') + T(x + 14, y + 44, cell[1], 'pf-s');
      });
    });
    return s + TL(2, 194, notes, 'pf-c', 'start', 20);
  })());

  // A spectrum of elasticity values: five stops on a rail, each with a name, a curve and an example.
  const spectrum = (label, items, left, right, focus, note) => svg(640, 214, label, (() => {
    let s = T(0, 10, left, 'pf-lab') + T(640, 10, right, 'pf-lab', 'end') + Arr([[0, 30], [638, 30]]);
    items.forEach((it, i) => {
      const x = 64 + i * 128, f = i === focus;
      s += C(x, 30, 5, f ? 'pf-dotf' : 'pf-dot') + T(x, 56, it[0], f ? 'pf-f' : 'pf-hd', 'middle');
      s += TL(x, 80, it[1], 'pf-n', 'middle', 16) + TL(x, 118, it[2], 'pf-s', 'middle', 15) + TL(x, 158, it[3], 'pf-s', 'middle', 15);
      if (i) s += L(x - 64, 46, x - 64, 174);
    });
    s += T(2, 198, note, 'pf-c');
    return s;
  })());

  // Two lanes of four connected boxes: what happens, step by step, in two different cases.
  const lanes = (label, names, lane1, lane2, note) => svg(640, 196, label, (() => {
    const row = (y, name, boxes, focalLast) => {
      let s = T(2, y, name, 'pf-c');
      boxes.forEach((b, i) => {
        const x = i * 166, f = focalLast && i === 3;
        s += R(x, y + 14, 140, 46, f ? 'pf-foc' : 'pf-box') + T(x + 70, y + 30, b[0], f ? 'pf-f' : 'pf-n', 'middle') + T(x + 70, y + 47, b[1], 'pf-s', 'middle');
        if (i) s += Arr([[x - 26, y + 37], [x - 1, y + 37]]);
      });
      return s;
    };
    return row(10, names[0], lane1, false) + row(100, names[1], lane2, true) + T(2, 184, note, 'pf-c');
  })());

  // A calculation with before / after rows and a fraction: calc({heads, rows, n, d, ans, lines, word}).
  const calc = (label, o) => svg(640, 28 + o.rows.length * 30 + 86, label, (() => {
    const colX = [150, 250, 350];
    let s = o.heads.map((h, i) => T(colX[i], 12, h, 'pf-lab')).join('') + L(0, 28, 640, 28, 'pf-ink');
    o.rows.forEach((r, i) => {
      const y = 28 + i * 30 + 15;
      s += T(2, y, r[0], 'pf-c') + T(colX[0], y, r[1]) + T(colX[1], y, r[2]) + T(colX[2], y, r[3]) + L(0, y + 15, 640, y + 15);
    });
    const fy = 28 + o.rows.length * 30 + 52;
    s += T(2, fy, o.word, 'pf-c') + T(130, fy - 16, o.n, 'pf-t', 'middle') + L(92, fy, 168, fy, 'pf-ink') + T(130, fy + 16, o.d, 'pf-t', 'middle');
    s += T(190, fy, '=', 'pf-t') + T(212, fy, o.ans, 'pf-big') + TL(330, fy - 9, o.lines, 'pf-s');
    return s;
  })());

  // A comparison grid for determinants: two columns.
  const twoCol = (label, heads, rows, note, h) => svg(640, h, label, (() => {
    let s = T(2, 12, 'Factor', 'pf-lab') + grid({ colX: [152, 396], heads: heads, rows: rows, top: 28, rowH: 36, headY: 12 });
    return s + T(2, 28 + rows.length * 36 + 24, note, 'pf-c');
  })());

  // ---- demand ----------------------------------------------------------------------------------

  const dMove = moveShift('Movement along the demand curve compared with a shift of the demand curve', 'D', [
    ['Cause', ['Only the good’s own price'], ['Any other factor: income, tastes,', 'related prices, population, hopes']],
    ['The curve', ['Stays where it is'], ['Moves right or left']],
    ['Say', ['Quantity demanded changes', '(extension or contraction)'], ['Demand changes', '(increase or decrease)']],
    ['Example', ['Coffee gets dearer, so fewer', 'cups are bought'], ['Incomes rise, so more coffee is', 'bought at every price']]
  ], 'Price moves you along the curve; everything else moves the curve.');

  const dDeterm = twoCol('Factors that shift the demand curve and an example of each', ['Demand shifts right when…', 'Example'], [
    ['Income', ['Income rises (normal good)'], ['More restaurant meals']],
    ['Tastes', ['The good becomes fashionable'], ['A viral drink trend']],
    ['Substitute’s price', ['Its price rises'], ['Tea dearer, more coffee']],
    ['Complement’s price', ['Its price falls'], ['Cheaper consoles, more games']],
    ['Population', ['More potential buyers'], ['More students, more laptops']],
    ['Expectations', ['Price expected to rise soon'], ['Buy the phone before it rises']]
  ], 'Opposite change, shift left. Inferior goods are the exception: rising income shifts D left.', 288);

  const dRelated = m2x2('Related goods: how a change in the price of another good shifts demand for burgers',
    ['Substitute (pizza)', 'Complement (fries)'], ['Its price rises', 'Its price falls'], [
      ['Demand for burgers rises', 'buyers switch to burgers', 1], ['Demand for burgers falls', 'the pair now costs more', 0],
      ['Demand for burgers falls', 'buyers switch to pizza', 0], ['Demand for burgers rises', 'the pair now costs less', 1]],
    ['Substitutes move with the other price. Complements move against it.', 'The burger curve is the one that shifts.']);

  // ---- supply ----------------------------------------------------------------------------------

  const sMove = moveShift('Movement along the supply curve compared with a shift of the supply curve', 'S', [
    ['Cause', ['Only the good’s own price'], ['Costs, technology, taxes,', 'subsidies, number of firms']],
    ['The curve', ['Stays where it is'], ['Moves right or left']],
    ['Say', ['Quantity supplied changes', '(extension or contraction)'], ['Supply changes', '(increase or decrease)']],
    ['Example', ['Coffee price rises, so firms', 'offer more cups'], ['Beans get cheaper, so more is', 'offered at every price']]
  ], 'Think “right = increase in supply”, never “up” or “down”.');

  const sSpectrum = svg(640, 236, 'What shifts the supply curve left and what shifts it right', (() => {
    let s = T(2, 12, 'Supply decreases: S shifts left', 'pf-hd') + T(638, 12, 'Supply increases: S shifts right', 'pf-hd', 'end');
    s += Arr([[316, 44], [2, 44]]) + Arr([[324, 44], [638, 44]]) + C(320, 44, 5, 'pf-dotf');
    s += TL(2, 76, ['Wages or raw materials cost more', 'Indirect tax: S moves up by the tax', 'Fewer firms in the market', 'Bad harvest or weather', 'Firms hold stock back, hoping for', 'higher prices later'], 'pf-t', 'start', 22);
    s += TL(340, 76, ['Input costs fall', 'Better technology', 'Subsidy: S moves down by the subsidy', 'More firms enter the market', 'Good harvest'], 'pf-t', 'start', 22);
    return s + L(320, 60, 320, 196) + T(2, 220, 'Left means less at every price, which looks like a move up the page.', 'pf-c');
  })());

  const sChain = lanes('Why supply slopes up and why costs shift it: a rise in price compared with a fall in costs', ['Own price rises: a movement along S', 'Input cost falls: a shift of S'], [
    ['Own price', 'rises'], ['Covers higher', 'marginal cost'], ['Firms offer', 'more for sale'], ['Move up along S', 'quantity supplied']
  ], [
    ['Input cost', 'falls'], ['Profit per unit', 'rises at any price'], ['More offered at', 'every price'], ['S shifts right', 'supply rises']
  ], 'A price change is a movement; a cost change moves the whole curve.');

  // ---- market equilibrium ----------------------------------------------------------------------

  const eqSteps = svg(640, 212, 'Four steps for analysing any change in a market, with a rise in income as the example', (() => {
    const st = [['Name the shift', ['income rises: D', 'shifts right']], ['Old price now short', ['shortage at P', 'Qd above Qs']], ['Price rises', ['Qs extends along S,', 'Qd contracts']], ['New equilibrium', ['higher P and', 'higher Q']]];
    let s = L(80, 22, 560, 22, 'pf-ink');
    st.forEach((c, i) => {
      const x = 80 + i * 160, f = i === 3;
      s += C(x, 22, 13, f ? 'pf-dotf' : 'pf-dot') + T(x, 23, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x, 58, c[0], f ? 'pf-f' : 'pf-n', 'middle') + TL(x, 79, c[1], 'pf-s', 'middle');
    });
    s += L(0, 128, 640, 128);
    s += T(2, 154, 'Always', 'pf-c') + T(96, 154, 'name the shift first, then show the shortage or surplus it creates.');
    s += T(2, 182, 'Example', 'pf-c') + T(96, 182, 'A normal good: income rises, D shifts right, P and Q both rise.');
    return s;
  })());

  const eqMatrix = m2x2('What happens to price and quantity when demand and supply both shift',
    ['Supply increases', 'Supply decreases'], ['Demand increases', 'Demand decreases'].map(t => t.split(' ')), [
      ['Quantity rises', 'P: depends on the bigger shift', 0], ['Price rises', 'Q: depends on the bigger shift', 0],
      ['Price falls', 'Q: depends on the bigger shift', 0], ['Quantity falls', 'P: depends on the bigger shift', 0]],
    ['When both curves shift, one of P and Q is certain.', 'The other depends on which shift is larger.']);

  const eqGap = svg(640, 206, 'Price above equilibrium creates a surplus and price below it creates a shortage; each pushes price back to equilibrium', (() => {
    const col = (x, head, steps) => {
      let s = T(x, 12, head, 'pf-hd');
      steps.forEach((t, i) => {
        const y = 30 + i * 52, f = i === 2;
        s += R(x, y, 290, 36, f ? 'pf-foc' : 'pf-box') + T(x + 14, y + 18, t, f ? 'pf-f' : 'pf-t');
        if (i) s += Arr([[x + 145, y - 16], [x + 145, y - 1]]);
      });
      return s;
    };
    return col(0, 'Price above Pe', ['Quantity supplied > quantity demanded', 'Surplus: unsold stock builds up', 'Sellers cut the price: back to Pe']) +
      col(350, 'Price below Pe', ['Quantity demanded > quantity supplied', 'Shortage: buyers compete for it', 'Price is bid up: back to Pe']) +
      T(2, 196, 'The price mechanism moves the market to equilibrium without anyone planning it.', 'pf-c');
  })());

  // ---- the price mechanism ---------------------------------------------------------------------

  const pmLedger = svg(640, 28 + 3 * 60 + 34, 'The three functions of the price mechanism: signalling, incentive and rationing', (() => {
    let s = T(2, 12, 'Function', 'pf-lab') + grid({ colX: [112, 372], heads: ['What the price does', 'Example'], top: 28, rowH: 60, headY: 12, rows: [
      ['Signalling', ['Tells buyers and sellers where', 'resources are scarce or plentiful'], ['Frost hits the coffee crop: the', 'price jump is the shortage signal']],
      ['Incentive', ['Higher price: firms produce more.', 'Lower price: consumers buy more'], ['Growers plant more coffee; shoppers', 'switch to tea']],
      ['Rationing', ['A scarce good goes to those', 'willing and able to pay'], ['Dear coffee is bought by those', 'who value it most']]] });
    return s + T(2, 28 + 180 + 22, 'Name the function in your answer: signals shortage, incentivises supply, rations demand.', 'pf-c');
  })());

  const pmChain = svg(640, 190, 'A coffee frost as a chain: supply falls, a shortage appears, the price rises and the price does three jobs', (() => {
    const bx = [['Frost destroys', 'coffee crop'], ['Supply falls:', 'S shifts left'], ['Shortage at', 'the old price'], ['Price rises', 'to a new Pe']];
    let s = '';
    bx.forEach((b, i) => {
      const x = i * 166, f = i === 3;
      s += R(x, 0, 140, 46, f ? 'pf-foc' : 'pf-box') + T(x + 70, 16, b[0], f ? 'pf-f' : 'pf-n', 'middle') + T(x + 70, 33, b[1], 'pf-s', 'middle');
      if (i) s += Arr([[x - 26, 23], [x - 1, 23]]);
    });
    s += Arr([[568, 46], [568, 86]], false) + L(110, 86, 568, 86, 'pf-l');
    [[110, 'Signalling', ['The price rise tells buyers and', 'sellers coffee is scarce']], [320, 'Incentive', ['Growers plant and sell more;', 'drinkers cut back']], [530, 'Rationing', ['Coffee goes to those willing', 'and able to pay']]].forEach(c => {
      s += Arr([[c[0], 86], [c[0], 106]]) + T(c[0], 122, c[1], 'pf-n', 'middle') + TL(c[0], 142, c[2], 'pf-s', 'middle', 16);
    });
    return s;
  })());

  // ---- production possibility curve ------------------------------------------------------------

  const ppcPoints = svg(640, 232, 'Points inside, on and outside a production possibility curve and what each one means', (() => {
    let s = T(2, 12, 'Point', 'pf-lab') + grid({ colX: [100, 262, 470], heads: ['Position', 'What it means', 'Reachable now?'], top: 28, rowH: 52, headY: 12, rows: [
      ['A', ['Inside the PPC'], ['Unemployment or wasted', 'resources'], ['Yes, but inefficient']],
      ['B', ['On the PPC'], ['All resources used fully', 'and efficiently'], ['Yes, and efficient']],
      ['C', ['Outside the PPC'], ['More than resources allow'], ['No, not without growth']]] });
    return s + T(2, 28 + 156 + 24, 'Efficient means on the curve, not inside it. Outside it is a goal for growth.', 'pf-c');
  })());

  const ppcShift = moveShift('Movement along the PPC compared with a shift of the PPC', 'PPC', [
    ['What happens', ['Resources move from making', 'one good to the other'], ['Productive capacity', 'itself changes']],
    ['Opportunity cost', ['Some of one good is given', 'up to get more of the other'], ['Parallel shift: both goods.', 'Biased shift: one good']],
    ['Causes', ['A choice made by the economy'], ['Technology, more capital or labour', '(outward); war or disaster (inward)']],
    ['Example', ['More schools, fewer roads'], ['New machinery lifts both outputs']]
  ], 'A shift outward is economic growth. A move along it is only a different mix.');

  const ppcWorked = svg(640, 240, 'Worked opportunity cost on a PPC: moving from 80 wheat and 20 milk to 60 wheat and 50 milk', (() => {
    let s = T(2, 12, 'Move from A (80 wheat, 20 milk) to B (60 wheat, 50 milk)', 'pf-hd') + L(0, 28, 640, 28, 'pf-ink');
    s += T(2, 50, 'Gain', 'pf-c') + T(110, 50, 'milk: 50 ' + MINUS + ' 20 = 30 more') + L(0, 65, 640, 65);
    s += T(2, 82, 'Give up', 'pf-c') + T(110, 82, 'wheat: 80 ' + MINUS + ' 60 = 20 less') + L(0, 97, 640, 97);
    s += T(2, 148, 'Opportunity cost of 1 milk', 'pf-c') + T(290, 132, '20 wheat', 'pf-t', 'middle') + L(240, 148, 340, 148, 'pf-ink') + T(290, 164, '30 milk', 'pf-t', 'middle');
    s += T(360, 148, '=', 'pf-t') + T(384, 148, '0.67 wheat', 'pf-big');
    s += L(0, 186, 640, 186) + T(2, 204, 'Bowed-out PPC: this cost rises as more milk is made.', 'pf-c') + T(2, 226, 'Straight-line PPC: the cost stays the same everywhere.', 'pf-c');
    return s;
  })());

  // ---- price elasticity of demand --------------------------------------------------------------

  const pedSpectrum = spectrum('Values of price elasticity of demand from zero to infinity, with the curve shape and an example for each', [
    ['0', ['Perfectly', 'inelastic'], ['Vertical curve'], ['Insulin for', 'a patient']],
    ['0 to 1', ['Inelastic'], ['Steep curve'], ['Petrol, salt']],
    ['1', ['Unit', 'elastic'], ['% change in Q', 'equals % in P']],
    ['More than 1', ['Elastic'], ['Flat curve'], ['Cruise holidays']],
    ['Infinity', ['Perfectly', 'elastic'], ['Horizontal curve'], []]
  ].map(r => r.length === 3 ? [r[0], r[1], r[2], []] : r), 'Less responsive to price', 'More responsive to price', 2, 'PED is negative on a normal demand curve. Quote the size: PED of −2.0 is written 2.0.');

  const pedWorked = calc('Worked price elasticity of demand: price up 10 percent, quantity down 20 percent, PED of 2.0', {
    heads: ['Before', 'After', 'Change'], word: 'PED', n: MINUS + '20%', d: '+10%', ans: MINUS + '2.0',
    rows: [['Price ($)', '20', '22', '+2 ' + DIV + ' 20 = +10%'], ['Quantity', '500', '400', MINUS + '100 ' + DIV + ' 500 = ' + MINUS + '20%']],
    lines: ['Ignore the sign: 2.0 is more than 1,', 'so demand is elastic']
  });

  const pedDeterm = twoCol('Determinants of price elasticity of demand: what makes demand more elastic or more inelastic', ['More elastic when…', 'More inelastic when…'], [
    ['Substitutes', ['Many close substitutes'], ['Few or none']],
    ['Need', ['A luxury or a want'], ['A necessity or addictive']],
    ['Share of income', ['A large share of income'], ['A tiny share of income']],
    ['Time', ['Long time to adjust'], ['Short time to adjust']],
    ['Market defined', ['Narrow: one brand of cola'], ['Broad: all fuel']]
  ], 'Slope is not elasticity: on a straight line PED changes at every point.', 252);

  // ---- elasticity and total revenue ------------------------------------------------------------

  const trRule = m2x2('Pricing rule: what a price change does to total revenue when demand is elastic or inelastic',
    ['Demand is elastic', 'Demand is inelastic'], ['Price rises', 'Price falls'], [
      ['Revenue falls', 'Q falls by a bigger %', 0], ['Revenue rises', 'Q falls by a smaller %', 1],
      ['Revenue rises', 'Q rises by a bigger %', 1], ['Revenue falls', 'Q rises by a smaller %', 0]],
    ['Elastic: price and revenue move in opposite directions.', 'Inelastic: price and revenue move together.']);

  const trTable = svg(640, 252, 'Total revenue along a straight-line demand curve is highest where price elasticity of demand equals 1', (() => {
    let s = R(-4, 28 + 72 + 2, 648, 32, 'pf-foc') + T(2, 12, 'Price', 'pf-lab') + grid({ colX: [130, 240, 350, 470], heads: ['Quantity', 'Revenue', '|PED|', 'Demand is'], top: 28, rowH: 36, headY: 12, rows: [
      ['$90', ['10'], ['$900'], ['9.0'], ['Elastic']],
      ['$70', ['30'], ['$2,100'], ['2.3'], ['Elastic']],
      ['$50', ['50'], ['$2,500'], ['1.0'], ['Unit elastic']],
      ['$30', ['70'], ['$2,100'], ['0.4'], ['Inelastic']],
      ['$10', ['90'], ['$900'], ['0.1'], ['Inelastic']]] });
    return s + T(2, 232, 'Demand: Q = 100 ' + MINUS + ' P, so PED = P ' + DIV + ' Q. Revenue peaks at the midpoint, where PED = 1.', 'pf-c');
  })());

  const trWorked = svg(640, 206, 'Worked example: price cut by 10 percent, sales up 5 percent, so demand is inelastic and revenue falls', (() => {
    let s = T(2, 12, 'Elasticity', 'pf-hd') + T(340, 12, 'Revenue', 'pf-hd') + L(0, 28, 640, 28, 'pf-ink');
    s += T(2, 52, 'Price', 'pf-c') + T(82, 52, '$10 to $9: ' + MINUS + '10%') + T(2, 82, 'Quantity', 'pf-c') + T(82, 82, '100 to 105: +5%');
    s += T(2, 134, 'PED', 'pf-c') + T(130, 118, '5%', 'pf-t', 'middle') + L(100, 134, 160, 134, 'pf-ink') + T(130, 150, '10%', 'pf-t', 'middle') + T(184, 134, '=', 'pf-t') + T(206, 134, '0.5', 'pf-big');
    s += T(340, 52, 'Before', 'pf-c') + T(410, 52, '$10 ' + TIMES + ' 100 = $1,000') + T(340, 82, 'After', 'pf-c') + T(410, 82, '$9 ' + TIMES + ' 105 = $945');
    s += T(340, 134, 'Change', 'pf-c') + T(410, 134, MINUS + '$55', 'pf-big');
    s += L(0, 172, 640, 172) + T(2, 192, 'PED below 1 is inelastic, so cutting the price makes revenue fall.', 'pf-c');
    return s;
  })());

  // ---- income elasticity of demand -------------------------------------------------------------

  const yedSpectrum = svg(640, 238, 'Income elasticity of demand: inferior goods below 0, necessities from 0 to 1, luxuries above 1', (() => {
    let s = Arr([[0, 34], [638, 34]]) + L(213, 24, 213, 44, 'pf-ink') + L(426, 24, 426, 44, 'pf-ink');
    s += T(213, 10, '0', 'pf-hd', 'middle') + T(426, 10, '1', 'pf-f', 'middle');
    const z = [[106, 'Inferior good', 'YED below 0', ['Income up,', 'demand down'], ['Instant noodles,', 'second-hand clothes']],
      [320, 'Necessity', 'YED from 0 to 1', ['Income up, demand', 'up by less'], ['Bread, milk,', 'tap water']],
      [533, 'Luxury', 'YED above 1', ['Income up, demand', 'up by more'], ['Sports cars,', 'overseas holidays']]];
    z.forEach(c => {
      s += T(c[0], 66, c[1], 'pf-n', 'middle') + T(c[0], 86, c[2], 'pf-s', 'middle') + TL(c[0], 114, c[3], 'pf-t', 'middle', 17) + TL(c[0], 156, c[4], 'pf-s', 'middle', 16);
    });
    s += L(226, 196, 630, 196, 'pf-ink') + T(428, 216, 'Normal goods: YED above 0', 'pf-c', 'middle');
    return s;
  })());

  const yedWorked = calc('Worked income elasticity of demand: income up 10 percent and coffee beans up 10 percent give a YED of 1.0', {
    heads: ['Before', 'After', 'Change'], word: 'YED', n: '10%', d: '10%', ans: '+1.0',
    rows: [['Income ($)', '4,000', '4,400', '+400 ' + DIV + ' 4,000 = +10%'], ['Beans (units)', '150', '165', '+15 ' + DIV + ' 150 = +10%']],
    lines: ['Positive: a normal good. Exactly 1:', 'on the line between necessity and luxury']
  });

  const yedMap = svg(640, 224, 'What a 10 percent rise in income does to demand for an inferior good, a necessity and a luxury', (() => {
    let s = T(2, 12, 'Good', 'pf-lab') + grid({ colX: [150, 260, 460], heads: ['YED', 'Change in quantity', 'Type of good'], top: 28, rowH: 40, headY: 12, rows: [
      ['Instant noodles', [MINUS + '0.5'], [MINUS + '5%'], ['Inferior']],
      ['Bread', ['+0.5'], ['+5%'], ['Necessity']],
      ['Overseas holiday', ['+2.0'], ['+20%'], ['Luxury']]] });
    s += T(2, 170, 'Change in quantity = YED ' + TIMES + ' change in income', 'pf-n') + T(2, 198, 'Food producers gain little as incomes rise; luxury producers gain a lot.', 'pf-c');
    return s;
  })());

  // ---- price elasticity of supply --------------------------------------------------------------

  const pesSpectrum = spectrum('Values of price elasticity of supply from zero to infinity, with the curve shape and an example for each', [
    ['0', ['Perfectly', 'inelastic'], ['Vertical curve'], ['An original', 'painting']],
    ['0 to 1', ['Inelastic'], ['Steep curve'], ['Olives, oil', 'extraction']],
    ['1', ['Unit', 'elastic'], ['Straight line', 'through origin'], []],
    ['More than 1', ['Elastic'], ['Flat curve'], ['Toys, other', 'manufactured goods']],
    ['Infinity', ['Perfectly', 'elastic'], ['Horizontal curve'], []]
  ], 'Less responsive to price', 'More responsive to price', 2, 'PES is positive: higher price, more supplied. Remember “Q before P” in the formula.');

  const pesDeterm = twoCol('Determinants of price elasticity of supply: what makes supply more elastic or more inelastic', ['More elastic when…', 'More inelastic when…'], [
    ['Spare capacity', ['Plenty of unused capacity'], ['Factories already full']],
    ['Stocks', ['Easy to store stock'], ['Perishable, cannot be stored']],
    ['Factor mobility', ['Workers and capital move easily'], ['Specialist inputs, hard to move']],
    ['Time', ['Long run'], ['Short run']],
    ['Costs', ['Costs rise slowly with output'], ['Costs rise fast with output']]
  ], 'Olives: trees take years to grow, so inelastic. Toys: add a shift, so elastic.', 252);

  const pesRuns = svg(640, 232, 'Worked price elasticity of supply: the same price rise gives a PES of 0.3 in the short run and 2.4 in the long run', (() => {
    let s = T(190, 12, 'Short run', 'pf-hd') + T(420, 12, 'Long run', 'pf-hd') + Arr([[262, 12], [338, 12]]) + L(0, 28, 640, 28, 'pf-ink');
    s += T(2, 48, 'Price', 'pf-c') + T(190, 48, '$600 to $800: +33.3% in both cases') + L(0, 65, 640, 65);
    s += T(2, 82, 'Output (m)', 'pf-c') + T(190, 82, '1.0 to 1.1') + T(420, 82, '1.0 to 1.8') + L(0, 99, 640, 99);
    s += T(2, 116, 'Change', 'pf-c') + T(190, 116, '+10%') + T(420, 116, '+80%') + L(0, 133, 640, 133);
    s += T(2, 152, 'PES', 'pf-c') + T(190, 152, '10 ' + DIV + ' 33.3 = 0.3', 'pf-f') + T(420, 152, '80 ' + DIV + ' 33.3 = 2.4', 'pf-f');
    s += T(190, 170, 'inelastic', 'pf-s') + T(420, 170, 'elastic', 'pf-s');
    s += L(0, 188, 640, 188) + T(2, 210, 'Given time, firms build capacity and train workers, so supply is more elastic in the long run.', 'pf-c');
    return s;
  })());

  // ---- Veblen and speculative goods ------------------------------------------------------------

  const vebCompare = svg(640, 28 + 4 * 52 + 34, 'Luxury goods, Veblen goods and speculative goods compared', (() => {
    let s = T(2, 12, 'Feature', 'pf-lab') + grid({ colX: [130, 290, 462], heads: ['Luxury good', 'Veblen good', 'Speculative good'], top: 28, rowH: 52, headY: 12, rows: [
      ['Price elasticity', ['Negative, as usual'], ['Positive above P1'], ['Positive while prices', 'are expected to rise']],
      ['Why buy it', ['Quality and comfort'], ['The high price gives', 'status (snob value)'], ['To sell later at', 'a profit']],
      ['Demand curve', ['Slopes down'], ['Bends upward', 'above P1'], ['Slopes up while a', 'gain is expected']],
      ['Example', ['Sports car, spa break'], ['Rolex, haute couture'], ['Gold, prime property']]] });
    return s + T(2, 28 + 208 + 22, 'A luxury good is not a Veblen good: most luxuries still obey the law of demand.', 'pf-c');
  })());

  const vebRead = svg(640, 190, 'Reading the Veblen demand curve: below the threshold price P1 the law of demand holds, above it the snob effect dominates', (() => {
    let s = T(2, 10, 'Price of the good rises', 'pf-lab') + Arr([[0, 30], [638, 30]]) + L(260, 20, 260, 40, 'pf-ink') + T(260, 10, 'P1', 'pf-f', 'middle');
    s += R(0, 56, 250, 70, 'pf-box') + T(14, 78, 'Below P1: normal section', 'pf-n') + T(14, 98, 'Higher price, lower quantity', 'pf-s') + T(14, 114, 'PED is negative', 'pf-s');
    s += R(270, 56, 370, 70, 'pf-foc') + T(284, 78, 'Above P1: snob-value section', 'pf-f') + T(284, 98, 'Higher price, higher quantity', 'pf-s') + T(284, 114, 'PED is positive', 'pf-s');
    s += T(2, 156, 'Example', 'pf-c') + T(96, 156, 'A $100 handbag sells less if it gets dearer. A $5,000 one may sell more.');
    s += T(2, 180, 'Why', 'pf-c') + T(96, 180, 'Buyers use the price to show wealth: this is conspicuous consumption.');
    return s;
  })());

  const vebTest = svg(640, 196, 'Decision path: does quantity demanded rise when price rises, and why are buyers keen', (() => {
    let s = R(0, 0, 260, 44) + T(14, 15, 'Does quantity demanded rise', 'pf-n') + T(14, 32, 'when the price rises?', 'pf-n');
    s += Arr([[260, 22], [330, 22]]) + T(295, 10, 'No', 'pf-lab', 'middle');
    s += R(330, 0, 310, 44, 'pf-box') + T(344, 15, 'The law of demand holds:', 'pf-t') + T(344, 32, 'a normal or luxury good', 'pf-s');
    s += Arr([[130, 44], [130, 104]]) + T(142, 76, 'Yes', 'pf-lab');
    s += R(0, 104, 260, 44) + T(14, 119, 'Why are buyers keen at', 'pf-n') + T(14, 136, 'a higher price?', 'pf-n');
    s += Arr([[260, 126], [295, 126]], false) + L(295, 108, 295, 162, 'pf-l') + Arr([[295, 108], [330, 108]]) + Arr([[295, 162], [330, 162]]);
    s += R(330, 90, 310, 40, 'pf-foc') + T(344, 104, 'Veblen good', 'pf-f') + T(344, 121, 'the high price signals status', 'pf-s');
    s += R(330, 144, 310, 40, 'pf-box') + T(344, 158, 'Speculative good', 'pf-n') + T(344, 175, 'they expect to sell for more later', 'pf-s');
    return s;
  })());

  // ---- registry ---------------------------------------------------------------------------------

  const K = 'Key idea', D = 'Constructing the diagram', X = 'Examiner tips';

  window.PACK_FIGS.demand = [
    { at: K, kind: 'svg', svg: dMove, cap: 'A price change moves you along the demand curve; a change in anything else shifts the whole curve.' },
    S('demand', 6, K, 'The class key terms: change in demand, movement along the curve, extension and contraction', 'Key terms box defining change in demand, change in supply, movement, extension and contraction'),
    S('demand', 2, D, 'A rise in demand: D shifts right and both price and quantity rise', 'Supply and two demand curves D1 and D2, with arrows showing a shift to the right'),
    { at: D, kind: 'svg', svg: dDeterm, cap: 'The factors that shift demand, the direction of the shift and one example of each.' },
    { at: X, kind: 'svg', svg: dRelated, cap: 'Substitutes move with the other good’s price; complements move against it. Check which one you have before drawing.' }
  ];

  window.PACK_FIGS.supply = [
    { at: K, kind: 'svg', svg: sMove, cap: 'A price change moves you along the supply curve; a change in anything else shifts the whole curve.' },
    { at: K, kind: 'svg', svg: sChain, cap: 'Two chains to keep apart: a rise in the good’s own price is a movement; a fall in costs is a shift to the right.' },
    S('demand', 3, D, 'A fall in supply of gold: S shifts left, price rises and quantity falls', 'Gold market with supply curves S1 and S2 and one demand curve, arrows showing the shift to the left'),
    { at: D, kind: 'svg', svg: sSpectrum, cap: 'What shifts supply left and what shifts it right. Costs, technology, taxes, subsidies and the number of firms.' },
    S('demand', 6, X, 'The class key terms for supply: change in supply, movement along the curve, extension and contraction', 'Key terms box defining changes and movements in supply and demand')
  ];

  window.PACK_FIGS.equilibrium = [
    { at: K, kind: 'svg', svg: eqGap, cap: 'Above Pe there is a surplus and the price falls. Below Pe there is a shortage and the price rises.' },
    S('demand', 2, D, 'A rise in demand moves the equilibrium from P1, Q1 to P2, Q2', 'Market diagram: demand shifts right, equilibrium price and quantity both rise'),
    { at: D, kind: 'svg', svg: eqSteps, cap: 'The four steps for any equilibrium question, with a rise in income as the example.' },
    S('demand', 3, D, 'A fall in supply: equilibrium price rises and quantity falls', 'Market diagram: supply shifts left, equilibrium price rises and quantity falls'),
    { at: X, kind: 'svg', svg: eqMatrix, cap: 'When demand and supply shift together, one of price and quantity is certain and the other depends on which shift is bigger.' }
  ];

  window.PACK_FIGS.pricemech = [
    { at: K, kind: 'svg', svg: pmLedger, cap: 'The three functions of the price mechanism: signalling, incentive and rationing.' },
    S('pricemech', 1, K, 'The class summary sheet: three functions and the determinants of demand and supply', 'Summary sheet of the price mechanism with the determinants of demand and supply'),
    { at: D, kind: 'svg', svg: pmChain, cap: 'One example from start to end: a frost cuts supply, the price rises, and that price rise signals, gives an incentive and rations.' },
    S('demand', 2, D, 'A shift in demand sends a price signal: the price rises from P1 to P2', 'Market diagram showing demand shifting right and the price rising')
  ];

  window.PACK_FIGS.ppc = [
    { at: K, kind: 'svg', svg: ppcPoints, cap: 'Inside the curve is wasteful, on it is efficient, outside it is out of reach until the economy grows.' },
    S('intro', 8, K, 'A PPC for wheat and milk: at point F the economy makes 160 milk and 70 wheat', 'Production possibility curve for units of wheat against units of milk'),
    S('intro', 9, K, 'What the PPC shows: scarcity, opportunity cost, increasing opportunity cost and efficiency', 'Bullet list under a PPC diagram describing scarcity, opportunity cost and efficiency'),
    { at: D, kind: 'svg', svg: ppcShift, cap: 'A move along the PPC is a change of mix; a shift of the PPC is a change in what the economy can make.' },
    S('intro', 10, D, 'Growth: the PPC shifts outwards, so the economy can make more of both goods', 'PPC shifting outward from PPC to PPC1 with units of wheat and milk'),
    { at: X, kind: 'svg', svg: ppcWorked, cap: 'Opportunity cost is what you give up divided by what you gain.' }
  ];

  window.PACK_FIGS.ped = [
    { at: K, kind: 'svg', svg: pedSpectrum, cap: 'PED from perfectly inelastic to perfectly elastic: the value, the shape of the curve and an example.' },
    { at: K, kind: 'svg', svg: pedWorked, cap: 'Percentage change in quantity divided by percentage change in price. Work out each percentage first.' },
    S('ped', 2, D, 'Three worked PED examples: 10 ÷ 5 = 2 is elastic, 2 ÷ 20 = 0.1 is inelastic, 20 ÷ 20 = 1 is unit elastic', 'Demand curve diagram above three worked examples of PED'),
    { at: D, kind: 'svg', svg: pedDeterm, cap: 'What makes demand more or less elastic. Substitutes are the main one.' },
    S('ped', 9, X, 'A mathematical note: PED is higher at higher prices and PES falls at high output, so real curves are not straight', 'A curved demand curve and a curved supply curve with elasticity noted along them')
  ];

  window.PACK_FIGS.tr = [
    { at: K, kind: 'svg', svg: trRule, cap: 'The pricing rule: with elastic demand, cut the price; with inelastic demand, raise it.' },
    { at: K, kind: 'svg', svg: trTable, cap: 'Revenue along a straight demand line rises, peaks where PED is 1, then falls.' },
    S('revenue', 1, D, 'Total revenue peaks in the middle of a straight-line demand curve (HL revenue worksheet)', 'Table of quantity and total revenue rising to 25 at five units and falling to 0 at ten'),
    { at: X, kind: 'svg', svg: trWorked, cap: 'Worked example: a 10% price cut with only 5% more sales means inelastic demand, so revenue falls.' },
    S('ped', 2, X, 'Three worked PED examples to practise the calculation behind the revenue rule', 'Demand diagram with three worked PED examples')
  ];

  window.PACK_FIGS.yed = [
    { at: K, kind: 'svg', svg: yedSpectrum, cap: 'The sign tells you the type of good and the size tells you how sensitive demand is to income.' },
    { at: K, kind: 'svg', svg: yedWorked, cap: 'Percentage change in quantity divided by percentage change in income. Use Y for income.' },
    { at: D, kind: 'svg', svg: yedMap, cap: 'What a 10% rise in income does to three kinds of good. This is why food producers gain little from growth.' },
    S('yed', 1, X, 'The class revision notes: the formula, sign and value meanings, and the coffee practice question', 'Revision notes on income elasticity of demand with the formula and examples')
  ];

  window.PACK_FIGS.pes = [
    { at: K, kind: 'svg', svg: pesSpectrum, cap: 'PES from perfectly inelastic to perfectly elastic: the value, the shape of the curve and an example.' },
    S('pes', 2, K, 'Two supply curves: a steep one for an olive farmer and a flat one for a toy firm', 'Two supply curve diagrams, one steep and one flat, with prices P1 and P2 and quantities Q1 and Q2'),
    { at: D, kind: 'svg', svg: pesDeterm, cap: 'What makes supply more or less elastic. Spare capacity and time matter most.' },
    S('ped', 9, D, 'Real supply curves get steeper at high output as resources become scarcer', 'A curved supply curve with elasticity falling as output rises'),
    { at: X, kind: 'svg', svg: pesRuns, cap: 'The same price rise gives a small output rise at once and a much bigger one later. PES is bigger in the long run.' }
  ];

  window.PACK_FIGS.veblen = [
    { at: K, kind: 'svg', svg: vebCompare, cap: 'Luxury, Veblen and speculative goods compared. Only the last two break the law of demand.' },
    S('veblen', 2, K, 'The Veblen demand curve: normal at low prices, then bending back as the snob effect takes over', 'Veblen goods demand curve that bends backward with sections labelled normal good and snob value'),
    { at: D, kind: 'svg', svg: vebRead, cap: 'How to read the bend in the curve: P1 is where the snob effect starts to beat the normal response to price.' },
    S('veblen', 3, D, 'A speculative good: demand rises with price because buyers expect more rises', 'Upward sloping demand curve for a speculative good with prices P1 and P2'),
    { at: X, kind: 'svg', svg: vebTest, cap: 'A quick test for the exam: does demand rise with price, and what is the reason?' }
  ];
})();
