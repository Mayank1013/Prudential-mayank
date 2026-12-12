/* Revamp layer: tones, journey map, metric cards, mail-style note. Patches window.CH after content4.js. */
(function () {
  'use strict';
  var CH = window.CH;
  function find(ci, title) { var r = null; CH[ci].tabs.forEach(function (t) { t.blocks.forEach(function (b) { if (b.t === title) r = b; }); }); return r; }
  function tone(ci, title, t) { var b = find(ci, title); if (b) b.tone = t; }
  function tab(ci, prefix) { return CH[ci].tabs.filter(function (t) { return t.label.indexOf(prefix) === 0; })[0]; }
  function drop(t, pred) { t.blocks = t.blocks.filter(function (b) { return !pred(b); }); }

  /* no decorative motifs */
  for (var i = 1; i <= 6; i++) if (CH[i]) CH[i].motif = null;

  /* tones: green = outcome, yellow = highlight or progress, red = risk */
  tone(3, 'First three partners, one job each', 'y');
  tone(3, 'Four lanes, set by evidence', 'y');
  tone(3, 'Consent under DPDP and IRDAI', 'r');
  tone(3, 'Thin files in Tier-2/3', 'r');
  tone(3, 'Partner timeouts', 'r');
  tone(4, 'Order of work', 'y');
  tone(4, 'Where I expect the damage', 'r');
  tone(4, 'Actions, in order', 'g');
  tone(4, 'Safety check', 'r');
  tone(4, 'Feedback from real claims', 'y');
  tone(5, 'Build A and C. Defer B and D.', 'g');
  tone(5, 'Four criteria, weighted', 'y');
  tone(5, 'What the scorecard shows', 'g');
  tone(6, 'Stop the bleed: 48 hours', 'r');
  tone(6, 'Learn: the first two weeks', 'y');
  tone(6, 'Prove and build: 90 days to the quarter', 'g');

  /* ---------- Task 1: illustrative journey map, first in the tab ---------- */
  var IC = {
    quote: '<rect x="5" y="4" width="14" height="16"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    consent: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    signals: '<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a5.9 5.9 0 000 8.4M16.2 7.8a5.9 5.9 0 010 8.4M4.8 4.8a10.2 10.2 0 000 14.4M19.2 4.8a10.2 10.2 0 010 14.4"/>',
    lane: '<path d="M4 12h6l4-6h6M10 12l4 6h6"/><path d="M17 3.5l3 2.5-3 2.5M17 15.5l3 2.5-3 2.5"/>',
    pay: '<rect x="3" y="6" width="18" height="13"/><path d="M3 10h18M7 15h4"/>',
    issue: '<circle cx="12" cy="9.5" r="5.5"/><path d="M9.5 9.5l2 2 3-3.4M9 14.5L8 21l4-2 4 2-1-6.5"/>',
    look: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3.2 2"/>'
  };
  function step(n, k, t, s) { return '<div class="js"><div class="jc"><svg viewBox="0 0 24 24" aria-hidden="true">' + IC[k] + '</svg></div><em>' + n + '</em><b>' + t + '</b><span>' + s + '</span></div>'; }
  var journey = '<div class="jm"><div class="jrow">' +
    step(1, 'quote', 'Quote', 'Basic details, no long form') +
    step(2, 'consent', 'Consent', 'One clear opt-in per partner') +
    step(3, 'signals', 'Signals', 'Partners called together, 2s budget') +
    step(4, 'lane', 'Lane', 'Router picks one of four') +
    step(5, 'pay', 'Pay', 'Authorised now, captured on issue') +
    step(6, 'issue', 'Issue', 'Policy issued') +
    step(7, 'look', 'Free-look', '30 days, post-issue checks') +
    '</div><div class="jlab">At step 4, each applicant lands in one lane</div><div class="jlanes">' +
    '<div class="jl g"><b>Green</b><span>Straight through. Issued in minutes.</span></div>' +
    '<div class="jl n"><b>Unscored</b><span>Issued with a sum-insured cap. Checked in free-look.</span></div>' +
    '<div class="jl y"><b>Amber</b><span>One targeted test, then issued.</span></div>' +
    '<div class="jl r"><b>Red</b><span>Specific proof asked. Human review.</span></div>' +
    '</div><div class="jfoot">Illustrative. Timings and lane shares are assumptions to tune in shadow mode.</div></div>';
  var jt = tab(3, '2');
  var oldJ = jt.blocks.filter(function (b) { return b.k === 'ill'; })[0];
  drop(jt, function (b) { return b.k === 'ill'; });
  jt.blocks.unshift({ pv: 'ai', k: 'ill', t: 'The journey, step by step (illustrative)', html: journey });

  /* ---------- Task 1: metric cards with icons ---------- */
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z"/></svg>';
  var SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true" class="sh"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>';
  var cards = '<div class="mc">' +
    '<div class="mcard y big"><div class="mi">' + STAR + '</div><div><em>North star</em><b>Clean issuance rate</b><p>Policies issued per 100 quotes with no fraud-attributed claim in the first 90 days.</p><small>Rises only when conversion and quality rise together.</small></div></div>' +
    '<div class="mcard r"><div class="mi">' + SHIELD + '</div><div><em>Guardrail 1</em><b>Early-claim loss ratio</b><p>90-day loss ratio on non-disclosure-attributed claims.</p><small>Fraud cannot be bought back with friction.</small></div></div>' +
    '<div class="mcard g"><div class="mi">' + SHIELD + '</div><div><em>Guardrail 2</em><b>Step-up drop-off</b><p>Share of Unscored, Amber and Red applicants who abandon, read with the false-positive rate.</p><small>Friction cannot be bought with fraud.</small></div></div>' +
    '</div>';
  var mt = tab(3, '4');
  drop(mt, function (b) { return b.t === 'North star: clean issuance rate' || b.t === 'Guardrail 1: early-claim loss ratio' || b.t === 'Guardrail 2: step-up drop-off' || b.t === 'Why paired' || b.k === 'ill'; });
  mt.blocks.unshift({ pv: 'mine', k: 'cards', t: 'One north star, two guardrails', html: cards });

  /* ---------- Task 3: the note, as an email ---------- */
  var nt = tab(5, '3');
  drop(nt, function (b) { return b.letter || b.k === 'ill'; });
  var mail = '<div class="mail"><div class="mt"><i></i><i></i><i></i><span>New message</span></div>' +
    '<div class="mh"><div class="mr"><em>From</em><span>Mayank</span></div><div class="mr"><em>To</em><span>Chief Underwriting Officer; VP Partnerships</span></div><div class="mr"><em>Subject</em><b>Q3: funding C then A. ABHA waits for one trigger</b></div></div>' +
    '<div class="mb"><p>Hi,</p><p>For Q3 I am funding C (a second fraud vendor) and A (the partner gateway), and deferring B (ABHA) and D (e-pharmacy).</p>' +
    '<ul><li><b>Why C and A:</b> C lifts coverage where our vendor matches only 50% in Tier-2/3. A makes consent logs audit-ready before DPDP’s May 2027 deadline.</li>' +
    '<li><b>Why B waits:</b> only about 25% complete OTP consent today, and a blocking step would repeat the conversion damage we are fixing.</li>' +
    '<li><b>What brings it back:</b> a pilot cohort at 50% or more consent, with A live.</li></ul>' +
    '<p>Please confirm this order, and tell me which chronic-care riders to prepare first.</p><p class="sg">Mayank</p></div></div>';
  nt.blocks.unshift({ pv: 'mine', k: 'mail', t: 'The note, as I would send it', html: mail });
})();
