/* v5: Answer + Framework become one page; chapters renumbered; copy tightened. */
(function () {
  var C = window.CH, A = C[1], F = C[2];

  function trim(s) {
    var m = s.match(/^(<b>[\s\S]*?<\/b>)\s*([\s\S]*)$/);
    if (!m || m[2].length < 130) return s;
    var sn = m[2].match(/[^.!?]+[.!?]+(\s|$)/g);
    if (!sn) return s;
    var keep = [sn[0].trim()];
    sn.slice(1).forEach(function (x) { if (/^\s*Owner/.test(x)) keep.push(x.trim()); });
    return m[1] + ' ' + keep.join(' ');
  }
  function trimTabs(ch) {
    ch.tabs.forEach(function (t) {
      t.blocks.forEach(function (b) {
        if (/^(more|ex|why|refs)$/.test(b.k || '') || b.act || b.html || b.letter || !b.i) return;
        b.i = b.i.map(trim);
      });
    });
  }

  /* ---------- the one-page answer: rows hand over to the three tasks ---------- */
  var rows = [
    { n: 1, go: 2, b: 'Design', p: 'Three partners, four lanes, one two-second budget.', s: 'North star: clean issuance rate.' },
    { n: 2, go: 3, b: 'Diagnose', p: 'Split the 9 points by lane before touching the engine.', s: 'Judged against a 5% holdout, then 90-day claims.' },
    { n: 3, go: 4, b: 'Prioritise', p: 'Fund a second fraud partner on a new gateway. Bench ABHA and pharmacy.', s: 'ABHA returns at 50% consent completion.' }
  ];
  var ansHtml = '<div class="ans">' + rows.map(function (r) {
    return '<button class="ans-r" data-go="' + r.go + '" aria-label="Open Task ' + r.n + ', ' + r.b + '"><i>' + r.n + '</i><div><b>' + r.b + '</b><p>' + r.p + '</p><small>' + r.s + '</small></div>' +
      '<span class="ans-go"><pre class="flow" data-flow="13" aria-hidden="true"></pre><em>Task ' + r.n + '</em></span></button>';
  }).join('') + '<div class="ans-foot">The promise: verify me and I buy in minutes. If you cannot, ask only what you need.</div></div>';

  var gridHtml = F.exhibit.html;
  var terrHtml = '<div class="xb" style="padding:0"><svg id="tSvg" viewBox="0 0 560 200" width="100%" style="display:block" role="img" aria-label="Dot terrain of applicants by risk. Dragging the threshold changes who is stepped up."></svg>' +
    '<div class="t-row"><span>Low risk</span><input id="tThr" type="range" min="5" max="95" step="1" value="58" aria-label="Risk threshold"><span>High risk</span></div>' +
    '<div class="rds"><div class="rd"><span>Fraud caught</span><b id="tR1">0%</b></div><div class="rd"><span>Genuine stepped up</span><b id="tR2" style="color:#C8472B">0%</b></div><div class="rd"><span>Fraud missed</span><b id="tR3">0%</b></div></div>' +
    '<div class="lgd"><span><i style="background:#C7CEDB"></i>Passes instantly</span><span><i style="background:#C8472B"></i>Genuine, stepped up</span><span><i style="background:#14171F"></i>Fraud, caught</span><span><i style="width:6px;height:6px;border:1.2px solid #14171F"></i>Fraud, missed</span></div>' +
    '<div class="foot"><span>Drag the threshold. Distributions are illustrative, not data.</span></div></div>';


  var ans = {
    key: 'summary', num: 1, label: 'Answer',
    head: A.head,
    brief: [
      ['Situation', 'A 25-question form loses buyers and still misses fraud.'],
      ['Call', 'Route by evidence and exposure. Diagnose the drop before changing the engine.'],
      ['Ask', 'Four decisions. See the Decisions tab.']
    ],
    exhibit: { n: 1, title: 'The answer on one page', tag: 'Open a task', html: ansHtml },
    tabs: [
      { label: 'Decisions', blocks: [
        { pv: 'mine', t: 'Four decisions needed', i: [
          '<b>1. Relax one segment.</b> Individual, under 35, low sum insured, no match. Owner: Chief Underwriting Officer. Reversible in a day.',
          '<b>2. Fund the gateway and a second fraud partner.</b> Bench ABHA and pharmacy. Owner: VP Partnerships.',
          '<b>3. Review per-partner consent design before build.</b> Owner: Compliance.',
          '<b>4. Name one owner for the 90-day claims join.</b> Owner: Chief Underwriting Officer.'] }
      ] },
      { label: 'Framework', blocks: [
        { pv: 'mine', k: 'ill', t: 'The friction grid', html: gridHtml },
        { pv: 'mine', t: 'Five rules', i: [
          '<b>Lane = evidence lane,</b> plus one step for high exposure when evidence is not clean.',
          '<b>Step up before declining.</b> No decline rests on one partner signal.',
          '<b>Red is for a flag, never a gap.</b> Missing data goes to Unscored or Amber.',
          '<b>Every relaxed cell has a revert condition,</b> checked daily for two weeks.',
          '<b>Every build has a trigger.</b> Miss it two quarters running and it is dropped.'] }
      ] },
      { label: 'Trade-off', blocks: [
        { pv: 'mine', k: 'ill', t: 'Who gets stepped up', html: terrHtml },
        { pv: 'mine', t: 'The trade', i: ['<b>Every threshold trades two errors.</b> Raise it and more fraud passes. Lower it and more genuine buyers are stepped up.'] }
      ] },
      { label: 'Principles', blocks: [
        { pv: 'mine', t: 'Six tenets', i: [
          '<b>Friction is a price.</b> Charge it only against evidence.',
          '<b>Unknown is not guilty.</b> A thin file is missing data, not bad data.',
          '<b>Know which doors swing both ways.</b> Step-ups are reversible. Declines are not.',
          '<b>Run on inputs, judge on outputs.</b> Steer on lane mix this week. Confirm with claims in 90 days.',
          '<b>Consent is a feature.</b> Buyers who understand what is shared complete more often.',
          '<b>Foundation before feature.</b> The gateway makes every later partner cheaper.'] },
        { pv: 'mine', t: 'Ideas I borrowed', i: [
          '<b>Grove, paired indicators.</b> Every metric gets a counter-metric: one north star, two guardrails.',
          '<b>Grove, the limiting step.</b> Fix the stage that throttles output: the split behind the 9 points.',
          '<b>One-way and two-way doors.</b> Reversible calls move fast under one owner.',
          '<b>Working backwards.</b> Start from the customer promise, then build the engine.',
          '<b>Sutherland, inspect and adapt.</b> The 48-hour and 90-day loops.',
          '<b>Drucker, planned abandonment.</b> B and D are deferred, each with a trigger.',
          '<b>Doerr, objectives and key results.</b> One objective, measurable results.'] }
      ] },
      { label: 'Customers', blocks: [
        { pv: 'mine', t: 'What each customer feels', i: [
          '<b>Priya, 26, Pune.</b> Verified in two seconds. Issued in minutes. No tests, no call.',
          '<b>Ramesh, 31, Nagpur.</b> New number, no warning. Six questions, covered, checked inside free-look.',
          '<b>Anita, 44, Mumbai.</b> One short call, same day, with a plain reason. Nothing charged until it clears.',
          '<b>A device on four applications.</b> Asked for the specific proof that clears the flag, never blanket tests.'] },
        { pv: 'ai', t: 'The announcement, in one line', i: ['Today we stopped asking everyone 25 questions. Verify, and you buy in minutes. If we cannot, we ask only what we need.'] }
      ] }
    ]
  };

  /* ---------- tasks: tighter framing rows ---------- */
  var design = C[3], diag = C[4], prio = C[5], play = C[6];
  design.brief = [
    ['Given', 'A 25-question form loses young, healthy buyers and still misses fraud.'],
    ['Real problem', 'Not too many questions. No evidence to skip them with.'],
    ['Assumptions', 'Calls return in two seconds. Consent is per partner. After the moratorium, issuance is where fraud must be caught.']
  ];
  diag.brief = [
    ['Given', 'Flagged +28%, conversion down 9%, test calls up 45%.'],
    ['Real problem', 'Tell caught fraud from punished unknowns without waiting 90 days.'],
    ['Assumptions', 'One vendor sets tiers. Red means tests first. No match defaults to Amber or Red. No control group.']
  ];
  prio.brief = [
    ['Given', 'Four initiatives, bandwidth for two.'],
    ['Real problem', 'Pick the pair that compounds, not the biggest upside on paper.'],
    ['Assumptions', 'Bandwidth is fixed. DPDP core obligations start 13 May 2027. C can be built on A.']
  ];
  play.brief = [
    ['Principle', 'Reversible moves first and fast. Irreversible ones wait for evidence.'],
    ['Sequence', 'Stop the bleed, learn, then build.'],
    ['Review', 'One weekly page: north star, two guardrails, lanes changed.']
  ];
  [design, diag, prio, play].forEach(trimTabs);

  [design, diag, prio, play].forEach(function (c, k) { c.num = k + 2; c.exhibit.n = k + 2; });
  window.CH = [null, ans, design, diag, prio, play];

  /* what the answer says, carried onto each task page */
  window.HAND = {
    2: { n: 1, say: rows[0].p },
    3: { n: 2, say: rows[1].p },
    4: { n: 3, say: rows[2].p }
  };
})();
