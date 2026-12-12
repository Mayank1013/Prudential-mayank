/* theme.js: three small things for the redesign.
   1. Two-tone headlines (dark first clause, grey remainder).
   2. (the cover's reasoning chain lives at the bottom of this file).
   3. Node-and-connector wiring for the "How I think" view. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. two-tone headlines ---------- */
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function tone(h) {
    var t = (h.textContent || '').replace(/\s+/g, ' ').trim();
    if (!t || h.getAttribute('data-tone') === t) return;
    var cut = -1, re = /[,:;.—–]\s|\s[—–-]\s/g, m;
    while ((m = re.exec(t))) { var end = m.index + (m[0].charAt(0) === ' ' ? 0 : 1); if (end >= 12 && end <= t.length - 8) { cut = end; break; } }
    if (cut < 0 && t.length > 34) { var mid = Math.round(t.length * 0.5), sp = t.lastIndexOf(' ', mid); if (sp > 10) cut = sp; }
    h.setAttribute('data-tone', t);
    h.innerHTML = cut < 0 ? esc(t) : '<span class="h1a">' + esc(t.slice(0, cut)) + '</span> <span class="h1b">' + esc(t.slice(cut).trim()) + '</span>';
  }
  var guard = false;
  function toneAll() { if (guard) return; guard = true; $$('.hd2 h1, .hero h1').forEach(tone); guard = false; }
  toneAll();
  if (window.MutationObserver) {
    var mo = new MutationObserver(function () { toneAll(); });
    $$('.hd2 h1, .hero h1').forEach(function (h) { mo.observe(h, { childList: true, characterData: true, subtree: true }); });
    var st = $('#track'); if (st) mo.observe(st, { childList: true, subtree: true });
  }

  /* ---------- question rail: the brief's asks, always visible, each with its one-line answer and its own exhibit ---------- */
  var GEN = "What to do, and what not to do.";
  var RAIL = {
    1: { h: 'On this page',
      a: ['Four decisions, each with an owner.', 'Friction follows evidence first, exposure second.', 'Every threshold trades fraud missed for genuine buyers stepped up.', 'Six tenets, starting with friction is a price.', 'How the same system feels to each customer.', 'Three rules: AI proposes, a named human disposes.'],
      ex: [['orig'], ['orig'], ['orig'], ['orig'], ['orig'], ['orig']],
      cap: { orig: 'Each row is one of the three tasks. Open any to see the work behind it.' } },
    2: { h: 'What the brief asks',
      a: ['Telecom and device, bureau and alt-data, ABHA opt-in. One job each.', 'Four lanes set by evidence. Green skips tests; Red gets targeted ones.', 'Consent, thin files in Tier-2/3 and slow partners, each with a fallback.', 'North star: clean issuance rate, with two guardrails.', GEN, 'Where AI sits in the product, and where a person still decides.'],
      ex: [['ill', 0], ['orig'], ['ill', 2], ['none'], ['none'], ['ai']],
      cap: { 0: 'Each partner returns one signal and has one job in the router.', orig: 'Pick an applicant. Three partner signals set the lane. The 2-second budget is my assumption.', 2: 'Each risk has a tripwire and a fallback, so checkout never stalls.', ai: 'The numbers tie to the four AI rows in My answer.' } },
    3: { h: 'What the brief asks',
      a: ['Split the 9 points by lane before touching the engine.', 'Relax one segment, hold the rest, keep a 5% holdout.', 'Join early claims back to the lane each applicant got.', GEN, 'Where AI helps the diagnosis, and who stays in charge.'],
      ex: [['orig'], ['ill', 1], ['ill', 2], ['none'], ['ai']],
      cap: { orig: 'Move the three assumptions to see how much of the drop could be genuine customers lost.', 1: 'Relax one cell, hold the rest in Red, and keep a 5% holdout to compare against.', 2: 'Each policy keeps the lane it got. Early claims join back to it and move the thresholds.', ai: 'The numbers tie to the AI rows in My answer.' } },
    4: { h: 'What the brief asks',
      a: ['Build A and C. Bench B and D, each with a trigger.', 'Four weighted criteria you can re-weight yourself.', 'The note I would send, with the trigger that brings B back.', GEN, 'How much each option helps AI.'],
      ex: [['ill', 0], ['orig'], ['ill', 1], ['none'], ['ai']],
      cap: { 0: 'A is the foundation and C is built on it. B and D wait for a named trigger.', orig: 'Re-weight the criteria and watch the ranking move. B hangs on one number, consent completion.', 2: 'Three figures from the brief sit behind the note.', ai: 'Each option plotted by value to AI against how ready its data is.' } },
    5: { h: 'On this page',
      a: ['Stop the bleed in 48 hours, learn in two weeks, prove in 90 days.', 'Eight things we will not do.', 'Weekly, monthly and quarterly reviews keep it honest.'],
      ex: [['orig'], ['orig'], ['orig']],
      cap: { orig: 'Four phases, in the order a team would run them.' } }
  };
  function cap1(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  Object.keys(RAIL).forEach(function (k) {
    var R = RAIL[k], ch = document.getElementById('ch' + k); if (!ch) return;
    var cols = ch.querySelector('.cols'), tabs = ch.querySelector('.tk .tabs'), orig = ch.querySelector('.cols > .ex:not(.exai)'), exai = ch.querySelector('.cols > .exai'); if (!cols || !tabs || !orig) return;
    var btns = [].slice.call(tabs.querySelectorAll('button')), panels = [].slice.call(ch.querySelectorAll('.panel')), extra = false;
    var tbc = ch.querySelector('.cols > .tb'), tkq = ch.querySelector('.tk .tkq'), tkr0 = ch.querySelector('.tk .tkr'), tbn = tbc && tbc.querySelector('.tbn'); if (!tbc || !tkq || !tkr0 || !tbn) return;
    /* read each ask once, then put the page back on its first tab */
    var info = btns.map(function (b) { b.click(); return { q: tkq.innerHTML, r: tkr0.textContent, label: tbn.textContent }; });
    btns[0].click();
    var multi = info.length > 1 && info[1].q !== info[0].q;
    btns.forEach(function (b, i) {
      if (R.a[i]) b.setAttribute('data-a', R.a[i]);
      if (/^(Do and don|AI-first)/.test(b.textContent.trim())) {
        b.classList.add('rl-x');
        if (!extra) { extra = true; var h2 = document.createElement('div'); h2.className = 'rl-h'; h2.setAttribute('role', 'presentation'); h2.textContent = 'What I added'; tabs.insertBefore(h2, b); }
      }
    });
    var h1 = document.createElement('div'); h1.className = 'rl-h'; h1.setAttribute('role', 'presentation'); h1.textContent = R.h; tabs.insertBefore(h1, btns[0]);
    tabs.classList.add('rv'); tabs.style.transitionDelay = '.06s';
    var rx = document.createElement('div'); rx.className = 'rx';
    cols.insertBefore(tabs, orig); cols.insertBefore(rx, orig);
    /* one exhibit per ask: the original, the AI sketch, or an illustration promoted out of the detail drawer */
    var ills = {};
    R.ex.forEach(function (e, t) {
      if (e[0] !== 'ill') return;
      var p = panels[e[1]], tpl = p && p.querySelector('template.dtl'), ill = tpl && tpl.content.querySelector('.blk.k-ill'), fig = ill && ill.querySelector('figure'); if (!fig) return;
      var title = cap1(((ill.querySelector('h4') || {}).textContent || '').replace(/^Illustration:\s*/i, '').replace(/\s*\(illustrative\)\s*/i, '').trim());
      var card = document.createElement('div'); card.className = 'card ex exx';
      card.innerHTML = '<div class="xh"><span>Exhibit · ' + title + '</span><span class="pv pv-ai">AI-built</span></div><p class="xr">' + (R.cap[t] || '') + '</p><div class="exx-b"></div>';
      card.querySelector('.exx-b').appendChild(fig.cloneNode(true));
      ill.parentNode.removeChild(ill); ills[t] = card;
    });
    [orig, exai].forEach(function (e, n) {
      var key = n ? 'ai' : 'orig'; if (!e || !R.cap[key]) return;
      var xh = e.querySelector('.xh'); if (!xh) return;
      var after = xh; while (after.nextElementSibling && after.nextElementSibling.classList.contains('xg')) after = after.nextElementSibling;
      var p = document.createElement('p'); p.className = 'xr'; p.textContent = R.cap[key]; after.parentNode.insertBefore(p, after.nextSibling);
    });
    /* every ask becomes a section, stacked: its ask, its exhibit, my answer */
    var shared = R.ex.every(function (e) { return e[0] === 'orig'; });
    if (shared) { orig.hidden = false; rx.appendChild(orig); }
    var secs = panels.map(function (p, t) {
      var s = document.createElement('section'); s.className = 'sec'; s.id = 's' + k + '-' + t;
      var mine = /added by me/i.test(info[t].r), showAsk = multi || mine || info[t].q !== info[0].q;
      var h = document.createElement('header'); h.className = 'sec-h';
      h.innerHTML = showAsk ? '<span class="tkr' + (mine ? ' mine' : '') + '">' + esc(info[t].r) + '</span><h2 class="sec-q">' + info[t].q + '</h2>' : '<h2 class="sec-q">' + esc(info[t].label) + '</h2>';
      s.appendChild(h);
      var e = R.ex[t] || ['none'], el = e[0] === 'orig' ? (shared ? null : orig) : e[0] === 'ai' ? exai : e[0] === 'ill' ? ills[t] : null;
      if (el) { el.hidden = false; s.appendChild(el); }
      var card = document.createElement('div'); card.className = 'card tb';
      card.innerHTML = '<div class="xh"><span>My answer</span><span class="tbn">' + esc(info[t].label) + '</span></div>';
      p.classList.add('on'); card.appendChild(p); s.appendChild(card);
      if (!showAsk) s.classList.add('nolbl');
      rx.appendChild(s); return s;
    });
    tbc.parentNode.removeChild(tbc);
    ch.classList.add('rail2'); ch.classList.toggle('multi', multi);
    /* the rail is a contents list now: it scrolls to a section and follows you down the page */
    tabs.removeAttribute('role');
    btns.forEach(function (b) { b.removeAttribute('role'); b.removeAttribute('aria-selected'); });
    var target = -1, tmr = 0, raf = 0;
    function desk() { return window.innerWidth >= 1024; }
    var last = -1;
    function mark(t) {
      btns.forEach(function (b, i) { if (i === t) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (t !== last && !desk() && btns[t] && tabs.scrollWidth > tabs.clientWidth) { try { tabs.scrollTo({ left: Math.max(0, btns[t].offsetLeft - 24), behavior: reduce ? 'auto' : 'smooth' }); } catch (e) {} }
      last = t;
    }
    function spy() {
      raf = 0;
      if (target > -1) { clearTimeout(tmr); tmr = setTimeout(function () { target = -1; spy(); }, 160); return; }
      var ref = desk() ? ch.getBoundingClientRect().top + 150 : 56 + 120, cur = 0;
      secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= ref) cur = i; });
      if (desk() && ch.scrollTop > 8 && ch.scrollTop + ch.clientHeight >= ch.scrollHeight - 4) cur = secs.length - 1;
      mark(cur);
    }
    function onScroll() { if (!raf) raf = requestAnimationFrame(spy); }
    function goSec(t) {
      var s = secs[t]; if (!s) return;
      target = t; mark(t); clearTimeout(tmr); tmr = setTimeout(function () { target = -1; }, 900);
      if (t === 0) {
        if (desk()) { try { ch.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { ch.scrollTop = 0; } }
        else { try { ch.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) { ch.scrollIntoView(); } }
      } else if (desk()) {
        var y = s.getBoundingClientRect().top - ch.getBoundingClientRect().top + ch.scrollTop - 10;
        try { ch.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { ch.scrollTop = Math.max(0, y); }
      } else { try { s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) { s.scrollIntoView(); } }
    }
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button'); if (!b) return;
      e.stopPropagation(); e.preventDefault(); goSec(btns.indexOf(b));
    }, true);
    ch.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('scroll', onScroll, { passive: true });
    mark(0);
  });

  /* red marks what comes from the brief; anything I added stays neutral */
  $$('.tkr').forEach(function (r) { r.classList.toggle('mine', /added by me/i.test(r.textContent)); });

  /* ---------- dock: one pill that slides to the page you are on ---------- */
  (function () {
    var rail = document.getElementById('rail'); if (!rail) return;
    var pill = document.createElement('span'); pill.className = 'pill'; pill.setAttribute('aria-hidden', 'true'); rail.insertBefore(pill, rail.firstChild);
    var first = true;
    function place() {
      var on = rail.querySelector('button.on'); if (!on || !on.offsetWidth) return;
      if (first) { pill.style.transition = 'none'; }
      pill.style.width = on.offsetWidth + 'px'; pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
      if (first) { first = false; void pill.offsetWidth; requestAnimationFrame(function () { pill.style.transition = ''; }); }
    }
    if (window.MutationObserver) new MutationObserver(place).observe(rail, { attributes: true, attributeFilter: ['class'], subtree: true });
    window.addEventListener('resize', function () { place(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { first = true; place(); });
    place(); setTimeout(place, 400);
  })();

  /* ---------- keyboard: the page you are on takes the arrow keys, so Up and Down scroll it ---------- */
  (function () {
    var chs = $$('.chapter'); if (!chs.length) return;
    chs.forEach(function (c) { c.setAttribute('tabindex', '-1'); c.style.outline = 'none'; });
    if (!window.MutationObserver) return;
    var mo2 = new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var c = m.target; if (!c.classList.contains('in') || (m.oldValue || '').split(' ').indexOf('in') > -1) return;
        var a = document.activeElement, keep = a && a !== document.body && !c.contains(a) && !/^(BUTTON|A)$/.test(a.tagName) ? true : false;
        if (!keep && window.innerWidth >= 1024) { try { c.focus({ preventScroll: true }); } catch (e) {} }
      });
    });
    chs.forEach(function (c) { mo2.observe(c, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }); });
  })();

  /* ---------- fold: one key block per panel, the rest behind "More" ---------- */
  function fold() {
    $$('.pg2 .panel').forEach(function (p) {
      if (p.getAttribute('data-fold')) return; p.setAttribute('data-fold', '1');
      var bl = [].filter.call(p.children, function (c) { return c.classList && c.classList.contains('blk'); });
      if (bl.length < 2) return;
      var d = document.createElement('details'); d.className = 'pmore';
      var s = document.createElement('summary'); s.innerHTML = '<span>More</span><i>' + (bl.length - 1) + '</i>'; d.appendChild(s);
      bl[0].parentNode.insertBefore(d, bl[1]);
      bl.slice(1).forEach(function (r) { d.appendChild(r); });
    });
  }
  fold(); setTimeout(fold, 300);

  /* ---------- 3. nodes and connectors ---------- */
  function wire(box) {
    var svg = $('.nd-wire', box); if (!svg || !box.getClientRects().length) return;
    var bb = box.getBoundingClientRect(), out = '';
    svg.setAttribute('viewBox', '0 0 ' + Math.round(bb.width) + ' ' + Math.round(bb.height));
    svg.setAttribute('width', Math.round(bb.width)); svg.setAttribute('height', Math.round(bb.height));
    $$('[data-to]', box).forEach(function (a) {
      var ids = a.getAttribute('data-to').split(' ');
      ids.forEach(function (id) {
        var b = $('#' + id, box); if (!b) return;
        var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        var dash = a.getAttribute('data-dash') === '1';
        var side = a.getAttribute('data-side') || 'r';
        var x1, y1, x2, y2;
        if (side === 'b') { x1 = ra.left + ra.width / 2 - bb.left; y1 = ra.bottom - bb.top; x2 = rb.left + rb.width / 2 - bb.left; y2 = rb.top - bb.top; var my = (y1 + y2) / 2; out += '<path d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + my + ',' + x2 + ' ' + my + ',' + x2 + ' ' + y2 + '"' + (dash ? ' class="dsh"' : '') + '/><circle cx="' + x1 + '" cy="' + y1 + '" r="4"/><circle cx="' + x2 + '" cy="' + y2 + '" r="4"/>'; return; }
        x1 = ra.right - bb.left; y1 = ra.top + ra.height / 2 - bb.top; x2 = rb.left - bb.left; y2 = rb.top + rb.height / 2 - bb.top;
        var mx = (x1 + x2) / 2;
        out += '<path d="M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ',' + mx + ' ' + y2 + ',' + x2 + ' ' + y2 + '"' + (dash ? ' class="dsh"' : '') + '/><circle cx="' + x1 + '" cy="' + y1 + '" r="4"/><circle cx="' + x2 + '" cy="' + y2 + '" r="4"/>';
      });
    });
    svg.innerHTML = out;
  }
  function wireAll() { $$('.nd-canvas, .wire-box').forEach(wire); }
  window.addEventListener('resize', function () { setTimeout(wireAll, 60); });
  document.addEventListener('click', function () { setTimeout(wireAll, 80); setTimeout(wireAll, 700); });
  setTimeout(wireAll, 300); setTimeout(wireAll, 1200);
  window.__wire = wireAll;
})();

