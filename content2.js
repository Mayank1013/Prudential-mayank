(function () {
  var base = window.CH; // [null, design, diagnose, prioritise]

  /* ---------- patch the three working chapters ---------- */
  base[1].exhibit.n = 4; base[2].exhibit.n = 5; base[3].exhibit.n = 6;
  function dd(doItems, dontItems) {
    return { label: "Do and don't", blocks: [
      { pv: 'mine', k: 'do', t: 'Do', i: doItems },
      { pv: 'mine', k: 'dont', t: "Don't", i: dontItems }
    ]};
  }
  base[1].tabs.push(dd([
    'Start from the customer promise and work backwards to the signals.',
    'Gate speed on verified identity. Use risk as a lane, never as a verdict.',
    'Log consent per partner, with time and version, from day one.',
    'Set a two-second budget and a defined fallback before the first partner is live.'
  ], [
    "Don't ask the form to do a partner's job. Every question a signal can answer is friction we invented.",
    "Don't make ABHA a gate. It accelerates, it never blocks.",
    "Don't let a timeout stall checkout, and don't let it approve silently either.",
    "Don't decline on a single partner signal. Step up first."
  ]));
  base[2].tabs.push(dd([
    'Split the 9 points by lane and by cell before touching a threshold.',
    'Use proxies now: tele-underwriting outcomes, test results, 100-case manual reviews.',
    'Relax the segment that punishes unknowns. Keep the engine.',
    'Keep a 5% shadow holdout so there is something to compare against.'
  ], [
    "Don't roll back to zero. That hands the fraud back.",
    "Don't read the 28% as proof of accuracy, or the 9 points as the cost of doing business.",
    "Don't wait 90 days to act on a leak you can see today.",
    "Don't relax a cell without a daily revert condition."
  ]));
  base[3].tabs.push(dd([
    "Build C on A's gateway, so the second vendor is the first user of the foundation.",
    'Write the trigger for every deferral, in a form someone else can check.',
    'Tell the CUO in four sentences what is deferred, why, and what brings it back.',
    'Revisit the weights with the CUO. They are my judgement, and I expect to be challenged.'
  ], [
    "Don't fund the two with the most upside on paper. Fund the two that compound.",
    "Don't treat a deferral as a no. It is a not yet, with a trigger.",
    "Don't start the bespoke pharmacy build before the gateway exists.",
    "Don't make ABHA a Q3 gate to hit a coverage number."
  ]));


  /* ---------- task / solution / why, on every task tab ---------- */
  function tw(tab, label, ref, task, why) {
    tab.label = label; tab.ref = ref; tab.task = task;
    tab.blocks.push({ pv: 'mine', k: 'why', t: 'Why I built it this way', i: why });
  }
  var D = base[1].tabs, G = base[2].tabs, P3 = base[3].tabs;
  tw(D[0], '1 · Partners', 'Section 1 · Task 1',
    'Name three partner categories. For each, say what signal it provides and how that signal drives risk or personalisation.',
    ['<b>One job per partner</b> keeps every signal auditable. If a partner fails or is challenged, we know exactly which decision it touched.',
     '<b>Identity comes first</b> because it is the cheapest to verify and it gates speed. <b>Risk tier second,</b> because it prices the exposure. <b>ABHA third:</b> powerful, but at about 25% consent completion it cannot sit on the critical path.',
     '<b>Wearables wait.</b> They help wellness discounts, not underwriting, so they add cost without moving the north star.']);
  tw(D[1], '2 · Journey', 'Section 1 · Task 2',
    'Describe the dynamic user journey: which applicants go straight through, and which get targeted tests.',
    ['<b>Four lanes, not three.</b> A Green, Amber, Red scheme has no place for "we do not know". Without Unscored, thin-file buyers fall into Amber or Red, which is the failure the brief itself describes.',
     '<b>Payment is authorised, not captured,</b> so nobody is charged for a policy that may not issue.',
     '<b>Tests are targeted, never blanket.</b> Blanket tests are what generate calls about unnecessary tests.',
     '<b>The decision order is short and fixed,</b> so support, underwriting and an auditor can all read why an applicant landed where they did.']);
  tw(D[2], '3 · Risks', 'Section 1 · Task 3',
    'Name three risks, covering DPDP and IRDAI consent, thin-file Tier-2/3 users, and partner API timeouts, and say how each is handled.',
    ['<b>Consent is a product path, not a gate.</b> Refusing routes to the short form, so a privacy choice never ends a purchase.',
     '<b>I designed to the later DPDP date</b> (13 May 2027). Reworking consent after launch costs more than building it once.',
     '<b>Timeout behaviour is decided in advance,</b> so nobody improvises at checkout. Unscored is the neutral fallback: neither an approval nor a rejection.']);
  tw(D[3], '4 · Metrics', 'Section 1 · Task 4',
    'Choose one North Star metric and two guardrail metrics.',
    ['<b>One north star,</b> because a team with three goals optimises the easiest one. Clean issuance rate rises only when conversion and quality rise together.',
     '<b>Guardrails come as a pair,</b> each closing one way to cheat: friction cannot be bought with fraud, and fraud cannot be bought back with friction. This is Grove\'s paired-indicator rule.',
     '<b>The 90-day window</b> matches the early-claim data the brief provides, so the metric can actually be measured.']);
  tw(D[4], "Do and don't", 'Added by me',
    'Not asked for. Added so a reviewer can see what I would do and what I would refuse to do.',
    ['<b>A design is judged as much by what it refuses as by what it builds.</b> The refusals are the rules I would defend in an argument.']);

  tw(G[0], '1 · Diagnose', 'Section 2 · Task 1',
    'Give a step-by-step diagnostic plan, with the specific cuts you would make, to find what is behind the drop.',
    ['<b>Rule out artefacts first.</b> The cheapest explanation for a two-week movement is logging or traffic mix, not the engine.',
     '<b>Split by lane,</b> because conversion lost equals share moved times drop-off, and each term has a different fix.',
     '<b>Without claims, precision comes from proxies:</b> tele-underwriting outcomes, test results, manual review. 100 cases per cell shows a pattern. It does not prove a rate, and I say so.',
     '<b>The sliders are assumptions on purpose.</b> They show what would have to be true, rather than pretending to data we do not have.']);
  tw(G[1], '2a · Recover in 48h', 'Section 2 · Task 2, part one',
    'Give a 24 to 48 hour mitigation plan.',
    ['<b>The smallest reversible change first:</b> one segment, one daily check. A full rollback hands the fraud back. No change keeps punishing genuine buyers.',
     '<b>The shadow holdout</b> is the only way to know later whether the relaxed cells were right, because the 100% rollout left no control.',
     '<b>Support gets a script and reason codes now,</b> because the 45% rise in calls is a customer problem today, whatever the diagnosis later says.']);
  tw(G[2], '2b · 90-day loop', 'Section 2 · Task 2, part two',
    'Describe a feedback loop that uses 90-day early-claim data.',
    ['<b>Joining claims to the lane each applicant received</b> is the only ground truth. Everything before it is a proxy.',
     '<b>Cell-by-cell thresholds, with a challenger,</b> so one change cannot hide inside an average.',
     '<b>A monthly vendor review</b> makes false positives the vendor\'s problem as well as ours.']);
  tw(G[3], "Do and don't", 'Added by me',
    'Not asked for. Added to show the calls I would make under pressure.',
    ['<b>Pressure is when rules get bent,</b> so I wrote the refusals down in advance.']);

  tw(P3[0], '1 · Selection', 'Section 3 · Task 1',
    'Choose two of the four initiatives to fund this quarter.',
    ['<b>C fixes a leak that exists today:</b> a 50% match rate in Tier-2/3. <b>A compounds:</b> it makes C, and every later partner, cheaper and audit-ready.',
     '<b>B has the most upside on paper,</b> but it depends on adoption we do not control, at about 25% consent completion. That makes it a bet, not a build.',
     '<b>D is bespoke and legal-heavy</b> for a signal the gateway could carry later.']);
  tw(P3[1], '2 · Trade-offs', 'Section 3 · Task 2',
    'Show the trade-off framework behind the choice.',
    ['<b>Four criteria, with weights I can defend and the CUO can change.</b> The sliders let a reader re-weight and watch the ranking move.',
     '<b>ABHA\'s score hangs on one number,</b> consent completion. The exhibit shows where B overtakes A (about 72% at default weights), which turns a deferral into a trigger.',
     '<b>Effort is my estimate, not data,</b> and it is labelled that way.']);
  tw(P3[2], '3 · CUO note', 'Section 3 · Task 3',
    'Write a 3 to 4 sentence note to the CUO or VP Partnerships explaining the deferral and the trigger milestone.',
    ['<b>It leads with the decision and the reason,</b> then names the trigger, then asks for one thing. A senior reader can stop after the second sentence.',
     '<b>The trigger is measurable</b> (50% consent completion, gateway live), so the deferral reads as a plan, not a no.',
     '<b>It ends by asking for the CUO\'s steer,</b> which brings the decision-maker into the choice. Free discussion, a clear decision, full support.']);
  tw(P3[3], "Do and don't", 'Added by me',
    'Not asked for. Added so the deferrals come with their reasons.',
    ['<b>A deferral without a reason is a rejection.</b> These lines keep it a not yet.']);

  /* ---------- 01 The answer ---------- */
  var summary = {
    key: 'summary', num: '01', label: 'The answer',
    head: 'Make friction a price paid against <em>evidence</em>, not a tax paid by everyone.',
    brief: [
      ['Situation', 'We are adding partner signals to health-insurance underwriting. Today a 25-question form drives buyers away and still misses fraud.'],
      ['Complication', 'The first rollout flagged 28% more applications and cut conversion by 9 points, with no control group and no claims data to say which flags were right.'],
      ['Recommendation', 'Route each applicant by evidence and exposure, diagnose the drop before changing the engine, and fund the two builds that compound.'],
      ['Ask', 'Four decisions, listed under Decisions needed.']
    ],
    exhibit: {
      n: 2, title: 'The answer on one page', tag: 'Summary',
      html:
        '<div class="ans">' +
        '<div class="ans-r"><i>1</i><div><b>Design</b><p>Three partners, four lanes, one two-second budget.</p></div><small>Measured by one north star, clean issuance rate, and two guardrails.</small></div>' +
        '<div class="ans-r"><i>2</i><div><b>Diagnose</b><p>Split the 9 points by lane before touching the engine. Relax only the cells that punish unknowns.</p></div><small>Judged against a 5% shadow holdout, then 90-day claims.</small></div>' +
        '<div class="ans-r"><i>3</i><div><b>Prioritise</b><p>Fund the second fraud partner on a new gateway. Bench ABHA and the pharmacy build.</p></div><small>ABHA returns at 50% consent completion with the gateway live.</small></div>' +
        '<div class="ans-foot">The promise to the customer: if we can verify you, you buy in minutes. If we cannot, we ask only what we need.</div>' +
        '</div>'
    },
    tabs: [
      { label: 'Summary', blocks: [
        { pv: 'mine', t: 'Design: route by evidence', i: [
          '<b>Three partners, one job each.</b> Telecom and device for identity, bureau and alternate data for risk tier, ABHA as an opt-in accelerator.',
          '<b>Four lanes.</b> Green issues instantly. Unscored takes a short form with a capped sum insured. Amber gets one call. Red gets targeted tests, with payment authorised and not captured.',
          '<b>A two-second budget</b> with a timeout that falls to Unscored, so checkout never stalls.',
          '<b>One north star and two guardrails,</b> so neither conversion nor loss is bought at the other\'s expense.'
        ]},
        { pv: 'mine', t: 'Diagnose: find who the 9% is', i: [
          'The 28% is not a win and the 9 points are not a cost of doing business until the split by lane says so.',
          'Relax only individual plans, under 35, low sum insured, no match. Keep Red for floaters, high sum insured and flagged identities.',
          'Tie every lane to 90-day early-claim outcomes, and move thresholds cell by cell.'
        ]},
        { pv: 'mine', t: 'Prioritise: fund two, bench two', i: [
          '<b>Fund C and A.</b> A second fraud partner fixes the live leak in Tier-2/3, where today\'s match rate is 50%. The gateway makes every later partner cheap and consent audit-ready.',
          '<b>Bench B.</b> ABHA returns when a pilot shows 50% consent completion with the gateway live.',
          '<b>Bench D.</b> The pharmacy build waits for the gateway and a second bespoke request.'
        ]}
      ]},
      { label: 'Decisions needed', blocks: [
        { pv: 'mine', t: 'Four decisions', i: [
          '<b>1. Relax the step-up rules for one segment</b> (individual, under 35, low sum insured, no match). Owner: Chief Underwriting Officer. Reversible within a day.',
          '<b>2. Fund the gateway and a second fraud partner,</b> and bench ABHA and the pharmacy build. Owner: VP Partnerships.',
          '<b>3. Review the per-partner consent design</b> with Compliance and the data protection officer before build. Owner: Compliance.',
          '<b>4. Name one owner for the 90-day claims join</b> across Product, Data Science and Claims. Owner: Chief Underwriting Officer.'
        ]},
        { pv: 'ai', t: 'How I will report', i: ['One page each week: north star, both guardrails, lanes changed and lanes reverted.'] }
      ]},
      { label: 'Tasks, mapped', blocks: [
        { pv: 'ai', t: 'Where each task is answered', i: [
          '<b>Section 1, task 1, partners:</b> chapter 03 Design, tab 1.',
          '<b>Section 1, task 2, journey:</b> chapter 03 Design, tab 2.',
          '<b>Section 1, task 3, three risks:</b> chapter 03 Design, tab 3.',
          '<b>Section 1, task 4, north star and guardrails:</b> chapter 03 Design, tab 4.',
          '<b>Section 2, task 1, diagnostic plan:</b> chapter 04 Diagnose, tab 1.',
          '<b>Section 2, task 2, 48-hour plan and 90-day loop:</b> chapter 04 Diagnose, tabs 2a and 2b.',
          '<b>Section 3, task 1, selection:</b> chapter 05 Prioritise, tab 1.',
          '<b>Section 3, task 2, trade-off framework:</b> chapter 05 Prioritise, tab 2.',
          '<b>Section 3, task 3, note to the CUO:</b> chapter 05 Prioritise, tab 3.'
        ]},
        { pv: 'ai', t: 'How each task tab reads', i: ['The task as asked, the solution, then why I built it that way. The framework in chapter 02 and the playbook in chapter 06 sit around them.'] }
      ]},
      { label: 'Working backwards', blocks: [
        { pv: 'mine', t: 'What each customer experiences', i: [
          '<b>Priya, 26, Pune.</b> Verified in two seconds. Policy issued in minutes. No tests, no call.',
          '<b>Ramesh, 31, Nagpur.</b> A new phone number is not treated as a warning. He answers six questions and is covered, with a post-issue check inside the free-look window.',
          '<b>Anita, 44, Mumbai.</b> One short call the same day, with a plain reason. Nothing is charged until it clears.',
          '<b>An applicant whose device appears on four applications.</b> Asked for the specific proof that resolves the flag, never blanket tests.'
        ]},
        { pv: 'ai', t: 'The announcement, in one line', i: ['Today we stopped asking everyone 25 questions. If we can verify you, you buy in minutes. If we cannot, we ask only what we need.'] }
      ]}
    ]
  };

  /* ---------- 02 Framework ---------- */
  var fgData = {
    'low-clean': 'Verified, and a small exposure. Issue now. Any question here is pure friction.',
    'low-unknown': 'We know nothing, not that something is wrong. Short form, capped sum insured, post-issue check. A wrong call costs a small policy, not a customer.',
    'low-risky': 'Medium risk on a small policy. One tele-underwriting call settles it the same day.',
    'low-flagged': 'A flagged identity or high risk is the only place tests begin. Targeted tests, with payment authorised and not captured.',
    'high-clean': 'Verified evidence earns speed at any size. Exposure raises friction only when the evidence is not clean.',
    'high-unknown': 'A cap does not bind on a large policy, so we spend one call. A wrong yes is expensive. A call is cheap.',
    'high-risky': 'Medium risk on a large exposure moves up one lane, to targeted tests.',
    'high-flagged': 'Red stays Red. A large exposure with a flagged signal is the case the whole engine exists for.'
  };
  function cell(row, col, lane, name, desc) {
    var id = row + '-' + col;
    return '<button class="fg-cell" data-l="' + lane + '" data-id="' + id + '" data-n="' + fgData[id].replace(/"/g, '&quot;') + '"><b>' + name + '</b><span>' + desc + '</span></button>';
  }
  var framework = {
    key: 'framework', num: '02', label: 'Framework',
    head: 'Friction is a <em>price</em>. Charge it against evidence and exposure.',
    brief: [
      ['The question', 'How much friction does each applicant deserve, and who decides?'],
      ['The model', 'Evidence sets the starting lane. Exposure moves it up one step when the evidence is not clean.'],
      ['The test', 'Could we explain this rule to the customer on the phone and to the regulator in writing?'],
      ['The trade', 'Fraud caught and genuine customers lost, always read together.']
    ],
    exhibit: {
      n: 3, title: 'The friction grid', tag: 'Click a cell',
      html:
        '<div class="fg"><div class="fg-grid">' +
        '<div></div>' +
        '<div class="fg-h">Clean<small>All signals pass</small></div>' +
        '<div class="fg-h">Unknown<small>No match or timeout</small></div>' +
        '<div class="fg-h">Risky<small>Medium risk</small></div>' +
        '<div class="fg-h">Flagged<small>Identity flag or high risk</small></div>' +
        '<div class="fg-rl">Low exposure<small>Individual, low sum insured</small></div>' +
        cell('low', 'clean', 'green', 'Green', 'Issue now') +
        cell('low', 'unknown', 'unscored', 'Unscored', 'Short form, cap') +
        cell('low', 'risky', 'amber', 'Amber', 'One call') +
        cell('low', 'flagged', 'red', 'Red', 'Targeted tests') +
        '<div class="fg-rl">High exposure<small>Floater or high sum insured</small></div>' +
        cell('high', 'clean', 'green', 'Green', 'Issue now') +
        cell('high', 'unknown', 'amber', 'Amber', 'One call') +
        cell('high', 'risky', 'red', 'Red', 'Targeted tests') +
        cell('high', 'flagged', 'red', 'Red', 'Targeted tests') +
        '</div></div>' +
        '<div class="rt-note" id="fgN"></div>'
    },
    tabs: [
      { label: 'Tenets', blocks: [
        { pv: 'mine', t: 'Six tenets', i: [
          '<b>1. Friction is a price the customer pays.</b> Charge it only against evidence. It applies to every question and every test.',
          '<b>2. Unknown is not guilty.</b> A thin file is missing data, not bad data. It applies to Tier-2/3 buyers and new phone numbers.',
          '<b>3. Know which doors swing both ways.</b> A step-up is reversible and a decline is not. Reversible calls move fast. Irreversible ones need more evidence.',
          '<b>4. Run on inputs, judge on outputs.</b> Lane mix and match rate move this week. The claims verdict arrives in 90 days. Steer on the first and confirm with the second.',
          '<b>5. Consent is a feature.</b> A buyer who understands what is shared and why completes more often, and the audit trail writes itself.',
          '<b>6. Build the foundation before the feature.</b> The gateway makes every later partner cheaper, so it comes before bespoke work.'
        ]}
      ]},
      { label: 'Models I borrow', blocks: [
        { pv: 'mine', t: 'Where each idea shows up', i: [
          '<b>Grove, paired indicators.</b> Every metric has a counter-metric. It becomes the north star plus two guardrails.',
          '<b>Grove, the limiting step.</b> Fix the one stage that throttles output. It becomes the funnel split behind the 9 points.',
          '<b>One-way and two-way doors.</b> Reversible decisions are made fast, by one owner. It sets how we relax cells and how we decline.',
          '<b>Working backwards.</b> Start from the customer promise, then build the engine that keeps it. See the answer chapter.',
          '<b>Sutherland, inspect and adapt.</b> Short loops with a fixed review. They become the 48-hour and 90-day loops.',
          '<b>Drucker, planned abandonment.</b> Decide what to stop. It becomes the deferral of B and D, each with a trigger.',
          '<b>Doerr, objectives and key results.</b> One objective, measurable results. It becomes the north star and the roadmap.'
        ]}
      ]},
      { label: 'Decision rules', blocks: [
        { pv: 'mine', t: 'How a call gets made', i: [
          '<b>Lane = the evidence lane,</b> plus one step for high exposure when the evidence is not clean.',
          '<b>Step up before declining.</b> No decline rests on a single partner signal.',
          '<b>Red is for a flag, never for a gap.</b> Missing data sends an applicant to Unscored or Amber, never to tests.',
          '<b>Every relaxed cell has a revert condition,</b> checked daily for the first two weeks.',
          '<b>Every build has a trigger.</b> A build that misses its trigger two quarters running is dropped.'
        ]}
      ]}
    ]
  };

  /* ---------- 06 Playbook ---------- */
  var playbook = {
    key: 'playbook', num: '06', label: 'Playbook',
    head: 'What to do first, and what <em>not</em> to do.',
    brief: [
      ['Principle', 'Reversible moves go first and fast. Irreversible ones wait for evidence.'],
      ['Sequence', 'Stop the bleed, learn what happened, then build.'],
      ['Owners', 'One owning function per action. Product coordinates.'],
      ['Review', 'One weekly page: north star, two guardrails, lanes changed.']
    ],
    exhibit: {
      n: 7, title: 'The sequence', tag: 'Do, in order',
      html:
        '<div class="tl">' +
        '<div><h5>First 48 hours</h5><small>Stop the bleed</small><ul><li>Add the Unscored lane</li><li>Relax one segment</li><li>Start the 5% holdout</li></ul></div>' +
        '<div><h5>Weeks 1 to 2</h5><small>Learn</small><ul><li>Split the 9 points by lane</li><li>Review 100 cases per cell</li><li>Fix no-match defaults</li></ul></div>' +
        '<div><h5>Days 30 to 90</h5><small>Prove</small><ul><li>Join claims to lanes</li><li>Tune cell by cell</li><li>Send false positives to the vendor</li></ul></div>' +
        '<div><h5>This quarter</h5><small>Build</small><ul><li>Gateway, with C first</li><li>Consent logs audit-ready</li><li>Revisit B and D triggers</li></ul></div>' +
        '</div>'
    },
    tabs: [
      { label: 'Do', blocks: [
        { pv: 'mine', t: 'Stop the bleed: 48 hours', i: [
          '<b>Add the Unscored lane.</b> No match stops defaulting to Amber or Red. Owner: Product with Underwriting.',
          '<b>Relax one segment</b> (individual, under 35, low sum insured, no match). Keep Red for floaters, high sum insured and flagged identities. Owner: Underwriting.',
          '<b>Authorise, then capture.</b> Replace blanket tests with targeted ones. Owner: Product and Payments.',
          '<b>Open same-day tele-underwriting slots,</b> and give support a script and plain-language reason codes. Owner: Operations.',
          '<b>Start a 5% shadow holdout.</b> Score logged, not acted on. Owner: Data Science.'
        ]},
        { pv: 'mine', t: 'Learn: the first two weeks', i: [
          'Rule out logging, traffic-mix and campaign effects before reading anything into the drop.',
          'Split the 9 points by lane and by cell. Review 100 cases per cell by hand.',
          'Fix partner configuration wherever no match is still treated as a negative.',
          'Revert any relaxed cell whose tele-underwriting or test outcomes worsen.'
        ]},
        { pv: 'mine', t: 'Prove and build: 90 days to the quarter', i: [
          'Join 90-day early-claim outcomes to the lane each applicant received.',
          'Move thresholds cell by cell, with a challenger against the current setting.',
          'Build the gateway and onboard the second fraud partner as its first user.',
          'Bring consent logs to audit-ready ahead of the DPDP core obligations in May 2027.'
        ]}
      ]},
      { label: "Don't", blocks: [
        { pv: 'mine', k: 'dont', t: 'Eight things we will not do', i: [
          "<b>Don't treat no match as risky.</b> A thin file is missing data, and Tier-2/3 is where it is missing most. Today's match rate there is 50%.",
          "<b>Don't roll back to zero.</b> That hands the fraud back. Relax the cells that punish unknowns and keep the engine.",
          "<b>Don't celebrate the 28% or accept the 9 points.</b> Neither is proven until the split by lane says so.",
          "<b>Don't wait for 90-day claims before acting.</b> Use tele-underwriting outcomes, test results and manual review now, then confirm with claims.",
          "<b>Don't make ABHA a blocking step.</b> With about 25% consent completion, a gate repeats the conversion loss.",
          "<b>Don't bundle consent across partners.</b> Consent is per partner and specific to a purpose, or the audit trail fails.",
          "<b>Don't roll out to 100% again.</b> Ramp in cohorts, with a control group.",
          "<b>Don't start the bespoke pharmacy build.</b> It adds no signal the gateway cannot carry later."
        ]}
      ]},
      { label: 'Mechanisms', blocks: [
        { pv: 'mine', t: 'How it stays honest', i: [
          '<b>Weekly business review.</b> North star, early-claim loss ratio, step-up drop-off, match rate, lanes changed. One page.',
          '<b>Monthly threshold review</b> by cell, with the challenger result.',
          '<b>Quarterly abandonment review.</b> Each deferred build against its trigger. Two misses and it is dropped.',
          '<b>Disagree, then commit.</b> Underwriting and Product can argue a threshold in the room. Once it is set, both run it for the review period.'
        ]},
        { pv: 'ai', t: 'What I will not claim', i: ['No figure here comes from the insurer\'s own data. The exhibits that use numbers say, on the page, that they are illustrative or assumed.'] }
      ]}
    ]
  };

  window.CH = [null, summary, framework, base[1], base[2], base[3], playbook];
})();
