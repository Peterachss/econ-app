// Example banks: real-world Economics examples for every topic (Paper 1 style), the Business key-concept
// planner (change, creativity, ethics, sustainability) and the ESS case studies vault.
// Each example: [headline, where and when, what happened, how to use it in an answer].
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const K_PLAN = 'econ-concepts-v1';

  const ECON = {
    nine: [['Water rationing in Cape Town', 'South Africa, 2018', 'After three dry years the city limited households to 50 litres per person per day to avoid "Day Zero", when taps would run dry.', 'Scarcity and choice: a resource with no price signal had to be shared out by a rule instead.']],
    method: [['UK National Living Wage', 'United Kingdom, April 2024', 'The wage floor for workers aged 21 and over rose to 11.44 pounds an hour.', 'Positive statement: "the minimum wage rose to 11.44 pounds". Normative statement: "the minimum wage should be higher".']],
    thought: [['Volcker raises interest rates', 'United States, 1979 to 1982', 'The Federal Reserve under Paul Volcker pushed its policy rate to about 20% to bring inflation down from double digits, at the cost of a deep recession.', 'Monetarist thinking: control the money supply to control inflation.'], ['Recovery Act stimulus', 'United States, 2009', 'Congress passed a stimulus of about 787 billion dollars of spending and tax cuts during the Great Recession.', 'Keynesian thinking: government spending fills a gap in aggregate demand.']],
    fop: [['Land and natural resources in Vietnam', 'Vietnam', 'The Mekong Delta grows most of the country\'s rice and makes Vietnam one of the largest rice exporters in the world.', 'Land as a factor of production includes everything natural: soil, water, fish, minerals.']],
    demand: [['Covid-19 and air travel', 'Worldwide, 2020', 'Lockdowns and travel bans made demand for flights collapse while demand for home-office equipment and delivery services rose.', 'A change in tastes and conditions shifts the demand curve, not a movement along it.'], ['Fuel prices and electric cars', 'Europe, 2022', 'When petrol and diesel prices jumped after Russia invaded Ukraine, interest in electric cars and public transport rose.', 'Price of a substitute rises, so demand for the other good shifts right.']],
    supply: [['Chip shortage and cars', 'Worldwide, 2021', 'A shortage of semiconductors forced carmakers to cut production, so fewer new cars were available and used-car prices rose.', 'Higher input costs or missing inputs shift supply to the left.'], ['Cocoa harvest failure', 'Cote d\'Ivoire and Ghana, 2023 to 2024', 'Poor weather and plant disease cut harvests in the two countries that grow about 60% of the world\'s cocoa. Cocoa prices passed 10,000 dollars a tonne in 2024.', 'A supply shock: supply shifts left, price rises sharply because demand is inelastic.']],
    equilibrium: [['Egg prices and bird flu', 'United States, 2022 to 2023', 'Avian flu led to the loss of millions of laying hens; supply fell and egg prices rose to record highs before falling back as flocks recovered.', 'Show the new, higher equilibrium after supply shifts left, then the return as supply recovers.']],
    pricemech: [['Panic buying of toilet paper', 'Many countries, March 2020', 'Demand jumped suddenly, shelves emptied and shops limited how many packs each customer could buy.', 'Prices did not rise fast enough to ration, so shops rationed by rules instead. Signalling and rationing functions of price.'], ['Ride-hailing surge pricing', 'Cities worldwide', 'Apps such as Grab and Uber raise fares when demand is high, which brings more drivers onto the road.', 'Price signals producers to supply more and rations the rides that exist.']],
    ppc: [['War and lost capacity', 'Ukraine, from 2022', 'Factories, power stations and farmland were destroyed or occupied and millions of people left the country.', 'Loss of resources shifts the PPC inwards.'], ['Rapid growth in China', 'China, 1980 to 2010s', 'Heavy investment in capital and education raised output for decades.', 'More and better factors of production shift the PPC outwards.']],
    ped: [['Taxing cigarettes', 'Many countries', 'Studies usually estimate the price elasticity of demand for cigarettes at about -0.3 to -0.5, so a tax raises much revenue but cuts smoking only a little.', 'Inelastic demand (addictive, few substitutes): most of the tax falls on consumers.']],
    tr: [['Streaming price rises', 'United States, 2022 to 2024', 'Netflix raised prices several times and its revenue kept growing, as few subscribers left.', 'When demand is price inelastic, a price rise increases total revenue.']],
    yed: [['Travel as a luxury', 'Asia, 2010s', 'As incomes rose in China and Vietnam, spending on overseas holidays grew faster than incomes.', 'YED above 1: a luxury (income elastic) good.'], ['Instant noodles', 'Vietnam', 'Vietnam eats more instant noodles per person than almost any other country, and sales tend to hold up or rise when money is tight.', 'Possible inferior good: demand rises when incomes fall.']],
    pes: [['Housing supply', 'Many cities', 'New homes take years to plan and build, so a rise in demand pushes house prices up long before supply catches up.', 'Supply is inelastic in the short run and more elastic in the long run.'], ['Coffee trees', 'Brazil and Vietnam', 'Newly planted coffee trees take about three years to produce beans.', 'Time lags make agricultural supply inelastic.']],
    veblen: [['Luxury handbags', 'Worldwide', 'Brands such as Hermes keep supply scarce and prices high; the high price is part of what buyers want.', 'Veblen good: demand can rise as price rises.'], ['Bitcoin bubble', 'Worldwide, 2021', 'Bitcoin rose to about 69,000 dollars in November 2021 as buyers expected further rises, then lost more than half its value in 2022.', 'Speculative demand: expected future price drives demand today.']],
    surplus: [['Airline pricing', 'Worldwide', 'Airlines charge different prices for the same seat depending on when and how you book.', 'Price discrimination turns consumer surplus into producer surplus.']],
    ceiling: [['Berlin rent cap', 'Germany, 2020 to 2021', 'Berlin froze rents for five years in 2020; the number of flats offered for rent fell sharply, and the court struck the law down in 2021.', 'A maximum price below equilibrium creates a shortage and a black market.'], ['Food price controls', 'Venezuela, 2010s', 'Strict price caps on basic foods led to empty shelves and long queues.', 'Shortage, rationing by queue, black markets.']],
    floor: [['Regional minimum wages', 'Vietnam, July 2024', 'Vietnam raised its four regional minimum wages by 6% from 1 July 2024.', 'A minimum wage above equilibrium can create a surplus of labour (unemployment) if set too high.'], ['Butter mountains', 'European Community, 1980s', 'Guaranteed minimum prices for farmers led to huge stores of unsold butter, milk powder and wine.', 'A price floor creates a surplus that the government must buy and store.']],
    tax: [['Sugar tax on soft drinks', 'United Kingdom, from April 2018', 'The Soft Drinks Industry Levy taxed drinks by sugar content; many firms cut the sugar in their recipes before it started.', 'An indirect tax on a demerit good; also shows firms changing the product to avoid the tax.']],
    advalorem: [['VAT cut', 'Vietnam, from 2022', 'Vietnam cut value added tax on many goods from 10% to 8% to support spending after the pandemic.', 'Ad valorem tax: a percentage of price, so the supply curve pivots rather than shifting in parallel.']],
    subsidy: [['Electric car subsidies', 'China, 2009 to 2022', 'Purchase subsidies helped make China the world\'s largest market for electric cars; the national subsidy ended at the end of 2022.', 'A subsidy shifts supply right, lowers price and raises quantity; consider the cost to the government.'], ['Clean vehicle tax credit', 'United States, 2022 to 2025', 'The Inflation Reduction Act offered a tax credit of up to 7,500 dollars on qualifying new electric cars; it ended for cars bought after 30 September 2025.', 'Subsidy for a good with positive externalities.']],
    negext: [['EU carbon market', 'European Union, from 2005', 'The Emissions Trading System caps emissions from power and industry and lets firms trade permits.', 'Tradable permits put a price on a negative production externality.'], ['Air pollution in Hanoi', 'Vietnam', 'Traffic, coal power and construction give Hanoi some of the worst air quality in the region on many winter days.', 'Third parties bear health costs that producers do not pay: MSC above MPC.']],
    posext: [['Free childhood vaccination', 'Most countries', 'Governments provide measles and other vaccines free because each vaccinated child also protects others.', 'Positive consumption externality: MSB above MPB, so the free market under-consumes.']],
    goods: [['Collapse of the Grand Banks cod fishery', 'Canada, 1992', 'Decades of overfishing led Canada to ban cod fishing, putting about 30,000 people out of work.', 'Common access resource: rivalrous but non-excludable, so it is over-used (tragedy of the commons).'], ['Street lighting', 'Everywhere', 'Paid for by local government through taxes.', 'Public good: non-rival and non-excludable, so there is a free-rider problem.']],
    asym: [['Used cars', 'Theory, 1970', 'George Akerlof\'s "market for lemons" showed how sellers know more than buyers about a car\'s quality.', 'Asymmetric information; solutions include warranties and inspections.'], ['Subprime mortgages', 'United States, 2007 to 2008', 'Investors bought securities backed by risky home loans without knowing how risky they were.', 'Asymmetric information helped cause the financial crisis.']],
    equity: [['A very unequal country', 'South Africa', 'South Africa has one of the highest Gini coefficients in the world, about 0.63.', 'Markets alone can leave large inequality; governments use progressive taxes and transfers.']],
    costs: [['Last-minute flight discounts', 'Worldwide', 'Once a flight is scheduled, an extra passenger adds very little cost.', 'High fixed costs and low marginal costs explain cheap last-minute fares.']],
    lrac: [['Container mega-ships', 'Worldwide, 2010s', 'Ships now carry more than 20,000 containers, cutting the cost of moving each one.', 'Technical economies of scale lower long-run average cost.']],
    prod: [['Workers on a fixed field', 'General', 'Adding the first few workers to a farm raises output a lot; adding more on the same land adds less and less.', 'Law of diminishing marginal returns in the short run.']],
    revenue: [['Rice farmers as price takers', 'Vietnam', 'A single farmer cannot change the market price of rice by selling more or less.', 'Price taker: AR = MR = price, a horizontal demand curve.']],
    perfcomp: [['Wheat markets', 'Worldwide', 'Many farmers sell an almost identical product at the world price.', 'Close to perfect competition: many sellers, homogeneous product, price takers.']],
    imperfect: [['Mobile networks', 'Vietnam', 'Viettel, VNPT (VinaPhone) and MobiFone serve most mobile users.', 'An oligopoly: a few large firms and high barriers to entry.']],
    moncomp: [['Coffee shops', 'Ho Chi Minh City', 'Thousands of cafes compete, each a little different in location, style and menu.', 'Monopolistic competition: many firms, differentiated products, low barriers.']],
    monopoly: [['Google search ruling', 'United States, August 2024', 'A federal judge ruled that Google illegally kept its monopoly in online search, partly by paying to be the default search engine.', 'Monopoly power and anti-competitive behaviour; role of competition law.'], ['Water supply', 'Most cities', 'One company or utility supplies piped water to an area.', 'Natural monopoly: one firm has the lowest average cost.']],
    oligopoly: [['OPEC+ output cuts', 'Worldwide, 2020s', 'Oil producers agree production targets to influence the world oil price.', 'Interdependence in oligopoly and formal collusion.']],
    gametheory: [['Truck cartel fine', 'European Union, 2016', 'The European Commission fined major truck makers about 2.9 billion euros for colluding on prices for 14 years.', 'Collusion pays for the group, but the cartel broke when one firm reported it.']],
    'adas-k': [['The Great Depression', 'United States, 1929 to 1933', 'Output collapsed and unemployment reached about 25% in 1933.', 'Keynesian view: an economy can stay far below full employment, so government spending is needed.']],
    'adas-n': [['Inflation after energy shocks', 'United Kingdom and United States, 2022', 'UK inflation peaked at 11.1% in October 2022 and US inflation at 9.1% in June 2022 as energy and food prices jumped.', 'Cost-push inflation: SRAS shifts left; the debate on how far the economy returns to LRAS.']],
    multiplier: [['CARES Act', 'United States, 2020', 'About 2.2 trillion dollars of support during the pandemic, including direct payments to households.', 'An injection raises GDP by more than the first spending through the multiplier; size depends on MPC and leakages.']],
    cycle: [['Covid-19 recession', 'United Kingdom, 2020', 'GDP fell by about a fifth in the second quarter of 2020, the largest fall on record, then recovered quickly.', 'Recession and recovery phases of the business cycle.']],
    phillips: [['Stagflation', 'Many economies, 1970s', 'Oil price shocks brought high inflation and high unemployment at the same time.', 'Evidence against a stable short-run trade-off; supports the vertical long-run Phillips curve.']],
    lorenz: [['Low inequality in the Nordic countries', 'Denmark, Norway, Sweden, Finland', 'Gini coefficients of about 0.25 to 0.28 after taxes and transfers.', 'A Lorenz curve close to the line of equality.'], ['Inequality in Vietnam', 'Vietnam', 'The Gini coefficient is around 0.36.', 'Compare with other countries; link to progressive taxation and public services.']],
    fiscal: [['Pandemic stimulus', 'United States, 2020', 'The CARES Act of about 2.2 trillion dollars sent cash payments to households and loans to small firms.', 'Expansionary fiscal policy and the multiplier; the budget deficit rose sharply.'], ['VAT cut', 'Vietnam, from 2022', 'The standard VAT rate was cut from 10% to 8% on many goods and services to support spending after COVID-19.', 'Lower indirect tax cuts prices, so the same income buys more (higher real income); consumption rises, shifting AD right.'], ['Austerity', 'United Kingdom, from 2010', 'Spending cuts and a VAT rise to 20% aimed to reduce a large budget deficit after the financial crisis.', 'Contractionary fiscal policy; debate over slower growth.']],
    monetary: [['Fastest rate rises in decades', 'United States, 2022 to 2023', 'The Federal Reserve raised its policy rate from near zero to 5.25 to 5.5% to bring inflation down from about 9%.', 'Contractionary monetary policy: higher borrowing costs shift AD left.'], ['Quantitative easing', 'United Kingdom, from 2009', 'With rates near zero, the Bank of England bought government bonds with new money, reaching 375 billion pounds by 2012.', 'QE as a tool when the policy rate is at its lower bound.']],
    supplyside: [['Doi Moi reforms', 'Vietnam, from 1986', 'Market reforms let private firms and foreign investment grow and opened the economy to trade.', 'Market-based supply-side policy: LRAS shifts right and growth speeds up.'], ['Privatisation', 'United Kingdom, 1980s', 'State firms such as British Telecom (1984) and British Gas (1986) were sold to private owners.', 'Market-based policy aimed at efficiency; evaluate effects on prices and jobs.']],
    tariff: [['Steel tariffs', 'United States, 2018', 'A 25% tariff on imported steel and 10% on aluminium protected US producers but raised costs for firms that use steel.', 'Tariff diagram: domestic output rises, imports fall, consumers lose, government gains revenue.'], ['Tariffs on Chinese goods', 'United States, from 2018', 'Tariffs on hundreds of billions of dollars of Chinese imports led China to retaliate.', 'Trade war and retaliation.']],
    quota: [['US sugar quotas', 'United States', 'Import quotas keep US sugar prices well above world prices.', 'Quota diagram: higher domestic price, quota rent goes to import licence holders.']],
    fx: [['A weak yen', 'Japan, 2024', 'The yen fell past 160 per US dollar in 2024, partly because Japanese interest rates stayed far below US rates.', 'Interest rate differences shift demand for a currency.']],
    jcurve: [['Pound after the Brexit vote', 'United Kingdom, 2016', 'Sterling fell sharply against the dollar after the referendum, but the trade balance did not improve straight away.', 'J-curve: in the short run demand for imports and exports is inelastic.']]
  };

  const CONCEPTS = {
    Change: { d: 'How a business responds to, or causes, change inside and outside the organization.', q: ['What changed (internal or external), and why?', 'Which stakeholders gained and which lost?', 'How did the business manage resistance to the change?', 'Was the change successful, and how would you measure it?'] },
    Creativity: { d: 'Generating new ideas and new ways of doing things; innovation is creativity put into practice.', q: ['What was new: the product, the process, the positioning or the business model?', 'Where did the idea come from (R&D, staff, customers)?', 'What did it cost, and what risk did it carry?', 'Did it give a lasting competitive advantage?'] },
    Ethics: { d: 'The moral principles that guide decisions, beyond what the law requires.', q: ['Which decision raises an ethical question?', 'Who is affected, and are their interests in conflict?', 'What does the business gain or lose by acting ethically?', 'Is this genuine CSR or mainly public relations?'] },
    Sustainability: { d: 'Meeting present needs without harming the ability of future generations to meet theirs: people, planet and profit.', q: ['What is the impact on people, on the planet and on profit?', 'Is the business sustainable in the long run, financially and environmentally?', 'What trade-offs are there between short-term profit and long-term sustainability?', 'How do stakeholders judge it?'] }
  };

  const ESS = [
    { t: 'e11', h: 'Chipko movement', w: 'Uttarakhand, India, 1970s', f: 'Villagers, many of them women, hugged trees to stop commercial logging of forests they depended on.', u: 'Ecocentric and community values; how environmental value systems shape action.' },
    { t: 'e11', h: 'Three Gorges Dam', w: 'Yangtze River, China, built 1994 to 2012', f: 'The largest hydroelectric power station in the world; well over a million people were moved to make way for the reservoir.', u: 'Technocentric view; weigh renewable energy against people moved and ecosystems flooded.' },
    { t: 'e12', h: 'The Aral Sea', w: 'Kazakhstan and Uzbekistan, from the 1960s', f: 'Soviet irrigation schemes diverted the Amu Darya and Syr Darya rivers for cotton; the sea shrank to a small fraction of its size and its fishing industry collapsed.', u: 'A system pushed past a tipping point; changing inputs and outputs of a storage.' },
    { t: 'e12', h: 'Coral bleaching on the Great Barrier Reef', w: 'Australia, 2016 to 2024', f: 'Repeated marine heatwaves caused mass bleaching events in 2016, 2017, 2020, 2022 and 2024.', u: 'Positive feedback and loss of resilience; possible tipping point.' },
    { t: 'e13', h: 'Doughnut economics in Amsterdam', w: 'Netherlands, from 2020', f: 'The city adopted Kate Raworth\'s doughnut model to guide its recovery plans.', u: 'Strong sustainability; a model that sets a social foundation and an ecological ceiling.' },
    { t: 'e13', h: 'Earth Overshoot Day', w: 'Worldwide, yearly', f: 'The date when humanity has used the resources Earth can renew in a year; in 2024 it fell on 1 August.', u: 'Ecological footprint is larger than biocapacity: overshoot.' },
    { t: 'e21', h: 'Wolves return to Yellowstone', w: 'United States, from 1995', f: 'Grey wolves were reintroduced after 70 years; elk numbers and grazing behaviour changed, and willow and aspen recovered in some areas.', u: 'Keystone predator and trophic cascade.' },
    { t: 'e21', h: 'Cane toads', w: 'Australia, from 1935', f: 'Introduced to control beetles in sugar cane, the toads spread across northern Australia and poison native predators that eat them.', u: 'Invasive species with no natural predators; impact on native populations.' },
    { t: 'e22', h: 'DDT and birds of prey', w: 'United States and Europe, 1950s to 1970s', f: 'DDT built up along food chains and thinned the eggshells of eagles, ospreys and falcons; numbers fell sharply until DDT was banned in the US in 1972.', u: 'Bioaccumulation and biomagnification; top predators are most at risk.' },
    { t: 'e22', h: 'Minamata disease', w: 'Japan, 1950s', f: 'Mercury waste from a chemical factory built up in fish and shellfish and poisoned people who ate them.', u: 'Biomagnification of a persistent pollutant through a marine food chain.' },
    { t: 'e23', h: 'The Keeling curve', w: 'Mauna Loa, Hawaii, from 1958', f: 'Continuous measurements show carbon dioxide rising from about 315 ppm in 1958 to over 420 ppm in the 2020s, with a yearly up-and-down pattern.', u: 'Human carbon flows (combustion) exceed sinks; the seasonal wiggle shows photosynthesis in the northern hemisphere.' },
    { t: 'e23', h: 'Peatland fires', w: 'Indonesia, 2015', f: 'Fires in drained peat swamps released huge amounts of stored carbon and covered the region in haze.', u: 'A long-term carbon store becoming a carbon source.' },
    { t: 'e24', h: 'Arctic sea ice decline', w: 'Arctic Ocean, since 1979', f: 'Satellite records show the September minimum extent shrinking by about 13% per decade.', u: 'Positive feedback: less ice, lower albedo, more warming.' },
    { t: 'e24', h: 'Treelines moving upslope', w: 'Mountain ranges worldwide', f: 'As climates warm, trees and other species are recorded at higher altitudes and further towards the poles.', u: 'Biomes shift poleward and upslope with climate change.' },
    { t: 'e25', h: 'Surtsey', w: 'Iceland, from 1963', f: 'A volcanic island that rose from the sea in 1963 and has been protected for science; mosses, lichens, plants and seabirds arrived in stages.', u: 'Primary succession on bare rock, with pioneer species.' },
    { t: 'e25', h: 'Broadbalk Wilderness', w: 'Rothamsted, England, from 1882', f: 'Part of a wheat field left unharvested in 1882 turned into woodland without any planting.', u: 'Secondary succession on soil that already exists.' },
    { t: 'e25', h: 'Mount St Helens', w: 'United States, 1980', f: 'An eruption flattened forest over hundreds of square kilometres; scientists have tracked how life returned.', u: 'Succession after disturbance; surviving organisms speed recovery.' }
  ];

  const exHTML = list => '<div class="ex-list">' + list.map(e => '<div class="ex-item"><p class="ex-h"><b>' + esc(e[0]) + '</b><span>' + esc(e[1]) + '</span></p><p>' + esc(e[2]) + '</p><p class="ex-use"><b>Use it for:</b> ' + esc(e[3]) + '</p></div>').join('') + '</div>';
  const caseHTML = c => '<div class="ex-item"><p class="ex-h"><b>' + esc(c.h) + '</b><span>' + esc(c.w) + '</span></p><p>' + esc(c.f) + '</p><p class="ex-use"><b>Use it for:</b> ' + esc(c.u) + '</p></div>';
  const num = id => { try { return typeof NUM !== 'undefined' && NUM[id] ? NUM[id] + ' ' : ''; } catch (e) { return ''; } };
  const topics = () => { try { return typeof T !== 'undefined' ? T : []; } catch (e) { return []; } };
  const crumb = () => { try { return typeof refCrumb !== 'undefined' ? refCrumb : ''; } catch (e) { return ''; } };
  const note = '<p class="what">Figures are rounded and dated. Check the latest number before you quote it in an exam, and always say where and when.</p>';

  function econPage() {
    const ts = topics().filter(t => has(ECON, t.id));
    return '<div class="card notes">' + crumb() + '<p class="what">At least one real example for every topic, ready for Paper 1 answers. Each says where and when, what happened, and how to use it.</p>' + note
      + ts.map(t => '<section><h3><a href="#' + esc(t.id) + '">' + esc(num(t.id) + t.title) + '</a></h3>' + exHTML(ECON[t.id]) + '</section>').join('') + '</div>';
  }
  function essPage() {
    const ts = topics().filter(t => ESS.some(c => c.t === t.id));
    return '<div class="card notes">' + crumb() + '<p class="what">Named, located case studies for each topic. Examiners reward a specific place, date and fact more than a general example.</p>' + note
      + ts.map(t => '<section><h3><a href="#' + esc(t.id) + '">' + esc(num(t.id) + t.title) + '</a></h3><div class="ex-list">' + ESS.filter(c => c.t === t.id).map(caseHTML).join('') + '</div></section>').join('') + '</div>';
  }
  const startedCount = p => Object.keys(p).filter(k => p[k] && Object.values(p[k]).some(x => String(x).trim())).length;
  const startedText = n => n + ' plan' + (n === 1 ? '' : 's') + ' started';
  function loadPlans() { try { const v = JSON.parse(localStorage.getItem(K_PLAN) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  let planTopic = '', planConcept = 'Change';
  function bizPage() {
    const ts = topics(); if (!planTopic || !ts.some(t => t.id === planTopic)) planTopic = ts[0] ? ts[0].id : '';
    const c = CONCEPTS[planConcept], key = planTopic + ':' + planConcept, p = loadPlans(), v = has(p, key) && p[key] && typeof p[key] === 'object' ? p[key] : {};
    const opts = ts.map(t => '<option value="' + esc(t.id) + '"' + (t.id === planTopic ? ' selected' : '') + '>' + esc(num(t.id) + t.title) + '</option>').join('');
    const tabs = Object.keys(CONCEPTS).map(k => '<button type="button" data-cpt="' + k + '" class="' + (k === planConcept ? 'on' : '') + '" aria-pressed="' + (k === planConcept) + '">' + k + '</button>').join('');
    const field = (f, label, ph) => '<label class="cp-f">' + label + '<textarea data-cpf="' + f + '" rows="3" placeholder="' + esc(ph) + '">' + esc(v[f] || '') + '</textarea></label>';
    const done = startedCount(p);
    return '<div class="card notes">' + crumb() + '<p class="what">IB Business Management is built around four key concepts: change, creativity, ethics and sustainability. Your business research project (the internal assessment) looks at a real organization through one of them, and strong essay answers use them too. Plan one topic through one concept here; it saves in this browser.</p>'
      + '<p class="cp-row"><label>Topic <select id="cp-topic">' + opts + '</select></label></p><div class="lvl" role="group" aria-label="Key concept">' + tabs + '</div>'
      + '<section><h3>' + esc(planConcept) + '</h3><p>' + esc(c.d) + '</p><ul>' + c.q.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>'
      + '<section class="cp-form"><h3>Your plan</h3>' + field('org', 'Real organization', 'For example: VinFast, Grab, a local cafe') + field('ev', 'Evidence and data', 'Facts, figures and sources you will use') + field('an', 'Business tools and analysis', 'For example: SWOT, break-even, Ansoff, stakeholder mapping') + field('ev2', 'Judgement', 'Your conclusion, and what it depends on') + '<p class="cp-stat" aria-live="polite">' + startedText(done) + '</p></section></div>';
  }

  function decorate(id) {
    const main = document.getElementById('main'); if (!main) return;
    const art = main.querySelector('article.art'); if (!art || art.querySelector('.ex-sec')) return;
    let html = '';
    if (has(ECON, id)) html = '<section class="ex-sec"><h3>Real-world examples</h3>' + exHTML(ECON[id]) + '<p class="ex-more"><a href="#econexamples">All examples</a></p></section>';
    const cs = ESS.filter(c => c.t === id);
    if (cs.length) html = '<section class="ex-sec"><h3>Case studies</h3><div class="ex-list">' + cs.map(caseHTML).join('') + '</div><p class="ex-more"><a href="#esscases">Case studies vault</a></p></section>';
    if (/^b\d\d$/.test(id)) html = '<section class="ex-sec"><h3>Key concept lens</h3><p>Look at this topic through change, creativity, ethics or sustainability. <a href="#bizconcepts" data-cpgo="' + esc(id) + '">Plan it in the concept planner</a>.</p></section>';
    if (!html) return;
    const anchor = art.querySelector('section.practice') || art.querySelector('.resources') || art.querySelector('.pager');
    if (anchor) anchor.insertAdjacentHTML('beforebegin', html); else art.insertAdjacentHTML('beforeend', html);
  }

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const go = t.closest('[data-cpgo]'); if (go) { planTopic = go.getAttribute('data-cpgo'); return; }
    const b = t.closest('[data-cpt]'); if (b && has(CONCEPTS, b.getAttribute('data-cpt'))) { planConcept = b.getAttribute('data-cpt'); if (typeof show === 'function') show('bizconcepts'); }
  });
  document.addEventListener('change', e => { if (e.target && e.target.id === 'cp-topic') { planTopic = e.target.value; if (typeof show === 'function') show('bizconcepts'); } });
  document.addEventListener('input', e => {
    const f = e.target && e.target.getAttribute && e.target.getAttribute('data-cpf'); if (!f) return;
    const p = loadPlans(), key = planTopic + ':' + planConcept; if (!has(p, key) || !p[key] || typeof p[key] !== 'object') p[key] = {};
    if (e.target.value.trim()) p[key][f] = e.target.value; else delete p[key][f];
    if (!Object.keys(p[key]).length) delete p[key];
    try { localStorage.setItem(K_PLAN, JSON.stringify(p)); } catch (x) { if (window.toast) toast('Your plan could not be saved in this browser.'); }
    // The count under the form changes as a plan is started or emptied; the form itself is not redrawn while typing.
    const st = document.querySelector('.cp-stat'), txt = startedText(startedCount(p)); if (st && st.textContent !== txt) st.textContent = txt;
  });

  window.EXAMPLES = { econPage, essPage, bizPage, decorate, ECON, ESS, CONCEPTS };
})();