/* Cover: the chain of reasoning. A dot walks the connectors; the card it has reached turns dark. */
(function () {
  'use strict';
  var box = document.querySelector('.hr-r'), ch = document.getElementById('ch0');
  if (!box || !ch) return;
  var svg = box.querySelector('.th-wire'), cards = [].slice.call(box.querySelectorAll('.th-c')), N = cards.length - 1;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEG = 760, HOLD = 2400, TOTAL = SEG * N + HOLD, t0 = null, cur = -2;
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function setOn(k) { if (k === cur) return; cur = k; cards.forEach(function (c, i) { c.classList.toggle('on', i === k); }); }
  function dotAt(paths, t) {
    var dot = svg.querySelector('.th-dot');
    if (!dot) { dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('class', 'th-dot'); dot.setAttribute('r', '5'); svg.appendChild(dot); }
    var k = Math.floor(t / SEG);
    if (k >= N || !paths[k]) { dot.setAttribute('opacity', '0'); return; }
    var p = paths[k], pt = p.getPointAtLength(p.getTotalLength() * ease((t - k * SEG) / SEG));
    dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); dot.setAttribute('opacity', '1');
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || !ch.classList.contains('in') || !ch.classList.contains('is-hero') || !svg.getClientRects().length) { t0 = null; return; }
    var paths = svg.querySelectorAll('path'); if (paths.length < N) return;
    if (t0 === null) t0 = now;
    var t = (now - t0) % TOTAL;
    dotAt(paths, t); setOn(Math.min(N, Math.floor((t + SEG * .2) / SEG)));
  }
  if (!reduce) requestAnimationFrame(frame);
})();
