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
  let root = null, pinned = null, topicOpen = false, topicFor = '';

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
  function fillTopic() { const S = stu(), p = root && root.querySelector('#stp-topic'); if (!S || !p || topicFor === S.tid) return; topicFor = S.tid; p.innerHTML = topicHTML(S.tid); p.scrollTop = 0; lang(p); }
  function setTopicOpen(on) {
    if (!root) return;
    topicOpen = !!on;
    const aside = root.querySelector('#sst-notes'), btn = root.querySelector('[data-stp="topic"]');
    if (aside) {
      if (topicOpen && !aside.firstElementChild) {
        const ico = typeof sico === 'function' ? sico('close') : 'Close';
        aside.innerHTML = '<div class="stp-thd"><b>Topic notes</b><button type="button" class="sst-ib sst-ico" data-stp="topic-x" aria-label="Close topic notes" title="Close">' + ico + '</button></div><div class="stp-topic" id="stp-topic" role="region" aria-label="Topic notes"></div>';
        lang(aside);
      }
      aside.hidden = !topicOpen;
    }
    root.classList.toggle('sst-nonotes', !topicOpen);
    if (btn) { btn.setAttribute('aria-pressed', topicOpen ? 'true' : 'false'); btn.textContent = topicOpen ? 'Hide topic notes' : 'Topic notes'; lang(btn); }
    if (topicOpen) fillTopic();
  }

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
    const menu = el.querySelector('.sst-menu');
    if (menu) {
      menu.insertAdjacentHTML('afterbegin', '<button type="button" data-stp="cmp" aria-pressed="false">Compare</button><button type="button" data-stp="topic" aria-pressed="false">Topic notes</button>');
      if (document.fullscreenEnabled) menu.insertAdjacentHTML('beforeend', '<button type="button" data-stp="fs" aria-pressed="false">Full screen</button>');
    }
    const dl = el.querySelector('#sst-help dl');
    if (dl) dl.insertAdjacentHTML('beforeend', '<div><dt data-nolang="1">C</dt><dd>Compare: pin this slide next to another</dd></div>');
    lang(el);
    el.addEventListener('click', e => {
      // "Open the topic page" for the topic already behind the studio changes no hash, so close the studio here.
      const tl = e.target.closest && e.target.closest('#stp-topic a[href^="#"]');
      if (tl && tl.getAttribute('href') === location.hash && typeof closeSlideStudio === 'function') { e.preventDefault(); closeSlideStudio(); return; }
      const b = e.target.closest && e.target.closest('[data-stp]'); if (!b) return;
      const a = b.getAttribute('data-stp');
      if (a === 'cmp') setCompare(!pinned); else if (a === 'swap') swap(); else if (a === 'fs') toggleFull();
      else if (a === 'topic') setTopicOpen(!topicOpen); else if (a === 'topic-x') setTopicOpen(false);
    });
    document.addEventListener('fullscreenchange', syncFull);
    // When the studio closes: leave full screen, close topic notes, and end compare.
    new MutationObserver(() => { if (!el.hidden) return; if (fsOn()) { try { document.exitFullscreen(); } catch (e) { /* already out */ } } if (topicOpen) setTopicOpen(false); if (pinned) setCompare(false); topicFor = ''; }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  }

  function onShow(s) {
    if (!root) return;
    const S = stu();
    if (pinned && S && (pinned.tid !== S.tid || pinned.sb !== S.sb)) setCompare(false);
    if (topicOpen) fillTopic();
  }

  const overlayOpen = () => typeof window.rvOverlayOpen === 'function' && window.rvOverlayOpen();
  document.addEventListener('keydown', e => {
    const S = stu(); if (!S || !S.open || !root || e.ctrlKey || e.metaKey || e.altKey) return;
    if (overlayOpen()) return;
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if ((e.key || '').toLowerCase() === 'c') { e.preventDefault(); setCompare(!pinned); }
  });

  window.STUPLUS = { init, onShow, cards: loadCards, setTab: which => { if (root && tab !== which) setTab(which); } };
})();
