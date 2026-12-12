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
