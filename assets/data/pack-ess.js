// Revision pack figures for ESS (SL) topics 1.1 to 2.5. See pack-figs.js for the kit.
(function () {
  'use strict';
  const { svg, T, TL, R, L, C, Arr, grid } = window.PF;
  const S = (deck, n, at, cap, alt) => window.PF.slide('ess', deck, n, at, cap, alt);
  const P = (pts, cls) => '<polygon points="' + pts.map(p => p.join(',')).join(' ') + '" class="' + cls + '"/>';

  // ---------- 1.1 Perspectives ----------
  const terms = svg(640, 282, 'Perspective, value, worldview and environmental value system compared', (() => {
    let s = grid({ colX: [100, 215, 420], heads: ['Whose', 'What it is', 'Example'], top: 34, rowH: 54, headY: 14, rows: [
      ['Perspective', ['one person'], ['how you see an issue, built', 'from your beliefs and values'], ['a farmer and a hiker see', 'the same wetland differently']],
      ['Values', ['people, groups'], ['principles that people', 'feel have worth'], ['stewardship (broad);', 'protect this river (specific)']],
      ['Worldview', ['a shared group'], ['a shared cultural or', 'political lens'], ['imperialist, stewardship,', 'romantic, utilitarian']],
      ['EVS', ['person or group'], ['your whole outlook as a', 'system: inputs to outputs'], ['inputs: education, media;', 'outputs: policies, choices']]] });
    s += T(2, 270, 'A perspective is how you see it; an argument is the reasons you give for it.', 'pf-c');
    return s;
  })());

  const spectrum = svg(640, 200, 'Ecocentric, anthropocentric and technocentric worldviews on a spectrum from nature first to technology first', (() => {
    const cx = [170, 360, 545], nm = ['Ecocentric', 'Anthropocentric', 'Technocentric'];
    const bel = [['nature has its own value;', 'people are part of it'], ['humans manage nature', 'sustainably, for people'], ['technology and ingenuity', 'can solve problems']];
    const act = [['cut consumption, conserve;', 'rights of nature'], ['laws, taxes, regulation,', 'international treaties'], ['markets, green tech,', 'geoengineering, growth']];
    let s = T(2, 10, 'nature first', 'pf-lab') + T(638, 10, 'technology first', 'pf-lab', 'end') + Arr([[2, 34], [636, 34]]);
    cx.forEach((x, i) => {
      const f = i !== 1;
      s += C(x, 34, 7, f ? 'pf-dotf' : 'pf-dot') + T(x, 62, nm[i], f ? 'pf-f' : 'pf-n', 'middle');
      s += TL(x, 98, bel[i], 'pf-s', 'middle') + TL(x, 160, act[i], 'pf-s', 'middle');
    });
    s += T(2, 98, 'Believes', 'pf-c') + T(2, 160, 'Acts through', 'pf-c') + L(0, 130, 640, 130);
    return s;
  })());

  const history = svg(640, 292, 'Timeline of events that shaped the environmental movement: Silent Spring, Earth Day, Chernobyl, Exxon Valdez, Rio, Kyoto, Paris', (() => {
    const x = y => Math.round(70 + (y - 1960) * (560 / 60));
    const lanes = [['People', 60], ['Disasters', 135], ['Agreements', 205]];
    let s = '';
    lanes.forEach(l => { s += T(2, l[1], l[0], 'pf-c') + L(70, l[1], 630, l[1], 'pf-ink'); });
    s += L(0, 98, 640, 98) + L(0, 170, 640, 170);
    const ev = [[1962, 60, 'Silent Spring 1962', 'start', 22, 1], [1970, 60, 'First Earth Day 1970', 'start', -22],
      [1986, 135, 'Chernobyl 1986', 'end', -15], [1989, 135, 'Exxon Valdez 1989', 'start', -15],
      [1992, 205, 'Rio Earth Summit 1992', 'end', -15], [1997, 205, 'Kyoto Protocol 1997', 'start', -15], [2015, 205, 'Paris Agreement 2015', 'end', 24]];
    ev.forEach(e => {
      const px = x(e[0]), off = e[3] === 'end' ? -10 : 10;
      s += C(px, e[1], 6, e[5] ? 'pf-dotf' : 'pf-dot');
      const tx = Math.abs(e[4]) > 15 ? (e[3] === 'end' ? 634 : px - 8) : px + off;
      s += T(tx, e[1] + e[4], e[2], e[5] ? 'pf-f' : 'pf-t', e[3]);
    });
    s += Arr([[70, 258], [634, 258]]);
    [1960, 1970, 1980, 1990, 2000, 2010, 2020].forEach(y => { s += T(x(y), 278, String(y), 'pf-lab', y === 2020 ? 'end' : 'middle'); });
    return s;
  })());

  window.PACK_FIGS.e11 = [
    { at: 'Perspectives, values', kind: 'svg', svg: terms, cap: 'Four words that are easy to mix up. A perspective is one view; a worldview is a shared lens; an EVS is the whole system of inputs and outputs.' },
    { at: 'Environmental Value Systems', kind: 'svg', svg: spectrum, cap: 'The three worldviews on one line. Ecocentric and technocentric are the two ends; anthropocentric sits between them.' },
    S('e11', 41, 'Environmental Value Systems', 'The EVS in detail: what feeds into a worldview and what comes out', 'Diagram of the inputs, processes and outputs of an environmental value system'),
    { at: 'Historical development', kind: 'svg', svg: history, cap: 'Books, disasters and treaties each pushed the movement on. Use dates like these to show how perspectives change over time.' },
    S('e11', 4, 'Historical development', 'Silent Spring and Gaia: two books that changed how people saw the environment', 'Covers of Silent Spring and Gaia with a photo of Rachel Carson'),
    S('e11', 13, 'Historical development', 'International agreements that followed: Montreal, CITES, Paris', 'Logos of the Montreal Protocol, CITES and the Paris agreement'),
    S('e11', 48, 'Historical development', 'A perspective can change: public support for nuclear energy over time', 'Graph of public opinion on nuclear energy over several years')
  ];

  // ---------- 1.2 Systems ----------
  const openClosed = svg(640, 214, 'Open systems exchange matter and energy across the boundary; closed systems exchange energy only', (() => {
    const panel = (o, open, head, sub, name, note, ex) => {
      let s = T(o, 12, head, 'pf-hd') + T(o, 32, sub, 'pf-s');
      s += R(o + 80, 50, 130, 100) + T(o + 145, 84, name, 'pf-n', 'middle') + T(o + 145, 126, note, 'pf-c', 'middle');
      s += Arr([[o + 10, 76], [o + 80, 76]]) + Arr([[o + 210, 76], [o + 280, 76]]);
      s += T(o + 10, 64, 'energy in', 'pf-lab') + T(o + 280, 64, 'energy out', 'pf-lab', 'end');
      if (open) {
        s += Arr([[o + 10, 126], [o + 80, 126]]) + Arr([[o + 210, 126], [o + 280, 126]]);
        s += T(o + 10, 114, 'matter in', 'pf-lab') + T(o + 280, 114, 'matter out', 'pf-lab', 'end');
      }
      return s + T(o, 176, ex, 'pf-c');
    };
    return panel(0, true, 'Open system', 'matter and energy cross the boundary', 'Rainforest', 'both cross', 'Every ecosystem is open.') +
      panel(350, false, 'Closed system', 'energy crosses; matter does not', 'Earth', 'no matter crosses', 'The Earth as a whole, approximately.');
  })());

  const feedback = svg(640, 252, 'Negative feedback loop of predators and prey and positive feedback loop of ice melt and warming', (() => {
    const loop = (o, title, sub, mid, boxes, ex) => {
      let s = T(o, 12, title, 'pf-hd') + T(o, 32, sub, 'pf-s');
      const pos = [[0, 60], [170, 60], [170, 150], [0, 150]];
      pos.forEach((p, i) => { s += R(o + p[0], p[1], 120, 40) + TL(o + p[0] + 60, p[1] + 13, boxes[i], 'pf-t', 'middle', 16); });
      s += Arr([[o + 120, 80], [o + 170, 80]]) + Arr([[o + 230, 100], [o + 230, 150]]) + Arr([[o + 170, 170], [o + 120, 170]]) + Arr([[o + 60, 150], [o + 60, 100]]);
      s += T(o + 145, 125, mid, 'pf-f', 'middle');
      return s + TL(o, 216, ex, 'pf-s');
    };
    return loop(0, 'Negative feedback', 'reverses the change', 'steadies', [['Prey numbers', 'rise'], ['Predators', 'increase'], ['Prey numbers', 'fall'], ['Predators', 'decrease']], ['Also: sweating, body temperature,', 'predator and prey cycles']) +
      loop(350, 'Positive feedback', 'amplifies the change', 'snowballs', [['Temperature', 'rises'], ['Ice melts'], ['Less sunlight', 'reflected'], ['More heat', 'absorbed']], ['Also: permafrost releasing methane;', 'can end at a tipping point']);
  })());

  const transfer = svg(640, 236, 'Transfers move matter or energy without changing it; transformations change its form or state', (() => {
    let s = grid({ colX: [150, 400], heads: ['Transfer', 'Transformation'], top: 34, rowH: 50, headY: 14, rows: [
      ['Does it change?', ['no: it just moves'], ['yes: form or state changes']],
      ['Matter', ['river flow, runoff,', 'a consumer eating prey'], ['evaporation, burning fuel,', 'decomposition']],
      ['Energy', ['heat carried by', 'ocean currents'], ['light to chemical energy', '(photosynthesis)']]] });
    return s + T(2, 218, 'Both are arrows on a systems diagram; ask whether the thing changes.', 'pf-c');
  })());

  const resilience = svg(640, 212, 'Factors that push a system toward a tipping point and factors that build resilience', (() => {
    let s = T(2, 10, 'close to a tipping point', 'pf-lab') + T(638, 10, 'resilient', 'pf-lab', 'end') + Arr([[2, 30], [636, 30]]);
    s += T(2, 64, 'Pushes it toward a tipping point', 'pf-hd') + T(340, 64, 'Builds resilience', 'pf-hd') + L(0, 82, 640, 82);
    ['deforestation', 'pollution', 'monoculture: one crop or species', 'smaller stores'].forEach((t, i) => { s += T(2, 102 + i * 22, t, 'pf-t'); });
    ['higher biodiversity', 'larger stores (and longer time lags)', 'healthy soil and water', 'connected habitats'].forEach((t, i) => { s += T(340, 102 + i * 22, t, 'pf-t'); });
    return s + T(2, 202, 'Past the threshold, positive feedback carries the system to a new equilibrium.', 'pf-c');
  })());

  window.PACK_FIGS.e12 = [
    { at: 'System components', kind: 'svg', svg: transfer, cap: 'Transfer or transformation? A transfer only moves something; a transformation changes what it is.' },
    { at: 'System components', kind: 'svg', svg: openClosed, cap: 'Open systems let matter and energy cross the boundary. Closed systems let only energy cross.' },
    S('e12', 34, 'System components', 'Examples of systems: inputs, outputs, flows, storages and boundaries for ecological, man-made and societal systems', 'Table of example systems with their inputs, outputs, flows, storages and boundary'),
    S('e12', 33, 'System components', 'A systems diagram of energy use in the US: the width of each arrow shows the size of the flow', 'Sankey diagram of US energy consumption'),
    { at: 'Feedback loops', kind: 'svg', svg: feedback, cap: 'Negative feedback steadies a system; positive feedback pushes it further from where it started.' },
    S('e12', 58, 'Feedback loops', 'Causal loop diagrams: positive and negative feedback drawn with signed arrows', 'Causal loop diagrams of a positive and a negative feedback mechanism'),
    { at: 'Models, emergent', kind: 'svg', svg: resilience, cap: 'What pushes a system toward a tipping point and what makes it resilient.' },
    S('e12', 69, 'Models, emergent', 'Resilience: a system absorbs a disturbance, or tips into a new regime if the disturbance is too big', 'Ball and basin diagrams of a system that recovers and one that shifts regime')
  ];

  // ---------- 1.3 Sustainability ----------
  const pillars = svg(640, 272, 'Environmental, social and economic sustainability and the definition of sustainable development', (() => {
    let s = grid({ colX: [110, 390], heads: ['Sustainable when', 'Example'], top: 34, rowH: 52, headY: 14, rows: [
      ['Environmental', ['natural capital is used no faster', 'than it regenerates'], ['forest cut more slowly', 'than it regrows']],
      ['Social', ['structures for health, education,', 'equity and community well-being'], ['universal healthcare;', 'affordable housing']],
      ['Economic', ['production and consumption can', 'go on without using up capital'], ['circular economy: reuse,', 'repair, recycle']]] });
    s += R(0, 206, 640, 58, 'pf-foc') + T(16, 224, 'Sustainable development', 'pf-f') + T(16, 246, 'meeting present needs without compromising future generations’ ability to meet theirs', 'pf-s');
    return s;
  })());

  const indicators = svg(640, 280, 'GDP, green GDP, gross national happiness and ecological footprint compared by what they count and what they miss', (() => {
    let s = grid({ colX: [112, 366], heads: ['What it counts', 'What it misses'], top: 34, rowH: 52, headY: 14, rows: [
      ['GDP', ['money value of goods and', 'services made in a year'], ['natural capital, pollution,', 'unpaid work, inequality']],
      ['Green GDP', ['GDP minus the cost of', 'environmental damage'], ['social well-being; the', 'prices are estimates']],
      ['Bhutan’s GNH', ['well-being, culture and', 'environment, not money alone'], ['hard to measure and', 'compare between countries']],
      ['Footprint', ['land and water needed to', 'supply resources, absorb waste'], ['a snapshot; misses many', 'local impacts']]] });
    return s + T(2, 264, 'GDP can rise while natural capital falls, so it is a poor measure of sustainability.', 'pf-c');
  })());

  const footprint = svg(640, 172, 'Ecological footprint compared with biocapacity: when footprint is larger the population is in overshoot', (() => {
    let s = T(2, 51, 'Footprint', 'pf-n') + T(2, 99, 'Biocapacity', 'pf-n');
    s += R(110, 36, 240, 30) + R(200, 36, 150, 30, 'pf-foc') + R(110, 84, 90, 30);
    s += L(200, 26, 200, 124, 'pf-ink') + T(204, 18, 'overshoot: 2.5 gha', 'pf-f');
    s += T(360, 51, '4.0 gha', 'pf-n') + T(210, 99, '1.5 gha', 'pf-n');
    s += T(430, 52, 'Footprint above biocapacity:', 'pf-t') + T(430, 72, 'ecological overshoot', 'pf-n');
    s += T(430, 100, 'Footprint below biocapacity:', 'pf-t') + T(430, 120, 'a reserve is left', 'pf-n');
    return s + T(2, 154, 'Both are in global hectares (gha) per person. The numbers here are only an example.', 'pf-c');
  })());

  const circular = svg(640, 240, 'Linear economy of take, make, use, throw away compared with a circular economy', (() => {
    let s = T(2, 44, 'Linear', 'pf-c') + T(2, 160, 'Circular', 'pf-c');
    ['Take', 'Make', 'Use', 'Throw away'].forEach((t, i) => {
      const x = 96 + i * 138;
      s += R(x, 24, 110, 40) + T(x + 55, 44, t, 'pf-n', 'middle');
      if (i < 3) s += Arr([[x + 110, 44], [x + 138, 44]]);
    });
    s += TL(151, 80, ['raw materials'], 'pf-s', 'middle') + T(565, 80, 'landfill, pollution', 'pf-s', 'middle') + L(0, 108, 640, 108);
    const b = [['Eliminate waste', 'and pollution'], ['Circulate products', 'and materials'], ['Regenerate', 'nature']];
    b.forEach((t, i) => {
      const x = 96 + i * 194;
      s += R(x, 132, 144, 48, i === 1 ? 'pf-foc' : 'pf-box') + TL(x + 72, 148, t, i === 1 ? 'pf-f' : 'pf-t', 'middle', 17);
      if (i < 2) s += Arr([[x + 144, 156], [x + 194, 156]]);
    });
    s += Arr([[556, 180], [556, 202], [168, 202], [168, 180]]) + T(362, 222, 'materials keep going round', 'pf-c', 'middle');
    return s;
  })());

  window.PACK_FIGS.e13 = [
    { at: 'Three pillars', kind: 'svg', svg: pillars, cap: 'What sustainable means for each pillar, and the one definition of sustainable development to learn.' },
    S('e13', 25, 'Three pillars', 'Unsustainable use of a resource: the collapse of the Atlantic cod stock', 'Graph of the collapse of the Atlantic cod stock off Newfoundland'),
    { at: 'Measuring sustainability', kind: 'svg', svg: indicators, cap: 'Each measure counts something different. GDP counts money only, so it can hide the damage to nature.' },
    { at: 'Measuring sustainability', kind: 'svg', svg: footprint, cap: 'Footprint is demand and biocapacity is supply. Demand above supply is ecological overshoot.' },
    S('e13', 70, 'Measuring sustainability', 'The current state of the planetary boundaries: several are already in the high risk zone', 'Planetary boundaries graphic showing which are transgressed'),
    { at: 'Measuring sustainability', kind: 'svg', svg: circular, cap: 'A linear economy ends in waste. A circular economy keeps materials in use and designs waste out.' },
    S('e13', 85, 'Measuring sustainability', 'The circular economy: circulate products and materials, regenerate nature', 'Diagram of the principles of the circular economy')
  ];

  // ---------- 2.1 Ecosystems ----------
  const niche = svg(640, 190, 'Fundamental niche is everything a species could use; realised niche is the part left after competition and predation', (() => {
    let s = R(10, 24, 620, 36) + T(24, 42, 'Fundamental niche: everything it could use with no competitors', 'pf-t');
    s += Arr([[320, 60], [320, 84]]) + T(332, 72, 'competition, predation', 'pf-lab');
    s += R(10, 84, 204, 36, 'pf-soft') + T(112, 102, 'taken by competitors', 'pf-s', 'middle');
    s += R(218, 84, 204, 36, 'pf-foc') + T(320, 102, 'Realised niche', 'pf-f', 'middle');
    s += R(426, 84, 204, 36, 'pf-soft') + T(528, 102, 'taken by competitors', 'pf-s', 'middle');
    s += L(0, 138, 640, 138) + T(2, 158, 'Habitat', 'pf-c') + T(80, 158, 'where it lives.') + T(2, 178, 'Niche', 'pf-c') + T(80, 178, 'its whole role: the conditions it needs and what it does there.');
    return s;
  })());

  const samplingFlow = svg(640, 206, 'Choosing a sampling method: mobile animals use capture-recapture, plants and slow animals use transects or quadrats', (() => {
    let s = R(0, 20, 170, 44) + T(85, 42, 'Does it move around?', 'pf-n', 'middle') + R(240, 20, 200, 44) + T(340, 42, 'Is there a gradient?', 'pf-n', 'middle');
    s += Arr([[170, 42], [240, 42]]) + T(205, 30, 'no', 'pf-lab', 'middle') + Arr([[440, 42], [570, 42], [570, 112]]) + T(500, 30, 'no', 'pf-lab', 'middle');
    s += Arr([[85, 64], [85, 112]]) + T(95, 88, 'yes', 'pf-lab') + Arr([[340, 64], [340, 112]]) + T(350, 88, 'yes', 'pf-lab');
    s += R(0, 112, 170, 60, 'pf-foc') + T(85, 132, 'Capture-recapture', 'pf-f', 'middle') + T(85, 152, 'Lincoln index', 'pf-s', 'middle');
    s += R(240, 112, 200, 60) + T(340, 132, 'Belt transect', 'pf-n', 'middle') + T(340, 152, 'kite diagram of abundance', 'pf-s', 'middle');
    s += R(500, 112, 140, 60) + T(570, 132, 'Random quadrats', 'pf-n', 'middle') + T(570, 152, 'density, % cover', 'pf-s', 'middle');
    return s + T(2, 194, 'A gradient is something like a shore, a slope or a woodland edge.', 'pf-c');
  })());

  const lincoln = svg(640, 238, 'Lincoln index formula with a worked example giving 200 animals', (() => {
    let s = T(2, 40, 'Formula', 'pf-c') + T(96, 40, 'N =', 'pf-n') + T(230, 22, 'n1 × n2', 'pf-t', 'middle') + L(190, 40, 270, 40, 'pf-ink') + T(230, 58, 'm2', 'pf-t', 'middle');
    s += T(330, 20, 'n1', 'pf-n') + T(362, 20, 'marked and released first time', 'pf-s') + T(330, 40, 'n2', 'pf-n') + T(362, 40, 'total caught second time', 'pf-s') + T(330, 60, 'm2', 'pf-n') + T(362, 60, 'of those, already marked', 'pf-s');
    s += L(0, 84, 640, 84);
    s += T(2, 128, 'Example', 'pf-c') + T(96, 128, 'N =', 'pf-n') + T(215, 110, '40 × 50', 'pf-t', 'middle') + L(180, 128, 250, 128, 'pf-ink') + T(215, 146, '10', 'pf-t', 'middle') + T(266, 128, '=', 'pf-n') + T(292, 128, '200', 'pf-big');
    s += T(96, 172, 'Mark 40 and release them. Later 50 are caught,', 'pf-s') + T(96, 189, 'and 10 of those are marked: about 200 in all.', 'pf-s');
    return s + L(0, 204, 640, 204) + T(2, 224, 'Assumes a closed population, harmless marks that stay on, and marked animals mixing back in.', 'pf-c');
  })());

  const simpson = svg(640, 214, 'Simpson’s diversity index formula with a worked example giving 2.9', (() => {
    let s = T(2, 14, 'Species', 'pf-lab') + T(130, 14, 'n', 'pf-lab', 'end') + T(290, 14, 'n(n-1)', 'pf-lab', 'end') + L(0, 28, 300, 28, 'pf-ink');
    [['A', 10, 90], ['B', 5, 20], ['C', 5, 20]].forEach((r, i) => {
      const y = 28 + i * 28;
      s += T(2, y + 14, r[0], 'pf-n') + T(130, y + 14, String(r[1]), 'pf-t', 'end') + T(290, y + 14, r[1] + ' × ' + (r[1] - 1) + ' = ' + r[2], 'pf-t', 'end') + L(0, y + 28, 300, y + 28);
    });
    s += T(2, 126, 'Total', 'pf-n') + T(130, 126, 'N = 20', 'pf-n', 'end') + T(290, 126, '130', 'pf-n', 'end');
    s += T(360, 14, 'Formula', 'pf-c') + T(430, 40, 'D =', 'pf-n') + T(520, 24, 'N(N-1)', 'pf-t', 'middle') + L(478, 40, 562, 40, 'pf-ink') + T(520, 56, 'Σ n(n-1)', 'pf-t', 'middle');
    s += T(360, 96, 'Top: 20 × 19 = 380', 'pf-s') + T(360, 114, 'Bottom: the total, 130', 'pf-s');
    s += T(360, 146, 'D = 380 / 130 =', 'pf-n') + T(490, 146, '2.9', 'pf-big');
    return s + L(0, 172, 640, 172) + T(2, 194, 'A higher D means more species and more even numbers: a more diverse, more stable community.', 'pf-c');
  })());

  window.PACK_FIGS.e21 = [
    S('e21', 4, 'Core ecological hierarchy', 'The ecological hierarchy: individual, population, community, ecosystem, biome', 'Picture of the levels of organisation in ecology'),
    { at: 'Core ecological hierarchy', kind: 'svg', svg: niche, cap: 'Habitat is where a species lives. Its niche is its whole role. Competition shrinks the fundamental niche to the realised niche.' },
    S('e21', 24, 'Core ecological hierarchy', 'Ecological niche: the space an organism occupies, its function and the conditions it needs', 'Slide explaining ecological niche with a bird example'),
    S('e21', 30, 'Core ecological hierarchy', 'Case study: wolves and moose of Isle Royale, a predator and prey population cycle', 'Graph of wolf and moose numbers on Isle Royale over time'),
    { at: 'Sampling', kind: 'svg', svg: samplingFlow, cap: 'Pick the method from the organism: does it move, and is there a gradient?' },
    S('e21', 55, 'Sampling', 'Sampling types: random, systematic and stratified, drawn on a map', 'Diagrams of random, systematic and stratified sampling'),
    S('e21', 69, 'Sampling', 'Percent cover: count the squares of the quadrat that the species covers', 'Quadrat divided into 100 squares with percent cover worked out'),
    { at: 'Sampling', kind: 'svg', svg: lincoln, cap: 'The Lincoln index for mobile animals: mark, release, recapture, then divide.' },
    { at: 'Simpson', kind: 'svg', svg: simpson, cap: 'Simpson’s index worked through step by step. Work out n(n-1) for each species, add them, then divide.' }
  ];

  // ---------- 2.2 Energy and biomass ----------
  const efficiency = svg(640, 226, 'Energy passed between trophic levels: 10,000 kJ to 1,200 kJ to 90 kJ, with different efficiencies at each step', (() => {
    const bx = [[0, 40, 90, 'Producers', '10,000 kJ'], [250, 70, 60, 'Herbivores', '1,200 kJ'], [500, 95, 35, 'Carnivores', '90 kJ']];
    let s = '';
    bx.forEach((b, i) => {
      s += R(b[0], b[1], 140, b[2], i === 0 ? 'pf-foc' : 'pf-box') + T(b[0] + 70, b[1] + b[2] / 2, b[4], i === 0 ? 'pf-f' : 'pf-n', 'middle') + T(b[0] + 70, 150, b[3], 'pf-n', 'middle');
    });
    s += Arr([[140, 105], [250, 105]]) + T(195, 92, 'passed on: 12%', 'pf-lab', 'middle') + Arr([[390, 115], [500, 115]]) + T(445, 102, 'passed on: 7.5%', 'pf-lab', 'middle');
    s += Arr([[40, 40], [40, 14]]) + T(52, 26, 'not passed on: 88%', 'pf-s') + Arr([[290, 70], [290, 44]]) + T(302, 56, 'not passed on: 92.5%', 'pf-s');
    s += L(0, 170, 640, 170) + T(2, 188, 'Efficiency', 'pf-c') + T(96, 188, 'energy at the next level ÷ energy at this level × 100', 'pf-t');
    s += T(2, 210, 'Not fixed', 'pf-c') + T(96, 210, 'Each step has its own figure; 10% is only a rough guide.', 'pf-t');
    return s;
  })());

  const productivity = svg(640, 306, 'Gross primary productivity minus respiration gives net primary productivity, with the secondary productivity formulas', (() => {
    let s = R(0, 38, 140, 60) + T(70, 58, 'GPP: 1,000', 'pf-n', 'middle') + T(70, 78, 'energy fixed', 'pf-s', 'middle');
    s += Arr([[140, 68], [210, 68]], false) + Arr([[210, 68], [210, 28], [280, 28]]) + Arr([[210, 68], [210, 108], [280, 108]]);
    s += R(280, 6, 160, 44) + T(360, 20, 'R: 400', 'pf-n', 'middle') + T(360, 38, 'lost as heat', 'pf-s', 'middle');
    s += R(280, 86, 160, 44, 'pf-foc') + T(360, 100, 'NPP: 600', 'pf-f', 'middle') + T(360, 118, 'GPP - R = 1,000 - 400', 'pf-s', 'middle');
    s += T(470, 68, 'example, kJ per m² per year', 'pf-lab');
    s += grid({ colX: [100, 330], heads: ['Formula', 'What it means'], top: 176, rowH: 30, headY: 158, rows: [
      ['GPP', ['solar energy fixed'], ['plant energy before respiration']],
      ['NPP', ['GPP - R'], ['available to primary consumers']],
      ['GSP', ['food eaten - faeces'], ['energy a consumer absorbs']],
      ['NSP', ['GSP - R'], ['consumer growth, passed on']]] });
    return s;
  })());

  const pyramids = svg(640, 238, 'Pyramids of numbers and biomass can be inverted; the pyramid of energy never is', (() => {
    const cx = [130, 340, 550], hd = ['Numbers', 'Biomass', 'Energy'], sub = ['counts of organisms', 'dry mass per area', 'energy per area per year'];
    const up = [150, 100, 50], inv = [40, 90, 150];
    let s = '';
    cx.forEach((x, i) => {
      s += T(x, 12, hd[i], i === 2 ? 'pf-f' : 'pf-hd', 'middle') + T(x, 32, sub[i], 'pf-s', 'middle');
      const w = i === 2 ? up : inv;
      [0, 1, 2].forEach(k => { s += R(x - w[k] / 2, 114 - k * 30, w[k], 26, i === 2 ? 'pf-foc' : 'pf-box'); });
      s += T(x, 156, 'producers at the bottom', 'pf-lab', 'middle');
    });
    s += L(0, 170, 640, 170);
    s += T(130, 188, 'Can be inverted', 'pf-n', 'middle') + T(340, 188, 'Can be inverted', 'pf-n', 'middle') + T(550, 188, 'Never inverted', 'pf-f', 'middle');
    s += TL(130, 208, ['one oak, thousands', 'of insects'], 'pf-s', 'middle') + TL(340, 208, ['plankton eaten as fast', 'as they grow'], 'pf-s', 'middle') + TL(550, 208, ['energy always falls', 'up the chain'], 'pf-s', 'middle');
    return s;
  })());

  const biomag = svg(640, 230, 'Bioaccumulation builds up a toxin in one organism; biomagnification increases it up the food chain', (() => {
    let s = T(2, 12, 'Bioaccumulation', 'pf-hd') + T(2, 32, 'builds up in one organism', 'pf-s') + T(350, 12, 'Biomagnification', 'pf-hd') + T(350, 32, 'rises at each trophic level', 'pf-s');
    [['young', 20], ['adult', 60], ['old', 110]].forEach((b, i) => {
      const x = 30 + i * 80;
      s += R(x, 170 - b[1], 40, b[1], i === 2 ? 'pf-foc' : 'pf-soft') + T(x + 20, 188, b[0], 'pf-lab', 'middle');
    });
    s += L(310, 0, 310, 200);
    [['Plankton', 12], ['Small fish', 36], ['Large fish', 90], ['Top predator', 190]].forEach((r, i) => {
      const y = 70 + i * 30;
      s += T(350, y + 9, r[0], 'pf-s') + R(440, y, r[1], 18, i === 3 ? 'pf-foc' : 'pf-soft');
    });
    return s + T(2, 216, 'Both involve toxins that do not break down, such as DDT or mercury, stored in fat.', 'pf-c');
  })());

  window.PACK_FIGS.e22 = [
    S('e22', 21, 'Energy capture', 'Trophic levels in a food chain, from producers to the decomposers', 'Food chain with producers, primary, secondary and tertiary consumers and decomposers'),
    S('e22', 16, 'Energy capture', 'Energy flows through an ecosystem and is lost as heat, while nutrients keep cycling', 'Diagram of energy flow and nutrient cycling through trophic levels'),
    { at: 'Energy capture', kind: 'svg', svg: efficiency, cap: 'Most energy is not passed on at each step. The figure is different each time, so do not assume exactly 10%.' },
    { at: 'Productivity calculations', kind: 'svg', svg: productivity, cap: 'Net productivity is what is left after respiration. Learn the four formulas and what each one means.' },
    S('e22', 47, 'Productivity calculations', 'Net productivity: gross productivity minus the energy used in respiration', 'Diagrams of net primary and net secondary productivity'),
    { at: 'Ecological pyramids', kind: 'svg', svg: pyramids, cap: 'Only the pyramid of energy is never inverted. Numbers and biomass can be.' },
    S('e22', 54, 'Ecological pyramids', 'Pyramid of numbers: a grassland chain and an inverted example with one tree', 'Pyramids of numbers for a grassland and for a single tree'),
    S('e22', 57, 'Ecological pyramids', 'Pyramid of biomass: an aquatic ecosystem can be inverted', 'Pyramids of biomass for aquatic and terrestrial ecosystems'),
    { at: 'Ecological pyramids', kind: 'svg', svg: biomag, cap: 'Bioaccumulation is inside one organism over its life. Biomagnification is the rise up the food chain. The bar lengths are only an example.' },
    S('e22', 69, 'Ecological pyramids', 'Biomagnification of a pollutant up a marine food web', 'Marine food web showing a toxin concentrating in top predators')
  ];

  // ---------- 2.3 Biogeochemical cycles ----------
  const ssTime = svg(640, 246, 'The same forest is a carbon sink when young, a store when mature and a source when burnt', (() => {
    const cx = [107, 320, 533], hd = ['Sink', 'Store', 'Source'], sub = ['young, growing forest', 'mature forest', 'forest fire'], h = [30, 80, 36];
    const txt = [['inputs > outputs', 'net gain of carbon'], ['inputs = outputs', 'carbon held steady'], ['outputs > inputs', 'net release of carbon']];
    let s = '';
    cx.forEach((x, i) => {
      const f = i !== 1;
      s += T(x, 14, hd[i], f ? 'pf-f' : 'pf-hd', 'middle') + T(x, 34, sub[i], 'pf-s', 'middle');
      s += R(x - 30, 150 - h[i], 60, h[i], f ? 'pf-foc' : 'pf-box');
      s += T(x, 172, txt[i][0], 'pf-t', 'middle') + T(x, 190, txt[i][1], 'pf-s', 'middle');
    });
    s += Arr([[107, 112], [107, 90]]) + T(320, 54, 'steady', 'pf-c', 'middle') + Arr([[533, 84], [533, 104]]);
    s += Arr([[10, 226], [630, 226]]) + T(10, 240, 'the same forest through time', 'pf-lab');
    return s;
  })());

  const orgInorg = svg(640, 216, 'Organic carbon stores are living things and fossil fuels; inorganic stores are atmosphere, oceans, soils and limestone', (() => {
    const col = (x, title, sub, rows, focal) => {
      let s = T(x, 12, title, 'pf-hd') + T(x + 302, 12, sub, 'pf-lab', 'end') + L(x, 30, x + 304, 30, 'pf-ink');
      rows.forEach((r, i) => {
        const y = 30 + i * 40;
        s += T(x, y + 15, r[0], i === focal ? 'pf-f' : 'pf-n') + T(x, y + 31, r[1], 'pf-s') + L(x, y + 40, x + 304, y + 40);
      });
      return s;
    };
    let s = col(0, 'Organic', 'from living things', [['Living organisms', 'plants, animals, microbes'], ['Fossil fuels', 'coal, oil, natural gas']], -1);
    s += col(336, 'Inorganic', 'not in living things', [['Atmosphere', 'carbon dioxide, methane'], ['Oceans', 'dissolved CO2 and carbonates'], ['Soils', 'your guide (2.3.3) files them here'], ['Limestone', 'carbonate rock']], 2);
    return s + TL(2, 140, ['Soils are the one to remember:', 'the guide calls them inorganic.'], 'pf-c');
  })());

  const flows = svg(640, 272, 'Carbon flows: feeding and death are transfers; photosynthesis, respiration, decomposition, combustion and fossilisation are transformations', (() => {
    const rows = [['Feeding', 'producer to consumer'], ['Death and fall', 'organisms to soil and litter'], ['Photosynthesis', 'atmosphere to producers'], ['Cellular respiration', 'organisms to atmosphere'],
      ['Decomposition', 'dead matter to atmosphere and soil'], ['Combustion', 'fossil fuels and biomass to atmosphere'], ['Fossilisation', 'buried matter to fossil fuels']];
    let s = T(2, 12, 'Flow', 'pf-lab') + T(150, 12, 'Carbon moves from ... to ...', 'pf-lab') + L(0, 28, 640, 28, 'pf-ink');
    rows.forEach((r, i) => {
      const y = 28 + i * 34;
      s += T(2, y + 17, r[0], 'pf-n') + T(150, y + 17, r[1], 'pf-t') + L(0, y + 34, 500, y + 34);
    });
    s += Arr([[504, 32], [512, 32], [512, 94], [504, 94]], false) + T(524, 53, 'Transfers', 'pf-f') + T(524, 71, 'form unchanged', 'pf-s');
    s += Arr([[504, 100], [512, 100], [512, 262], [504, 262]], false) + T(524, 170, 'Transformations', 'pf-n') + T(524, 188, 'form changes', 'pf-s');
    return s;
  })());

  const impact = svg(640, 196, 'Burning fossil fuels and deforestation raise carbon dioxide, causing warming and ocean acidification', (() => {
    let s = R(0, 10, 160, 36) + T(80, 28, 'Burning fossil fuels', 'pf-s', 'middle') + R(0, 60, 160, 36) + T(80, 78, 'Deforestation', 'pf-s', 'middle');
    s += Arr([[160, 28], [195, 28], [195, 43], [230, 43]]) + Arr([[160, 78], [195, 78], [195, 63], [230, 63]]);
    s += R(230, 28, 150, 50, 'pf-foc') + TL(305, 45, ['More CO2', 'in the air'], 'pf-f', 'middle', 17);
    s += Arr([[380, 53], [430, 53]]) + R(430, 28, 210, 50) + TL(535, 45, ['More heat trapped:', 'global warming'], 'pf-t', 'middle', 17);
    s += Arr([[290, 78], [290, 130]]) + T(2, 153, 'Ocean acidification', 'pf-c');
    [['Ocean absorbs', 'CO2; pH falls'], ['Fewer carbonate', 'ions available'], ['Shells and', 'coral weaken']].forEach((t, i) => {
      const x = 230 + i * 145;
      s += R(x, 130, 120, 46) + TL(x + 60, 146, t, 'pf-s', 'middle', 17);
      if (i < 2) s += Arr([[x + 120, 153], [x + 145, 153]]);
    });
    return s;
  })());

  window.PACK_FIGS.e23 = [
    { at: 'Stores, sinks', kind: 'svg', svg: ssTime, cap: 'Sink, store and source describe what a store is doing now, not what it is. One forest can be all three over its life.' },
    { at: 'Stores, sinks', kind: 'svg', svg: orgInorg, cap: 'Sorting the carbon stores. Your teacher’s guide (2.3.3) lists soils as an inorganic store, so use that in the exam.' },
    S('e23', 11, 'Stores, sinks', 'Carbon flows as a table: each process with where the carbon comes from and goes to', 'Table of carbon flows showing transfers and transformations'),
    { at: 'Stores, sinks', kind: 'svg', svg: flows, cap: 'Transfers only move carbon. Transformations change what it is.' },
    S('e23', 21, 'Stores, sinks', 'How fossil fuels form: buried organic matter, heat and pressure over millions of years', 'Diagram of the formation of fossil fuels from buried organic matter'),
    S('e23', 22, 'Stores, sinks', 'Equilibrium and residence time: how long a carbon atom stays in a store', 'Diagram of residence time and equilibrium of a carbon store'),
    S('e23', 41, 'Stores, sinks', 'The ocean biological pump: plankton take up CO2 and some carbon sinks to the sea floor', 'Diagram of the ocean biological pump moving carbon to deep water'),
    { at: 'Stores, sinks', kind: 'svg', svg: impact, cap: 'Human impact as a chain: more CO2 in the air leads to both warming and acidified oceans.' }
  ];

  // ---------- 2.4 Climate and biomes ----------
  const weather = svg(640, 190, 'Weather is short-term conditions; climate is the average over about thirty years', (() => {
    const tk = [[80, 'hours'], [190, 'days'], [300, 'weeks'], [410, 'months'], [570, '30 years']];
    let s = Arr([[2, 66], [636, 66]]);
    tk.forEach((t, i) => { s += (i === 4 ? C(t[0], 66, 6, 'pf-dotf') : C(t[0], 66, 5, 'pf-dot')) + T(t[0], 88, t[1], i === 4 ? 'pf-f' : 'pf-lab', 'middle'); });
    s += Arr([[70, 48], [70, 40], [320, 40], [320, 48]], false) + T(195, 22, 'Weather', 'pf-n', 'middle');
    s += Arr([[500, 48], [500, 40], [640, 40], [640, 48]], false) + T(570, 22, 'Climate', 'pf-f', 'middle');
    s += L(0, 108, 640, 108);
    s += T(2, 130, 'Weather', 'pf-c') + T(90, 130, 'temperature, humidity, air pressure, wind speed now.') + T(90, 150, 'e.g. it is 31 °C and raining today.', 'pf-s');
    s += T(2, 176, 'Climate', 'pf-c') + T(90, 176, 'the long-term average pattern of a place, about 30 years.');
    return s;
  })());

  const biomes = svg(640, 332, 'Six biome groups with their limiting factors and productivity', (() => {
    let s = grid({ colX: [172, 470], heads: ['Main limiting factors', 'NPP and diversity'], top: 34, rowH: 44, headY: 14, rows: [
      ['Tropical rainforest', ['soil nutrients leached out;', 'little light below canopy'], ['very high NPP', 'and biodiversity']],
      ['Hot desert', ['water scarcity; big swings', 'between day and night'], ['very low NPP', 'and biodiversity']],
      ['Tundra', ['sub-zero temperatures, permafrost,', 'low insolation'], ['very low NPP;', 'short growing season']],
      ['Temperate/boreal forest', ['seasonal freezing;', 'low winter insolation'], ['moderate to high NPP', 'and diversity']],
      ['Grassland', ['drought and fire'], ['moderate NPP']],
      ['Aquatic', ['light and nutrients fall', 'with depth'], ['high in coastal and', 'upwelling photic zones']]] });
    return s + T(2, 316, 'Insolation, temperature and precipitation decide where each biome sits.', 'pf-c');
  })());

  const cells = svg(640, 218, 'Tricellular model: air rises at the equator and 60 degrees, sinks at 30 degrees and the poles, giving rainforests and deserts', (() => {
    const xs = [60, 247, 433, 620];
    let s = T(60, 10, 'equator', 'pf-lab', 'middle') + T(247, 10, '30°', 'pf-lab', 'middle') + T(433, 10, '60°', 'pf-lab', 'middle') + T(620, 10, 'pole', 'pf-lab', 'end');
    ['Hadley cell', 'Ferrel cell', 'Polar cell'].forEach((n, i) => { s += R(xs[i] + 4, 24, 179, 32) + T(xs[i] + 93, 40, n, 'pf-n', 'middle'); });
    s += Arr([[60, 116], [60, 80]]) + Arr([[247, 80], [247, 116]]) + Arr([[433, 116], [433, 80]]) + Arr([[620, 80], [620, 116]]);
    s += T(60, 134, 'rises: wet', 'pf-s', 'middle') + T(247, 134, 'sinks: dry', 'pf-s', 'middle') + T(433, 134, 'rises: wet', 'pf-s', 'middle') + T(638, 134, 'sinks: dry', 'pf-s', 'end');
    s += L(0, 152, 640, 152);
    s += T(60, 172, 'Rainforest', 'pf-f', 'middle') + T(247, 172, 'Hot deserts', 'pf-f', 'middle') + T(433, 172, 'Temperate forests', 'pf-n', 'middle') + T(638, 172, 'Polar deserts', 'pf-n', 'end');
    return s + T(2, 202, 'Rising air gives rain belts; sinking air gives dry belts.', 'pf-c');
  })());

  const shift = svg(640, 204, 'Global warming shifts biomes toward the poles and up mountains', (() => {
    let s = T(2, 12, 'Latitude', 'pf-hd') + T(350, 12, 'Altitude', 'pf-hd');
    ['Tropical', 'Temperate', 'Boreal', 'Tundra'].forEach((n, i) => { s += R(2 + i * 76, 30, 73, 36, i === 3 ? 'pf-foc' : 'pf-box') + T(38 + i * 76, 48, n, i === 3 ? 'pf-f' : 'pf-s', 'middle'); });
    s += T(2, 80, 'equator', 'pf-lab') + T(298, 80, 'pole', 'pf-lab', 'end') + Arr([[2, 100], [298, 100]]) + T(2, 118, 'belts shift toward the poles', 'pf-lab');
    [['Alpine tundra', 'pf-foc'], ['Shrubland', 'pf-box'], ['Forest', 'pf-box']].forEach((b, i) => { s += R(350, 30 + i * 44, 150, 38, b[1]) + T(425, 49 + i * 44, b[0], b[1] === 'pf-foc' ? 'pf-f' : 'pf-s', 'middle'); });
    s += Arr([[530, 156], [530, 30]]) + T(544, 94, 'shift uphill', 'pf-lab');
    return s + T(2, 186, 'Species can only follow if the land is free: farms and cities can block the way.', 'pf-c');
  })());

  window.PACK_FIGS.e24 = [
    { at: 'Weather, climate', kind: 'svg', svg: weather, cap: 'Weather is what is happening now. Climate is the average over about 30 years.' },
    S('e24', 4, 'Weather, climate', 'Where the world’s biomes are found', 'World map of biome distribution'),
    S('e24', 19, 'Weather, climate', 'Biomes plotted by temperature and precipitation (a Whittaker plot)', 'Whittaker plot of biomes against mean annual temperature and precipitation'),
    { at: 'Weather, climate', kind: 'svg', svg: biomes, cap: 'The biome groups at a glance: what limits each one and how productive it is.' },
    S('e24', 8, 'Weather, climate', 'A rain shadow: dry land on the far side of a mountain range', 'Diagram of a rain shadow'),
    { at: 'Tricellular model', kind: 'svg', svg: cells, cap: 'Where air rises it rains and where it sinks it is dry. That is why rainforests sit on the equator and hot deserts near 30 degrees.' },
    S('e24', 11, 'Tricellular model', 'The three atmospheric cells on a globe', 'Diagram of the Hadley, Ferrel and polar cells'),
    { at: 'Tricellular model', kind: 'svg', svg: shift, cap: 'Warming pushes biomes toward the poles and uphill. Mountain-top biomes can run out of room.' },
    S('e24', 30, 'Tricellular model', 'Biome shift in North America: the boreal forest moves north into the tundra', 'Map of the boreal forest moving north into the tundra')
  ];

  // ---------- 2.5 Zonation and succession ----------
  const kite = svg(640, 238, 'Kite diagram of three species along a transect, the width of each kite showing abundance', (() => {
    const sp = [['Species A', 44, 100, 300, 22], ['Species B', 96, 220, 440, 26], ['Species C', 148, 380, 600, 18]];
    let s = '';
    [100, 206, 312, 418, 524, 630].forEach(x => { s += L(x, 14, x, 186); });
    sp.forEach((k, i) => {
      const y = k[1], a = k[2], b = k[3], h = k[4], m = (a + b) / 2, q1 = a + (m - a) * 0.5, q2 = m + (b - m) * 0.5;
      s += T(2, y, k[0], 'pf-n') + P([[a, y], [q1, y - h * 0.6], [m, y - h], [q2, y - h * 0.6], [b, y], [q2, y + h * 0.6], [m, y + h], [q1, y + h * 0.6]], i === 1 ? 'pf-foc' : 'pf-soft');
    });
    s += Arr([[100, 190], [634, 190]]);
    ['0', '10', '20', '30', '40', '50'].forEach((t, i) => { s += T(100 + i * 106, 206, t, 'pf-lab', 'middle'); });
    return s + T(2, 226, 'Distance along the transect (m). A wider kite means more individuals.', 'pf-c');
  })());

  const zonVsSuc = svg(640, 268, 'Zonation changes across space; succession changes over time at one place', grid({ colX: [120, 390], heads: ['Zonation', 'Succession'], top: 34, rowH: 46, headY: 14, rows: [
    ['Changes with', ['distance along a gradient'], ['time at one place']],
    ['Pattern is', ['spatial: seen at one time'], ['temporal: seen over years']],
    ['Driven by', ['altitude, latitude, tidal height,', 'soil depth, distance from water'], ['each community changes the', 'conditions for the next']],
    ['Studied with', ['line and belt transects,', 'kite diagrams'], ['pollen records in peat,', 'long-term surveys']],
    ['Example', ['rocky shore bands; a mountainside'], ['Surtsey; Broadbalk Wilderness']]] }));

  const lanes = svg(640, 226, 'Primary succession starts on bare rock and takes centuries; secondary succession starts with soil and takes decades', (() => {
    let s = TL(2, 50, ['Primary', 'Surtsey'], 'pf-c', 'start', 17) + TL(2, 138, ['Secondary', 'Broadbalk'], 'pf-c', 'start', 17);
    s += T(100, 18, 'start: bare rock, no soil', 'pf-s') + T(100, 106, 'start: soil and seeds remain', 'pf-s');
    [['Pioneers', 'lichens, mosses'], ['Grass and herbs', 'soil builds up'], ['Shrubs', 'deeper soil'], ['Climax', 'stable community']].forEach((b, i) => {
      s += R(100 + i * 134, 32, 118, 44, i === 3 ? 'pf-foc' : 'pf-box') + T(159 + i * 134, 47, b[0], i === 3 ? 'pf-f' : 'pf-n', 'middle') + T(159 + i * 134, 65, b[1], 'pf-s', 'middle');
    });
    [['Herbs', 'from seeds'], ['Shrubs', 'shade'], ['Climax', 'stable']].forEach((b, i) => {
      s += R(100 + i * 90, 120, 78, 44, i === 2 ? 'pf-foc' : 'pf-box') + T(139 + i * 90, 135, b[0], i === 2 ? 'pf-f' : 'pf-n', 'middle') + T(139 + i * 90, 153, b[1], 'pf-s', 'middle');
    });
    s += Arr([[100, 194], [634, 194]]) + L(358, 188, 358, 200, 'pf-ink') + L(620, 188, 620, 200, 'pf-ink');
    return s + T(358, 212, 'decades', 'pf-lab', 'middle') + T(636, 212, 'centuries', 'pf-lab', 'end');
  })());

  const trends = svg(640, 270, 'Changes during succession from pioneer stage to climax: productivity, diversity, soil depth, nutrient cycling and resilience all increase', (() => {
    let s = T(150, 14, 'Pioneer stage', 'pf-hd') + Arr([[270, 14], [420, 14]]) + T(430, 14, 'Climax', 'pf-f');
    s += grid({ colX: [150, 430], heads: [], top: 34, rowH: 40, headY: 14, rows: [
      ['Productivity', ['low'], ['high']],
      ['Species diversity', ['few species'], ['many species']],
      ['Soil depth', ['thin or none'], ['deep, rich in humus']],
      ['Nutrient cycling', ['small stores,', 'simple'], ['large stores,', 'complex']],
      ['Resilience', ['low'], ['high']]] });
    return s + T(2, 254, 'Human disturbance reduces diversity, stability and resilience.', 'pf-c');
  })());

  window.PACK_FIGS.e25 = [
    { at: 'Zonation and transects', kind: 'svg', svg: kite, cap: 'A kite diagram: each species gets a symmetrical band along the transect, and the width shows how many there are.' },
    S('e25', 3, 'Zonation and transects', 'Transects and kite diagrams along a gradient, and how to read one', 'Slide showing a belt transect and a kite diagram'),
    { at: 'Zonation and transects', kind: 'svg', svg: zonVsSuc, cap: 'Zonation is a pattern in space. Succession is a change in time. Do not swap them.' },
    { at: 'Succession, seral', kind: 'svg', svg: lanes, cap: 'Primary succession has no soil to begin with, so it is much slower than secondary succession.' },
    S('e25', 5, 'Succession, seral', 'Seral stages from pioneer to climax: each community changes the soil, shade and moisture for the next', 'Four stages of succession from pioneers to a climax forest'),
    { at: 'Succession, seral', kind: 'svg', svg: trends, cap: 'What changes as succession goes on. Almost everything increases, which is why a climax community is stable and resilient.' }
  ];
})();
