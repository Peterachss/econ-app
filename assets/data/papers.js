// Exam papers: one topic set out as a Paper 1 or Paper 2 style question, with marks per part, a mark scheme
// and self-marking. Question stems are written here; everything in the mark schemes (definitions, diagram steps,
// evaluation points, real-world examples, worked calculations) comes from the app's own topic content, so the
// answers always match the notes. Calculation parts use the Maths drill, so the numbers are fresh each time.
// Scores are saved per subject, topic and paper under econ-papers-v1.
(function () {
  const KEY = 'econ-papers-v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = h => String(h || '').replace(/<\/?[a-zA-Z][^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const has = (o, k) => isObj(o) && Object.prototype.hasOwnProperty.call(o, k);
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); return isObj(v) ? v : {}; } catch (e) { return {}; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch (e) { if (window.toast) toast('Progress could not be saved in this browser.'); return false; } };
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const count = v => Math.max(0, parseInt(v, 10) || 0);
  const subj = () => (typeof MODE !== 'undefined' ? MODE : 'econ');
  const kindOf = t => (t.unit[0] === 'B' ? 'biz' : t.unit[0] === 'E' ? 'ess' : 'econ');

  // ---- Question stems, written for this app in IB command-term style ----
  // Economics: [Paper 1 (a) explain, Paper 1 (b) evaluate, Paper 2 explain with or without a diagram].
  // Business: [explain, discuss]. ESS: [short answer, extended response].
  const STEMS = {
    nine: ['Explain how scarcity forces economic agents to make choices that involve an opportunity cost.', 'evaluate the view that governments should give equity a higher priority than efficiency.', 'Explain why sustainability is one of the key concepts in economics.'],
    method: ['Explain the difference between positive and normative economics, and why economists use models with the ceteris paribus assumption.', 'evaluate the usefulness of economic models in guiding government decisions.', 'Explain the role of the ceteris paribus assumption in economic models.'],
    thought: ['Explain how Keynesian and monetarist economists differ in their view of how the economy behaves.', 'evaluate the contribution of behavioural economics to our understanding of consumer choices.', 'Explain one assumption of rational consumer choice that behavioural economics challenges.'],
    fop: ['Explain how the four factors of production are used to satisfy needs and wants.', 'evaluate the view that capital is the most important factor of production for economic growth.', 'Distinguish between needs and wants.'],
    demand: ['Using a demand diagram, explain the difference between a movement along a demand curve and a shift of the demand curve.', 'evaluate the extent to which changes in the prices of related goods affect the demand for a product.', 'Using a diagram, explain how a rise in income could affect the demand for a normal good.'],
    supply: ['Using a supply diagram, explain the difference between a movement along a supply curve and a shift of the supply curve.', 'evaluate the impact of a rise in the costs of production on the producers in a market.', 'Using a diagram, explain how an improvement in technology affects the supply of a good.'],
    equilibrium: ['Using a diagram, explain how a market moves to a new equilibrium after an increase in demand.', 'evaluate the view that markets always move quickly back to equilibrium.', 'Using a diagram, explain how a shortage is removed in a free market.'],
    pricemech: ['Explain how the price mechanism allocates resources through its signalling, incentive and rationing functions.', 'evaluate the effectiveness of the price mechanism in allocating scarce resources.', 'Using a diagram, explain the rationing function of price.'],
    ppc: ['Using a production possibilities curve diagram, explain the concepts of scarcity, choice and opportunity cost.', 'evaluate the extent to which an economy can achieve a sustained outward shift of its production possibilities curve.', 'Using a diagram, explain the difference between a movement from inside the curve to the curve and an outward shift of the curve.'],
    ped: ['Explain the determinants of price elasticity of demand.', 'evaluate the usefulness of price elasticity of demand to firms and governments.', 'Using a diagram, explain why the demand for petrol is likely to be price inelastic.'],
    tr: ['Using a diagram, explain the relationship between price elasticity of demand and a firm\'s total revenue.', 'evaluate the view that a firm should lower its price to raise its total revenue.', 'Using a diagram, explain why a price rise increases total revenue when demand is price inelastic.'],
    yed: ['Explain how income elasticity of demand can be used to distinguish between normal, luxury and inferior goods.', 'evaluate the usefulness of income elasticity of demand for firms planning for an economic slowdown.', 'Explain why the demand for an inferior good falls when incomes rise.'],
    pes: ['Explain the determinants of price elasticity of supply.', 'evaluate the consequences of a low price elasticity of supply for producers of agricultural products.', 'Using a diagram, explain why supply is usually more elastic in the long run than in the short run.'],
    veblen: ['Using a diagram, explain why the demand curve for a Veblen good may slope upwards.', 'evaluate the view that the law of demand applies to all goods.', 'Explain the difference between a Veblen good and a speculative good.'],
    surplus: ['Using a diagram, explain the concepts of consumer surplus and producer surplus.', 'evaluate the view that a free market always maximises social welfare.', 'Using a diagram, explain what happens to consumer surplus when the market price rises.'],
    ceiling: ['Using a diagram, explain the consequences of a price ceiling set below the equilibrium price.', 'evaluate the effectiveness of rent controls in making housing affordable.', 'Using a diagram, explain why a price ceiling creates a shortage.'],
    floor: ['Using a diagram, explain the consequences of a minimum price for an agricultural product.', 'evaluate the effects of a minimum wage on different stakeholders.', 'Using a diagram, explain why a price floor creates a surplus.'],
    tax: ['Using a diagram, explain how the burden of a specific indirect tax is shared between consumers and producers.', 'evaluate the use of indirect taxes to reduce the consumption of demerit goods.', 'Using a diagram, explain why most of the burden of a tax falls on consumers when demand is price inelastic.'],
    advalorem: ['Using a diagram, explain the difference between a specific tax and an ad valorem tax.', 'evaluate the impact of an ad valorem tax on consumers, producers and the government.', 'Using a diagram, explain why the supply curve pivots after an ad valorem tax rather than shifting in parallel.'],
    subsidy: ['Using a diagram, explain the effects of a subsidy on the price and quantity of a good.', 'evaluate the use of subsidies to increase the consumption of merit goods.', 'Using a diagram, explain how the benefit of a subsidy is shared between consumers and producers.'],
    negext: ['Using a diagram, explain why a negative externality of production leads to market failure.', 'evaluate the effectiveness of carbon taxes in correcting negative externalities of production.', 'Using a diagram, explain the welfare loss caused by a negative externality of production.'],
    posext: ['Using a diagram, explain why a positive externality of consumption leads to underconsumption.', 'evaluate government policies to increase the consumption of goods with positive externalities, such as education.', 'Using a diagram, explain the welfare loss caused by a positive externality of consumption.'],
    goods: ['Explain why a free market fails to provide public goods.', 'evaluate government responses to the overuse of common pool resources.', 'Explain the free rider problem.'],
    asym: ['Explain how asymmetric information can lead to adverse selection and moral hazard.', 'evaluate the effectiveness of government regulation in reducing market failure caused by asymmetric information.', 'Explain one way in which buyers or sellers can reduce the problem of asymmetric information.'],
    equity: ['Explain why a free market may fail to achieve an equitable distribution of income.', 'evaluate the use of progressive taxation to reduce income inequality.', 'Distinguish between equity and equality in the distribution of income.'],
    costs: ['Using a diagram, explain the shape of the short-run average and marginal cost curves.', 'evaluate the importance of the law of diminishing marginal returns for firms in the short run.', 'Using a diagram, explain why the marginal cost curve cuts the average total cost curve at its lowest point.'],
    lrac: ['Using a diagram, explain why the long-run average cost curve may be U-shaped.', 'evaluate the view that large firms are always more efficient than small firms.', 'Explain two sources of economies of scale.'],
    prod: ['Using a diagram, explain the relationship between total, average and marginal product.', 'evaluate how firms can respond to diminishing marginal returns in the short run.', 'Explain the law of diminishing marginal returns.'],
    revenue: ['Using a diagram, explain the relationship between total, average and marginal revenue for a firm facing a downward-sloping demand curve.', 'evaluate the view that firms should aim to maximise revenue rather than profit.', 'Using a diagram, explain why AR = MR for a firm in perfect competition.'],
    perfcomp: ['Using a diagram, explain how a perfectly competitive market moves from short-run abnormal profit to long-run equilibrium.', 'evaluate the view that perfect competition is the most efficient market structure.', 'Using a diagram, explain the shut-down rule for a firm in perfect competition.'],
    imperfect: ['Explain how barriers to entry affect the degree of competition in a market.', 'evaluate the view that a market dominated by a few large firms is bad for consumers.', 'Explain why firms in imperfect competition are price makers.'],
    moncomp: ['Using a diagram, explain why a firm in monopolistic competition earns only normal profit in the long run.', 'evaluate the benefits of product differentiation for consumers.', 'Using a diagram, explain the short-run equilibrium of a firm in monopolistic competition.'],
    monopoly: ['Using a diagram, explain why a monopoly may be allocatively inefficient.', 'evaluate the view that monopolies always act against the interests of consumers.', 'Using a diagram, explain the profit-maximising level of output for a monopolist.'],
    oligopoly: ['Using a kinked demand curve diagram, explain why prices in an oligopoly may be stable.', 'evaluate the effects of non-price competition in oligopolistic markets.', 'Explain why firms in an oligopoly are interdependent.'],
    gametheory: ['Using a payoff matrix, explain why firms in an oligopoly have an incentive to collude.', 'evaluate the effectiveness of government action against collusion.', 'Explain why collusive agreements often break down.'],
    'adas-k': ['Using a Keynesian AD/AS diagram, explain how an economy can remain in equilibrium below full employment.', 'evaluate the effectiveness of an increase in government spending in closing a deflationary gap.', 'Using a diagram, explain why an increase in aggregate demand may not raise the price level when there is spare capacity.'],
    'adas-n': ['Using a diagram, explain how the economy returns to long-run equilibrium after a fall in aggregate demand, according to the monetarist/new classical model.', 'evaluate the view that governments do not need to intervene to correct a recession.', 'Using a diagram, explain the difference between short-run and long-run aggregate supply.'],
    multiplier: ['Explain how the Keynesian multiplier works.', 'evaluate the importance of the size of the multiplier for the effectiveness of fiscal policy.', 'Explain how the marginal propensities to save, to tax and to import affect the size of the multiplier.'],
    cycle: ['Using a business cycle diagram, explain the difference between actual and potential economic growth.', 'evaluate the consequences of a recession for different stakeholders.', 'Using a diagram, explain what is meant by a negative output gap.'],
    phillips: ['Using a diagram, explain the trade-off between inflation and unemployment shown by the short-run Phillips curve.', 'evaluate the view that there is a long-run trade-off between inflation and unemployment.', 'Using a diagram, explain the long-run Phillips curve.'],
    lorenz: ['Using a Lorenz curve diagram, explain how income inequality is measured.', 'evaluate the usefulness of the Gini coefficient as a measure of inequality.', 'Using a diagram, explain how a fall in income inequality would change the Lorenz curve.'],
    fiscal: ['Using an AD/AS diagram, explain how expansionary fiscal policy can reduce unemployment.', 'evaluate the effectiveness of fiscal policy in reducing unemployment.', 'Explain the role of automatic stabilisers.'],
    monetary: ['Using an AD/AS diagram, explain how a central bank can use interest rates to reduce inflation.', 'evaluate the effectiveness of monetary policy in stimulating economic growth.', 'Explain one limitation of monetary policy during a deep recession.'],
    supplyside: ['Using an AD/AS diagram, explain how supply-side policies can achieve long-term economic growth.', 'evaluate the effectiveness of interventionist supply-side policies.', 'Distinguish between market-based and interventionist supply-side policies.'],
    tariff: ['Using a diagram, explain the effects of a tariff on domestic consumers, domestic producers and the government.', 'evaluate the view that tariffs protect domestic jobs.', 'Using a diagram, explain the welfare loss caused by a tariff.'],
    quota: ['Using a diagram, explain the effects of an import quota on the domestic market.', 'evaluate the use of import quotas to protect domestic industries.', 'Using a diagram, explain who gains the quota rent.'],
    fx: ['Using a diagram, explain how a currency\'s exchange rate is determined in a floating exchange rate system.', 'evaluate the consequences of a depreciation of a country\'s currency.', 'Using a diagram, explain how a rise in interest rates could cause a currency to appreciate.'],
    jcurve: ['Using a diagram, explain why a depreciation may first worsen and then improve the current account balance.', 'evaluate the effectiveness of a depreciation in reducing a current account deficit.', 'Explain the Marshall-Lerner condition.'],
    b11: ['Explain two differences between the secondary and the tertiary sectors.', 'Discuss the challenges an entrepreneur may face when starting up a new business.'],
    b12: ['Explain one advantage and one disadvantage for a sole trader of becoming a privately held company.', 'Discuss whether a social enterprise is a suitable type of organization for a business that wants to solve a social problem.'],
    b13: ['Explain the difference between a vision statement and a mission statement.', 'Discuss the advantages and disadvantages for a business of adopting corporate social responsibility (CSR) objectives.'],
    b14: ['Explain one possible conflict between two stakeholder groups of a business.', 'Using stakeholder mapping, discuss how a business should manage its stakeholders when it plans to close a factory.'],
    b15: ['Explain two internal economies of scale.', 'Discuss whether a business should grow through a merger or through internal (organic) growth.'],
    b16: ['Explain two reasons why a business might become a multinational company (MNC).', 'Discuss the impact of a multinational company on its host country.'],
    b21: ['Explain two factors that influence human resource planning.', 'Discuss the advantages and disadvantages of recruiting externally rather than internally.'],
    b22: ['Explain one advantage and one disadvantage of a flat organizational structure.', 'Discuss whether a business should decentralize its decision-making.'],
    b23: ['Explain the difference between management and leadership.', 'Discuss which leadership style would be most suitable for a business going through rapid change.'],
    b24: ['Explain how Herzberg\'s two-factor theory could be used to improve employee motivation.', 'Discuss the use of financial and non-financial rewards to motivate employees.'],
    b25: ['Explain two elements of organizational culture.', 'Discuss the possible consequences of a culture clash after a merger.'],
    b26: ['Explain two barriers to effective communication in a business.', 'Discuss the suitability of formal and informal methods of communication for a large organization.'],
    b27: ['Explain two methods employees may use in industrial action.', 'Discuss the approaches a business could take to resolve a conflict with its employees.'],
    b31: ['Distinguish between capital expenditure and revenue expenditure.', 'Discuss the importance of finance for a business planning to expand.'],
    b32: ['Explain one internal and one external source of finance.', 'Discuss the most suitable source of finance for a small business that wants to buy new equipment.'],
    b33: ['Explain the difference between direct and indirect costs.', 'Discuss how a business could increase its revenue streams.'],
    b34: ['Explain the purpose of the profit and loss statement for two stakeholder groups.', 'Discuss the usefulness of final accounts to the stakeholders of a business.'],
    b35: ['Explain one strategy a business could use to improve its current ratio.', 'Discuss how a business could improve its profitability ratios.'],
    b36: ['Distinguish between insolvency and bankruptcy.', 'Discuss strategies a business could use to reduce its gearing ratio.'],
    b37: ['Explain the difference between profit and cash flow.', 'Discuss strategies a business could use to deal with cash flow problems.'],
    b38: ['Explain one limitation of the payback period as a method of investment appraisal.', 'Discuss the importance of qualitative factors in investment decisions.'],
    b39: ['Explain the difference between a cost centre and a profit centre.', 'Discuss the usefulness of budgets and variance analysis for a business.'],
    b41: ['Explain the difference between market orientation and product orientation.', 'Discuss the importance of market share for a business.'],
    b42: ['Explain two ways a business can differentiate its products from those of its competitors.', 'Discuss whether a business should target a niche market or a mass market.'],
    b43: ['Explain two benefits of sales forecasting.', 'Discuss the limitations of using time series analysis to forecast sales.'],
    b44: ['Explain one advantage and one disadvantage of primary market research.', 'Discuss the ethical considerations a business should take into account when carrying out market research.'],
    b45: ['Explain two pricing strategies a business could use when launching a new product.', 'Discuss how a business could use extension strategies when a product reaches the maturity stage of its life cycle.'],
    b46: ['Explain two methods of entry into international markets.', 'Discuss the opportunities and threats for a business entering an international market.'],
    b51: ['Explain the role of operations management in a business.', 'Discuss how operations management can contribute to the sustainability of a business.'],
    b52: ['Explain the difference between batch production and mass production.', 'Discuss the most suitable method of production for a business that makes furniture to customer orders.'],
    b53: ['Explain the difference between quality control and quality assurance.', 'Discuss the advantages and disadvantages of just-in-time (JIT) production.'],
    b54: ['Explain two quantitative factors that affect the location of production.', 'Discuss whether a business should reshore its production.'],
    b55: ['Explain two limitations of break-even analysis.', 'Discuss the usefulness of break-even analysis for a new business.'],
    b56: ['Explain the difference between just-in-case (JIC) and just-in-time (JIT) stock control.', 'Discuss whether a business should make a component itself or buy it from a supplier.'],
    b57: ['Explain the difference between crisis management and contingency planning.', 'Discuss the factors that affect how well a business manages a crisis.'],
    b58: ['Explain the difference between incremental and disruptive innovation.', 'Discuss the importance of research and development for a business.'],
    b59: ['Explain two benefits of customer loyalty programmes.', 'Discuss the ethical implications of a business using big data about its customers.'],
    e11: ['Outline how an individual\'s environmental value system (EVS) is shaped by inputs. [4]', 'Discuss how different environmental value systems may lead to different responses to one named environmental issue.'],
    e12: ['Distinguish between transfers and transformations in a system, giving an example of each. [4]', 'Evaluate the use of models to understand environmental systems.'],
    e13: ['Outline what is meant by an ecological footprint and why it is compared with biocapacity. [4]', 'Evaluate the doughnut economics model as a way of achieving sustainability.'],
    e21: ['Distinguish between the habitat and the niche of a species. [3]', 'Evaluate the methods used to estimate the size of animal populations.'],
    e22: ['Explain why energy is lost at each trophic level. [4]', 'Discuss the implications of energy loss along food chains for human food production.'],
    e23: ['Outline two ways in which human activities have changed the carbon cycle. [4]', 'Evaluate strategies to reduce carbon dioxide concentrations in the atmosphere.'],
    e24: ['Explain how the tricellular model accounts for the distribution of biomes. [4]', 'Discuss how climate change may shift the distribution of biomes.'],
    e25: ['Distinguish between primary and secondary succession. [4]', 'Discuss how human activity can affect succession in an ecosystem.']
  };

  // Calculation parts per topic, taken from the Maths drill. NPV is HL only in Business.
  const CALC = {
    ped: ['ped'], tr: ['ped'], yed: ['yed', 'xed'], pes: ['pes'], tax: ['tax-pc', 'tax-rev', 'tax-cons', 'tax-dwl'], subsidy: ['sub-cost'],
    'adas-k': ['mult-k', 'mult-gdp'], multiplier: ['mult-k', 'mult-gdp'], 'adas-n': ['cpi-index', 'cpi-infl'], cycle: ['real-gdp', 'real-growth'], lorenz: ['gini'], equity: ['gini'],
    b34: ['pfp', 'retained'], b35: ['gpm', 'pm', 'roce', 'current', 'acid'], b36: ['stock-times', 'debtor', 'gearing'], b37: ['cash-close'], b38: ['payback', 'arr', 'npv'], b55: ['be-q', 'be-mos', 'be-profit', 'be-target'],
    e21: ['lincoln', 'simpson'], e22: ['npp', 'nsp', 'ecoeff']
  };
  const HL_CALC = { npv: 1, nsp: 1, ecoeff: 1 }; // nsp and ecoeff: ESS 2.2.24 and 2.2.28 are HL only

  // ---- Markbands, in our own words, modelled on how IB markbands are laid out ----
  const BANDS = {
    def: [[0, 'Nothing relevant written.'], [1, 'A vague definition that gets part of the meaning across.'], [2, 'An accurate definition.']],
    ex4: [[0, 'Nothing relevant written.'], [2, 'Some understanding: a diagram or explanation that is relevant but has mistakes, or a point that is stated rather than explained.'], [4, 'Full understanding: correct terms, an accurate diagram where one is asked for, and an explanation linked to it.']],
    e10: [[0, 'Nothing relevant written.'], [2, 'Little understanding of the question. Few relevant terms. The diagram is missing or wrong. Little or no explanation.'], [4, 'Some understanding. Some relevant terms. The diagram has mistakes or is not explained. The answer mostly describes.'], [6, 'Understanding of what the question asks. Relevant terms mostly used well. A relevant diagram, mostly correct. The explanation is partly developed.'], [8, 'Good understanding. Relevant terms defined and used. A correct diagram that is explained. A developed explanation with small gaps.'], [10, 'Clear understanding throughout. Precise terms. A fully labelled diagram, fully explained. A focused, complete explanation.']],
    e15: [[0, 'Nothing relevant written.'], [3, 'Little understanding. Few relevant terms. No real-world example. No evaluation.'], [6, 'Some understanding. Some relevant terms. A diagram with mistakes, where one fits. A real-world example is vague or not used. Evaluation is only stated.'], [9, 'Understanding of the question. Relevant terms mostly correct. A mostly correct diagram. A real-world example is named. Some evaluation, but not balanced.'], [12, 'Good understanding. Relevant terms and a correct diagram, explained. Real-world examples applied to the argument. Evaluation is developed but not fully supported.'], [15, 'Clear understanding. Precise terms. A correct diagram, fully explained. Real-world examples used well. Balanced, well-supported evaluation that reaches a judgement.']],
    b10: [[0, 'Nothing relevant written.'], [2, 'Little knowledge of the topic. No use of the case. One-sided or no argument.'], [4, 'Some knowledge. Little use of the case. The argument is one-sided.'], [6, 'Knowledge of the topic and some use of the case. Some balance, but points are not developed.'], [8, 'Good knowledge applied to the case. A balanced argument. A conclusion that is not fully supported.'], [10, 'Thorough knowledge, well applied to the case. A balanced argument with a clear judgement backed by evidence.']],
    s9: [[0, 'Nothing relevant written.'], [3, 'Little knowledge. Few relevant terms. Points are listed, not explained. No conclusion.'], [6, 'Sound knowledge with relevant terms. Some explanation and examples. Some evaluation, but a weak or missing conclusion.'], [9, 'Detailed knowledge with accurate terms. Well explained, with named examples. Balanced evaluation and a clear, supported conclusion.']]
  };

  // ---- Content helpers ----
  const basic = id => (window.TOPIC_BASIC && has(window.TOPIC_BASIC, id) ? window.TOPIC_BASIC[id] : {});
  const extra = id => (typeof EXTRA !== 'undefined' && has(EXTRA, id) && EXTRA[id].en ? EXTRA[id].en : {});
  // Headings in the notes that are not terms you could be asked to define ("PED formula", "Flat vs tall").
  const NOT_TERM = /^(formula|limits?|why|how|what|who|the |effect|examples?|diagram|costs|fixes|winners|losers|quantities|result|catch|goal|aim|tools|links|benefits|limitations|opportunities|threats|trends|levels|sampling|growth|recession|determinants|assumptions|phases|features|definition|methods|revenue$|short-run profit|special cases)|formula$|\((above|below) |range$|trap$|matters$|\(hl\)$|\bvs\b| and | or |,/i;
  // Terms worth defining for this topic. Business and ESS: the key-term list for that syllabus section, which holds
  // the definitions from the class slides. Economics: the topic's key terms, then the plain-English points.
  function termsOf(id) {
    const out = [], seen = {}, t = (typeof ALLT !== 'undefined' ? ALLT : []).find(x => x.id === id);
    const add = (k, d, strict) => { k = plain(k); d = plain(d); if (!k || !d || seen[k.toLowerCase()] || strict && NOT_TERM.test(k)) return; seen[k.toLowerCase()] = 1; out.push([k, d]); };
    const code = t && t.num ? String(t.num).slice(1) : '';
    const list = t && t.unit[0] === 'B' && typeof BIZTERMS !== 'undefined' ? BIZTERMS : t && t.unit[0] === 'E' && typeof ESSTERMS !== 'undefined' ? ESSTERMS : [];
    // Economics: a glossary term named in the topic title comes first (Price elasticity of demand, for example).
    if (t && t.unit[0] !== 'B' && t.unit[0] !== 'E' && typeof GLOSS !== 'undefined') GLOSS.filter(g => t.title.toLowerCase().indexOf(String(g[0]).toLowerCase()) >= 0).forEach(g => add(g[0], g[1], false));
    // HL-only terms are left out, so an SL student is never asked to define one.
    if (code) list.filter(x => x[2] === code && !/\(HL/.test(x[0])).forEach(x => add(x[0], x[1], false));
    (extra(id).t || []).forEach(p => add(p[0], p[1], true));
    (basic(id).pts || []).forEach(p => add(p[0], p[1], true));
    // Economics topics named after one concept (Price elasticity of demand): the topic's own definition fills a gap.
    if (out.length < 2 && t && t.what && t.unit[0] !== 'B' && t.unit[0] !== 'E' && !/ and |:|,|^the /i.test(t.title) && !seen[t.title.toLowerCase()]) out.unshift([t.title, plain(String(t.what).split(/(?<=\.)\s/)[0])]);
    return out;
  }
  const pointsOf = id => (basic(id).pts || []).map(p => '<b>' + esc(plain(p[0])) + ':</b> ' + esc(plain(p[1])));
  const marksIn = s => { const m = /\[(\d+)(?: marks?)?\]\s*$/.exec(String(s)); return m ? +m[1] : 0; };
  const noMarks = s => String(s).replace(/\s*\[\d+(?: marks?)?\]\s*$/, '');
  const lc1 = s => String(s).charAt(0).toLowerCase() + String(s).slice(1);
  const calcTypes = t => {
    if (!window.DRILL || !has(CALC, t.id)) return [];
    const hlOK = !window.PROG || PROG.level() !== 'sl';
    return CALC[t.id].map(k => DRILL.TYPES.find(x => x.id === k)).filter(x => x && (hlOK || !HL_CALC[x.id]));
  };

  // ---- Building a paper: a list of parts. Each part has a label, a stem, marks and a mark scheme. ----
  // kind: 'band' (pick a markband), 'def' (0 to 2), 'pts' (0 to marks against a model answer), 'calc' (checked).
  function defPart(label, term) {
    return { label, kind: 'def', marks: 2, term: term[0], stem: 'Define the term <i>' + esc(lc1(term[0])) + '</i>.', bands: BANDS.def, ind: ['<b>' + esc(term[0]) + ':</b> ' + esc(term[1])] };
  }
  function calcPart(label, ty) {
    return { label, kind: 'calc', marks: 2, ty: ty.id, hl: !!HL_CALC[ty.id] };
  }
  function econPaper(t, p) {
    const s = STEMS[t.id], b = basic(t.id), x = extra(t.id), terms = termsOf(t.id), pts = pointsOf(t.id);
    const draw = (t.draw || []).map(d => esc(plain(d))), ev = (x.ev || []).map(esc), tips = (b.seven || []).map(esc);
    const theory = pts.concat(t.meaning ? [esc(plain(t.meaning))] : []);
    if (p === 'p1') return { text: '', parts: [
      { label: '(a)', kind: 'band', marks: 10, stem: esc(s[0]), bands: BANDS.e10, ind: theory.concat(draw.length ? ['<b>Diagram:</b> ' + draw.join(' ')] : []).concat(tips.slice(0, 2)) },
      { label: '(b)', kind: 'band', marks: 15, stem: 'Using real-world examples, ' + esc(s[1]), bands: BANDS.e15, ind: (x.ex ? ['<b>Real-world example:</b> ' + esc(x.ex)] : ['<b>Real-world example:</b> name a real market, firm, country or policy and use it in the argument.']).concat(ev.map(e => '<b>Evaluation:</b> ' + e)).concat(tips.slice(2)) }
    ] };
    const parts = [];
    if (terms[0]) parts.push(defPart('(a)(i)', terms[0]));
    if (terms[1]) parts.push(defPart('(a)(ii)', terms[1]));
    parts.push({ label: '(b)', kind: 'band', marks: 4, stem: esc(s[2]), bands: BANDS.ex4, ind: (draw.length ? ['<b>Diagram:</b> ' + draw.join(' ')] : []).concat(pts.slice(0, 3)) });
    calcTypes(t).slice(0, 2).forEach((ty, i) => parts.push(calcPart('(c)' + (i ? '(ii)' : '(i)'), ty)));
    // Only a short question fits here; the longer ones in the notes are essay questions.
    if (x.q && x.q[0] && marksIn(x.q[0]) && marksIn(x.q[0]) <= 4 && !calcTypes(t).length) parts.push({ label: '(c)', kind: 'pts', marks: marksIn(x.q[0]), stem: esc(noMarks(x.q[0])), ind: [esc(x.q[1])] });
    parts.push({ label: '(d)', kind: 'band', marks: 15, stem: 'Using information from Text A and your knowledge of economics, ' + esc(s[1]), bands: BANDS.e15, ind: ['<b>Use the text:</b> quote or refer to details from Text A.'].concat(x.ex ? ['<b>Real-world example:</b> ' + esc(x.ex)] : []).concat(ev.map(e => '<b>Evaluation:</b> ' + e)) });
    return { text: b.model || '', parts: relabel(parts) };
  }
  function bizPaper(t, p) {
    const s = STEMS[t.id], b = basic(t.id), terms = termsOf(t.id), pts = pointsOf(t.id), tips = (b.seven || []).map(esc), calcs = calcTypes(t);
    const discuss = { kind: 'band', marks: 10, stem: esc(s[1]), bands: BANDS.b10, ind: ['<b>Use the case:</b> every point should refer to the business in the case.'].concat(pts).concat(tips.slice(1)) };
    const explain = { kind: 'band', marks: 4, stem: esc(s[0]), bands: BANDS.ex4, ind: pts.slice(0, 3) };
    const parts = [];
    if (p === 'p1') { if (terms[0]) parts.push(defPart('', terms[0])); parts.push(explain, discuss); }
    else {
      if (terms[1] || terms[0]) parts.push(defPart('', terms[1] || terms[0]));
      if (calcs.length) calcs.slice(0, 2).forEach(ty => parts.push(calcPart('', ty))); else parts.push(explain);
      parts.push(discuss);
    }
    return { text: b.model || '', parts: relabel(parts) };
  }
  function essPaper(t, p) {
    const s = STEMS[t.id], b = basic(t.id), terms = termsOf(t.id), pts = pointsOf(t.id), tips = (b.seven || []).map(esc), q2 = window.ESS_Q2 && has(window.ESS_Q2, t.id) ? window.ESS_Q2[t.id] : null;
    const parts = [];
    if (p === 'p1') {
      if (terms[0]) parts.push(defPart('', terms[0]));
      if (t.q && marksIn(t.q)) parts.push({ kind: 'pts', marks: marksIn(t.q), stem: esc(noMarks(plain(t.q))), ind: [esc(plain(t.a))] });
      calcTypes(t).slice(0, 1).forEach(ty => parts.push(calcPart('', ty)));
      if (q2 && marksIn(q2[0])) parts.push({ kind: 'pts', marks: marksIn(q2[0]), stem: esc(noMarks(q2[0])), ind: String(q2[1]).split('\n').map(esc) });
      else parts.push({ kind: 'pts', marks: marksIn(s[0]) || 4, stem: esc(noMarks(s[0])), ind: pts.slice(0, 4) });
    } else {
      parts.push({ kind: 'pts', marks: marksIn(s[0]) || 4, stem: esc(noMarks(s[0])), ind: pts.slice(0, 4) });
      if (terms[1]) parts.push(defPart('', terms[1]));
      parts.push({ kind: 'band', marks: 9, stem: esc(s[1]), bands: BANDS.s9, ind: pts.concat(tips.slice(1)) });
    }
    return { text: p === 'p1' ? (b.model || '') : '', parts: relabel(parts) };
  }
  // Business and ESS parts are lettered in order; Economics keeps its own (a)(i) style labels.
  function relabel(parts) { const L = 'abcdefgh'; let i = 0; parts.forEach(pt => { if (!pt.label) pt.label = '(' + L[i++] + ')'; }); return parts; }
  function build(t, p) {
    if (!t || !has(STEMS, t.id)) return null;
    const k = kindOf(t), out = k === 'econ' ? econPaper(t, p) : k === 'biz' ? bizPaper(t, p) : essPaper(t, p);
    out.max = out.parts.reduce((a, x) => a + x.marks, 0);
    return out;
  }
  const PAPER_NAME = {
    econ: { p1: 'Paper 1 style (extended response)', p2: 'Paper 2 style (data response)' },
    biz: { p1: 'Paper 1 style (case study)', p2: 'Paper 2 style (quantitative focus)' },
    ess: { p1: 'Paper 1 style (case study)', p2: 'Paper 2 style (short answers and an essay)' }
  };

  // ---- State: one paper at a time; answers and marks stay while you move around the app ----
  const S = { topic: null, paper: 'p1', built: null, key: '', ans: {}, open: {}, mark: {}, calc: {}, input: {}, res: {} };
  const topics = () => (typeof T !== 'undefined' ? T : []).filter(t => has(STEMS, t.id) && (!window.PROG || PROG.levelOK(t)));
  function current() {
    const list = topics(); if (!list.length) return null;
    let t = list.find(x => x.id === S.topic);
    if (!t) { let last = ''; try { last = localStorage.getItem('econ-last') || ''; } catch (e) { /* storage blocked */ } t = list.find(x => x.id === last) || list[0]; S.topic = t.id; }
    const key = subj() + ':' + t.id + ':' + S.paper;
    if (S.key !== key) { S.key = key; S.built = build(t, S.paper); S.ans = {}; S.open = {}; S.mark = {}; S.calc = {}; S.input = {}; S.res = {}; }
    return t;
  }
  function calcQ(i, part) {
    if (!S.calc[i] && window.DRILL) { const ty = DRILL.TYPES.find(x => x.id === part.ty); S.calc[i] = ty ? DRILL.make(ty) : null; }
    return S.calc[i];
  }
  const scoreOf = (pt, i) => (pt.kind === 'calc' ? (S.res[i] && S.res[i].ok ? 2 : (S.mark[i] ? 1 : 0)) : count(S.mark[i]));
  const marked = i => S.open[i] && (S.mark[i] !== undefined || (S.res[i] && !S.res[i].empty));

  // ---- Markup ----
  function topicSelect(t) {
    const groups = [];
    topics().forEach(x => { const u = typeof unitName === 'function' ? unitName(x) : x.unit, g = groups.find(y => y.u === u); if (g) g.ts.push(x); else groups.push({ u, ts: [x] }); });
    return '<label class="pp-lab"><span>Topic</span><select class="pp-sel" data-pp-topic>' + groups.map(g => '<optgroup label="' + esc(g.u) + '">' + g.ts.map(x => '<option value="' + esc(x.id) + '"' + (x.id === t.id ? ' selected' : '') + '>' + esc(((typeof NUM !== 'undefined' && NUM[x.id]) || '') + ' ' + x.title + (x.hl ? ' (HL)' : '')) + '</option>').join('') + '</optgroup>').join('') + '</select></label>';
  }
  function schemeHTML(pt, i) {
    const ind = pt.ind && pt.ind.length ? '<p class="pp-ms-h">' + (pt.kind === 'band' ? 'Points a strong answer could use' : 'Model answer') + '</p><ul class="pp-ind">' + pt.ind.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '';
    const name = 'pp-m-' + i, cur = S.mark[i];
    let marks = '';
    if (pt.bands) {
      let lo = 0;
      marks = '<fieldset class="pp-bands"><legend>Mark yourself: pick the band your answer fits best</legend>' + pt.bands.map(bd => {
        const range = bd[0] === 0 ? '0' : (lo + 1 === bd[0] ? String(bd[0]) : (lo + 1) + '–' + bd[0]); lo = bd[0];
        return '<label class="pp-band"><input type="radio" name="' + name + '" value="' + bd[0] + '" data-pp-mark="' + i + '"' + (cur === bd[0] ? ' checked' : '') + '><span class="pp-band-m">' + range + '</span><span class="pp-band-d">' + esc(bd[1]) + '</span></label>';
      }).join('') + '</fieldset>';
    } else if (pt.kind === 'pts') {
      marks = '<fieldset class="pp-bands is-row"><legend>Marks you earned against the model answer</legend>' + Array.from({ length: pt.marks + 1 }, (_, m) => '<label class="pp-pick"><input type="radio" name="' + name + '" value="' + m + '" data-pp-mark="' + i + '"' + (cur === m ? ' checked' : '') + '><span>' + m + '</span></label>').join('') + '</fieldset>';
    }
    return '<div class="pp-ms" id="pp-ms-' + i + '">' + ind + marks + '</div>';
  }
  function calcHTML(pt, i) {
    const qn = calcQ(i, pt), res = S.res[i], done = res && !res.empty;
    if (!qn) return '<p class="pp-q">Calculation not available.</p>';
    const work = done && window.CALC_WORK ? '<div class="pp-ms"><p class="pp-ms-h">Worked answer</p><div class="dr-work">' + CALC_WORK(DRILL.TYPES.find(x => x.id === pt.ty).calc, qn.v) + '</div>'
      + (res.ok ? '' : '<label class="pp-ofr"><input type="checkbox" data-pp-ofr="' + i + '"' + (S.mark[i] ? ' checked' : '') + '><span>Award yourself 1 mark: your method was right but the final number was not.</span></label>') + '</div>' : '';
    return '<p class="pp-q">' + qn.q + (pt.hl ? ' <span class="trk-hl">HL</span>' : '') + '</p>'
      + '<form class="pp-calc" data-pp-calc="' + i + '"><label class="pp-lab" for="pp-in-' + i + '"><span>Your answer</span></label><div class="dr-row"><input id="pp-in-' + i + '" class="dr-in" inputmode="decimal" autocomplete="off" spellcheck="false" value="' + esc(S.input[i] || '') + '"' + (done ? ' readonly' : '') + '>'
      + (done ? '' : '<button type="submit" class="ui-btn ui-btn-sec">Check</button>') + '</div></form>'
      + (res ? '<p class="dr-res" role="status">' + (done ? '<b>' + esc(res.msg) + '</b>' + (res.ok ? '' : ' <span>The answer is</span> <b>' + esc(qn.shown) + '</b>.') : esc(res.msg)) + '</p>' : '') + work;
  }
  function partHTML(pt, i) {
    const open = !!S.open[i];
    const head = '<div class="pp-ph"><span class="pp-lbl">' + pt.label + '</span><span class="pp-mk">[' + pt.marks + ']</span></div>';
    if (pt.kind === 'calc') return '<li class="pp-part">' + head + calcHTML(pt, i) + '</li>';
    const rows = pt.marks >= 9 ? 9 : pt.marks >= 4 ? 5 : 3;
    return '<li class="pp-part">' + head + '<p class="pp-q">' + pt.stem + '</p>'
      + '<label class="vh" for="pp-a-' + i + '">Your answer</label><textarea id="pp-a-' + i + '" class="pp-ans" rows="' + rows + '" data-pp-ans="' + i + '" placeholder="Plan or write your answer here">' + esc(S.ans[i] || '') + '</textarea>'
      + '<button type="button" class="ui-btn ui-btn-sec pp-show" data-pp-open="' + i + '" aria-expanded="' + open + '" aria-controls="pp-ms-' + i + '">' + (open ? 'Hide mark scheme' : 'Show mark scheme') + '</button>'
      + (open ? schemeHTML(pt, i) : '') + '</li>';
  }
  function totalHTML(P, rec) {
    const got = P.parts.reduce((a, pt, i) => a + (marked(i) || pt.kind === 'calc' && S.res[i] && !S.res[i].empty ? scoreOf(pt, i) : 0), 0);
    const all = P.parts.every((pt, i) => pt.kind === 'calc' ? S.res[i] && !S.res[i].empty : marked(i));
    const prev = rec ? '<span class="pp-prev"><span>Best so far</span>: <b>' + count(rec.b) + ' / ' + rec.m + '</b></span>' : '';
    return '<div class="pp-total"><p><span>Your mark</span>: <b class="pp-score">' + got + ' / ' + P.max + '</b></p>' + prev
      + '<button type="button" class="ui-btn ui-btn-pri" data-pp-save' + (all ? '' : ' disabled aria-disabled="true"') + '>Save my mark</button>'
      + (all ? '' : '<p class="pp-hint">Mark every part to save your score.</p>') + '</div>';
  }
  function page(modes) {
    const t = current(), intro = '<p class="what">One topic set out like a real exam question. Write your answer, open the mark scheme, then mark yourself honestly. The short case texts are practice material written for this app, not past papers.</p>';
    if (!t || !S.built) return '<div class="card notes pq-old">' + modes + intro + '<p class="obj">No exam questions for this subject yet.</p></div>';
    const P = S.built, rec = load()[S.key], names = PAPER_NAME[kindOf(t)];
    const seg = '<div class="ui-seg pp-seg" role="group" aria-label="Paper">' + ['p1', 'p2'].map(p => '<button type="button" class="ui-seg-b' + (S.paper === p ? ' on' : '') + '" aria-pressed="' + (S.paper === p) + '" data-pp-paper="' + p + '">' + (p === 'p1' ? 'Paper 1' : 'Paper 2') + '</button>').join('') + '</div>';
    const lvl = kindOf(t) === 'ess' ? 'SL' : (t.hl ? 'HL only' : 'SL and HL');
    const text = P.text ? '<div class="pp-text"><p class="pp-text-h">' + (kindOf(t) === 'econ' ? 'Text A' : 'Case study') + '</p><p>' + esc(P.text) + '</p></div>' : '';
    return '<div class="card notes pq-old pp">' + modes + intro
      + '<div class="pp-bar">' + seg + topicSelect(t) + '</div>'
      + '<section class="ui-card pp-paper" aria-labelledby="pp-h"><div class="pp-head"><h3 id="pp-h"><span>' + esc(names[S.paper]) + '</span></h3><p class="pp-meta"><span>' + esc(((typeof NUM !== 'undefined' && NUM[t.id]) || '') + ' ' + t.title) + '</span> · <span>' + lvl + '</span> · <span>Total</span> <b>[' + P.max + ']</b></p></div>'
      + text + '<ol class="pp-parts">' + P.parts.map(partHTML).join('') + '</ol>' + totalHTML(P, rec)
      + '<div class="pp-acts"><button type="button" class="ui-btn ui-btn-ter" data-pp-reset>Start this paper again</button></div></section></div>';
  }

  // ---- Saving: last score, best score, attempts. Missed definitions go back into Due today. ----
  function saveMark() {
    const P = S.built; if (!P) return;
    const got = P.parts.reduce((a, pt, i) => a + scoreOf(pt, i), 0), all = load(), prev = isObj(all[S.key]) ? all[S.key] : {};
    all[S.key] = { s: got, b: Math.min(P.max, Math.max(got, count(prev.b))), m: P.max, d: ymd(new Date()), n: count(prev.n) + 1 };
    if (!save(all)) return;
    P.parts.forEach((pt, i) => { if (pt.kind === 'def' && scoreOf(pt, i) < 2 && window.STUDY && STUDY.recordTerm) STUDY.recordTerm(pt.term, false); });
    if (window.toast) toast('Saved: ' + got + ' / ' + P.max + '.');
  }

  const rerender = sel => { if (typeof show === 'function') show('quiz'); if (sel) { const el = document.querySelector(sel); if (el && el.focus) el.focus({ preventScroll: true }); } };
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const pp = t.closest('[data-pp-paper]');
    if (pp) { S.paper = pp.getAttribute('data-pp-paper') === 'p2' ? 'p2' : 'p1'; rerender('[data-pp-paper="' + S.paper + '"]'); return; }
    const op = t.closest('[data-pp-open]');
    if (op) { const i = +op.getAttribute('data-pp-open'); S.open[i] = !S.open[i]; rerender('[data-pp-open="' + i + '"]'); return; }
    if (t.closest('[data-pp-save]')) { saveMark(); rerender('[data-pp-save]'); return; }
    if (t.closest('[data-pp-reset]')) { S.key = ''; rerender('[data-pp-paper="' + S.paper + '"]'); return; }
    const go = t.closest('[data-pp-go]');
    if (go) preset(go.getAttribute('data-pp-id'), go.getAttribute('data-pp-go'));
  });
  document.addEventListener('change', e => {
    const el = e.target; if (!el.matches) return;
    if (el.matches('[data-pp-topic]')) { S.topic = el.value; rerender('[data-pp-topic]'); return; }
    if (el.matches('[data-pp-mark]')) { S.mark[+el.getAttribute('data-pp-mark')] = +el.value; const tot = document.querySelector('.pp-total'); if (tot && S.built) { tot.outerHTML = totalHTML(S.built, load()[S.key]); if (window.applyLang) applyLang(document.querySelector('.pp-total')); } return; }
    if (el.matches('[data-pp-ofr]')) { S.mark[+el.getAttribute('data-pp-ofr')] = el.checked ? 1 : 0; rerender('[data-pp-ofr="' + el.getAttribute('data-pp-ofr') + '"]'); }
  });
  document.addEventListener('input', e => {
    const el = e.target; if (!el.matches) return;
    if (el.matches('[data-pp-ans]')) S.ans[+el.getAttribute('data-pp-ans')] = el.value;
    else if (el.matches('.pp-calc .dr-in')) { const f = el.closest('[data-pp-calc]'); if (f) S.input[+f.getAttribute('data-pp-calc')] = el.value; }
  });
  document.addEventListener('submit', e => {
    const f = e.target; if (!f.matches || !f.matches('[data-pp-calc]')) return; e.preventDefault();
    const i = +f.getAttribute('data-pp-calc'), qn = S.calc[i], inp = f.querySelector('input'); if (!qn || !inp || !window.DRILL) return;
    S.input[i] = inp.value; S.res[i] = DRILL.check(qn, inp.value); S.open[i] = true;
    rerender('#pp-in-' + i);
  });

  // Topic pages: a link from the Practice stage straight to this topic as a full paper.
  function decorate(id) {
    const list = document.getElementById('rv-qlist'); if (!list || document.querySelector('.pp-go') || !has(STEMS, id)) return;
    list.insertAdjacentHTML('beforebegin', '<div class="ui-banner is-info pp-go"><p><span>Practise this topic as a full exam question, with a mark scheme.</span></p><div class="pp-go-b"><a class="ui-btn ui-btn-sec" href="#quiz" data-pp-go="p1" data-pp-id="' + esc(id) + '">Paper 1 style</a><a class="ui-btn ui-btn-sec" href="#quiz" data-pp-go="p2" data-pp-id="' + esc(id) + '">Paper 2 style</a></div></div>');
  }

  // Open Exam papers on one topic and paper (also used by the Ctrl+K search).
  function preset(id, paper) { S.topic = id; S.paper = paper === 'p2' ? 'p2' : 'p1'; try { qmode = 'papers'; } catch (err) { /* practice page not loaded */ } }
  window.PAPERS = { page, build, decorate, termsOf, preset, STEMS, BANDS, CALC };
})();
