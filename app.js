(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var KEYS = ['cover', 'summary', 'design', 'diagnose', 'prioritise', 'playbook', 'why-me'];
  var NAMES = ['Cover', 'Answer', 'Design', 'Diagnose', 'Prioritise', 'Playbook', 'Why me'];
  var N = KEYS.length, LAST = N - 1;
  var LBL = ['Cover', 'Answer', 'Task 1 · Design', 'Task 2 · Diagnose', 'Task 3 · Prioritise', 'Playbook', 'Why me'];
  var TAG = { mine: 'My call', ai: 'AI-built', aif: 'AI in the product', ov: 'Overruled' };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var track = $('#track'), cur = -1, counted = false, filled = false;
  function wide() { return window.matchMedia('(min-width:1024px)').matches; }

  /* ---------- render chapters 1-3 ---------- */
  var ICON = {
    g: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M6.2 10.2l2.6 2.6 5-5.4"/></svg>',
    y: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.2l2.4 5 5.4.7-4 3.8 1 5.4L10 14.4l-4.8 2.7 1-5.4-4-3.8 5.4-.7z"/></svg>',
    r: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5l8 14H2z"/><path d="M10 8v4M10 14.2v.1"/></svg>'
  };
  function blk(b, ch, role) {
    var kind = b.k || '', tn = b.tone || (kind === 'do' ? 'g' : kind === 'dont' ? 'r' : ''), sec = /^(more|ex|why|refs)$/.test(kind);
    var tag = '<span class="pv pv-' + b.pv + '">' + TAG[b.pv] + '</span>';
    var title = '<div class="tt">' + (tn ? '<i class="ti">' + ICON[tn] + '</i>' : '') + '<h4>' + b.t + (b.refs ? ' (' + b.refs.length + ')' : '') + '</h4></div>';
    var at = ' class="blk' + (kind ? ' k-' + kind : '') + (tn ? ' tone-' + tn : '') + (role ? ' ' + role : '') + '" data-pv="' + b.pv + '" data-ch="' + ch + '"';
    var h = sec ? '<details' + at + '><summary><span class="pm"></span>' + title + tag + '</summary><div class="bd">' : '<section' + at + '><header>' + title + tag + '</header>';
    if (b.letter) h += '<div class="letter">' + b.letter + '</div>';
    else if (b.refs) h += '<ol class="refs">' + b.refs.map(function (r, n) { return '<li><i>' + (n + 1) + '</i><div><a href="' + r.url + '" target="_blank" rel="noopener noreferrer">' + r.title + '</a><small>' + r.src + '</small><span>' + r.note + '</span></div></li>'; }).join('') + '</ol>';
    else if (b.act) h += '<p class="actnote">Tap a step for detail. Owners and timings are proposals.</p><ol class="act">' + b.act.map(function (x, n) { return '<li><details><summary><i>' + (n + 1) + '</i><b>' + x.s + '</b><p><span class="ch">' + x.o + '</span><span class="ch w">' + x.w + '</span></p></summary><div class="ad"><span>' + x.h + '</span><small><em>Done when</em>' + x.d + '</small></div></details></li>'; }).join('') + '</ol>';
    else { if (b.html) h += '<figure class="ill">' + b.html + '</figure>'; if (b.i) h += '<ul>' + b.i.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
    return h + (sec ? '</div></details>' : '</section>');
  }
  var anchor = $('#ch6');
  var DK = { ill: 'illustration', act: 'action plan', more: 'more detail', ex: 'worked example' };
  var ASK = {
    1: { lab: 'The brief', q: 'Design the MVP, diagnose the rollout and choose two of four Q3 builds. This page is the answer on one screen.' },
    5: { lab: 'Putting it together', q: 'The three answers as one sequence a team can run, and what to avoid.' }
  };
  window.CH.forEach(function (c, idx) {
    if (!c) return;
    var split = idx >= 2 && idx <= 4;
    var s = document.createElement('section');
    s.className = 'chapter pg2' + (split ? ' pt' : ''); s.id = 'ch' + idx; s.setAttribute('data-i', idx); s.setAttribute('aria-label', c.label);
    var brief = c.brief.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
    var tabs = c.tabs.map(function (t, k) { return '<button role="tab" aria-selected="' + (k === 0) + '" data-t="' + k + '">' + t.label + '</button>'; }).join('');
    var asks = c.tabs.map(function (t) { return t.task ? { q: t.task, r: t.ref || '' } : { q: (ASK[idx] || {}).q || '', r: '' }; });
    var lab = split ? 'Task ' + (idx - 1) + ' · ' + c.label : (ASK[idx] || {}).lab || c.label;
    var panels = c.tabs.map(function (t, k) {
      var P = split ? t.blocks.filter(function (b) { return b.pv === 'mine' || b.pv === 'aif'; }) : t.blocks;
      var D = split ? t.blocks.filter(function (b) { return b.pv !== 'mine' && b.pv !== 'aif'; }) : [];
      var lead = false;
      var body = P.map(function (b) {
        var role = '';
        if ((b.pv === 'mine' || b.pv === 'aif') && !/^(why|more|ex|refs)$/.test(b.k || '')) {
          if (/^(ill|cards|mail)$/.test(b.k || '')) role = 'vis'; else { role = lead ? 'sup' : 'lead'; lead = true; }
        }
        return blk(b, idx, role);
      }).join('');
      var dbtn = '';
      if (D.length) {
        var seen = {}, lbl = [];
        D.forEach(function (b) {
          var kk = b.k || '';
          if (DK[kk] && !seen[kk]) { seen[kk] = 1; lbl.push(DK[kk]); }
          if (kk === 'refs' && !seen.refs) { seen.refs = 1; lbl.push((b.refs ? b.refs.length + ' ' : '') + 'references'); }
        });
        dbtn = '<button class="dbtn" type="button"><b>Open the detail</b><small>' + lbl.join(' · ') + '</small><i>→</i></button><template class="dtl">' + D.map(function (b) { return blk(b, idx); }).join('') + '</template>';
      }
      return '<div class="panel' + (k === 0 ? ' on' : '') + '" role="tabpanel" data-t="' + k + '">' + body + dbtn +
        (t.src ? '<div class="foot"><span>' + t.src + '</span></div>' : '') + '</div>';
    }).join('');
    var exCard = '<div class="card ex rv" style="transition-delay:.12s"><div class="xh"><span>Exhibit ' + c.exhibit.n + ' · ' + c.exhibit.title + '</span><span>' + c.exhibit.tag + '</span></div>' + c.exhibit.html + '</div>';
    var exAI = c.exAI ? '<div class="card ex exai rv" hidden style="transition-delay:.12s"><div class="xh"><span>Exhibit ' + c.exAI.n + ' · ' + c.exAI.title + '</span><span>' + c.exAI.tag + '</span></div>' + c.exAI.html + '</div>' : '';
    var tbCard = '<div class="card tb rv" style="transition-delay:.2s"><div class="xh"><span>My answer</span><span class="tbn">' + c.tabs[0].label + '</span></div>' + panels + '</div>';
    var H = window.HAND && window.HAND[idx];
    var hand = H ? '<button class="hand" data-go="1" aria-label="Back to the answer"><span class="hn">' + H.n + '</span><span class="hm"><small>From the answer</small><b>' + H.say + '</b></span><pre class="flow" data-flow="12" aria-hidden="true"></pre></button>' : '';
    s.innerHTML = '<div class="cols">' +
      '<div class="tk rv"><div class="tkl">' + lab + '<span class="tkr">' + asks[0].r + '</span></div><p class="tkq">' + asks[0].q + '</p><div class="tabs" role="tablist">' + tabs + '</div></div>' +
      '<div class="hd2 rv" style="transition-delay:.08s"><div class="hdl"><span class="al">The answer</span><h1>' + c.head + '</h1></div><div class="hdr">' + hand + '<button class="ctxb" type="button" aria-expanded="false">Context</button></div><dl class="ctxp" hidden>' + brief + '</dl></div>' +
      exCard + exAI + tbCard + '</div>';
    track.insertBefore(s, anchor);
    $$('.tabs button', s).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-t');
        $$('.tabs button', s).forEach(function (x) { x.setAttribute('aria-selected', x === b); });
        $$('.panel', s).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-t') === k); });
        var an = asks[+k]; s.querySelector('.tkq').innerHTML = an.q; s.querySelector('.tkr').textContent = an.r; s.querySelector('.tbn').textContent = c.tabs[+k].label;
        if (c.exAI) { var onAI = !!c.tabs[+k].ai; s.querySelector('.ex:not(.exai)').hidden = onAI; s.querySelector('.exai').hidden = !onAI; }
      });
    });
  });

  /* ---------- rail ---------- */
  var rail = $('#rail');
  var KNIGHT = '<polygon points="7,22 8,17.5 11.5,13.5 9.5,11 5,12 4,9 10,3.5 12,2 13,4.5 17.5,6.5 20,12 19,22"/>';
  var PC = {
    pawn: '<circle cx="12" cy="6.8" r="3.3"/><path d="M12 11c-2.3 0-3.8 1.5-3.8 3.4 0 1.3.6 2.3 1.5 3H7.5V20h9v-2.6h-2.2c.9-.7 1.5-1.7 1.5-3C15.8 12.5 14.3 11 12 11z"/>',
    king: '<path d="M11.2 2h1.6v1.9h1.9v1.6h-1.9v1.9h-1.6V5.5H9.3V3.9h1.9z"/><path d="M12 9c-3.7 0-6 2-6 4.6 0 1.4.6 2.5 1.6 3.4H6.5V20h11v-3h-1.1c1-.9 1.6-2 1.6-3.4C18 11 15.7 9 12 9z"/>',
    rook: '<path d="M6.5 3.5h2.7v2h1.5v-2h2.6v2h1.5v-2h2.7V9l-2 1.6v4.8l2 1.6v2.5h-11V17l2-1.6v-4.8l-2-1.6z"/><rect x="5.5" y="19" width="13" height="2"/>',
    bishop: '<circle cx="12" cy="4.4" r="1.7"/><path d="M12 6.4c-3.1 2.1-4.6 4.7-4.6 7.2 0 1.5.7 2.7 1.8 3.4H6.8V20h10.4v-3H15c1.1-.7 1.8-1.9 1.8-3.4 0-2.5-1.5-5.1-4.8-7.2z"/><path d="M12.7 9.4l-2.6 3" stroke="var(--bg)" stroke-width="1.3" fill="none"/>',
    knight: KNIGHT,
    queen: '<path d="M7 17.2L5 8.2l2 4.3 1.5-6.3 1.8 5.8L12 5.2l1.7 6.8 1.8-5.8L17 12.5l2-4.3-2 9z"/><circle cx="5" cy="7.4" r="1.2"/><circle cx="8.5" cy="5.4" r="1.2"/><circle cx="12" cy="4.4" r="1.2"/><circle cx="15.5" cy="5.4" r="1.2"/><circle cx="19" cy="7.4" r="1.2"/><rect x="6.5" y="18" width="11" height="2.4"/>'
  };
  var RAIL = [['pawn', 'Cover'], ['king', 'Answer'], ['bishop', 'Design', 'Task 1'], ['knight', 'Diagnose', 'Task 2'], ['queen', 'Prioritise', 'Task 3'], ['pawn', 'Playbook'], ['king', 'Why me']];
  KEYS.forEach(function (k, i) {
    var r = RAIL[i], b = document.createElement('button');
    b.setAttribute('aria-label', 'Go to ' + (r[2] ? r[2] + ', ' : '') + r[1]);
    if (r[2]) b.className = 'task';
    b.innerHTML = '<svg class="pc" viewBox="0 0 24 24" aria-hidden="true">' + PC[r[0]] + '</svg><span class="rl">' + (r[2] ? '<em>' + r[2] + '</em>' : '') + '<b>' + r[1] + '</b></span>';
    b.addEventListener('click', function () { go(i); }); rail.appendChild(b);
  });

  /* ---------- context popover ---------- */
  function closeCtx() { $$('.ctxp').forEach(function (p) { p.hidden = true; }); $$('.ctxb').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', function (e) {
    var cb = e.target.closest ? e.target.closest('.ctxb') : null;
    if (cb) {
      var p = cb.closest('.hd2').querySelector('.ctxp'), was = p.hidden; closeCtx();
      if (was) { p.hidden = false; cb.setAttribute('aria-expanded', 'true'); }
    } else if (!(e.target.closest && e.target.closest('.ctxp'))) closeCtx();
  });

  /* ---------- navigation ---------- */
  function go(i, noHash) {
    i = Math.max(0, Math.min(LAST, i));
    if (i === cur) return;
    var cur0 = cur; cur = i;
    var chs = $$('.chapter');
    if (wide()) track.style.transform = 'translateX(-' + (i * 100) + '%)';
    else chs[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    chs.forEach(function (c, k) { if (wide() && k !== i) c.setAttribute('inert', ''); else c.removeAttribute('inert'); });
    $$('.rail button').forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    closeCtx();
    var bk = $('#bk'), nxb = $('#nx');
    bk.style.visibility = i > 0 ? 'visible' : 'hidden';
    if (i > 0) { bk.setAttribute('data-go', i - 1); bk.innerHTML = '<span>←</span><span class="bt"><span class="bn">Back</span><span class="bl">: ' + LBL[i - 1] + '</span></span>'; bk.setAttribute('aria-label', 'Back to ' + LBL[i - 1]); }
    if (i < LAST) { nxb.setAttribute('data-go', i + 1); nxb.innerHTML = '<span class="bt"><span class="bn">Next</span><span class="bl">: ' + LBL[i + 1] + '</span></span><span>→</span>'; nxb.setAttribute('aria-label', 'Next page: ' + LBL[i + 1]); }
    else { nxb.setAttribute('data-go', 1); nxb.innerHTML = 'Back to the answer <span>↑</span>'; nxb.setAttribute('aria-label', 'Back to the answer'); }
    chs.forEach(function (c, k) {
      if (!wide()) { c.classList.add('in'); return; }
      if (k === i) { c.scrollTop = 0; setTimeout(function () { c.classList.add('in'); }, cur0 === -1 ? 120 : 380); }
      else { setTimeout(function () { if (k !== cur) c.classList.remove('in'); }, 1000); }
    });
    if (!noHash) { try { history.replaceState(null, '', '#' + KEYS[i]); } catch (e) { try { location.hash = KEYS[i]; } catch (e2) {} } }
    enter(i);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-go]') : null;
    if (t) {
      var gi = parseInt(t.getAttribute('data-go'), 10); go(gi);
      if (t.getAttribute('data-tab') === 'ai') {
        var gch = document.getElementById('ch' + gi), gb = gch ? $$('.tabs button', gch).filter(function (x) { return x.textContent.trim() === 'AI-first'; })[0] : null;
        if (gb) gb.click();
      }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCtx();
    if (document.body.classList.contains('popped')) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' && e.target.type !== 'checkbox') return;
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
    if (/^[0-6]$/.test(e.key)) go(parseInt(e.key, 10));
    if (wide() && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      var chn = document.querySelector('.chapter.in'), bs = chn ? $$('.tabs button', chn) : [];
      if (bs.length) { var ci = 0; bs.forEach(function (x, n) { if (x.getAttribute('aria-selected') === 'true') ci = n; }); bs[(ci + (e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length].click(); e.preventDefault(); }
    }
  });
  window.addEventListener('hashchange', function () { var k = KEYS.indexOf(location.hash.replace('#', '')); if (k > -1) go(k, true); });
  window.addEventListener('resize', function () {
    if (wide()) track.style.transform = 'translateX(-' + (cur * 100) + '%)'; else track.style.transform = '';
    $$('.chapter').forEach(function (c, k) { if (wide() && k !== cur) c.setAttribute('inert', ''); else c.removeAttribute('inert'); if (!wide()) c.classList.add('in'); });
  });
  var stg = $('.stage');
  if (stg) stg.addEventListener('scroll', function () { if (wide() && stg.scrollLeft) stg.scrollLeft = 0; });

  function enter(i) {
    if (i === 0 && !counted) { counted = true; $$('[data-count]').forEach(countUp); }
    if (i === LAST && !filled) { filled = true; fill(); }
  }
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
    var t0 = null, dur = 1100;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function fill() {
    var el = $('#fillText'); if (!el) return;
    var tagEl = el.querySelector('.pv'); var text = el.textContent.replace(tagEl.textContent, '').trim();
    el.innerHTML = ''; el.appendChild(tagEl);
    text.split(/\s+/).forEach(function (w, k) {
      var s = document.createElement('span'); s.className = 'w'; s.textContent = w + ' '; el.appendChild(s);
      setTimeout(function () { s.classList.add('on'); }, reduce ? 0 : 500 + k * 55);
    });
  }




  /* ---------- detail drawer ---------- */
  var dr = $('#dr'), drFrom = null;
  function openDr(title, html) { drFrom = document.activeElement; $('#drT').textContent = title; $('#drB').innerHTML = '<div class="panel on dbody">' + html + '</div>'; $('#drB').scrollTop = 0; dr.classList.add('on'); document.body.classList.add('popped'); $('#drX').focus(); }
  function closeDr() { dr.classList.remove('on'); document.body.classList.remove('popped'); try { drFrom && drFrom.focus(); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.dbtn') : null; if (!b) return;
    var panel = b.closest('.panel'), ch = b.closest('.chapter'), tpl = panel.querySelector('template.dtl');
    var tabBtn = ch.querySelector('.tabs button[aria-selected="true"]');
    openDr(ch.getAttribute('aria-label') + ' · ' + (tabBtn ? tabBtn.textContent : 'Detail'), tpl ? tpl.innerHTML : '');
  });
  $('#drX').addEventListener('click', closeDr);
  dr.addEventListener('click', function (e) { if (e.target === dr) closeDr(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dr.classList.contains('on')) { e.stopPropagation(); closeDr(); } }, true);

  /* ---------- terms panel ---------- */
  var gl = $('#gl'), glFrom = null;
  function openGl() { glFrom = document.activeElement; gl.classList.add('on'); document.body.classList.add('popped'); var c = $('#glX'); c && c.focus(); }
  function closeGl() { gl.classList.remove('on'); document.body.classList.remove('popped'); try { glFrom && glFrom.focus(); } catch (e) {} }
  $$('[data-gl]').forEach(function (b) { b.addEventListener('click', openGl); });
  $('#glX').addEventListener('click', closeGl);
  gl.addEventListener('click', function (e) { if (e.target === gl) closeGl(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && gl.classList.contains('on')) { e.stopPropagation(); closeGl(); } }, true);

  /* ---------- Exhibit 1: dot terrain ---------- */
  (function () {
    var N = 56, M = 19, dx = 10, dy = 10, ns = 'http://www.w3.org/2000/svg', svg = $('#tSvg');
    var shade = document.createElementNS(ns, 'rect'); shade.setAttribute('y', '0'); shade.setAttribute('height', '200'); shade.setAttribute('fill', '#F3F2ED'); svg.appendChild(shade);
    var line = document.createElementNS(ns, 'line'); line.setAttribute('y1', '0'); line.setAttribute('y2', '200'); line.setAttribute('stroke', '#14171F'); line.setAttribute('stroke-dasharray', '3 3'); svg.appendChild(line);
    var dots = [], totG = 0, totF = 0;
    for (var i = 0; i < N; i++) {
      var t = i / (N - 1), g = Math.exp(-Math.pow((t - 0.3) / 0.17, 2) / 2), f = 0.55 * Math.exp(-Math.pow((t - 0.74) / 0.11, 2) / 2), tot = g + f;
      var rows = Math.max(0, Math.round(M * tot + Math.sin(i * 12.9898) * 0.5)), gr = Math.round(rows * g / tot);
      for (var k = 0; k < rows; k++) {
        var c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', i * dx + 5); c.setAttribute('cy', 195 - k * dy); c.setAttribute('r', '3.3'); svg.appendChild(c);
        var ty = k < gr ? 'g' : 'f'; if (ty === 'g') totG++; else totF++;
        c.style.transitionDelay = (i * 18 + k * 6) + 'ms'; dots.push({ el: c, type: ty, col: i });
      }
    }
    function upd() {
      var v = parseInt($('#tThr').value, 10), c0 = Math.round(v / 100 * (N - 1)), cf = 0, fg = 0;
      dots.forEach(function (d) {
        var s = d.col >= c0, e = d.el;
        if (d.type === 'g') { e.setAttribute('fill', s ? '#C8472B' : '#C7CEDB'); e.setAttribute('stroke', 'none'); if (s) fg++; }
        else if (s) { e.setAttribute('fill', '#14171F'); e.setAttribute('stroke', 'none'); cf++; }
        else { e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#14171F'); e.setAttribute('stroke-width', '1.2'); }
      });
      shade.setAttribute('x', c0 * dx); shade.setAttribute('width', (N - c0) * dx); line.setAttribute('x1', c0 * dx); line.setAttribute('x2', c0 * dx);
      var a = Math.round(cf / totF * 100), b = Math.round(fg / totG * 100);
      $('#tR1').textContent = a + '%'; $('#tR2').textContent = b + '%'; $('#tR3').textContent = (100 - a) + '%';
    }
    $('#tThr').addEventListener('input', upd); upd();
  })();

  /* ---------- Exhibit 2: signal router ---------- */
  (function () {
    var P = [
      { n: 'Priya, 26', s: 'Pune · Tier-1', id: ['PASS', 0.6, 'pass'], risk: ['LOW', 1.1, 'pass'], fit: ['LINKED', 1.5, 'pass'] },
      { n: 'Ramesh, 31', s: 'Nagpur · Tier-2 · thin file', id: ['NO MATCH', 0.9, 'na'], risk: ['NO MATCH', 1.2, 'na'], fit: ['NOT LINKED', 0.5, 'na'] },
      { n: 'Anita, 44', s: 'Mumbai · mid footprint', id: ['PASS', 0.7, 'pass'], risk: ['MEDIUM', 1.4, 'warn'], fit: ['DECLINED', 1.0, 'na'] },
      { n: 'Applicant, 38', s: 'Device seen on 4 applications', id: ['FLAG', 0.8, 'flag'], risk: ['HIGH', 1.3, 'flag'], fit: ['NOT LINKED', 0.5, 'na'] }
    ];
    var NOTE = { green: 'Green: all signals clear. No tests, no call.', unscored: 'Unscored: no match is not high risk. Short form, sum insured capped, post-issue check.', amber: 'Amber: medium risk. One tele-underwriting call before issuance.', red: 'Red: flagged identity or high risk. Targeted tests only. Payment authorised, not captured.' };
    function fmt(s) { return s.charAt(0) + s.slice(1).toLowerCase(); }
    var sel = 0, timers = [], raf = 0, host = $('#rtP');
    P.forEach(function (p, k) {
      var b = document.createElement('button'); b.innerHTML = p.n + '<small>' + p.s + '</small>';
      b.addEventListener('click', function () { sel = k; run(); }); host.appendChild(b);
    });
    function decide(p, to) {
      var risk = to ? 'TIMEOUT' : p.risk[0];
      if (p.id[0] === 'FLAG') return 'red';
      if (risk === 'HIGH') return 'red';
      if (risk === 'MEDIUM') return 'amber';
      if (risk === 'TIMEOUT' || p.id[0] === 'NO MATCH' || risk === 'NO MATCH') return 'unscored';
      return 'green';
    }
    function run() {
      timers.forEach(clearTimeout); cancelAnimationFrame(raf); timers = [];
      var p = P[sel], to = $('#rtTo').checked;
      $$('button', host).forEach(function (b, k) { b.classList.toggle('on', k === sel); });
      $$('.lane').forEach(function (l) { l.classList.remove('on'); });
      var sigs = { id: p.id, risk: to ? ['TIMEOUT', 2.0, 'warn'] : p.risk, fit: p.fit }, maxT = 0;
      ['id', 'risk', 'fit'].forEach(function (k) {
        var row = $('.sig[data-k="' + k + '"]'), bar = $('b', row), res = $('.res', row), sg = sigs[k];
        res.textContent = '…'; res.className = 'res na'; bar.style.transition = 'none'; bar.style.width = '0';
        bar.style.background = (k === 'risk' && to) ? '#9A6A00' : '#14171F';
        maxT = Math.max(maxT, sg[1]);
        void bar.offsetWidth;
        bar.style.transition = reduce ? 'none' : 'width ' + sg[1] + 's linear'; bar.style.width = '100%';
        timers.push(setTimeout(function () { res.textContent = fmt(sg[0]); res.className = 'res ' + sg[2]; }, reduce ? 0 : sg[1] * 1000));
      });
      var t0 = performance.now(), clk = $('#rtClock');
      function tick(now) { var s = Math.min(maxT, (now - t0) / 1000); clk.textContent = (reduce ? maxT : s).toFixed(1) + ' s'; if (s < maxT && !reduce) raf = requestAnimationFrame(tick); }
      raf = requestAnimationFrame(tick);
      var lane = decide(p, to);
      timers.push(setTimeout(function () { $('.lane[data-l="' + lane + '"]').classList.add('on'); $('#rtN').textContent = (to && lane === 'unscored' ? 'Timeout: fall back to Unscored. Checkout never stalls. ' : '') + NOTE[lane]; }, reduce ? 0 : (maxT + 0.25) * 1000));
    }
    $('#rtTo').addEventListener('change', run);
    run();
  })();

  /* ---------- Exhibit 3: what would have to be true ---------- */
  (function () {
    function upd() {
      var s = $('#mS').value / 100, g = $('#mG').value / 100, df = $('#mF').value / 100;
      $('#mSo').textContent = Math.round(s * 100) + '%'; $('#mGo').textContent = Math.round(g * 100) + '%'; $('#mFo').textContent = Math.round(df * 100) + '%';
      var dg = (0.09 / s - (1 - g) * df) / g, msg = $('#mMsg');
      if (dg < 0 || dg > 1) {
        $('#mR1').textContent = '–'; $('#mR2').textContent = '–'; $('#mR3').textContent = '–';
        $('#mBG').style.width = '0%'; $('#mBF').style.width = '0%';
        msg.textContent = dg < 0 ? 'Not feasible: with these assumptions fraud alone would explain more than 9 points. Lower the share moved or the fraud abandonment.' : 'Not feasible: these assumptions cannot produce a 9-point drop. Raise the share moved or the genuine share.';
        return;
      }
      var gl = s * g * dg * 100, ff = s * (1 - g) * df * 100;
      $('#mR1').textContent = gl.toFixed(1); $('#mR2').textContent = ff.toFixed(1); $('#mR3').textContent = Math.round(dg * 100) + '%';
      $('#mBG').style.width = (gl / 9 * 100) + '%'; $('#mBF').style.width = (ff / 9 * 100) + '%';
      var share = Math.round(gl / 9 * 100);
      msg.textContent = 'On these assumptions, ' + share + '% of the 9-point drop is genuine customers lost. ' + (share >= 50 ? 'That is a calibration problem, not a fraud win.' : 'The drop is mostly fraud filtered out, but cells still need checking.') + ' Measuring the share moved and the genuine share is the first job.';
    }
    ['mS', 'mG', 'mF'].forEach(function (id) { $('#' + id).addEventListener('input', upd); }); upd();
  })();

  /* ---------- Exhibit 4: scorecard ---------- */
  (function () {
    var I = [
      { k: 'A', n: 'Partner gateway', d: 'Consent logs, schema mapping, sandbox', s: [2, 5, 2, 5] },
      { k: 'B', n: 'ABHA and health locker', d: 'Consented records, riders', s: null },
      { k: 'C', n: 'Second fraud partner', d: 'Onboarding and cashless pre-auth', s: [5, 3, 5, 3] },
      { k: 'D', n: 'Bespoke pharmacy link', d: 'Custom build, bespoke legal', s: [2, 2, 2, 1] }
    ];
    function bScore(c) { return [1 + 4 * (c / 100), 3, 2, 4]; }
    function totals(w, c) {
      var sw = w[0] + w[1] + w[2] + w[3] || 1;
      return I.map(function (x) { var s = x.s || bScore(c); return { x: x, t: (w[0] * s[0] + w[1] * s[1] + w[2] * s[2] + w[3] * s[3]) / sw }; });
    }
    function upd() {
      var w = [1, 2, 3, 4].map(function (n) { var v = parseInt($('#w' + n).value, 10); $('#w' + n + 'o').textContent = v; return v; });
      var c = parseInt($('#wc').value, 10); $('#wco').textContent = c + '%';
      var rs = totals(w, c).sort(function (a, b) { return b.t - a.t; });
      $('#scO').innerHTML = rs.map(function (r, k) {
        var f = k < 2;
        return '<div class="row' + (f ? ' fund' : '') + '"><small>0' + (k + 1) + '</small><div class="nm">' + r.x.k + ' · ' + r.x.n + '<i>' + r.x.d + '</i><div class="tb"><u style="width:' + (r.t / 5 * 100) + '%"></u></div></div><span class="tot">' + r.t.toFixed(2) + '</span><span class="chip ' + (f ? 'f' : 'b') + '">' + (f ? 'FUND' : 'BENCH') + '</span></div>';
      }).join('');
      var cross = null;
      for (var cc = 10; cc <= 100; cc++) { var t = totals(w, cc), a = t[0].t, b = t[1].t; if (b >= a) { cross = cc; break; } }
      var trig = c >= 50 ? 'Trigger met: with the gateway live, ABHA moves up next quarter.' : 'Trigger to bring ABHA back: consent completion of 50% or more in a pilot cohort, with the gateway live.';
      $('#scN').textContent = trig + (cross ? ' At these weights ABHA outranks the gateway at about ' + cross + '% completion.' : ' At these weights ABHA never outranks the gateway.');
    }
    ['w1', 'w2', 'w3', 'w4', 'wc'].forEach(function (id) { $('#' + id).addEventListener('input', upd); }); upd();
  })();

  /* ---------- Exhibit 5: divider ---------- */
  (function () {
    var dv = $('#dv'), r = $('#dvr');
    if (!dv || !r) return;
    function upd() { dv.style.setProperty('--x', r.value + '%'); }
    r.addEventListener('input', upd);
    var drag = false;
    function mv(e) { var b = dv.getBoundingClientRect(), p = Math.max(4, Math.min(96, (e.clientX - b.left) / b.width * 100)); r.value = p; upd(); }
    dv.addEventListener('pointerdown', function (e) { drag = true; mv(e); try { dv.setPointerCapture(e.pointerId); } catch (x) {} });
    dv.addEventListener('pointermove', function (e) { if (drag) mv(e); });
    dv.addEventListener('pointerup', function () { drag = false; });
    upd();
  })();

  /* ---------- Framework: friction grid ---------- */
  (function () {
    var cells = $$('.fg-cell'), note = $('#fgN');
    if (!cells.length) return;
    function pick(c) {
      cells.forEach(function (x) { x.classList.toggle('on', x === c); });
      note.textContent = c.getAttribute('data-n');
    }
    cells.forEach(function (c) { c.addEventListener('click', function () { pick(c); }); c.addEventListener('mouseenter', function () { pick(c); }); });
    pick($('.fg-cell[data-id="low-unknown"]') || cells[0]);
  })();

  /* ---------- boot ---------- */
  var start = KEYS.indexOf(location.hash.replace('#', '')); if (start < 0) start = 0;
  go(start, true);
})();
