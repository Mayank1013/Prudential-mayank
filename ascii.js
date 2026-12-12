/* Calm ASCII motion: one hero (the router on the cover) and thin hand-over lines between pages.
   One loop, paused when the tab is hidden or the chapter is off screen. Static when reduced motion is on. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- the router ---------- */
  var W = 100, H = 9, GATE = 28, END = 76, TOP = 1, MID = 4;
  var LANES = [
    { c: 'g', row: 1, n: 'GREEN', d: 'issue now', w: 0.52 },
    { c: 'u', row: 3, n: 'UNSCORED', d: 'short form, capped', w: 0.20 },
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

  var last = 0, acc = 0, lastFlow = 0, cover = $('#ch0');
  function frame(ts) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = ts; return; }
    var dt = Math.min(250, ts - last); last = ts; acc += dt;
    if (pre && cover && cover.classList.contains('in')) { var moved = false; while (acc >= 85) { acc -= 85; step(); moved = true; } if (moved) draw(); } else acc = 0;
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
