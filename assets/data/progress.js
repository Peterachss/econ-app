// Progress tools: All / SL / HL level filter, a 3-step confidence tracker per topic, a ranked "Needs attention"
// list, and a Business understandings checklist (Class / Home / Got it). Everything is saved in this browser.
(function () {
  const K_LVL = 'econ-level-v1', K_CONF = 'econ-confidence-v1', K_BU = 'econ-bizund-v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { if (window.toast) toast('Progress could not be saved in this browser.'); return false; } };
  const has = (o, k) => o && Object.prototype.hasOwnProperty.call(o, k);

  // Level filter. "SL only" hides HL-only topics; "HL extension" shows only the HL-only topics.
  const level = () => { const v = load(K_LVL, 'all'); return v === 'sl' || v === 'hl' ? v : 'all'; };
  const isEssMode = () => { try { return typeof MODE !== 'undefined' && MODE === 'ess'; } catch (e) { return false; } };
  const levelOK = t => !t || isEssMode() || level() === 'all' || (level() === 'sl' ? !t.hl : !!t.hl);
  function levelHTML() {
    if (isEssMode()) return '';
    const l = level(), b = (v, txt) => '<button type="button" data-lvl="' + v + '" class="' + (l === v ? 'on' : '') + '" aria-pressed="' + (l === v) + '">' + txt + '</button>';
    return '<div class="lvl" role="group" aria-label="Which topics to show">' + b('all', 'All topics') + b('sl', 'SL only') + b('hl', 'HL extension') + '</div>';
  }

  // Confidence: 0 not started, 1 reviewing, 2 confident. Topics already ticked as studied count as confident.
  // Confident is the same as "studied", so the old studied list stays the source of truth; only "Reviewing" is stored here.
  // Only a plain object can hold per-topic marks; anything else (an old or hand-edited value) starts empty.
  const confAll = () => { const v = load(K_CONF, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; };
  function isStudied(id) { try { return typeof studied !== 'undefined' && !!studied[id]; } catch (e) { return false; } }
  function confOf(id) { if (isStudied(id)) return 2; const c = confAll(); return has(c, id) && +c[id] === 1 ? 1 : 0; }
  function setConf(id, v) {
    if (!id) return;
    const c = confAll(); delete c.null; if (v === 1) c[id] = 1; else delete c[id]; save(K_CONF, c);
    try { if (typeof setStudied === 'function') setStudied(id, v === 2); } catch (e) { /* studied list is optional */ }
    // The hero "At a glance" panel counts studied topics, so redraw it (exported by 10a-workbench.js) once the list changed.
    try { if (typeof window.rvRefreshGlance === 'function') window.rvRefreshGlance(); } catch (e) { /* panel is optional */ }
  }
  const CONF_LABEL = ['Not started', 'Reviewing', 'Confident'];
  function decorateConfidence(id) {
    const lab = document.querySelector('#main label.done'); if (!lab || lab.dataset.confDone) return;
    const cur = confOf(id);
    const html = '<span class="conf" role="group" aria-label="How confident are you with this topic?">' + CONF_LABEL.map((t, i) => '<button type="button" data-conf="' + i + '" data-conf-id="' + esc(id) + '" class="' + (cur === i ? 'on' : '') + '" aria-pressed="' + (cur === i) + '">' + t + '</button>').join('') + '</span>';
    lab.insertAdjacentHTML('afterend', html); lab.hidden = true; lab.dataset.confDone = '1';
  }

  // Needs attention: misses in the mistake notebook, flagged slides, "to review" recall and low confidence.
  function attentionList(topics) {
    const mis = load('econ-mistakes-v1', {}) || {}, flags = load('econ-slide-flags-v1', {}) || {};
    let quizState = {}; try { quizState = typeof quiz !== 'undefined' ? quiz : {}; } catch (e) { quizState = {}; }
    return topics.filter(levelOK).map(t => {
      const misses = Object.keys(mis).filter(k => k.endsWith(':recall:' + t.id)).length;
      const flagged = Object.keys(flags).filter(k => k.split(':')[1] === t.id).length;
      const conf = confOf(t.id), review = quizState[t.id] === 'review';
      const score = misses * 3 + flagged * 2 + (review ? 3 : 0) + (conf === 1 ? 2 : conf === 0 ? 1 : 0);
      const why = []; if (misses) why.push('in your mistakes'); if (review) why.push('marked to review'); if (flagged) why.push(flagged + ' flagged slide' + (flagged > 1 ? 's' : '')); if (conf === 1) why.push('still reviewing'); if (!why.length && conf === 0) why.push('not started');
      return { t, score, why: why.join(', ') };
    }).filter(x => x.score > 0 && confOf(x.t.id) !== 2 || x.score >= 3).sort((a, b) => b.score - a.score);
  }
  function attentionHTML(topics) {
    const list = attentionList(topics).slice(0, 6);
    if (!list.length) return '<li>Nothing needs attention. Try the <a href="#quiz">self-test</a>.</li>';
    return list.map(x => '<li><a href="#' + x.t.id + '">' + esc((typeof NUM !== 'undefined' && NUM[x.t.id]) || '') + ' ' + esc(x.t.title) + '</a><span>' + esc(x.why) + '</span></li>').join('');
  }

  // Business understandings, written from the IB Business Management guide (first assessment 2024). A study aid:
  // check against your teacher's list. HL-only topics are marked by the topic itself.
  const BIZUND = {
    b11: ['The nature of business: combining human, physical and financial resources to create goods or services', 'The main business functions: human resources, finance and accounts, marketing, operations', 'The four sectors: primary, secondary, tertiary and quaternary', 'The nature of entrepreneurship and intrapreneurship', 'Reasons for starting a business and the problems a new business may face'],
    b12: ['The distinction between the private and the public sector', 'Sole traders and partnerships: features, advantages and disadvantages', 'Privately held and publicly held companies, and limited liability', 'For-profit social enterprises: private and public sector companies, cooperatives', 'Non-profit social enterprises, including NGOs'],
    b13: ['Vision statement and mission statement', 'Common business objectives: growth, profit, protecting shareholder value, ethical objectives', 'Strategic and tactical objectives', 'Corporate social responsibility (CSR)', 'Why objectives change'],
    b14: ['Internal stakeholders and their interests', 'External stakeholders and their interests', 'Possible areas of mutual benefit and conflict between stakeholders', 'Stakeholder mapping'],
    b15: ['Internal and external economies and diseconomies of scale', 'The merits of small versus large organizations', 'Reasons for businesses to grow', 'Internal (organic) growth', 'External growth: mergers and acquisitions, takeovers, joint ventures, strategic alliances, franchising'],
    b16: ['The impact of MNCs on the host countries'],
    b21: ['The role of human resource management', 'Internal and external factors that influence human resource planning', 'Recruitment of human resources', 'Training: induction, on the job, off the job', 'Appraisal: formative, summative, 360-degree feedback, self-appraisal', 'Dismissal and redundancies', 'Changing work patterns, practices and preferences'],
    b22: ['Delegation, span of control, levels of hierarchy, chain of command, bureaucracy', 'Centralization and decentralization', 'Flat and tall structures, delayering', 'Organization charts: by function, product or region', 'Matrix structures', 'Changes in organizational structures: project-based and shamrock organizations (HL)'],
    b23: ['Key functions of management', 'Management versus leadership', 'Leadership styles: autocratic, paternalistic, democratic, laissez-faire, situational'],
    b24: ['Motivation theories: Taylor, Maslow, Herzberg (SL and HL)', 'Motivation theories: McClelland, Deci and Ryan, Equity theory (Adams), Expectancy theory (Vroom) (HL)', 'Labour turnover (HL)', 'Financial rewards: salary, wages, commission, profit-related pay, performance-related pay, employee share ownership, fringe payments', 'Non-financial rewards: job enrichment, job rotation, job enlargement, empowerment, purpose and meaningful work, teamwork', 'Types of training and appraisal, and methods of recruitment (HL)'],
    b25: ['The meaning and nature of organizational culture', 'Elements of organizational culture', 'Types of organizational culture', 'Cultural clashes', 'Individuals influencing organizational culture and culture influencing individuals'],
    b26: ['Formal and informal methods of communication', 'Barriers to communication'],
    b27: ['Sources of conflict in the workplace', 'Approaches to conflict in the workplace by employees: collective bargaining, work-to-rule, strike action', 'Approaches by employers: collective bargaining, threats of redundancies, changes of contract, closure, lockouts', 'Approaches to conflict resolution: conciliation and arbitration, employee participation and industrial democracy, no-strike agreements, single-union agreements'],
    b31: ['The role of finance for businesses: capital expenditure and revenue expenditure'],
    b32: ['Internal sources: personal funds, retained profit, sale of assets', 'External sources: share capital, loan capital, overdrafts, trade credit, crowdfunding, leasing, microfinance providers, business angels', 'Short-term and long-term finance', 'The appropriateness, advantages and disadvantages of sources of finance'],
    b33: ['Types of costs: fixed, variable, direct, indirect (overheads)', 'Total revenue and revenue streams'],
    b34: ['The purpose of accounts to different stakeholders', 'Final accounts: profit and loss account and balance sheet', 'Intangible assets', 'Depreciation: straight line and units of production methods (HL)'],
    b35: ['Profitability ratios: gross profit margin, profit margin, return on capital employed (ROCE)', 'Possible strategies to improve profitability ratios', 'Liquidity ratios: current ratio and acid-test (quick) ratio', 'Possible strategies to improve liquidity ratios'],
    b36: ['Efficiency ratios: stock turnover, debtor days, creditor days, gearing ratio', 'Possible strategies to improve these ratios', 'Insolvency versus bankruptcy'],
    b37: ['The difference between profit and cash flow', 'Working capital and the working capital cycle', 'Cash flow forecasts', 'The relationship between investment, profit and cash flow', 'Strategies for dealing with cash flow problems'],
    b38: ['Investment appraisal using payback period and average rate of return (ARR)', 'Net present value (NPV) (HL)'],
    b39: ['The importance of budgets for organizations', 'Cost and profit centres', 'Variances', 'Budgets and variances in decision-making'],
    b41: ['The role of marketing', 'Marketing of goods and services', 'Market orientation versus product orientation', 'Market size, market growth and market share', 'The importance of market share and market leadership'],
    b42: ['Elements of a marketing plan', 'The role of marketing planning', 'Segmentation, targeting and positioning', 'Target markets and market segments', 'Position maps', 'Unique selling point or proposition (USP)', 'How organizations can differentiate themselves and their products from competitors'],
    b43: ['Sales forecasting: time series analysis, moving averages, trends and variations', 'The benefits and limitations of sales forecasting'],
    b44: ['Why and how organizations carry out market research', 'Primary market research: surveys, interviews, focus groups, observations', 'Secondary market research: market analyses, academic journals, government publications, media articles', 'Ethical considerations of market research', 'Methods of sampling: quota, random, convenience', 'Qualitative and quantitative research'],
    b45: ['The seven Ps of the marketing mix', 'Product: the product life cycle, extension strategies, branding, packaging', 'Price: cost-plus, penetration, loss leader, predatory, premium, dynamic, competitive, contribution pricing', 'Promotion: above, below and through the line, social media marketing', 'Place: distribution channels and their appropriateness', 'People, processes and physical evidence in service industries', 'An appropriate marketing mix for a particular product or business'],
    b46: ['Methods of entry into international markets', 'The opportunities and threats posed by entry into international markets'],
    b51: ['The role of operations management', 'Operations management and sustainability'],
    b52: ['Job production, batch production, mass or flow production, mass customization'],
    b53: ['Methods of lean production: continuous improvement (kaizen), just-in-time (JIT)', 'Cradle to cradle design and manufacturing', 'Features of quality control and quality assurance', 'Methods of managing quality: quality circles, benchmarking, total quality management (TQM)', 'The importance of national and international quality standards'],
    b54: ['The reasons for a specific location of production', 'The ways of reorganizing production: outsourcing, offshoring, insourcing, reshoring'],
    b55: ['Total contribution versus contribution per unit', 'A break-even chart and the aspects of a break-even chart', 'Break-even analysis, profit or loss, margin of safety, target profit output, target profit, target price', 'The effects of changes in price or cost on the break-even quantity, profit and margin of safety', 'The benefits and limitations of break-even analysis'],
    b56: ['The local and global supply chain process', 'The difference between just-in-case (JIC) and just-in-time (JIT)', 'Stock control charts: lead time, buffer stock, reorder level, reorder quantity', 'Capacity utilization rate', 'Defect rate', 'Labour productivity, capital productivity, productivity rate and operating leverage', 'Cost to buy (CTB) and cost to make (CTM)'],
    b57: ['The difference between crisis management and contingency planning', 'Factors that affect effective crisis management: transparency, communication, speed, control', 'The impact of contingency planning on cost, time, risks and safety'],
    b58: ['The importance of research and development for a business', 'The importance of developing goods and services that address customers\' unmet needs', 'Intellectual property protection: copyrights, patents and trademarks', 'Innovation: incremental and disruptive'],
    b59: ['Data analytics, databases, cybersecurity and cybercrime', 'Critical infrastructure: artificial neural networks, data centres, cloud computing', 'Virtual reality, the Internet of Things, artificial intelligence, big data', 'Customer loyalty programmes and digital Taylorism', 'Ethical implications of data mining and employee and customer surveillance']
  };
  function bizChecklistHTML() {
    const st = load(K_BU, {}) || {}, topics = (typeof T !== 'undefined' ? T : []).filter(t => t.unit && t.unit[0] === 'B' && has(BIZUND, t.id)).filter(levelOK);
    let total = 0, got = 0;
    const secs = topics.map(t => {
      const rows = BIZUND[t.id].map((u, i) => { const k = t.id + ':' + i, s = has(st, k) && st[k] && typeof st[k] === 'object' ? st[k] : {}; total++; if (s.g) got++;
        return '<tr class="' + (s.g ? 'und-done' : '') + '"><td>' + esc(u) + '</td>' + ['c', 'h', 'g'].map(f => '<td class="und-c"><input type="checkbox" class="und-chk" data-bu="' + k + '" data-buf="' + f + '"' + (s[f] ? ' checked' : '') + ' aria-label="' + (f === 'c' ? 'Covered in class' : f === 'h' ? 'Revised at home' : 'Got it') + ': ' + esc(u) + '"></td>').join('') + '</tr>'; }).join('');
      return '<section><h3><a href="#' + t.id + '">' + esc((typeof NUM !== 'undefined' && NUM[t.id]) || '') + ' ' + esc(t.title) + '</a>' + (t.hl ? ' (HL)' : '') + '</h3><div class="tw"><table class="und-tbl"><tr><th>Understanding</th><th class="und-c">Class</th><th class="und-c">Home</th><th class="und-c">Got it</th></tr>' + rows + '</table></div></section>';
    }).join('');
    return '<div class="card notes">' + (typeof refCrumb !== 'undefined' ? refCrumb : '') + '<h1>Business understandings checklist</h1><p class="what">Tick each understanding when you cover it in class, revise it at home, and finally when you have got it. Written from the IB Business Management guide (2024) as a study aid, so check it against your teacher\'s list.</p>' + levelHTML() + '<p class="und-stat">' + got + ' of ' + total + ' understandings marked "Got it"</p>' + secs + '</div>';
  }

  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const lv = t.closest('[data-lvl]');
    if (lv) { save(K_LVL, lv.getAttribute('data-lvl')); if (typeof show === 'function' && typeof current !== 'undefined') show(current); return; }
    const cf = t.closest('button[data-conf]');
    if (cf) { const id = cf.getAttribute('data-conf-id'), v = +cf.getAttribute('data-conf'); setConf(id, v);
      cf.parentNode.querySelectorAll('[data-conf]').forEach(b => { const on = b === cf; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      if (window.toast) toast('Marked as ' + CONF_LABEL[v].toLowerCase() + '.'); return; }
  });
  document.addEventListener('change', e => {
    const c = e.target; if (!c.matches || !c.matches('[data-bu]')) return;
    const st = load(K_BU, {}) || {}, k = c.getAttribute('data-bu'), f = c.getAttribute('data-buf');
    if (!has(st, k) || !st[k] || typeof st[k] !== 'object') st[k] = {}; if (c.checked) st[k][f] = 1; else delete st[k][f]; if (!Object.keys(st[k]).length) delete st[k]; save(K_BU, st);
    if (f === 'g') { const row = c.closest('tr'); if (row) row.classList.toggle('und-done', c.checked); const total = document.querySelectorAll('[data-buf="g"]').length, got = document.querySelectorAll('[data-buf="g"]:checked').length, s = document.querySelector('.und-stat'); if (s) { s.textContent = got + ' of ' + total + ' understandings marked "Got it"'; if (window.applyLang) applyLang(s); } }
  });

  window.PROG = { level, levelOK, levelHTML, confOf, decorateConfidence, attentionHTML, bizChecklistHTML, BIZUND };
})();
