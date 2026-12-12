// Revision pack figures for Economics microeconomics part B (government intervention and market failure).
// See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('econ', deck, n, at, cap, alt);
  const KEY = 'Key idea', CON = 'Constructing', TIP = 'Examiner tips';

  // Numbered rail, one step per row: name, detail. The last dot is the focal one.
  const rail = (steps, x0, top, gap, focalIdx) => {
    let s = L(x0, top, x0, top + gap * (steps.length - 1), 'pf-ink');
    steps.forEach((st, i) => {
      const y = top + i * gap, f = i === focalIdx;
      s += C(x0, y, 12, f ? 'pf-dotf' : 'pf-dot') + T(x0, y + 1, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle');
      s += T(x0 + 26, y - 8, st[0], f ? 'pf-f' : 'pf-n') + T(x0 + 26, y + 10, st[1], 'pf-s');
    });
    return s;
  };

  // ---------- Consumer and producer surplus ----------
  const surLedger = svg(640, 270, 'Worked example of consumer and producer surplus with six people at a market price of 6', (() => {
    const cons = [['Ana', 10, 4], ['Ben', 8, 2], ['Cy', 6, 0]], prod = [['Dee', 2, 4], ['Eli', 4, 2], ['Fay', 6, 0]];
    let s = T(0, 12, 'Consumers', 'pf-hd') + T(340, 12, 'Producers', 'pf-hd');
    s += T(80, 34, 'Max price', 'pf-lab') + T(170, 34, 'Pays', 'pf-lab') + T(300, 34, 'Surplus', 'pf-lab', 'end');
    s += T(420, 34, 'Min price', 'pf-lab') + T(510, 34, 'Gets', 'pf-lab') + T(640, 34, 'Surplus', 'pf-lab', 'end');
    s += L(0, 46, 300, 46, 'pf-ink') + L(340, 46, 640, 46, 'pf-ink');
    cons.forEach((r, i) => {
      const y = 46 + i * 32 + 16;
      s += T(0, y, r[0], 'pf-n') + T(80, y, String(r[1]), 'pf-t') + T(170, y, '6', 'pf-t') + T(300, y, String(r[2]), 'pf-n', 'end') + L(0, y + 16, 300, y + 16);
      const p = prod[i];
      s += T(340, y, p[0], 'pf-n') + T(420, y, String(p[1]), 'pf-t') + T(510, y, '6', 'pf-t') + T(640, y, String(p[2]), 'pf-n', 'end') + L(340, y + 16, 640, y + 16);
    });
    s += T(0, 168, 'Consumer surplus = 4 + 2 + 0 = 6', 'pf-t') + T(340, 168, 'Producer surplus = 4 + 2 + 0 = 6', 'pf-t');
    s += L(0, 194, 640, 194, 'pf-ink') + T(2, 218, 'Together', 'pf-c') + T(96, 218, 'Total surplus = 6 + 6 = 12', 'pf-f');
    s += T(2, 254, 'Everyone pays or gets the same price; surplus is the gap to what each would accept.', 'pf-c');
    return s;
  })());

  const surSpectrum = svg(640, 282, 'Output below, at and above the equilibrium quantity, with a worked calculation of consumer and producer surplus', (() => {
    let s = L(0, 22, 640, 22, 'pf-ink') + C(6, 22, 6, 'pf-dot') + C(236, 22, 6, 'pf-dotf') + C(466, 22, 6, 'pf-dot');
    s += T(0, 50, 'Output below Qe', 'pf-n') + TL(0, 70, ['MB is above MC', 'Too little is made;', 'some surplus is lost'], 'pf-s', 'start', 17);
    s += T(230, 50, 'Output at Qe', 'pf-f') + TL(230, 70, ['MB = MC', 'Allocative efficiency;', 'total surplus is largest'], 'pf-s', 'start', 17);
    s += T(460, 50, 'Output above Qe', 'pf-n') + TL(460, 70, ['MB is below MC', 'Too much is made;', 'some surplus is lost'], 'pf-s', 'start', 17);
    s += L(0, 138, 640, 138);
    s += T(2, 164, 'Given', 'pf-c') + T(96, 164, 'Demand starts at 90, supply at 10; Pe = 50 and Qe = 50.', 'pf-t');
    s += T(2, 192, 'CS', 'pf-c') + T(96, 192, '½ × 50 × (90 − 50) = 1,000', 'pf-t') + T(400, 192, 'triangle above the price', 'pf-s');
    s += T(2, 218, 'PS', 'pf-c') + T(96, 218, '½ × 50 × (50 − 10) = 1,000', 'pf-t') + T(400, 218, 'triangle below the price', 'pf-s');
    s += L(0, 236, 640, 236) + T(2, 260, 'Total', 'pf-c') + T(96, 260, 'CS + PS = 2,000', 'pf-f');
    return s;
  })());

  window.PACK_FIGS.surplus = [
    { at: KEY, kind: 'svg', svg: surLedger, cap: 'Surplus is the gap between the price and what each person would accept. Add every gap to get consumer and producer surplus.' },
    { at: CON, kind: 'svg', svg: surSpectrum, cap: 'Total surplus is largest where MB = MC. Any other output loses surplus; the surplus triangles are half base times height.' },
    S('surplus', 2, TIP, 'Class worksheet, task 1: shade the deadweight loss from an indirect tax', 'Worksheet page with a supply and demand diagram for an indirect tax and questions on deadweight loss'),
    S('surplus', 4, TIP, 'Class worksheet, task 3: shade the deadweight loss from a price ceiling', 'Worksheet page with a price ceiling diagram and questions on deadweight loss'),
  ];

  // ---------- Price ceiling ----------
  const priceAxis = svg(640, 262, 'A price ceiling bites only below the equilibrium price; a price floor bites only above it', (() => {
    let s = T(296, 12, 'Maximum price (ceiling)', 'pf-hd', 'end') + T(344, 12, 'Minimum price (floor)', 'pf-hd');
    s += Arr([[320, 236], [320, 22]]) + L(0, 128, 304, 128) + L(336, 128, 640, 128) + C(320, 128, 6, 'pf-dotf');
    s += T(296, 108, 'Pe: equilibrium price', 'pf-f', 'end');
    s += T(296, 60, 'Set here', 'pf-n', 'end') + T(296, 79, 'no effect: non-binding', 'pf-s', 'end');
    s += T(344, 60, 'Set here', 'pf-n') + T(344, 79, 'binding: surplus of the good', 'pf-s');
    s += T(296, 168, 'Set here', 'pf-n', 'end') + T(296, 187, 'binding: shortage', 'pf-s', 'end');
    s += T(344, 168, 'Set here', 'pf-n') + T(344, 187, 'no effect: non-binding', 'pf-s');
    s += T(2, 250, 'A control only matters when it cuts the market price: ceiling below Pe, floor above Pe.', 'pf-c');
    return s;
  })());

  const ceilWL = svg(640, 250, 'Who gains and who loses from rent control', grid({ colX: [130, 390], heads: ['Gains', 'Loses'], top: 30, rowH: 46, headY: 12, rows: [
    ['Lucky tenants', ['a rent below the', 'market rate'], ['little, though the flat', 'may be poorly kept']],
    ['Other tenants', ['nothing'], ['cannot find a flat;', 'queue or pay under the table']],
    ['Landlords', ['nothing'], ['less rent income;', 'upkeep gets cut']],
    ['Government', ['popular with voters'], ['enforcement cost;', 'pressure to build housing']]] }) +
    T(2, 232, 'The shortage means some tenants win and others get nothing at all.', 'pf-c'));

  window.PACK_FIGS.ceiling = [
    { at: KEY, kind: 'svg', svg: priceAxis, cap: 'Check which side of Pe the control sits. A ceiling above Pe or a floor below Pe changes nothing.' },
    { at: CON, kind: 'svg', svg: ceilWL, cap: 'Rent control: the winners are tenants who get a flat at the low rent; everyone else loses.' },
    S('ceiling', 6, TIP, 'A maximum price on rented housing: the gap between Qs and Qd is the shortage', 'Diagram of a maximum price on rented housing with the shortage marked'),
    S('ceiling', 12, TIP, 'Real case: Venezuelan price controls caused shortages and pushed shoppers to the black market', 'Newspaper article about Venezuelan price controls and the black market'),
  ];

  // ---------- Price floor ----------
  const cfGrid = svg(640, 292, 'Price ceiling and price floor compared', grid({ colX: [128, 388], heads: ['Price ceiling', 'Price floor'], top: 30, rowH: 38, headY: 12, rows: [
    ['Set', ['below Pe (maximum price)'], ['above Pe (minimum price)']],
    ['Aim', ['keep a good affordable'], ['protect producer or', 'worker incomes']],
    ['Result', ['shortage: Qd is above Qs'], ['surplus: Qs is above Qd']],
    ['Example', ['rent control'], ['minimum wage; farm prices']],
    ['Gainers', ['buyers who get the good'], ['sellers or workers who sell']],
    ['Losers', ['buyers left out; sellers'], ['consumers; taxpayers if the', 'government buys the surplus']]] }) +
    T(2, 276, 'Both create a deadweight loss, and both bite only on the “wrong” side of Pe.', 'pf-c'));

  const cornWorked = svg(640, 240, 'Minimum price on corn: equilibrium, the floor, the surplus and the cost to the government', (() => {
    const st = [['Equilibrium', 'price $12; quantity 5.0m bushels'], ['Floor at $16', 'demand falls to 3.5m; supply rises to 8.0m'],
      ['Surplus', 'Qs − Qd = 8.0m − 3.5m = 4.5m bushels'], ['Cost of buying it up', '4.5m × $16 = $72m, plus storage costs']];
    return rail(st, 14, 24, 60, 3) + T(640, 24 + 3 * 60, '$72m', 'pf-big', 'end');
  })());

  window.PACK_FIGS.floor = [
    { at: KEY, kind: 'svg', svg: cfGrid, cap: 'Ceiling against floor. Same idea, opposite side of Pe, opposite result.' },
    { at: CON, kind: 'svg', svg: cornWorked, cap: 'Worked example: the surplus is Qs minus Qd, and buying it up costs surplus times the floor price.' },
    S('ceiling', 2, TIP, 'Minimum price on wheat: the government must buy the surplus, and storing it costs money too', 'Diagram of a minimum price on corn with consumer and producer surplus shaded'),
    S('ceiling', 3, TIP, 'Who wins and who loses from a minimum price', 'Minimum price diagram with the surplus and the effect on consumers, producers and the government'),
  ];

  // ---------- Indirect tax ----------
  const taxLadder = svg(640, 362, 'Specific tax worked example: price paid 60, price kept 40, tax 20, quantity 50 to 37.5', (() => {
    let s = T(0, 22, 'Consumers pay', 'pf-s') + T(0, 100, 'Old price', 'pf-s') + T(0, 178, 'Producers keep', 'pf-s');
    s += Arr([[150, 196], [150, 12]]);
    [[22, '60'], [100, '50'], [178, '40']].forEach(a => { s += L(144, a[0], 156, a[0], 'pf-ink') + T(136, a[0], a[1], 'pf-n', 'end'); });
    s += L(176, 22, 176, 100, 'pf-ink') + L(170, 22, 176, 22, 'pf-ink') + L(170, 100, 176, 100, 'pf-ink') + T(188, 61, 'Consumers bear 10', 'pf-t');
    s += L(176, 100, 176, 178, 'pf-ink') + L(170, 178, 176, 178, 'pf-ink') + T(188, 139, 'Producers bear 10', 'pf-t');
    s += L(352, 22, 352, 178, 'pf-ink') + L(346, 22, 352, 22, 'pf-ink') + L(346, 178, 352, 178, 'pf-ink') + T(364, 100, 'Tax = 20 a unit', 'pf-f');
    s += L(0, 214, 640, 214, 'pf-ink');
    const rows = [['Quantity', '50 falls to 37.5, a drop of 12.5', 'pf-t'], ['Consumer burden', '10 × 37.5 = 375', 'pf-t'], ['Producer burden', '10 × 37.5 = 375', 'pf-t'],
      ['Tax revenue', '20 × 37.5 = 750', 'pf-f'], ['Deadweight loss', '½ × 20 × 12.5 = 125', 'pf-t']];
    rows.forEach((r, i) => { const y = 238 + i * 26; s += T(2, y, r[0], 'pf-c') + T(150, y, r[1], r[2]); });
    return s;
  })());

  const taxSpread = svg(640, 280, 'The more inelastic demand is, the more of an indirect tax consumers pay', (() => {
    const rows = [['Demand inelastic: few substitutes, such as cigarettes or petrol', 512, 'Consumers 80%', 'Producers 20%', true],
      ['Demand and supply about equally elastic', 320, 'Consumers 50%', 'Producers 50%', false],
      ['Demand elastic: buyers switch away easily', 160, 'Consumers 25%', 'Producers 75%', false]];
    let s = '';
    rows.forEach((r, i) => {
      const y = 12 + i * 74;
      s += T(2, y, r[0], 'pf-n') + R(0, y + 14, r[1], 34, r[4] ? 'pf-foc' : 'pf-soft') + R(r[1], y + 14, 640 - r[1], 34);
      s += T(12, y + 31, r[2], r[4] ? 'pf-f' : 'pf-n') + T(r[1] + 12, y + 31, r[3], 'pf-n');
    });
    s += L(0, 238, 640, 238) + T(2, 254, 'Same rule for supply: the more inelastic side carries more.', 'pf-c') + T(2, 272, 'Governments tax inelastic goods to raise revenue.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.tax = [
    { at: KEY, kind: 'svg', svg: taxLadder, cap: 'The tax is the gap between the price consumers pay and the price producers keep. Revenue is that gap times the new quantity.' },
    { at: CON, kind: 'svg', svg: taxSpread, cap: 'Who bears the tax depends on elasticity. Bars show the share each side pays (illustrative).' },
    S('tax', 2, TIP, 'Elasticity decides the incidence, and the stakeholder table shows who wins and loses from an indirect tax', 'Notes on elastic and inelastic demand and a table of stakeholder effects of an indirect tax'),
    S('tax', 4, TIP, 'Indirect tax and subsidy side by side', 'Table comparing the effects of an indirect tax and a subsidy on supply, price, quantity and government cash flow'),
  ];

  // ---------- Ad valorem tax ----------
  const advGap = svg(640, 198, 'Tax per unit at different prices: a specific tax of 5 stays the same, a 15 percent ad valorem tax grows with the price', (() => {
    const px = [190, 330, 470], pr = ['$20', '$100', '$200'];
    let s = T(2, 14, 'Price of the good', 'pf-c');
    pr.forEach((p, i) => { s += T(px[i], 14, p, 'pf-hd'); });
    s += L(0, 30, 640, 30, 'pf-ink');
    const rows = [['Specific tax', '$5 a unit', [5, 5, 5], 'pf-box'], ['Ad valorem tax', '15% of the price', [3, 15, 30], 'pf-foc']];
    rows.forEach((r, ri) => {
      const y = 32 + ri * 48;
      s += T(2, y + 16, r[0], ri ? 'pf-f' : 'pf-n') + T(2, y + 34, r[1], 'pf-s');
      r[2].forEach((v, i) => { s += R(px[i], y + 14, v * 4, 12, r[3]) + T(px[i] + v * 4 + 8, y + 20, '$' + v, 'pf-n'); });
      s += L(0, y + 48, 640, y + 48);
    });
    s += T(2, 146, 'Supply curve', 'pf-c') + T(130, 146, 'Specific: shifts up in parallel; the gap is the same everywhere.', 'pf-t');
    s += T(130, 170, 'Ad valorem: pivots; the gap widens as the price rises.', 'pf-t');
    return s;
  })());

  const advWorked = svg(640, 232, 'Ad valorem tax worked example: consumers pay 17,600, producers 8,800, revenue 26,400', (() => {
    let s = T(2, 14, 'Given', 'pf-c') + T(110, 14, 'Price rises from $4.00 to $4.40; producers now keep $3.80.', 'pf-t') + T(110, 36, 'Quantity falls from 50,000 to 44,000.', 'pf-t');
    s += L(0, 58, 640, 58);
    s += T(2, 84, 'Consumers pay', 'pf-c') + T(130, 84, '$0.40 × 44,000', 'pf-t') + T(330, 84, '= $17,600', 'pf-n');
    s += T(2, 110, 'Producers pay', 'pf-c') + T(130, 110, '$0.20 × 44,000', 'pf-t') + T(330, 110, '= $8,800', 'pf-n');
    s += L(0, 128, 640, 128, 'pf-ink');
    s += T(2, 152, 'Tax revenue', 'pf-c') + T(130, 152, '$0.60 × 44,000', 'pf-t') + T(330, 152, '= $26,400', 'pf-f');
    s += R(0, 180, 427, 34, 'pf-foc') + R(427, 180, 213, 34);
    s += T(12, 197, 'Consumers bear two thirds', 'pf-f') + T(439, 197, 'Producers one third', 'pf-n');
    return s;
  })());

  window.PACK_FIGS.advalorem = [
    { at: KEY, kind: 'svg', svg: advGap, cap: 'A specific tax is a fixed sum; an ad valorem tax is a percentage, so its gap grows with the price.' },
    { at: CON, kind: 'svg', svg: advWorked, cap: 'Worked incidence: price rise times new quantity for consumers; fall in the producer price times new quantity for producers.' },
    S('tax', 4, TIP, 'Indirect tax and subsidy side by side', 'Table comparing the effects of an indirect tax and a subsidy'),
  ];

  // ---------- Subsidy ----------
  const subChain = svg(640, 206, 'Subsidy chain: government pays per unit, costs fall, supply shifts right, price falls and quantity rises, government pays subsidy times quantity', (() => {
    const bx = [[0, 8, ['Government pays a', 'subsidy on each unit']], [225, 8, ['The firm’s cost', 'per unit falls']], [450, 8, ['Supply shifts right', '(down by the subsidy)']],
      [0, 108, ['Price falls and', 'quantity rises']], [225, 108, ['Producers receive the', 'price plus the subsidy']], [450, 108, ['Government pays', 'subsidy × quantity']]];
    let s = '';
    bx.forEach((b, i) => { s += R(b[0], b[1], 190, 52, i === 5 ? 'pf-foc' : 'pf-box') + TL(b[0] + 14, b[1] + 18, b[2], i === 5 ? 'pf-f' : 'pf-t', 'start', 18); });
    s += Arr([[190, 34], [225, 34]]) + Arr([[415, 34], [450, 34]]) + Arr([[545, 60], [545, 84], [95, 84], [95, 108]]);
    s += Arr([[190, 134], [225, 134]]) + Arr([[415, 134], [450, 134]]);
    s += T(2, 190, 'The mirror image of an indirect tax.', 'pf-c');
    return s;
  })());

  const subWorked = svg(640, 240, 'Subsidy worked example: a 15 million dollar cost split 6 million to consumers and 9 million to producers', (() => {
    let s = T(2, 14, 'Given', 'pf-c') + T(110, 14, 'Solar panels: $1,000 subsidy. Price falls $4,000 to $3,600; producers get $4,600.', 'pf-t') + T(110, 36, 'Quantity rises from 12,000 to 15,000.', 'pf-t');
    s += L(0, 58, 640, 58);
    s += T(2, 80, 'Cost to the government: $1,000 × 15,000 = $15m', 'pf-n');
    s += R(0, 98, 256, 34, 'pf-soft') + R(256, 98, 384, 34, 'pf-foc');
    s += T(12, 115, 'Consumers $6m', 'pf-n') + T(268, 115, 'Producers $9m', 'pf-f');
    s += T(2, 152, '$400 × 15,000 = $6m', 'pf-s') + T(256, 152, '$600 × 15,000 = $9m', 'pf-s');
    s += L(0, 176, 640, 176) + T(2, 198, 'Who gains more', 'pf-c') + T(130, 198, 'Inelastic demand: consumers gain more.', 'pf-t') + T(130, 220, 'Elastic demand: producers gain more.', 'pf-t');
    return s;
  })());

  window.PACK_FIGS.subsidy = [
    { at: KEY, kind: 'svg', svg: subChain, cap: 'The chain from subsidy to cost. The government pays the subsidy on every unit sold, including the extra units.' },
    { at: CON, kind: 'svg', svg: subWorked, cap: 'Worked example: consumers gain the price fall, producers gain the extra they receive, and the two add up to the government cost.' },
    S('tax', 3, TIP, 'Subsidy worked example with the benefit split and the stakeholder table', 'Worked example of a solar panel subsidy with a before and after table and a stakeholder table'),
    S('tax', 4, TIP, 'Indirect tax and subsidy side by side', 'Table comparing the effects of an indirect tax and a subsidy'),
  ];

  // ---------- Externalities ----------
  // Stacked bar: private plus external gives the social curve, with the worked numbers on the right.
  const stackFig = (o) => {
    let s = R(0, 20, 220, 40, 'pf-foc') + T(14, 40, o.ext, 'pf-f') + R(0, 60, 220, 100) + T(14, 110, o.priv, 'pf-t');
    s += L(236, 20, 236, 160, 'pf-ink') + L(230, 20, 236, 20, 'pf-ink') + L(230, 160, 236, 160, 'pf-ink') + TL(248, 82, o.soc, 'pf-n', 'start', 18);
    s += T(420, 24, o.mk[0], 'pf-n') + T(420, 43, o.mk[1], 'pf-s');
    s += T(420, 76, o.sc[0], 'pf-n') + T(420, 95, o.sc[1], 'pf-s');
    s += T(420, 128, o.wl[0], 'pf-n') + T(420, 147, o.wl[1], 'pf-f');
    s += T(2, 190, o.note, 'pf-c');
    return s;
  };
  const negStack = svg(640, 208, 'Negative externality worked example: private cost 50 plus external cost 20 gives social cost 70; output 50 against optimum 37.5', stackFig({
    ext: 'External cost (MEC): 20', priv: 'Firm’s own cost (MPC): 50', soc: ['MSC = 70', 'MPC + MEC'],
    mk: ['Market produces', 'where MPB = MPC: 50 units'], sc: ['Society wants', 'where MSB = MSC: 37.5 units'], wl: ['Overproduction 12.5 units', '½ × 20 × 12.5 = 125 lost'],
    note: 'The external cost is the gap between MSC and MPC.' }));

  const extMatrix = svg(640, 266, 'Four kinds of externality: negative or positive, in production or in consumption', (() => {
    const cells = [['Overproduced', 'MSC above MPC', 'Example: factory smoke'], ['Overconsumed', 'MSB below MPB', 'Example: passive smoking'],
      ['Underproduced', 'MSC below MPC', 'Example: R&D that others copy'], ['Underconsumed', 'MSB above MPB', 'Example: vaccination']];
    let s = T(118, 12, 'In production', 'pf-hd') + T(386, 12, 'In consumption', 'pf-hd');
    s += TL(2, 74, ['Negative', 'cost to others'], 'pf-c', 'start', 17) + TL(2, 176, ['Positive', 'benefit to others'], 'pf-c', 'start', 17);
    cells.forEach((c, i) => {
      const x = 118 + (i % 2) * 268, y = 28 + Math.floor(i / 2) * 102, f = i === 0;
      s += R(x, y, 254, 90, f ? 'pf-foc' : 'pf-box') + T(x + 14, y + 20, c[0], f ? 'pf-f' : 'pf-n') + T(x + 14, y + 44, c[1], 'pf-s') + T(x + 14, y + 68, c[2], 'pf-t');
    });
    s += T(2, 250, 'Fix: tax or regulate the negatives; subsidise or provide the positives.', 'pf-c');
    return s;
  })());

  window.PACK_FIGS.negext = [
    { at: KEY, kind: 'svg', svg: negStack, cap: 'MSC is private cost plus external cost. The market stops at 50 units; society wants 37.5, so output is too high.' },
    { at: CON, kind: 'svg', svg: extMatrix, cap: 'Production against consumption. The name tells you where the externality arises; the sign tells you whether it is over- or under-provided.' },
  ];

  const posStack = svg(640, 208, 'Positive externality worked example: private benefit 50 plus external benefit 20 gives social benefit 70; output 50 against optimum 62.5', stackFig({
    ext: 'External benefit (MEB): 20', priv: 'Buyer’s own benefit (MPB): 50', soc: ['MSB = 70', 'MPB + MEB'],
    mk: ['Market buys', 'where MPB = MPC: 50 units'], sc: ['Society wants', 'where MSB = MSC: 62.5 units'], wl: ['Underconsumption 12.5 units', '½ × 20 × 12.5 = 125 lost'],
    note: 'The external benefit is the gap between MSB and MPB.' }));

  const posFix = svg(640, 214, 'Three ways to correct a positive externality: subsidy, direct provision and information', grid({ colX: [118, 288, 458], heads: ['Subsidy', 'Direct provision', 'Information'], top: 30, rowH: 46, headY: 12, rows: [
    ['How', ['government pays', 'part of the price'], ['government supplies it,', 'paid for by taxes'], ['campaigns show', 'the true benefit']],
    ['Example', ['cheaper vaccines'], ['state schools'], ['advice on masks']],
    ['Drawback', ['cost to the government;', 'size is hard to set'], ['opportunity cost;', 'can be wasteful'], ['may not change', 'behaviour']]] }) +
    T(2, 198, 'All three aim to move output from Qm towards the social optimum.', 'pf-c'));

  window.PACK_FIGS.posext = [
    { at: KEY, kind: 'svg', svg: posStack, cap: 'MSB is private benefit plus external benefit. The market stops at 50 units; society wants 62.5, so the good is underconsumed.' },
    { at: CON, kind: 'svg', svg: posFix, cap: 'Fixes for underconsumption. A subsidy equal to the external benefit is the textbook answer.' },
    S('posext', 1, TIP, 'Case: wearing a mask protects other people too, which is a positive externality', 'Inquiry case example about the social benefits of wearing a mask'),
  ];

  // ---------- Types of goods ----------
  const goodsMatrix = svg(640, 286, 'Goods classified by rivalry and excludability: private, common pool resource, club and public', (() => {
    const cells = [['Private good', 'burger, phone', 'the market provides it'], ['Common pool resource', 'fish stocks, forests', 'tends to be overused'],
      ['Club good', 'cinema, streaming', 'extra: not needed for IB'], ['Public good', 'street lighting, defence', 'free riders; government provides']];
    let s = T(118, 12, 'Excludable', 'pf-hd') + T(118, 29, 'non-payers kept out', 'pf-s') + T(386, 12, 'Non-excludable', 'pf-hd') + T(386, 29, 'cannot stop anyone', 'pf-s');
    s += T(2, 88, 'Rivalrous', 'pf-n') + T(2, 106, 'use leaves less', 'pf-s') + T(2, 190, 'Non-rivalrous', 'pf-n') + T(2, 208, 'enough for all', 'pf-s');
    cells.forEach((c, i) => {
      const x = 118 + (i % 2) * 268, y = 44 + Math.floor(i / 2) * 98, f = i === 3;
      s += R(x, y, 254, 86, f ? 'pf-foc' : 'pf-box') + T(x + 14, y + 20, c[0], f ? 'pf-f' : 'pf-n') + T(x + 14, y + 45, c[1], 'pf-t') + T(x + 14, y + 66, c[2], 'pf-s');
    });
    s += T(2, 262, 'A free good such as air is also non-rivalrous and non-excludable, but costs nothing to supply.', 'pf-c');
    return s;
  })());

  const freeRider = svg(640, 262, 'Why the market fails to provide public goods: non-excludable, free riders, no revenue, market failure, government provides', (() => {
    const st = [['Non-excludable', 'once it exists, nobody can be kept from using it'], ['Free riders', 'people use it without paying, hoping others will'],
      ['No revenue', 'firms cannot earn a profit from providing it'], ['Market failure', 'none is provided, or far too little'], ['Government steps in', 'provides it directly and pays by taxation']];
    let s = rail(st, 14, 22, 54, 4);
    s += L(470, 76, 470, 130, 'pf-ink') + L(464, 76, 470, 76, 'pf-ink') + L(464, 130, 470, 130, 'pf-ink') + TL(484, 96, ['The free-rider', 'problem'], 'pf-f', 'start', 18);
    return s;
  })());

  const meritDemerit = svg(640, 286, 'Merit goods and demerit goods compared', grid({ colX: [128, 384], heads: ['Merit good', 'Demerit good'], top: 30, rowH: 44, headY: 12, rows: [
    ['People', ['undervalue the benefits'], ['undervalue the harms']],
    ['Market outcome', ['under-consumed'], ['over-consumed']],
    ['Externalities', ['positive'], ['negative']],
    ['Government fix', ['subsidy, direct provision,', 'education'], ['tax, ban, regulation,', 'information']],
    ['Examples', ['education, vaccines'], ['tobacco, alcohol']]] }) +
    T(2, 268, 'Both are value judgements, so “merit” and “demerit” are normative ideas.', 'pf-c'));

  window.PACK_FIGS.goods = [
    { at: 'Summary table', kind: 'svg', svg: goodsMatrix, cap: 'Two questions sort most goods: can non-payers be kept out, and does one person’s use leave less for others?' },
    { at: 'Summary table', kind: 'svg', svg: freeRider, cap: 'The free-rider chain. Because nobody can be made to pay, the market under-provides public goods.' },
    { at: 'Merit goods', kind: 'svg', svg: meritDemerit, cap: 'Merit and demerit goods are mirror images: same cause (misjudged value), opposite result.' },
    S('goods', 1, 'Summary table', 'Class summary table to fill in: private, free, public, merit and demerit goods and the externalities', 'Blank table comparing types of goods by definition, provider, external costs, information failure and examples'),
  ];

  // ---------- Asymmetric information (HL) ----------
  const asymTime = svg(640, 214, 'Adverse selection happens before a contract is signed and moral hazard after it', (() => {
    let s = Arr([[0, 62], [638, 62]]) + L(320, 44, 320, 206, 'pf-ink') + C(320, 62, 6, 'pf-dotf') + T(320, 24, 'Contract signed', 'pf-f', 'middle') + T(638, 84, 'Time', 'pf-lab', 'end');
    s += T(2, 100, 'Adverse selection', 'pf-n') + T(2, 120, 'hidden characteristics', 'pf-s') + T(2, 148, 'Used car: seller knows its faults.', 'pf-t') + T(2, 168, 'Insurance: buyer knows own health.', 'pf-t');
    s += T(338, 100, 'Moral hazard', 'pf-n') + T(338, 120, 'hidden actions', 'pf-s') + T(338, 148, 'Insured driver: less careful.', 'pf-t') + T(338, 168, 'Too big to fail: bank risks more.', 'pf-t');
    s += T(2, 200, 'Memory aid: ahead of the deal', 'pf-c') + T(338, 200, 'Memory aid: during the contract', 'pf-c');
    return s;
  })());

  const lemon = svg(640, 240, 'The lemon problem: a buyer offers the average price of 6,000, good car owners leave and only lemons remain', (() => {
    let s = Arr([[96, 200], [96, 12]]);
    [[30, '$9,000', 'Good car’s true value', false], [100, '$6,000', 'Buyer offers the average', true], [170, '$3,000', 'Lemon’s true value', false]].forEach(a => {
      s += L(90, a[0], 102, a[0], 'pf-ink') + T(84, a[0], a[1], a[3] ? 'pf-f' : 'pf-n', 'end') + T(112, a[0], a[2], a[3] ? 'pf-f' : 'pf-t');
    });
    const st = [['Buyer cannot tell good from lemon'], ['So offers the average: $6,000'], ['Good-car owners refuse and leave'], ['Only lemons left; price falls to $3,000']];
    s += L(336, 30, 336, 174, 'pf-ink');
    st.forEach((a, i) => { const y = 30 + i * 48, f = i === 3; s += C(336, y, 12, f ? 'pf-dotf' : 'pf-dot') + T(336, y + 1, String(i + 1), f ? 'pf-f' : 'pf-n', 'middle') + T(358, y, a[0], f ? 'pf-f' : 'pf-t'); });
    s += T(2, 226, 'Akerlof (1970): with only lemons left, the market can collapse.', 'pf-c');
    return s;
  })());

  const asymFix = svg(640, 232, 'Four solutions to asymmetric information: signalling, screening, regulation and provision of information', grid({ colX: [112, 244, 376, 508], heads: ['Signalling', 'Screening', 'Regulation', 'Information'], top: 32, rowH: 52, headY: 14, rows: [
    ['Who acts', ['informed', 'party'], ['uninformed', 'party'], ['government'], ['government']],
    ['Idea', ['proves quality', 'to the buyer'], ['sorts good from', 'bad risks'], ['sets rules', 'everyone follows'], ['publishes facts', 'for free']],
    ['Examples', ['long warranty;', 'IB Diploma'], ['insurance excess;', 'CV, references'], ['quality standards;', 'compulsory cover'], ['credit ratings;', 'property data']]] }) +
    T(2, 216, 'The first two are market solutions; the last two are government ones.', 'pf-c'));

  window.PACK_FIGS.asym = [
    { at: 'Two problems', kind: 'svg', svg: asymTime, cap: 'HL: the contract is the dividing line. Before it, adverse selection; after it, moral hazard.' },
    { at: 'lemon problem', kind: 'svg', svg: lemon, cap: 'HL: the lemon problem step by step, with the numbers.' },
    { at: 'Solutions', kind: 'svg', svg: asymFix, cap: 'HL: signalling is done by the informed party, screening by the uninformed party.' },
  ];

  // ---------- Market inability to achieve equity (HL) ----------
  const progTax = svg(640, 226, 'Progressive tax example: a high earner has 5 times the income of a low earner before tax but 3.9 times after tax', (() => {
    let s = grid({ colX: [150, 300, 450], heads: ['Low: $20,000', 'Middle: $50,000', 'High: $100,000'], top: 32, rowH: 38, headY: 14, rows: [
      ['Average tax rate', ['10%'], ['20%'], ['30%']],
      ['Tax paid', ['$2,000'], ['$10,000'], ['$30,000']],
      ['Left to spend', ['$18,000'], ['$40,000'], ['$70,000']]] });
    s += L(0, 152, 640, 152, 'pf-ink') + T(2, 176, 'High to low', 'pf-c') + T(150, 176, '5.0 times before tax,', 'pf-n') + T(330, 176, '3.9 times after tax', 'pf-f');
    s += T(2, 212, 'Illustrative average rates, not a real tax table.', 'pf-c');
    return s;
  })());

  const eqFlow = svg(640, 278, 'How governments narrow the gap: market income, progressive tax, transfers and services, more equity', (() => {
    const bx = [[0, 0, ['Market income', 'set by skills and assets']], [147, 64, ['Progressive tax', 'more from high earners']],
      [294, 128, ['Transfers and services', 'welfare, health, education']], [440, 192, ['Smaller gap', 'more equity']]];
    let s = '';
    bx.forEach((b, i) => {
      const f = i === 3;
      s += R(b[0], b[1], 200, 46, f ? 'pf-foc' : 'pf-box') + T(b[0] + 14, b[1] + 16, b[2][0], f ? 'pf-f' : 'pf-n') + T(b[0] + 14, b[1] + 34, b[2][1], 'pf-s');
      if (i < 3) s += Arr([[b[0] + 60, b[1] + 46], [b[0] + 60, b[1] + 87], [bx[i + 1][0], b[1] + 87]]);
    });
    s += T(2, 264, 'Evaluate: equity is normative, and too much intervention can reduce incentives.', 'pf-c');
    return s;
  })());

  const eqSpectrum = svg(640, 156, 'From free market to heavy government intervention, with a mixed approach in the middle', (() => {
    let s = R(222, 0, 196, 92, 'pf-foc');
    s += T(2, 16, 'Free market', 'pf-n') + TL(2, 38, ['efficient, but rewards', 'ability to pay, not need;', 'ignores externalities'], 'pf-s', 'start', 17);
    s += T(236, 16, 'Mixed approach', 'pf-f') + TL(236, 38, ['markets for efficiency;', 'tax, transfers and public', 'services for equity'], 'pf-s', 'start', 17);
    s += T(452, 16, 'Heavy intervention', 'pf-n') + TL(452, 38, ['more equal, but weaker', 'incentives; risk of', 'government failure'], 'pf-s', 'start', 17);
    s += Arr([[0, 120], [638, 120]]) + T(2, 142, 'Less government', 'pf-lab') + T(638, 142, 'More government', 'pf-lab', 'end');
    return s;
  })());

  window.PACK_FIGS.equity = [
    { at: 'The argument', kind: 'svg', svg: progTax, cap: 'HL: a progressive tax takes a bigger share from high earners, so the gap after tax is smaller than the gap before it.' },
    { at: 'Market and intervention', kind: 'svg', svg: eqFlow, cap: 'HL: the route from market income to a fairer outcome.' },
    { at: 'Evaluating', kind: 'svg', svg: eqSpectrum, cap: 'HL: most living standards improve under a mix of markets and government, not either extreme.' },
  ];
})();
