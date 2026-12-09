// Slide studio extras: a Topic notes tab beside Slide notes, Compare (pin one slide next to another),
// Make flashcard (saved cards join Self-test > Due today), true full screen, and highlighted search
// matches in the slide text. The studio calls STUPLUS.init(el) once and STUPLUS.onShow(slide) per slide.
(function () {
  const K_CARDS = 'econ-cards-v1';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const say = m => { if (window.toast) toast(m); };
  const stu = () => { try { return typeof STU !== 'undefined' ? STU : null; } catch (e) { return null; } };
  const allTopics = () => { try { return typeof ALLT !== 'undefined' ? ALLT : []; } catch (e) { return []; } };
  const lang = el => { if (el && window.applyLang) applyLang(el); };
  let root = null, pinned = null, tab = 'slide', topicFor = '';

  // ---- Flashcards made from slides ----
  function loadCards() { try { const a = JSON.parse(localStorage.getItem(K_CARDS) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveCards(a) { try { localStorage.setItem(K_CARDS, JSON.stringify(a)); return true; } catch (e) { say('The flashcard could not be saved in this browser.'); return false; } }

  // ---- Topic notes tab ----
  function topicHTML(tid) {
    const t = allTopics().find(x => x.id === tid);
    if (!t) return '<p class="stp-none">This deck is not linked to one topic page, so there are no topic notes to show here.</p>';
    const num = (() => { try { return typeof NUM !== 'undefined' && NUM[t.id] ? NUM[t.id] + ' ' : ''; } catch (e) { return ''; } })();
    const b = window.TOPIC_BASIC && has(window.TOPIC_BASIC, t.id) ? window.TOPIC_BASIC[t.id] : null;
    let h = '<h4>' + esc(num + t.title) + '</h4><p><a href="#' + esc(t.id) + '">Open the topic page</a></p>';
    if (b && b.tldr) h += '<div class="stp-basic"><p><b>In plain English:</b> ' + esc(b.tldr) + '</p>' + (Array.isArray(b.pts) ? '<ul>' + b.pts.map(p => '<li><b>' + esc(p[0]) + ':</b> ' + esc(p[1]) + '</li>').join('') + '</ul>' : '') + '</div>';
    if (Array.isArray(t.notes)) h += t.notes.map(n => '<h5>' + n.h + '</h5>' + n.html).join('');
    else {
      if (t.what) h += '<h5>Summary</h5><p>' + t.what + '</p>';
      if (t.meaning) h += '<h5>Key idea</h5><p>' + t.meaning + '</p>';
      if (Array.isArray(t.tips)) h += '<h5>Examiner tips</h5><ul>' + t.tips.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    }
    return h;
  }
  function setTab(which) {
    tab = which;
    const aside = root.querySelector('.sst-notes'), panel = root.querySelector('#stp-topic');
    aside.classList.toggle('stp-topic-on', which === 'topic'); panel.hidden = which !== 'topic';
    root.querySelectorAll('[data-stp^="tab-"]').forEach(b => { const on = b.getAttribute('data-stp') === 'tab-' + which; b.setAttribute('aria-selected', on); b.classList.toggle('on', on); b.tabIndex = on ? 0 : -1; });
    if (which === 'topic') fillTopic();
  }
  function fillTopic() { const S = stu(); if (!S || topicFor === S.tid) return; topicFor = S.tid; const p = root.querySelector('#stp-topic'); p.innerHTML = topicHTML(S.tid); p.scrollTop = 0; lang(p); }

  // ---- Compare ----
  function cur() { const S = stu(); return S && S.list ? S.list[S.i] : null; }
  function drawPinned() {
    const fig = root.querySelector('.stp-cmp'); if (!fig || !pinned) return;
    fig.querySelector('img').src = slidePath(pinned.tid, pinned.pno, pinned.sb);
    fig.querySelector('img').alt = 'Pinned slide ' + pinned.pno + ': ' + pinned.title;
    const cap = fig.querySelector('.stp-cmp-t'); cap.textContent = 'Pinned: slide ' + pinned.pno + ', ' + pinned.title;
  }
  function setCompare(on) {
    const S = stu(), stage = root.querySelector('.sst-stage'), btn = root.querySelector('[data-stp="cmp"]'), s = cur();
    if (on && (!S || !s)) return;
    let fig = root.querySelector('.stp-cmp');
    if (on) {
      pinned = { sb: S.sb, tid: S.tid, pno: s[0], title: s[1] };
      if (!fig) { fig = document.createElement('figure'); fig.className = 'stp-cmp'; fig.innerHTML = '<div class="stp-cmp-f"><img alt="" decoding="async" draggable="false"></div><figcaption><span class="stp-cmp-t" data-nolang="1"></span><button type="button" data-stp="swap">Swap</button></figcaption>'; stage.insertBefore(fig, stage.firstChild); lang(fig); }
      drawPinned(); stage.classList.add('stp-split');
      say('Slide ' + s[0] + ' is pinned. Move to another slide to compare them.');
    } else { pinned = null; if (fig) fig.remove(); stage.classList.remove('stp-split'); }
    if (btn) { btn.setAttribute('aria-pressed', !!on); btn.classList.toggle('on', !!on); btn.textContent = on ? 'End compare' : 'Compare'; lang(btn); }
  }
  function swap() {
    const S = stu(), s = cur(); if (!S || !pinned || !s) return;
    const i = S.list.findIndex(x => x[0] === pinned.pno);
    if (i < 0) { say('The pinned slide is hidden by the current filter.'); return; }
    pinned = { sb: S.sb, tid: S.tid, pno: s[0], title: s[1] }; drawPinned(); stuGo(i);
  }

  // ---- Full screen ----
  const fsOn = () => document.fullscreenElement === root;
  function toggleFull() {
    try { if (fsOn()) document.exitFullscreen(); else root.requestFullscreen().catch(() => say('Full screen is not available here.')); } catch (e) { say('Full screen is not available here.'); }
  }
  function syncFull() { const b = root && root.querySelector('[data-stp="fs"]'); if (!b) return; b.setAttribute('aria-pressed', fsOn()); b.textContent = fsOn() ? 'Exit full screen' : 'Full screen'; lang(b); }

  // ---- Flashcard form ----
  function openCard() {
    const S = stu(), s = cur(); if (!S || !s) return;
    const f = root.querySelector('.stp-card'), note = (document.getElementById('sst-ta') || {}).value || '';
    f.hidden = false;
    f.querySelector('[name="front"]').value = s[1] || ('Slide ' + s[0]);
    f.querySelector('[name="back"]').value = note.trim() || '';
    f.querySelector('[name="back"]').focus();
  }
  function saveCard(e) {
    e.preventDefault();
    const S = stu(), s = cur(), f = root.querySelector('.stp-card'); if (!S || !s) return;
    const front = f.querySelector('[name="front"]').value.trim().slice(0, 200), back = f.querySelector('[name="back"]').value.trim().slice(0, 1000);
    if (!front || !back) { say('Write both a question and an answer.'); (front ? f.querySelector('[name="back"]') : f.querySelector('[name="front"]')).focus(); return; }
    const a = loadCards();
    a.push({ id: Date.now().toString(36), s: S.sb, tid: S.tid, pno: s[0], f: front, b: back, t: new Date().toISOString().slice(0, 10) });
    if (saveCards(a)) { f.hidden = true; say('Flashcard saved. It will come up in Self-test, Due today.'); }
  }

  // ---- Search highlight in the slide text ----
  function markText(text, q) {
    const words = String(q).toLowerCase().split(/\s+/).filter(w => w.length > 1).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const h = esc(text); if (!words.length) return h;
    const re = new RegExp('(' + words.join('|') + ')', 'gi');
    return h.replace(/(&[a-z#0-9]+;)|([^&]+)/gi, (m, ent, txt) => ent || txt.replace(re, '<mark>$1</mark>'));
  }

  function init(el) {
    root = el;
    const br = el.querySelector('.sst-br'), menu = el.querySelector('.sst-menu');
    if (menu) {
      menu.insertAdjacentHTML('afterbegin', '<button type="button" data-stp="cmp" aria-pressed="false">Compare</button>');
      if (document.fullscreenEnabled) menu.insertAdjacentHTML('beforeend', '<button type="button" data-stp="fs" aria-pressed="false">Full screen</button>');
    }
    const aside = el.querySelector('.sst-notes');
    aside.insertAdjacentHTML('afterbegin', '<div class="stp-tabs" role="tablist" aria-label="Notes"><button type="button" role="tab" data-stp="tab-slide" aria-selected="true" class="on">Slide notes</button><button type="button" role="tab" data-stp="tab-topic" aria-selected="false" tabindex="-1">Topic notes</button></div>');
    aside.insertAdjacentHTML('beforeend', '<div class="stp-topic" id="stp-topic" role="tabpanel" aria-label="Topic notes" hidden></div>');
    const tools = el.querySelector('.sst-tools');
    tools.insertAdjacentHTML('afterbegin', '<button type="button" class="sst-tb" data-stp="card" title="Make a flashcard from this slide">' + (typeof sico === 'function' ? sico('card') : '') + 'Flashcard</button>');
    tools.insertAdjacentHTML('afterend', '<form class="stp-card" hidden><label>Question<textarea name="front" rows="2" maxlength="200"></textarea></label><label>Answer<textarea name="back" rows="3" maxlength="1000" placeholder="Your answer, in your own words"></textarea></label><div><button type="submit">Save flashcard</button><button type="button" data-stp="card-x">Cancel</button></div></form>');
    const dl = el.querySelector('#sst-help dl');
    if (dl) dl.insertAdjacentHTML('beforeend', '<div><dt data-nolang="1">C</dt><dd>Compare: pin this slide next to another</dd></div>');
    lang(el);
    el.querySelector('.stp-card').addEventListener('submit', saveCard);
    el.addEventListener('click', e => {
      // "Open the topic page" for the topic already behind the studio changes no hash, so close the studio here.
      const tl = e.target.closest && e.target.closest('#stp-topic a[href^="#"]');
      if (tl && tl.getAttribute('href') === location.hash && typeof closeSlideStudio === 'function') { e.preventDefault(); closeSlideStudio(); return; }
      const b = e.target.closest && e.target.closest('[data-stp]'); if (!b) return;
      const a = b.getAttribute('data-stp');
      if (a === 'cmp') setCompare(!pinned); else if (a === 'swap') swap(); else if (a === 'fs') toggleFull();
      else if (a === 'tab-slide' || a === 'tab-topic') setTab(a.slice(4));
      else if (a === 'card') openCard(); else if (a === 'card-x') el.querySelector('.stp-card').hidden = true;
    });
    el.querySelector('.stp-tabs').addEventListener('keydown', e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); e.stopPropagation(); setTab(tab === 'slide' ? 'topic' : 'slide'); const on = el.querySelector('.stp-tabs [aria-selected="true"]'); if (on) on.focus(); });
    document.addEventListener('fullscreenchange', syncFull);
    // When the studio closes: leave full screen and end compare.
    new MutationObserver(() => { if (!el.hidden) return; if (fsOn()) { try { document.exitFullscreen(); } catch (e) { /* already out */ } } if (pinned) setCompare(false); topicFor = ''; }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  }

  function onShow(s) {
    if (!root) return;
    const S = stu();
    if (pinned && S && (pinned.tid !== S.tid || pinned.sb !== S.sb)) setCompare(false);
    const card = root.querySelector('.stp-card'); if (card) card.hidden = true;
    if (tab === 'topic') fillTopic();
    const stx = document.getElementById('sst-stx'), q = S && S.find;
    if (s && stx && q && !/^\d+$/.test(q) && s[2]) { stx.innerHTML = markText(s[2], q); const d = stx.closest('details'); if (d) d.open = true; }
  }

  const overlayOpen = () => typeof window.rvOverlayOpen === 'function' && window.rvOverlayOpen();
  document.addEventListener('keydown', e => {
    const S = stu(); if (!S || !S.open || !root || e.ctrlKey || e.metaKey || e.altKey) return;
    if (overlayOpen()) return;
    // Escape closes the flashcard form first; the studio stays open until the next Escape.
    const card = root.querySelector('.stp-card');
    if (e.key === 'Escape' && card && !card.hidden) {
      e.preventDefault(); e.stopImmediatePropagation(); card.hidden = true;
      const fb = root.querySelector('[data-stp="card"]'); if (fb) fb.focus({ preventScroll: true });
      return;
    }
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if ((e.key || '').toLowerCase() === 'c') { e.preventDefault(); setCompare(!pinned); }
  });

  window.STUPLUS = { init, onShow, cards: loadCards, setTab: which => { if (root && tab !== which) setTab(which); } };
})();
