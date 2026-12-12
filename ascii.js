/* Calm ASCII motion: one hero (the router on the cover) and thin hand-over lines between pages.
   One loop, paused when the tab is hidden or the chapter is off screen. Static when reduced motion is on. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- the router ---------- */
  var W = 84, H = 9, GATE = 24, END = 64, TOP = 1, MID = 4;
  var LANES = [
    { c: 'g', row: 1, n: 'GREEN', d: 'issue now', w: 0.52 },
    { c: 'u', row: 3, n: 'UNSCORED', d: 'short form', w: 0.20 },
    { c: 'a', row: 5, n: 'AMBER', d: 'one call', w: 0.18 },
    { c: 'r', row: 7, n: 'RED', d: 'targeted tests', w: 0.10 }
  ];
  var pre = $('#rtr'), ps = [], counts = [0, 0, 0, 0], total = 0;
  function pickLane() { var x = Math.random(), a = 0; for (var i = 0; i < LANES.length; i++) { a += LANES[i].w; if (x < a) return i; } return 0; }
  function sign(v) { return v > 0 ? 1 : v < 0 ? -1 : 0; }
  function step() {
    if (Math.random() < 0.85) ps.push({ x: 0, row: TOP + Math.floor(Math.random() * 7), lane: -1, hold: 0, to: false });
    for (var i = ps.length - 1; i >= 0; i--) {
      var p = ps[i];
      if (p.hold > 0) { p.hold--; continue; }
      p.x++;
      if (p.x < GATE) { if (p.row !== MID && Math.random() < 0.3) p.row += sign(MID - p.row); }
      else if (p.x === GATE) { p.row = MID; if (Math.random() < 0.05) { p.to = true; p.lane = 1; p.hold = 3; } else p.lane = pickLane(); }
      else if (p.x <= GATE + 9) { var lr = LANES[p.lane].row; if (p.row !== lr) p.row += sign(lr - p.row); }
      if (p.x >= END) { counts[p.lane]++; total++; ps.splice(i, 1); }
    }
  }
  function put(g, x, y, ch, cl) { if (x >= 0 && x < W && y >= 0 && y < H) g[y][x] = { ch: ch, cl: cl }; }
  function text(g, x, y, s, cl) { for (var i = 0; i < s.length; i++) put(g, x + i, y, s[i], cl); }
  function draw() {
    var g = [], y, x, i;
    for (y = 0; y < H; y++) { g.push([]); for (x = 0; x < W; x++) g[y].push({ ch: ' ', cl: '' }); }
    text(g, 0, 0, 'applicants', 'd');
    for (y = 2; y <= 6; y++) put(g, GATE, y, '┃', 'k');
    text(g, GATE - 4, 0, '[ 2.0 s ]', 'k');
    text(g, GATE - 9, 8, '× timeout → unscored', 'd');
    LANES.forEach(function (L) { for (x = GATE + 10; x < END; x += 2) put(g, x, L.row, '·', 'f'); });
    ps.forEach(function (p) {
      var cl = p.lane < 0 ? 'p' : LANES[p.lane].c;
      put(g, p.x - 2, p.row, '·', cl + ' t'); put(g, p.x - 1, p.row, '·', cl + ' t');
      put(g, p.x, p.row, p.to ? '×' : '•', p.to ? 'r' : cl);
    });
    LANES.forEach(function (L, k) {
      var share = total > 30 ? Math.round(counts[k] / total * 100) : Math.round(L.w * 100);
      var pc = share + '%'; text(g, END + 3, L.row, L.n, L.c + ' b'); text(g, W - pc.length, L.row, pc, L.c + ' b'); text(g, END + 3, L.row + 1, L.d, 'd');
    });
    var out = '';
    for (y = 0; y < H; y++) {
      var run = '', cur = null;
      for (x = 0; x < W; x++) {
        var c = g[y][x];
        if (c.cl !== cur) { if (run) out += cur ? '<span class="' + cur + '">' + run + '</span>' : run; run = ''; cur = c.cl; }
        run += c.ch === '<' ? '&lt;' : c.ch;
      }
      out += (cur ? '<span class="' + cur + '">' + run + '</span>' : run) + (y < H - 1 ? '\n' : '');
    }
    pre.innerHTML = out;
  }
  if (pre) { for (var k = 0; k < 130; k++) step(); draw(); }


  /* ---------- the loop: me, the AI, me ---------- */
  var lp = $('#lp'), LW = 72, LH = 6, BX = [0, 24, 48], GS = [12, 36, 60];
  var PH = [
    { d: 900,  on: 0, st: ['o', 'ME', 'decides what to build'] },
    { d: 1000, mv: [0, 1], lab: 'brief', who: 'o', st: ['o', 'ME', 'briefs the AI'] },
    { d: 1700, on: 1, type: 1, st: ['k', 'AI', 'is typing'] },
    { d: 1000, mv: [1, 1], lab: 'draft', who: 'k', st: ['k', 'AI', 'hands it over'] },
    { d: 1200, on: 2, st: ['o', 'ME', 'reads it. Frowns'] },
    { d: 1000, mv: [1, -1], lab: '"shorter."', who: 'o', st: ['o', 'ME', 'sends it back'] },
    { d: 1300, on: 1, type: 1, st: ['k', 'AI', 'is typing, faster'] },
    { d: 900,  mv: [1, 1], lab: 'v2', who: 'k', st: ['k', 'AI', 'hands it over'] },
    { d: 1100, on: 2, st: ['o', 'ME', 'still reads like AI'] },
    { d: 1000, mv: [1, -1], lab: '"too AI."', who: 'o', st: ['o', 'ME', 'sends it back'] },
    { d: 1300, on: 1, type: 1, st: ['k', 'AI', 'is typing, humbler'] },
    { d: 900,  mv: [1, 1], lab: 'v3', who: 'k', st: ['k', 'AI', 'hands it over'] },
    { d: 1100, on: 2, st: ['o', 'ME', 'edits it, then ships'] },
    { d: 1100, mv: [2, 1], lab: 'ship', who: 'o', st: ['o', 'ME', 'ships it'] },
    { d: 1600, on: 3, st: ['k', 'YOU', 'get to judge it'] }
  ];
  var LTOT = PH.reduce(function (s, p) { return s + p.d; }, 0);
  function mk(w, h) { var g = [], y, x; for (y = 0; y < h; y++) { g.push([]); for (x = 0; x < w; x++) g[y].push({ ch: ' ', cl: '' }); } return g; }
  function toHtml(g, w, h) {
    var out = '', x, y;
    for (y = 0; y < h; y++) {
      var run = '', cur = null;
      for (x = 0; x < w; x++) {
        var c = g[y][x];
        if (c.cl !== cur) { if (run) out += cur ? '<span class="' + cur + '">' + run + '</span>' : run; run = ''; cur = c.cl; }
        run += c.ch === '<' ? '&lt;' : c.ch;
      }
      out += (cur ? '<span class="' + cur + '">' + run + '</span>' : run) + (y < h - 1 ? '\n' : '');
    }
    return out;
  }
  function lpDraw(t) {
    var g = mk(LW, LH), T = t % LTOT, acc = 0, ph = PH[PH.length - 1], pr = 1, k, i, x;
    for (k = 0; k < PH.length; k++) { if (T < acc + PH[k].d) { ph = PH[k]; pr = (T - acc) / ph.d; break; } acc += PH[k].d; }
    var names = [['ME', 'the call'], ['AI', 'the draft'], ['ME', 'the edit']];
    for (i = 0; i < 3; i++) {
      var x0 = BX[i], on = ph.on === i, cl = on ? (i === 1 ? 'k' : 'o') : 'd';
      var C = on ? ['┏', '━', '┓', '┃', '┗', '┛'] : ['┌', '─', '┐', '│', '└', '┘'];
      put(g, x0, 0, C[0], cl); put(g, x0 + 11, 0, C[2], cl); put(g, x0, 3, C[4], cl); put(g, x0 + 11, 3, C[5], cl);
      for (x = 1; x < 11; x++) { put(g, x0 + x, 0, C[1], cl); put(g, x0 + x, 3, C[1], cl); }
      put(g, x0, 1, C[3], cl); put(g, x0 + 11, 1, C[3], cl); put(g, x0, 2, C[3], cl); put(g, x0 + 11, 2, C[3], cl);
      text(g, x0 + 2, 1, names[i][0], on ? cl : 'w'); text(g, x0 + 2, 2, names[i][1], 'd');
    }
    for (i = 0; i < 3; i++) {
      var s = GS[i], n = i === 2 ? 7 : 10, ac = (ph.mv && ph.mv[0] === i) ? 'k' : 'f';
      for (x = 1; x <= n; x++) put(g, s + x, 1, '─', ac === 'k' ? 'f' : 'f');
      put(g, s + n, 1, '►', ac === 'k' ? 'k' : 'f');
      if (i < 2) { for (x = 1; x <= n; x++) put(g, s + x, 2, '─', 'f'); put(g, s + 1, 2, '◄', 'f'); }
    }
    text(g, GS[2] + 9, 1, 'YOU', ph.on === 3 ? 'o' : 'd');
    if (ph.mv) {
      var gi = ph.mv[0], dir = ph.mv[1], s2 = GS[gi], nn = gi === 2 ? 7 : 10, idx = Math.floor(pr * (nn - 1)), row = dir > 0 ? 1 : 2;
      var col = dir > 0 ? s2 + 1 + idx : s2 + nn - idx;
      put(g, col - dir, row, '·', ph.who + ' t'); put(g, col - 2 * dir, row, '·', ph.who + ' t');
      put(g, col, row, '●', ph.who);
      var lx = s2 + 1 + Math.max(0, Math.floor((10 - ph.lab.length) / 2));
      text(g, lx, dir > 0 ? 0 : 3, ph.lab, dir > 0 ? 'd' : 'o');
    }
    var tail = ph.st[2] + (ph.type ? (Math.floor(t / 420) % 2 ? '▌' : ' ') : '');
    text(g, 0, 5, ph.st[1], ph.st[0] + ' b'); text(g, ph.st[1].length + 2, 5, tail, 'd');
    lp.innerHTML = toHtml(g, LW, LH);
  }
  if (lp) lpDraw(reduce ? LTOT - 100 : 0);
  var tkEl = $('#tick');
  function tickDraw(t) {
    var T = t % LTOT, acc = 0, ph = PH[PH.length - 1], k;
    for (k = 0; k < PH.length; k++) { if (T < acc + PH[k].d) { ph = PH[k]; break; } acc += PH[k].d; }
    tkEl.innerHTML = '<b class="' + (ph.st[0] === 'k' ? 'ai' : 'me') + '">' + ph.st[1] + '</b> ' + ph.st[2] + (ph.type ? (Math.floor(t / 420) % 2 ? '▌' : ' ') : '');
  }
  if (tkEl) tickDraw(reduce ? LTOT - 100 : 0);

  /* ---------- cover tabs ---------- */
  (function () {
    var cv = $('#ch0'); if (!cv) return;
    var tabs = $$('.tabs button', cv), views = $$('.vw', cv), H1 = ['', 'Five questions, asked in this order.', 'One gateway, one router, four lanes, one decision log.'], AL = ['', 'How I think', 'The solution in one picture'];
    function view(k) {
      views.forEach(function (v) { v.classList.toggle('on', v.getAttribute('data-c') === String(k)); });
      tabs.forEach(function (b, n) { b.setAttribute('aria-selected', String(n === k)); });
      cv.classList.toggle('is-hero', k === 0);
      if (k > 0) { $('#cvh').textContent = H1[k]; var al = $('#cval'); if (al) al.textContent = AL[k]; }
      if (window.__wire) { setTimeout(window.__wire, 30); setTimeout(window.__wire, 500); }
    }
    tabs.forEach(function (b, n) { b.addEventListener('click', function () { view(n); }); });
  })();

  /* ---------- the hand-over lines ---------- */
  var flows = $$('.flow').map(function (el) { return { el: el, L: parseInt(el.getAttribute('data-flow'), 10) || 12, ch: el.closest('.chapter'), since: 0, was: false }; });
  function paintFlow(f, now, full) {
    var L = f.L, n = full ? L : Math.floor(Math.min(1, (now - f.since) / 650) * L), s = '', i;
    var m = (now - f.since - 900), per = (L + 10) * 75 + 2200, pk = -9;
    if (!full && m > 0) { m = m % per; if (m < (L + 10) * 75) pk = Math.floor(m / 75); }
    for (i = 0; i < L; i++) {
      var c = i === L - 1 ? '▸' : '─';
      if (i >= n) c = ' ';
      if (i === pk || i === pk - 1) s += '<b>' + (i === L - 1 ? '▸' : '▪') + '</b>'; else s += c;
    }
    f.el.innerHTML = s;
  }
  flows.forEach(function (f) { paintFlow(f, 0, true); });
  if (reduce) return;

  var last = 0, acc = 0, lastFlow = 0, lastLp = 0, lastTick = 0, cover = $('#ch0');
  function frame(ts) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = ts; return; }
    var dt = Math.min(250, ts - last); last = ts; acc += dt;
    if (pre && cover && cover.classList.contains('in') && pre.getClientRects().length) { var moved = false; while (acc >= 85) { acc -= 85; step(); moved = true; } if (moved) draw(); } else acc = 0;
    if (lp && cover && cover.classList.contains('in') && lp.getClientRects().length && ts - lastLp > 60) { lastLp = ts; lpDraw(ts); }
    if (tkEl && cover && cover.classList.contains('in') && tkEl.getClientRects().length && ts - lastTick > 120) { lastTick = ts; tickDraw(ts); }
    if (ts - lastFlow > 80) {
      lastFlow = ts;
      flows.forEach(function (f) {
        var on = !f.ch || f.ch.classList.contains('in');
        if (on && !f.was) f.since = ts;
        f.was = on;
        if (on) paintFlow(f, ts, false);
      });
    }
  }
  requestAnimationFrame(frame);
})();
