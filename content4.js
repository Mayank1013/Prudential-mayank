/* Practical action plans, one per task tab. Patches window.CH after content3.js.
   Owners are roles, timings are proposals, sample sizes are suggestions: the block says so. */
(function () {
  'use strict';
  var CH = window.CH;
  var NOTE = 'Owners and timings are proposals. Sample sizes are suggestions to adjust with your own teams.';

  function a(s, h, o, w, d) { return { s: s, h: h, o: o, w: w, d: d }; }

  var ACT = {
    3: {
      '1': [
        a('Shortlist two vendors per category', 'Send each the same 500 anonymised past applications and ask for results by pin-code tier. Assumes that file can be built.', 'Product, Partnerships', 'Week 1', 'a one-page scorecard: Tier-2/3 match rate, p95 latency, price per call, consent model.'),
        a('Check the DoT route first', 'Public reports say the Financial Fraud Risk Indicator, which grades numbers Medium, High or Very High, is being extended to insurers. Confirm eligibility and onboarding through the Digital Intelligence Platform before building on it.', 'Compliance, Partnerships', 'Week 1', 'a written yes or no, with the onboarding steps.'),
        a('Run the finalists in shadow mode', 'Call them on live traffic but let no result change a decision. Log reason codes and latency.', 'Engineering, Risk', 'Weeks 2 to 3', 'precision on flagged cases and p95 latency are known for each vendor.'),
        a('Close the contract terms', 'Data-processor terms under DPDP, a 2-second SLA, no training on our data, access to the audit log.', 'Legal, DPO', 'Week 3', 'terms signed before any partner touches a live decision.')
      ],
      '2': [
        a('Write the lane rules as configuration', 'Thresholds live in a config file, not in code, each with a named owner and a version number.', 'Product, Underwriting', 'Days 1 to 3', 'Underwriting can change a threshold without a release.'),
        a('Give every partner call a timeout and a default lane', 'Two-second budget. On timeout the applicant becomes Unscored, with the sum-insured cap and a post-issue check.', 'Engineering', 'Week 1', 'each partner is switched off in staging in turn and the journey still completes.'),
        a('Fix the test menu per lane', 'Agree with tele-underwriting and the medical team which tests Amber and Red trigger, and in what order.', 'Underwriting, Medical', 'Week 2', 'a one-page menu; no lane orders a test that is not on it.'),
        a('Log the funnel events now', 'Lane assigned, test ordered, payment authorised, payment captured, free-look cancellation, all keyed to one application ID.', 'Data', 'Weeks 2 to 3', 'the Section 2 diagnostic can run on day one.')
      ],
      '3': [
        a('Map each signal to a purpose and a consent line', 'One row per signal: what we ask, why, which partner, how long we keep it. Version the consent text.', 'DPO, Compliance', 'Week 1', 'the log shows who agreed to what, when, under which version, by application ID.'),
        a('Write the thin-file rule down', 'No match means Unscored, never suspect. No negative lane from a missing match alone for individual plans, under 35, low sum insured.', 'Product, Underwriting', 'Week 1', 'the head of underwriting has signed the rule.'),
        a('Add a circuit breaker per partner', 'If the error rate stays above a set level for five minutes, send traffic to the fallback lane. Set the level from shadow data; do not guess it.', 'Engineering', 'Week 3', 'the breaker trips and recovers in a staging drill.'),
        a('Review overrides weekly', 'Underwriters can override a lane. Read every override for patterns.', 'Underwriting, Product', 'From launch', 'override rate and top reasons sit on the weekly scorecard.')
      ],
      '4': [
        a('Write the definition on one page', 'Clean issuance rate: numerator, denominator, window, data owner. Get it signed.', 'Product, CUO office', 'Days 1 to 2', 'nobody argues the definition later.'),
        a('Build the weekly scorecard', 'North Star plus two guardrails, cut by lane and by Tier-1 versus Tier-2/3.', 'Data', 'Week 2', 'it lands every Monday without a manual step.'),
        a('Set thresholds after the baseline, not before', 'Collect a few weeks of shadow data, then set alert levels. No number is invented up front.', 'Product, Risk', 'Weeks 3 to 6', 'each alert level is written next to the baseline it came from.'),
        a('Fix the review rhythm', 'Weekly with Underwriting and Operations; monthly with the CUO.', 'Product', 'From launch', 'invites exist and every action has an owner.')
      ]
    },
    4: {
      '1': [
        a('Rule out artefacts first', 'Check event logging, traffic mix, the campaign calendar and seasonality for the rollout week.', 'Analytics', 'Hours 0 to 2', 'a yes or no on whether the data can be trusted.'),
        a('Split the 9-point drop by lane', 'Share moved off Green times drop-off per lane, then cut by age band, tier, plan type, sum insured, score band and no-match.', 'Analytics', 'Hours 2 to 8', 'one table that shows where the lost conversion sits.'),
        a('Review 100 cases in each worst cell', 'Underwriting reads Amber and Red cases and marks each a legitimate filter or a false positive.', 'Underwriting', 'Hours 8 to 24', 'a precision estimate per cell, with the sample size stated.'),
        a('Listen to 40 to 50 support calls', 'Tag why people called about unnecessary tests. A small sample is quick and rich; do not wait for a dashboard.', 'Operations', 'Hours 8 to 24', 'the top three reasons, with a count for each.')
      ],
      '2a': [
        a('Agree the call and the rollback trigger together', 'Go or no-go with Underwriting and the CUO. Write down the number that would reverse it before anything is flipped.', 'Product, CUO', 'Hours 0 to 4', 'the trigger is written and agreed in one message.'),
        a('Relax one narrow segment', 'Individual plans, under 35, low sum insured, no match: Red becomes Amber through a config flag. Floaters, high sum insured and flagged identities stay Red.', 'Product, Engineering', 'Hours 4 to 12', 'the flag is live and 5% of traffic still runs the old rule as a holdout.'),
        a('Fix the support experience', 'An agent script, a one-line reason in the test SMS, and a callback offer.', 'Operations', 'Hours 4 to 24', 'any agent can explain the test in one sentence.'),
        a('Read the result, then hold, widen or roll back', 'Compare conversion and flagged cases against the holdout and the trigger you wrote.', 'Analytics, Product', 'Hours 24 to 48', 'a decision is made and recorded.')
      ],
      '2b': [
        a('Tag every decision for a later join', 'Application ID, lane, reason code and rule version on every lane decision.', 'Data', 'Day 1', 'claims can be joined to lane decisions without guesswork.'),
        a('First read at day 30', 'Early claims and early lapses by lane against the holdout. Numbers will be small, so label them directional.', 'Risk, Analytics', 'Day 30', 'direction known; no threshold changed on thin data.'),
        a('Retune at day 60', 'Use the first labelled outcomes to check Red precision and widen or tighten the Amber lane.', 'Risk, Product', 'Day 60', 'every change is logged against a rule version.'),
        a('Full readout at day 90', 'Share with Risk and the CUO. Decide what graduates from shadow to live.', 'Product', 'Day 90', 'one page, and the next 90 days agreed.')
      ]
    },
    5: {
      '1': [
        a('Confirm C then A with the CUO and Partnerships', 'Walk the trade-offs on one page and agree the order.', 'Product', 'Week 1', 'the decision is recorded; B and D are deferred with triggers.'),
        a('Run vendor two in shadow on Tier-2/3 traffic', 'Success is a match-rate lift over today’s 50%, with latency no worse. The lift that counts is my assumption; confirm it with Risk.', 'Product, Risk', 'Weeks 1 to 6', 'lift and latency are known before any contract is extended.'),
        a('Build the gateway with one partner as proof', 'One connector pattern, one consent log, one SLA monitor. Onboard the first partner through it.', 'Engineering', 'Weeks 2 to 8', 'the first partner is live on the new pattern.'),
        a('Time the next onboarding', 'Today it takes 8 weeks and the target is 1.5. Measure the next one.', 'Partnerships', 'Quarter end', 'measured weeks, not an estimate.')
      ],
      '2': [
        a('Score all four on one page', 'Reach, impact, confidence and effort, with the evidence beside each score. The scores are judgement and are labelled that way.', 'Product', 'Week 1', 'a page the CUO can challenge line by line.'),
        a('Stress the ranking', 'Move each assumption up and down. Does C then A still win?', 'Product, Analytics', 'Week 1', 'a list of what would flip the order.'),
        a('Check the dependencies', 'B and D both lean on A. Confirm with Engineering that A really unblocks them.', 'Engineering', 'Week 1', 'the dependency is written into the plan.'),
        a('Re-score at quarter end', 'New data on consent and on bespoke asks changes the scores.', 'Product', 'Quarter end', 'B and D are re-scored with real numbers.')
      ],
      '3': [
        a('Send the note with the trigger', 'The deferral, the reason, and the milestone that brings B back: pilot consent at or above 50% with A live.', 'Product', 'Week 1', 'a written yes, or a written push-back.'),
        a('Book the review now', 'A 30-minute slot at the trigger date, in the calendar before the note is forgotten.', 'Product', 'Week 1', 'the invite is accepted.'),
        a('Keep a log for D', 'Record each bespoke e-pharmacy ask with who asked and the return they claim.', 'Partnerships', 'Ongoing', 'a second ask arrives with evidence, or it does not.')
      ]
    }
  };

  /* extra references, each opened in search results before use */
  var MORE = {
    '3-1': [
      { src: 'Press Information Bureau', title: 'DoT’s Digital Intelligence Platform: 1,000+ institutions onboarded', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2207376', note: 'Shows the FRI was rolled out on 22 May 2025 and how institutions join the platform.' },
      { src: 'Upstox News, reporting DoT', title: 'FRI to extend to insurers, securities and pension entities', url: 'https://upstox.com/news/business-news/latest-updates/govt-s-fraud-risk-tool-prevents-suspected-cyber-fraud-transactions-worth-over-5-000-crore/article-200002/', note: 'The reported extension to insurance companies, which is why the first action is to confirm eligibility.' },
      { src: 'Riskernel, via DEV Community', title: 'Shadow testing a fraud vendor before you touch production', url: 'https://dev.to/amir_shachar_bc46a63dda21/shadow-testing-a-fraud-vendor-before-you-touch-production-5e21', note: 'What to log in shadow mode: top reasons, precision at candidate thresholds, reviewer feedback.' }
    ],
    '3-2': [
      { src: 'Sardine', title: 'How to ship a fraud rule: backtest, then shadow mode, then go live', url: 'https://www.sardine.ai/blog/fraud-rules', note: 'The sequence behind configurable lane rules and a shadow period before any rule decides.' }
    ],
    '4-2a': [
      { src: 'Sardine', title: 'Fraud override logic and safe rollout', url: 'https://www.sardine.ai/media/the-saturday-fraud-strategist/episodes/fraud-override-logic', note: 'Reducing false positives without weakening rules, rolled out in shadow mode and then gradually.' },
      { src: 'DoorDash, via ZenML', title: 'Dark shipping fraud models with shadow traffic', url: 'https://www.zenml.io/mlops-database/doordash-doordashs-ml-platform-dark-shipping-rollout-for-ml-fraud-detection-models-with-shadow-traffic-fault-isolation-a', note: 'Starts at a fraction of a percent of traffic and scales up, the pattern behind the 5% holdout.' }
    ]
  };

  Object.keys(ACT).forEach(function (ci) {
    var c = CH[ci]; if (!c) return;
    c.tabs.forEach(function (t) {
      var m = /^(\d[ab]?)/.exec(t.label), steps = m && ACT[ci][m[1]];
      if (!steps) return;
      var at = t.blocks.length;
      t.blocks.forEach(function (b, i) { if (b.k === 'more' && at === t.blocks.length) at = i; });
      t.blocks.splice(at, 0, { pv: 'ai', k: 'act', t: 'Do this, in this order', note: NOTE, act: steps });
      var extra = MORE[ci + '-' + m[1]];
      if (extra) t.blocks.forEach(function (b) { if (b.k === 'refs') b.refs = b.refs.concat(extra); });
    });
  });
})();
