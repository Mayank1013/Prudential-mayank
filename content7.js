/* content7.js: the AI-first lens. One extra tab on the Answer and on each task: where AI does the work in the
   solution, where a human stays in charge, and how it gets better. Teal marks "AI in the product".
   Loads after content6.js. */
(function () {
  var CH = window.CH;
  if (!CH) return;

  function sq(n) { var s = '', i; for (i = 1; i <= 3; i++) s += '<i' + (i <= n ? ' class="on"' : '') + '></i>'; return s; }
  /* rows: [use, what it does, level 1..3, level label, how it gets better] */
  function tbl(third, rows, num) {
    return '<div class="aitbl">' + rows.map(function (r, n) {
      return '<div class="ar"><div class="a1"><b>' + (num ? '<s class="n">' + (n + 1) + '</s>' : '') + r[0] + '</b><span class="lv" aria-label="' + r[3] + '">' + sq(r[2]) + '<em>' + r[3] + '</em></span></div>' +
        '<p>' + r[1] + '</p><p class="gb"><i>' + third + '</i>' + r[4] + '</p></div>';
    }).join('') + '</div>';
  }

  /* ---------- exhibits: where AI goes, drawn on the solution ---------- */
  var INK = '#111214', MUT = '#80848E', AIC = '#2D7FE0', LN = '#E3E3DF', WIRE = '#6BA7F0', uidN = 0;
  function wrap(w, h, label, inner) {
    var u = 'q' + (++uidN);
    inner = inner.replace(/url\(#(ma|mt)\)/g, 'url(#cm' + u + ')')
      .replace(/<rect (?![^>]*\brx=)/g, '<rect rx="11" ')
      .replace(/<rect ([^>]*?)fill="#fff"((?![^>]*stroke-dasharray)[^>]*)\/>/g, '<rect $1fill="#fff"$2 filter="url(#sh' + u + ')"/>');
    return '<div class="xb" style="padding:10px 16px 12px"><svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" aria-label="' + label + '" font-family="Inter, system-ui, sans-serif">' +
      '<defs><marker id="cm' + u + '" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse"><circle cx="4" cy="4" r="3" fill="#fff" stroke="' + AIC + '" stroke-width="1.2"/></marker>' +
      '<filter id="sh' + u + '" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#111214" flood-opacity=".10"/></filter></defs>' + inner + '</svg></div>';
  }
  function bx(x, y, w, h, o) { o = o || {}; return '<rect x="' + x + '.5" y="' + y + '.5" width="' + w + '" height="' + h + '" fill="' + (o.f || '#fff') + '" stroke="' + (o.s || LN) + '"' + (o.d ? ' stroke-dasharray="4 3"' : '') + '/>'; }
  function tx(x, y, t, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.z || 11.5) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || INK) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + '>' + t + '</text>'; }
  function mk(x, y, n) { return '<rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="18" height="18" rx="6" fill="' + AIC + '"/>' + tx(x, y + 4, n, { z: 11, w: 700, c: '#fff', a: 'middle' }); }
  function ln(d, o) { o = o || {}; return '<path d="' + d + '" fill="none" stroke="' + (o.c && o.c !== AIC ? o.c : WIRE) + '" stroke-width="1.4"' + (o.d ? ' stroke-dasharray="4 3"' : '') + (o.nh ? '' : ' marker-start="url(#ma)" marker-end="url(#ma)"') + '/>'; }
  function legend(y, items) {
    return items.map(function (t, i) { var x = i * 160; return mk(x + 9, y, i + 1) + tx(x + 24, y + 4, t, { z: 11, c: MUT }); }).join('');
  }
  function band(y, h, a, b) {
    return '<rect x="0.5" y="' + y + '.5" width="639" height="' + h + '" rx="12" fill="#EEF5FD" stroke="#BBD8F7"/>' + tx(14, y + 20, 'Gets better', { w: 600, c: '#1B5DB4' }) + tx(94, y + 20, a) + (b ? tx(12, y + 38, b, { z: 10.5, c: MUT }) : '');
  }

  /* task 1: the architecture, with the four places AI works */
  var T1 = wrap(640, 318, 'The solution architecture with four places AI works: evidence score at the router, consent wording and partner watch at the gateway, and the underwriter co-pilot on Amber and Red cases.',
    tx(0, 14, 'Partners', { z: 11, w: 600, c: MUT }) + tx(176, 14, 'Gateway', { z: 11, w: 600, c: MUT }) + tx(350, 14, 'Router', { z: 11, w: 600, c: MUT }) + tx(484, 14, 'Lanes', { z: 11, w: 600, c: MUT }) +
    [['Telecom and device', 'identity and fraud'], ['Bureau, alternate data', 'risk tier'], ['ABHA records', 'opt-in accelerator']].map(function (p, i) {
      var y = 26 + i * 68; return bx(0, y, 140, 52, { d: i === 2 }) + tx(12, y + 22, p[0], { w: 600 }) + tx(12, y + 38, p[1], { z: 10.5, c: MUT }) + ln('M141,' + (y + 26) + ' H175');
    }).join('') +
    bx(176, 26, 150, 188, { f: '#F3F2ED' }) + tx(188, 50, 'Partner gateway', { w: 650 }) +
    tx(188, 80, 'Consent, per partner', { z: 10.5, c: MUT }) + tx(188, 104, 'One adapter each', { z: 10.5, c: MUT }) + tx(188, 128, '2-second budget', { z: 10.5, c: MUT }) + tx(188, 152, 'Circuit breaker', { z: 10.5, c: MUT }) + tx(188, 200, 'Built once, reused', { z: 10.5, w: 600 }) +
    mk(312, 76, 2) + mk(312, 148, 4) +
    ln('M327,122 H349') +
    '<rect x="350" y="84" width="100" height="76" rx="14" fill="' + INK + '"/>' + tx(362, 108, 'Router', { w: 650, c: '#fff' }) + tx(362, 126, 'Evidence score', { z: 10.5, c: '#C9CEDA' }) + tx(362, 142, 'sets the lane', { z: 10.5, c: '#C9CEDA' }) + mk(444, 84, 1) +
    [['Green', '#3F8F66'], ['Unscored', '#7C8396'], ['Amber', '#B8812A'], ['Red', '#C8472B']].map(function (l, i) {
      var y = 26 + i * 54; return bx(484, y, 156, 40, { s: LN }) + '<circle cx="502" cy="' + (y + 20) + '" r="4.5" fill="' + l[1] + '"/>' + tx(515, y + 24, l[0], { w: 600 }) + ln('M451,122 C468,122 466,' + (y + 20) + ' 483,' + (y + 20));
    }).join('') + mk(630, 160, 3) +
    band(232, 46, '90-day claims, the 5% holdout and underwriter edits retrain 1 and 3.', 'A new model ships only after it beats the old one in shadow.') +
    legend(302, ['Evidence score', 'Consent wording', 'Underwriter co-pilot', 'Partner watch']));

  /* task 2: the funnel, with the four places AI works */
  var T2 = wrap(640, 318, 'The conversion funnel with four places AI works: an analyst agent across the funnel, call-reason clustering at step-up, drift watch at payment and a claims linker from early claims back to the application.',
    ['Quote', 'Application', 'Partner check', 'Step-up', 'Payment', 'Early claim'].map(function (n, i) {
      var x = i * 108; return bx(x, 62, 96, 44, { f: i === 5 ? '#F3F2ED' : '#fff' }) + tx(x + 48, 89, n, { w: 600, a: 'middle' }) + (i < 5 ? ln('M' + (x + 97) + ',84 H' + (x + 107)) : '');
    }).join('') +
    ln('M588,60 V36 H162 V58', { c: AIC }) + mk(375, 36, 4) + tx(375, 24, 'Joins early claims to the application', { z: 10.5, c: MUT, a: 'middle' }) +
    '<path d="M114,114 V122 H534 V114" fill="none" stroke="' + AIC + '" stroke-width="1.3"/>' + mk(324, 122, 1) + tx(324, 146, 'Splits the 9 points by lane and cell, then drafts the likeliest causes', { z: 10.5, c: MUT, a: 'middle' }) +
    bx(300, 172, 150, 48, { d: true }) + tx(312, 194, 'Support calls, +45%', { w: 600, z: 11 }) + tx(312, 210, 'grouped by reason, daily', { z: 10.5, c: MUT }) + mk(300, 172, 2) +
    bx(468, 172, 172, 48, { d: true }) + tx(480, 194, 'Conversion by cell', { w: 600, z: 11 }) + tx(480, 210, 'pages the owner on a drop', { z: 10.5, c: MUT }) + mk(468, 172, 3) +
    band(240, 46, 'Rejected causes, script changes, the 5% holdout and reviewed matches feed back.', 'Each loop makes the next diagnosis faster than this one.') +
    legend(306, ['Analyst agent', 'Call-reason clustering', 'Drift watch', 'Claims linker']).replace(/<rect x="(\d+)" y="(\d+)" width="18" height="18" fill="#0E6F7A"\/><text[^>]*>(\d)<\/text>/g, function (m, x, y, d) { return m; }));

  /* task 3: value to AI against data readiness */
  function pt(x, y, l, name, funded, note) {
    return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (funded ? AIC : '#fff') + '" stroke="' + (funded ? AIC : MUT) + '" stroke-width="1.5"' + (funded ? '' : ' stroke-dasharray="3 2"') + '/>' +
      tx(x, y + 4, l, { z: 11, w: 700, c: funded ? '#fff' : MUT, a: 'middle' }) + tx(x + 18, y + 1, name, { w: 650, z: 11.5 }) + (note ? tx(x + 18, y + 15, note, { z: 10.5, c: MUT }) : '');
  }
  var T3 = wrap(640, 318, 'Options plotted by value to AI against data readiness. The gateway and a second fraud partner sit top right and are funded. ABHA sits top left and returns once consent completion rises. The bespoke e-pharmacy sits low and is benched.',
    '<rect x="40.5" y="10.5" width="599" height="250" fill="#fff" stroke="' + LN + '"/>' +
    '<line x1="340" y1="10" x2="340" y2="260" stroke="' + LN + '"/><line x1="40" y1="135" x2="640" y2="135" stroke="' + LN + '"/>' +
    '<rect x="341" y="11" width="298" height="123" fill="#EEF5FD"/>' +
    tx(52, 30, 'Prepare, then return', { z: 10.5, c: '#9AA0AD' }) + tx(628, 30, 'Fund now', { z: 10.5, w: 650, c: '#1B5DB4', a: 'end' }) + tx(52, 252, 'Bench', { z: 10.5, c: '#9AA0AD' }) + tx(628, 252, 'Cheap, but small', { z: 10.5, c: '#9AA0AD', a: 'end' }) +
    pt(450, 66, 'A', 'Partner gateway', true, 'feature store for every model') +
    pt(380, 112, 'C', 'Second fraud partner', true, 'a challenger to test against') +
    pt(96, 82, 'B', 'ABHA records', false, 'thin consent data today') +
    pt(110, 208, 'D', 'Bespoke e-pharmacy', false, 'teaches no model anything') +
    ln('M112,124 H300', { d: true }) + tx(206, 117, 'returns as consent grows', { z: 10.5, c: MUT, a: 'middle' }) +
    tx(340, 282, 'Data ready today  →', { z: 11, c: MUT, a: 'middle' }) +
    '<text x="14" y="135" font-size="11" fill="' + MUT + '" text-anchor="middle" transform="rotate(-90 14 135)">Value to AI  →</text>' +
    '<circle cx="9" cy="304" r="6" fill="' + AIC + '"/>' + tx(22, 308, 'Funded', { z: 11, c: MUT }) + '<circle cx="90" cy="304" r="6" fill="#fff" stroke="' + MUT + '" stroke-dasharray="3 2"/>' + tx(103, 308, 'Benched', { z: 11, c: MUT }));

  CH[2].exAI = { n: '2b', title: 'Where AI works in the design', tag: 'Illustrative sketch', html: T1 };
  CH[3].exAI = { n: '3b', title: 'Where AI works in the diagnosis', tag: 'Illustrative sketch', html: T2 };
  CH[4].exAI = { n: '4b', title: 'Value to AI against data readiness', tag: 'Illustrative, my judgement', html: T3 };

  var NOTE = 'Not asked for. Added because the company builds AI first: where AI does the work in this answer, where a person stays accountable, and how it improves.';

  /* ---------- the answer, across all three tasks ---------- */
  CH[1].tabs.push({
    label: 'AI-first', ref: 'Added by me', task: NOTE,
    blocks: [
      { pv: 'aif', t: 'Three rules for an AI-first company', i: [
        '<b>AI proposes, a named human disposes.</b> Every model output has an owner who can overrule it.',
        '<b>No model in the decision path</b> without a shadow run, a rollback and a reason code.',
        '<b>Every output is an event</b> in the decision log, so each one can be replayed and audited.'
      ] },
      { pv: 'aif', t: 'Where it works, task by task', i: [
        '<b>Task 1.</b> Evidence score, consent wording, underwriter co-pilot, partner watch.',
        '<b>Task 2.</b> Analyst agent, call-reason clustering, drift watch, claims linker.',
        '<b>Task 3.</b> The gateway is the feature store. The second fraud partner is a challenger.'
      ] }
    ]
  });

  /* ---------- task 1: design ---------- */
  CH[2].tabs.push({
    label: 'AI-first', ref: 'Added by me', task: NOTE, ai: true,
    blocks: [
      { pv: 'aif', k: 'aitbl', t: 'Where AI does the work', html: tbl('Gets better', [
        ['Evidence score', 'One score per lane from the partner signals, with reason codes.', 3, 'Acts, within limits I set',
          'Claims and the 5% holdout retrain it. It ships only if it beats the old one in shadow.'],
        ['Consent and “why we ask”', 'A language model drafts each prompt from a DPO-approved template.', 1, 'Assists',
          'Drop-off by language and screen shows which wording to test.'],
        ['Underwriter co-pilot', 'Summarises an Amber or Red case and drafts the call script.', 1, 'Assists',
          'Every edit or override becomes a training pair.'],
        ['Partner watch', 'Tracks match rate, latency and drift per partner; trips the circuit breaker.', 3, 'Acts, with an alert',
          'Each timeout becomes a labelled case for the next vendor review.']
      ], true) },
      { pv: 'aif', k: 'why', t: 'Where a person stays in charge', i: [
        '<b>Thresholds and lane rules.</b> A named owner changes them weekly, with the numbers in front of them.',
        '<b>Every decline or held payout.</b> A person signs it, with the reason codes the model gave.',
        '<b>No language model sets a price or a lane.</b> It writes and summarises. It never decides.'
      ] }
    ]
  });

  /* ---------- task 2: diagnose ---------- */
  CH[3].tabs.push({
    label: 'AI-first', ref: 'Added by me', task: NOTE, ai: true,
    blocks: [
      { pv: 'aif', k: 'aitbl', t: 'Where AI does the work', html: tbl('Gets better', [
        ['Analyst agent', 'Runs the lane-by-cell split and drafts the five likeliest causes, with charts.', 1, 'Assists',
          'Causes I reject are logged, so it stops proposing them.'],
        ['Call-reason clustering', 'Groups the +45% support calls by why people rang, within a day.', 2, 'Recommends',
          'A cluster that grows after a script change shows what still fails.'],
        ['Drift watch', 'Pages the owner when a cell’s conversion drops, so no rollout is judged at 100%.', 3, 'Acts, with an alert',
          'Thresholds are tuned from the 5% holdout, cell by cell.'],
        ['Claims linker', 'Matches early claims to their application, even with messy identifiers.', 2, 'Recommends',
          'A person reviews low-confidence matches. Verdicts retrain it.']
      ], true) },
      { pv: 'aif', k: 'why', t: 'Where a person stays in charge', i: [
        '<b>The verdict per cell.</b> Legitimate filtering or false positive is my call, made on reviewed cases.',
        '<b>Nothing is relaxed</b> on a model’s say-so alone. Each change can be reversed in a day.',
        '<b>Customer-facing text</b> is a template a person approved. The model only fills the blanks.'
      ] }
    ]
  });

  /* ---------- task 3: prioritise ---------- */
  CH[4].tabs.push({
    label: 'AI-first', ref: 'Added by me', task: NOTE, ai: true,
    blocks: [
      { pv: 'aif', k: 'aitbl', t: 'How much each option helps AI', html: tbl('Because', [
        ['A · Partner gateway', 'The feature store: one clean, consented, logged signal stream for every model.', 3, 'Fund',
          'Each new partner is a new feature, not a new project.'],
        ['C · Second fraud partner', 'A challenger model. Where two signals disagree, the disagreement is a signal.', 2, 'Fund',
          'Champion and challenger run in shadow; the better earns the traffic.'],
        ['B · ABHA records', 'High value, thin data: low consent completion starves any model.', 3, 'Bench',
          'Returns when a pilot reaches 50% consent completion with the gateway live.'],
        ['D · Bespoke e-pharmacy', 'A custom build teaches no model anything. Buy it later if demand shows up.', 1, 'Bench',
          'No data flywheel until a gateway exists.']
      ]) },
      { pv: 'aif', k: 'why', t: 'Business case first, AI second', i: [
        '<b>Funding is a human call</b> against a business case: cost per call, expected loss avoided, and the date I would stop.',
        '<b>AI leverage breaks ties. It is not the plan.</b> A build that does not move the clean-issuance rate is not funded for being AI.',
        '<b>Governance before scale.</b> A model owner, a rollback and an audit trail exist before a second model ships.'
      ] }
    ]
  });
})();
