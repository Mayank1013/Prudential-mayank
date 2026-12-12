/* Why me: skills against the role. Data is my own account of each role; levels: 2 led it, 1 contributed, 0 not yet. */
(function () {
  'use strict';
  var COLS = [
    { n: 'Capgemini', s: 'Consultant · 2018', h: '#7D8594' },
    { n: 'Zscaler', s: 'PM · 2021', h: '#0FA3B1' },
    { n: 'Skit.ai', s: 'AI PM · 2022', h: '#7C5CE0' },
    { n: 'Pensions', s: 'PM · 2023', h: '#E8960C' },
    { n: 'Life insurer', s: 'AI PM · now', h: '#D6456B' }
  ];
  var ROWS = [
    { t: 'Partner and gateway integration', need: 'Adapters, service levels and failure paths with outside vendors.', lv: [0, 1, 1, 2, 1],
      ev: [null, 'B2B SaaS that runs inside customers’ own private clouds.', 'Conversational AI wired into fintech clients’ stacks.', 'Specified a payment-gateway capability with an external vendor: flows and failure paths.', 'Moved a service bot from scripted NLP to agentic AI with a cloud partner.'] },
    { t: 'Regulated-domain judgement', need: 'Consent, privacy and insurance rules as design inputs.', lv: [0, 0, 1, 2, 2],
      ev: [null, null, 'Conversational AI for fintech, where consent and call rules apply.', 'Wrote product requirements inside pension-sector rules.', 'Mapped data-protection readiness across departments.'] },
    { t: 'AI product sense', need: 'Models, routing and agentic workflows as product choices.', lv: [0, 0, 2, 1, 2],
      ev: [null, null, 'Product-managed conversational AI for fintech.', 'Chatbot and mail-automation initiatives.', 'Run a portfolio of AI products for service and complaints, with a governance framework.'] },
    { t: 'Metrics and diagnosis', need: 'Find what sits behind a movement in the numbers.', lv: [0, 1, 1, 0, 2],
      ev: [null, 'Product analytics for an enterprise SaaS line.', 'Quality and containment measures for AI conversations.', null, 'Complaint forecasting and reduction: data sources and early-warning indicators.'] },
    { t: 'Prioritisation and portfolio', need: 'Fund two, bench two, and say why.', lv: [0, 1, 1, 1, 2],
      ev: [null, 'Roadmap trade-offs for an enterprise SaaS line.', 'Roadmap trade-offs at start-up pace.', 'Agile practice and requirement discipline for a small team.', 'One portfolio tracker for the CEO and vertical heads.'] },
    { t: 'Working with engineering', need: 'Specs engineers can build, and trade-offs they respect.', lv: [2, 1, 1, 2, 1],
      ev: ['Started in IT services and support, so I read failures before I write specs.', 'Specs for a platform team.', 'Specs for a model and voice team.', 'Requirement documents carried through to build.', 'Sits in a CTO-led transformation pod.'] },
    { t: 'Executive communication', need: 'A note a CUO can act on in four sentences.', lv: [0, 0, 0, 1, 2],
      ev: [null, null, null, 'Product notes for senior sponsors.', 'Decks and notes for the CEO, SVPs and an AI council.'] },
    { t: 'Health-insurance depth', need: 'Underwriting, claims and partner economics in health.', lv: [0, 0, 0, 0, 0], ramp: true,
      ev: [null, null, null, null, null], gap: 'Life and pensions, not health. Underwriting and claims depth is what I would learn first.' }
  ];

  var root = document.getElementById('skx'), panel = document.getElementById('skp'), tag = document.getElementById('skn');
  if (!root || !panel) return;
  var sel = 0;

  function dot(l, k) { return '<i class="sk-d lv' + l + '"' + (k == null ? '' : ' style="--h:' + COLS[k].h + '"') + ' aria-hidden="true"></i>'; }
  var LV = ['not yet', 'contributed', 'led it'];

  var h = '<div class="sk-h"><span></span>' + COLS.map(function (c) { return '<span class="sk-c" style="--h:' + c.h + '"><b>' + c.n + '</b><small><span class="rr">' + c.s.split(' · ')[0] + ' · </span>' + c.s.split(' · ')[1] + '</small></span>'; }).join('') + '</div>';
  ROWS.forEach(function (r, i) {
    h += '<button type="button" class="sk-r' + (r.ramp ? ' ramp' : '') + (i === 0 ? ' on' : '') + '" data-r="' + i + '" aria-pressed="' + (i === 0) + '">' +
      '<span class="sk-l"><b>' + r.t + '</b>' + (r.ramp ? '<small>Where I would ramp</small>' : '') + '</span>' +
      r.lv.map(function (l, k) { return '<span class="sk-x l' + l + '" style="--h:' + COLS[k].h + '" title="' + COLS[k].n + ': ' + LV[l] + '">' + dot(l, k) + '</span>'; }).join('') + '</button>';
  });
  h += '<div class="sk-key"><span>' + dot(2) + 'Led it</span><span>' + dot(1) + 'Contributed</span><span>' + dot(0) + 'Not yet</span></div>';
  root.innerHTML = h;

  function show(i) {
    sel = i; var r = ROWS[i];
    Array.prototype.forEach.call(root.querySelectorAll('.sk-r'), function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    var list = '';
    r.lv.forEach(function (l, k) { if (l && r.ev[k]) list += '<li class="e' + l + '">' + dot(l, k) + '<b>' + COLS[k].n + '</b><span>' + r.ev[k] + '</span></li>'; });
    if (r.gap) list = '<li class="gap"><span>' + r.gap + '</span></li>';
    panel.innerHTML = '<section class="blk lead" data-pv="mine" data-ch="6"><header><div class="tt"><h4>' + r.t + '</h4></div><span class="pv pv-mine">My call</span></header>' +
      '<p class="need">' + r.need + '</p><ul class="evl">' + list + '</ul></section>' +
      '<p class="quiet">This is my own account of each role. I can go deeper on any row.</p>';
    if (tag) tag.textContent = (i + 1) + ' of ' + ROWS.length;
  }
  root.addEventListener('click', function (e) { var b = e.target.closest('.sk-r'); if (b) show(parseInt(b.getAttribute('data-r'), 10)); });
  root.addEventListener('mouseover', function (e) { var b = e.target.closest ? e.target.closest('.sk-r') : null; if (b) { var i = parseInt(b.getAttribute('data-r'), 10); if (i !== sel) show(i); } });
  show(0);

})();
