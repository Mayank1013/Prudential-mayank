/* theme.js: three small things for the redesign.
   1. Two-tone headlines (dark first clause, grey remainder).
   2. The halftone knight on the cover (canvas, quiet, reacts to the pointer).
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

  /* ---------- 2. the halftone knight ---------- */
  var cv = $('#kn');
  if (cv && cv.getContext) {
    var ctx = cv.getContext('2d'), N = 72, R = 88, cov = null, px = -1, py = -1, W = 0, Hh = 0, cell = 8, ox = 0, oy = 0, dpr = Math.min(2, window.devicePixelRatio || 1), t0 = Date.now(), raf = 0;
    var PATH = 'M18 118 H84 V106 H76 V98 C82 80 82 58 72 40 C68 32 64 26 62 20 L66 4 L52 14 C42 14 32 22 26 32 L8 58 C4 64 8 70 15 70 C21 70 27 66 32 63 C36 61 40 63 38 68 C34 78 24 84 28 98 H24 V106 H18 Z';
    function build() {
      var off = document.createElement('canvas'); off.width = N; off.height = R;
      var o = off.getContext('2d'), s = Math.min(N / 100, R / 122);
      o.setTransform(s, 0, 0, s, (N - 100 * s) / 2, (R - 122 * s) / 2);
      o.fillStyle = '#000'; o.fill(new Path2D(PATH));
      o.globalCompositeOperation = 'destination-out'; o.beginPath(); o.arc(34, 31, 2.8, 0, 7); o.fill();
      var d = o.getImageData(0, 0, N, R).data, a = new Float32Array(N * R), i, x, y;
      for (i = 0; i < N * R; i++) a[i] = d[i * 4 + 3] / 255;
      function blur(src) { var out = new Float32Array(N * R), r = 2, x, y, k, j, sum, cnt;
        for (y = 0; y < R; y++) for (x = 0; x < N; x++) { sum = 0; cnt = 0; for (k = -r; k <= r; k++) for (j = -r; j <= r; j++) { var xx = x + j, yy = y + k; if (xx >= 0 && yy >= 0 && xx < N && yy < R) { sum += src[yy * N + xx]; cnt++; } } out[y * N + x] = sum / cnt; }
        return out; }
      var b = blur(blur(a));
      cov = { a: a, b: b };
    }
    function size() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return false;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); W = w; Hh = h;
      cell = Math.min(w / N, h / R); ox = (w - cell * N) / 2; oy = (h - cell * R) / 2; return true;
    }
    function frame(now) {
      raf = 0;
      if (!cv.getClientRects().length) return;
      if (cv.width !== Math.round(cv.clientWidth * dpr) || cv.height !== Math.round(cv.clientHeight * dpr)) size();
      if (!cov) build();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
      var t = reduce ? 0 : (Date.now() - t0) / 1000, x, y, v, a, r, cx, cy, dx, dy, near;
      for (y = 0; y < R; y++) for (x = 0; x < N; x++) {
        a = cov.a[y * N + x]; v = cov.b[y * N + x];
        cx = ox + (x + 0.5) * cell; cy = oy + (y + 0.5) * cell;
        if (v < 0.06) { ctx.fillStyle = 'rgba(17,18,20,.07)'; ctx.beginPath(); ctx.arc(cx, cy, cell * 0.09, 0, 6.3); ctx.fill(); continue; }
        var light = 0.62 + 0.38 * ((x / N) * 0.35 + (1 - y / R) * 0.65);
        r = cell * 0.5 * Math.min(1, Math.pow(v, 0.8) * 1.25) * (0.55 + 0.6 * light);
        if (!reduce) r *= 1 + 0.16 * Math.sin(t * 1.5 - (x + y) * 0.22);
        if (px >= 0) { dx = cx - px; dy = cy - py; near = Math.exp(-(dx * dx + dy * dy) / (cell * cell * 90)); r *= 1 + 0.9 * near; }
        ctx.fillStyle = a > 0.5 ? '#111214' : 'rgba(17,18,20,.55)';
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(0.3, r), 0, 6.3); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    cv.addEventListener('pointermove', function (e) { var q = cv.getBoundingClientRect(); px = e.clientX - q.left; py = e.clientY - q.top; kick(); });
    cv.addEventListener('pointerleave', function () { px = py = -1; kick(); });
    window.addEventListener('resize', kick);
    document.addEventListener('visibilitychange', kick);
    var ch0 = $('#ch0');
    // restart when the cover becomes visible again, or when its first view is shown
    setInterval(function () { if (!reduce && !raf && cv.getClientRects().length && !document.hidden) kick(); }, 400);
    if (ch0) ch0.addEventListener('click', function () { setTimeout(kick, 60); });
    window.addEventListener('hashchange', function () { setTimeout(kick, 80); });
    kick();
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

/* Cover: a dot travels signals > router > lanes > log; the lane card cycles through the four lanes. */
(function () {
  'use strict';
  var box = document.querySelector('.hr-r'), ch = document.getElementById('ch0');
  if (!box || !ch) return;
  var svg = box.querySelector('.sf-wire'), lanes = box.querySelectorAll('#sfl li'), cs = [].map.call(['sfb', 'sfc', 'sfd'], function (id) { return document.getElementById(id); });
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEG = [800, 900, 800], HOLD = 2600, TOTAL = SEG[0] + SEG[1] + SEG[2] + HOLD, t0 = null, lane = 0, lastLane = -1, pulsed = [0, 0, 0];
  function ease(x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function setLane(n) { if (n === lastLane) return; lastLane = n; [].forEach.call(lanes, function (li, k) { li.classList.toggle('on', k === n); }); }
  function pulse(k) { var el = cs[k]; if (!el || pulsed[k]) return; pulsed[k] = 1; el.classList.add('pulse'); setTimeout(function () { el.classList.remove('pulse'); }, 650); }
  function dotAt(paths, t) {
    var dot = svg.querySelector('.sf-dot');
    if (!dot) { dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('class', 'sf-dot'); dot.setAttribute('r', '5'); svg.appendChild(dot); }
    var acc = 0, k = 0;
    for (; k < 3; k++) { if (t < acc + SEG[k]) break; acc += SEG[k]; }
    if (k > 2) { dot.setAttribute('opacity', '0'); return; }
    var p = paths[k]; if (!p) return;
    var u = ease((t - acc) / SEG[k]), pt = p.getPointAtLength(p.getTotalLength() * u);
    dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); dot.setAttribute('opacity', '1');
  }
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden || !ch.classList.contains('in') || !ch.classList.contains('is-hero')) { t0 = null; return; }
    var paths = svg.querySelectorAll('path'); if (paths.length < 3) return;
    if (t0 === null) t0 = now;
    var el = now - t0, cyc = Math.floor(el / TOTAL), t = el % TOTAL;
    if (t < 40) pulsed = [0, 0, 0];
    dotAt(paths, t);
    if (t >= SEG[0]) pulse(0);
    if (t >= SEG[0] + SEG[1]) { pulse(1); setLane((cyc) % 4); }
    if (t >= SEG[0] + SEG[1] + SEG[2]) pulse(2);
  }
  if (!reduce) requestAnimationFrame(frame);
})();
