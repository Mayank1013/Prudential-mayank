window.CH = [
null,
{
  key: 'design', num: '01', label: 'Design',
  head: 'Route each applicant by <em>evidence</em>, not by default.',
  brief: [
    ['Given', 'A 25-question form drives young, healthy buyers away and still misses non-disclosure fraud.'],
    ['Understood', 'One static form is doing two jobs, collecting risk and detecting lies, and doing both badly.'],
    ['Assumptions', 'Partner calls return inside two seconds. Consent is per partner. After a five-year moratorium insurers cannot repudiate for non-disclosure, so catching it at issuance is where the leverage sits.'],
    ['Real problem', 'Not too many questions. No evidence to skip them with.']
  ],
  exhibit: {
    n: 2, title: 'One applicant, four possible lanes', tag: 'Illustrative',
    html: '<div class="rt">' +
      '<div class="rt-people" id="rtP"></div>' +
      '<div class="rt-mid">' +
        '<div class="sig" data-k="id"><div class="sl"><i>Identity</i><span>Telecom and device</span></div><div class="bar"><b></b></div><em class="res na">–</em></div>' +
        '<div class="sig" data-k="risk"><div class="sl"><i>Risk</i><span>Bureau, alt-data</span></div><div class="bar"><b></b></div><em class="res na">–</em></div>' +
        '<div class="sig" data-k="fit"><div class="sl"><i>Fit</i><span>ABHA, opt-in</span></div><div class="bar"><b></b></div><em class="res na">–</em></div>' +
        '<div class="clock"><span id="rtClock">0.0 s</span> of a 2.0 s budget</div>' +
        '<label class="chk"><input type="checkbox" id="rtTo"> Simulate a timeout on the risk partner</label>' +
      '</div>' +
      '<div class="rt-lanes" id="rtL">' +
        '<div class="lane" data-l="green"><b>Green</b><span>Instant issuance. No tests.</span></div>' +
        '<div class="lane" data-l="unscored"><b>Unscored</b><span>Short form. Sum insured capped. Post-issue check.</span></div>' +
        '<div class="lane" data-l="amber"><b>Amber</b><span>Tele-underwriting call before issuance.</span></div>' +
        '<div class="lane" data-l="red"><b>Red</b><span>Targeted tests only. Payment held until verified.</span></div>' +
      '</div>' +
    '</div><div class="rt-note" id="rtN">Pick an applicant.</div>'
  },
  tabs: [
    { label: 'Partners', blocks: [
      { pv: 'mine', t: 'First three partners, one job each', i: [
        '<b>Telecom and device intelligence</b> for identity and fraud. SIM age, number churn, device reuse, PAN-to-mobile match. Gates straight-through issuance.',
        '<b>Bureau and alternate data</b> for the underwriting risk tier and sum-insured fit. A proxy, never the sole reason to decline.',
        '<b>ABHA health records</b> as an opt-in accelerator that replaces the questionnaire and seeds chronic-care riders. Never a blocking step.'
      ]},
      { pv: 'ai', t: 'Why not wearables first', i: ['Strong for wellness discounts, weak for underwriting. Phase two.'] }
    ]},
    { label: 'Journey', blocks: [
      { pv: 'mine', t: 'Four lanes, set by evidence', i: [
        '<b>Green:</b> instant issuance, no tests.',
        '<b>Unscored:</b> no partner match. A six-question short form, sum insured capped, a post-issue check inside the free-look window.',
        '<b>Amber:</b> a tele-underwriting call before issuance.',
        '<b>Red:</b> targeted tests for the flagged risk only, never blanket tests.'
      ]},
      { pv: 'ai', t: 'Payment rule', i: ['For Amber and Red, payment is authorised, not captured, until verification clears. No one is charged for a policy still in review.'] },
      { pv: 'ai', t: 'Decision order', i: ['Identity flag or high risk, then Red. Medium risk, then Amber. Any no-match, then Unscored. Otherwise Green.'] }
    ]},
    { label: 'Three risks', blocks: [
      { pv: 'mine', t: 'Consent under DPDP and IRDAI', i: [
        'Per-partner, purpose-specific, withdrawable consent, logged with time and version.',
        'Refusing never blocks the purchase. It routes to the short form.',
        'DPDP consent-manager rules apply from 13 Nov 2026 and the core obligations from 13 May 2027. Design to the later standard now.'
      ]},
      { pv: 'mine', t: 'Thin files in Tier-2/3', i: [
        'No match is not high risk. The Unscored lane, vernacular prompts and shared-mobile handling keep honest buyers moving.',
        'A second vendor lifts match rate where today it is 50% (see Chapter 03).'
      ]},
      { pv: 'mine', t: 'Partner timeouts', i: [
        'A two-second budget, calls in parallel, and a circuit breaker.',
        'On timeout, fall to Unscored with a sum-insured cap and a post-issue check. Checkout never stalls.'
      ]}
    ], src: 'Sources: <a href="https://www.barandbench.com/amp/story/law-firms/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025" target="_blank" rel="noopener">DPDP Rules 2025 timeline</a> · <a href="https://starhealth.in/answers/understanding-the-moratorium-period-in-health-insurance" target="_blank" rel="noopener">IRDAI moratorium</a>' },
    { label: 'Metrics', blocks: [
      { pv: 'mine', t: 'North star: clean issuance rate', i: ['Policies issued per 100 quotes with no fraud-attributed claim in the first 90 days. It rises only if conversion and quality rise together.'] },
      { pv: 'mine', t: 'Guardrail 1: early-claim loss ratio', i: ['90-day loss ratio on non-disclosure-attributed claims. Fraud cannot be bought back with friction.'] },
      { pv: 'mine', t: 'Guardrail 2: step-up drop-off', i: ['Share of Unscored, Amber and Red applicants who abandon, read with the false-positive rate. Friction cannot be bought with fraud.'] },
      { pv: 'ai', t: 'Why paired', i: ['Every indicator has a counter-indicator, so neither conversion nor loss can be improved at the other\'s expense.'] }
    ]}
  ]
},
{
  key: 'diagnose', num: '02', label: 'Diagnose',
  head: 'Before celebrating the 28%, find out who the <em>9%</em> really is.',
  brief: [
    ['Given', 'Flagged applications up 28%, quote-to-payment down 9%, sales calls about unnecessary tests up 45%.'],
    ['Understood', 'Two metrics moved together. Neither proves the tiers are right, and no claim outcome exists yet.'],
    ['Assumptions', 'Tiers come from one vendor. Red means tests before payment. Applicants with no match default to Amber or Red. Rollout to 100% left no control group.'],
    ['Real problem', 'Telling caught fraud from punished unknowns without waiting 90 days.']
  ],
  exhibit: {
    n: 3, title: 'What would have to be true', tag: 'Assumptions, not data',
    html: '<div class="xg"><span>Given in the brief</span><div><b>+28%</b><i>flagged applications</i></div><div><b>\u22129%</b><i>quote-to-payment conversion</i></div><div><b>+45%</b><i>support calls about tests</i></div></div>' +
      '<div class="md">' +
      '<div class="md-in">' +
        '<label><span>Applicants moved off Green</span><output id="mSo">22%</output><input id="mS" type="range" min="5" max="40" value="22"></label>' +
        '<label><span>Of those, genuine customers</span><output id="mGo">70%</output><input id="mG" type="range" min="10" max="95" value="70"></label>' +
        '<label><span>Fraud applicants who abandon when stepped up</span><output id="mFo">65%</output><input id="mF" type="range" min="30" max="100" value="65"></label>' +
        '<div class="rt-note" style="padding:0;border:0;min-height:0">The 9-point drop is fixed by the brief. The sliders are my assumptions.</div>' +
      '</div>' +
      '<div class="md-out">' +
        '<div class="rd" style="padding:0 0 6px"><span>The 9 points of lost conversion</span></div>' +
        '<div class="bar9"><i id="mBG" style="width:50%"></i><i id="mBF" style="width:50%"></i></div>' +
        '<div class="lgd" style="border:0;padding:0;margin:0 0 6px"><span><i style="background:#C8472B"></i>Genuine customers lost</span><span><i style="background:#14171F"></i>Fraud filtered out</span></div>' +
        '<div class="rds"><div class="rd"><span>Genuine lost</span><b id="mR1" style="color:#C8472B">0</b></div><div class="rd"><span>Fraud filtered</span><b id="mR2">0</b></div><div class="rd"><span>Genuine drop-off</span><b id="mR3">0%</b></div></div>' +
        '<p class="msg" id="mMsg"></p>' +
      '</div>' +
    '</div>'
  },
  tabs: [
    { label: 'Diagnose', blocks: [
      { pv: 'mine', t: 'Order of work', i: [
        '<b>Rule out artefacts:</b> event logging, traffic mix, campaign and seasonal shifts.',
        '<b>Split the 9% by lane:</b> conversion lost = share moved off Green × drop-off on that lane.',
        '<b>Cut it:</b> age band, Tier-1 vs Tier-2/3, individual vs floater, sum insured, score band, and no-match defaults.',
        '<b>Check precision without claims:</b> tele-underwriting outcomes on Amber, test results on Red, a 100-case manual review per cell.',
        '<b>Verdict per cell:</b> legitimate filtering or false positive.'
      ]},
      { pv: 'mine', t: 'Where I expect the damage', i: ['Under-35, Tier-2/3, individual plans, no match: thin files punished for being unknown. A hypothesis to test, not a finding.'] }
    ]},
    { label: 'Recover in 48h', blocks: [
      { pv: 'mine', t: 'Actions, in order', i: [
        'Add the Unscored lane so no match stops defaulting to Amber or Red.',
        'Relax step-up only for individual plans, under 35, low sum insured. Keep Red for floaters, high sum insured and flagged identities.',
        'Authorise payment and capture after verification. Replace blanket tests with targeted ones.',
        'Same-day tele-underwriting slots, plain-language reason codes, a support script.',
        'Keep a 5% shadow holdout: score logged, not acted on.'
      ]},
      { pv: 'ai', t: 'Safety check', i: ['Review each relaxed cell daily. Revert it if tele-underwriting or test outcomes worsen.'] }
    ]},
    { label: '90-day loop', blocks: [
      { pv: 'mine', t: 'Feedback from real claims', i: [
        'Join early-claim outcomes to the tier given at application.',
        'Weekly cohort table by cell: precision and recall per tier, loss ratio, drop-off.',
        'Move thresholds cell by cell, with a challenger setting against the current one.',
        'Monthly vendor review, with false-positive cases sent back to the vendor.'
      ]}
    ]}
  ]
},
{
  key: 'prioritise', num: '03', label: 'Prioritise',
  head: 'Fund the blind spot and the foundation. <em>Bench</em> the rest, with triggers.',
  brief: [
    ['Given', 'Four initiatives, bandwidth for two.'],
    ['Understood', 'C fixes a live leak, A makes every later partner cheap, B and D are bets on adoption and bespoke legal work.'],
    ['Assumptions', 'Bandwidth is fixed. DPDP core obligations start 13 May 2027. C can be built on A\'s gateway.'],
    ['Real problem', 'Choose the pair that compounds, not the two with the most upside on paper.']
  ],
  exhibit: {
    n: 4, title: 'The two-build scorecard', tag: 'My weights, my scores',
    html: '<div class="sc">' +
      '<div class="sc-in">' +
        '<label><span>Impact now on conversion and loss</span><output id="w1o">35</output><input id="w1" type="range" min="0" max="60" value="35"></label>' +
        '<label><span>DPDP and IRDAI readiness</span><output id="w2o">25</output><input id="w2" type="range" min="0" max="60" value="25"></label>' +
        '<label><span>Bharat Tier-2/3 coverage</span><output id="w3o">25</output><input id="w3" type="range" min="0" max="60" value="25"></label>' +
        '<label><span>Platform scalability</span><output id="w4o">15</output><input id="w4" type="range" min="0" max="60" value="15"></label>' +
        '<label style="border-top:1px solid rgba(20,23,31,.12);padding-top:12px"><span>ABHA consent completion today</span><output id="wco">25%</output><input id="wc" type="range" min="10" max="100" value="25"></label>' +
      '</div>' +
      '<div class="sc-out"><div id="scO"></div><p class="scn" id="scN"></p></div>' +
    '</div>'
  },
  tabs: [
    { label: 'Selection', blocks: [
      { pv: 'mine', t: 'Build A and C. Defer B and D.', i: [
        '<b>C, built on A\'s gateway:</b> a second vendor lifts match rate above today\'s 50% in Tier-2/3 and removes single-vendor risk.',
        '<b>A:</b> consent logs, schema mapping and a sandbox. Onboarding falls from 8 weeks to 1.5 and DPDP evidence is audit-ready.',
        '<b>B waits</b> for consent completion of 50% or more in a pilot cohort, with A live.',
        '<b>D waits</b> until A is live and a second bespoke request shows clear return.'
      ]}
    ]},
    { label: 'Trade-offs', blocks: [
      { pv: 'mine', t: 'Four criteria, weighted', i: [
        'Impact now on conversion and loss ratio, 35%.',
        'DPDP and IRDAI readiness, 25%.',
        'Bharat Tier-2/3 coverage, 25%.',
        'Platform scalability, 15%.'
      ]},
      { pv: 'ai', t: 'What the scorecard shows', i: [
        'A matches B on impact and coverage and beats it on readiness and scale, so B moves up only when adoption does.',
        'Relative build effort, my estimate: A medium, B high, C medium, D very high.'
      ]}
    ]},
    { label: 'Note to the CUO', blocks: [
      { pv: 'mine', t: 'Why B was deferred, and what brings it back', letter:
        'Dear Chief Underwriting Officer, I deferred ABHA this quarter because only about 25% of users complete the OTP consent today, and a blocking step would repeat the conversion damage we are already fixing. We are funding a second fraud partner, which lifts coverage where our current vendor matches only 50%, and the partner gateway, which makes consent audit-ready ahead of DPDP\'s May 2027 deadline. ABHA moves up as soon as a pilot cohort shows consent completion of 50% or more and the gateway is live, when integration should take about 1.5 weeks. Until then, I would value your steer on which chronic-care riders to prepare first.' }
    ]}
  ]
}
];
