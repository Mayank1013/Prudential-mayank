/* content3.js: adds, to every task tab, an illustration, more detail, a worked example and a references block.
   Also adds a small line illustration to the empty space under each chapter's brief. Loads after content2.js. */
(function () {
  var CH = window.CH;

  /* ---------- tiny SVG helpers ---------- */
  function S(w, h, label, inner) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }
  function T(x, y, txt, cls, anc) {
    return '<text x="' + x + '" y="' + y + '" class="' + (cls || 't') + '"' + (anc ? ' text-anchor="' + anc + '"' : '') + '>' + txt + '</text>';
  }
  function R(x, y, w, h, cls, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + cls + '" ' + (extra || '') + '/>';
  }
  function L(x1, y1, x2, y2, cls, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || 'ln') + '" ' + (extra || '') + '/>';
  }
  function AR(x1, y1, x2, y2, cls) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 6, c = Math.cos, n = Math.sin;
    var p = [[x2, y2], [x2 - s * c(a - 0.45), y2 - s * n(a - 0.45)], [x2 - s * c(a + 0.45), y2 - s * n(a + 0.45)]];
    return L(x1, y1, x2, y2, cls || 'ln') + '<polygon points="' + p.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" class="ah"/>';
  }
  function two(x, y, a, b, cls1, cls2) { return T(x, y, a, cls1 || 't') + T(x, y + 14, b, cls2 || 's'); }

  var GRN = '#1F7A4D', GRY = '#8A8F9E', AMB = '#C98A1B', RED = '#B3361A';

  /* ---------- illustrations for the nine task tabs plus the playbook ---------- */
  var ILL = {};

  ILL.partners = S(640, 218, 'Three partners, each with one job',
    T(10, 14, 'PARTNER', 's') + T(222, 14, 'SIGNAL', 's') + T(502, 14, 'JOB IN THE ROUTER', 's') +
    [['Telecom and device', 'identity and fraud', 'SIM age, number churn,', 'device reuse, PAN-to-mobile match', 'Gates speed', 'identity first', 'bx'],
     ['Bureau and alternate data', 'underwriting risk tier', 'Risk tier and sum-insured fit', 'A proxy, never the sole reason to decline', 'Prices exposure', 'risk tier second', 'bx'],
     ['ABHA health records', 'opt-in', 'History in place of the', 'questionnaire, with consent', 'Accelerates,', 'never blocks', 'bxd']]
      .map(function (r, i) {
        var y = 26 + i * 62;
        return R(10, y, 180, 46, r[6]) + two(22, y + 20, r[0], r[1]) + AR(190, y + 23, 216, y + 23) +
          T(222, y + 20, r[2], 't2') + T(222, y + 35, r[3], 's') + AR(470, y + 23, 498, y + 23) +
          R(502, y, 128, 46, 'bxb') + T(514, y + 20, r[4], 'wt') + T(514, y + 35, r[5], 'sw');
      }).join('') +
    T(10, 210, 'The router receives a flag, a score band and a match status. Raw partner fields stay inside the gateway.', 's'));

  (function () {
    var lanes = [['Green', GRN, 'Issue now', 'no tests'], ['Unscored', GRY, 'Short form, capped', 'post-issue check'], ['Amber', AMB, 'One call, same day', 'payment authorised'], ['Red', RED, 'Targeted tests only', 'payment authorised']];
    var inner = R(10, 88, 62, 34, 'bx') + T(41, 109, 'Quote', 't', 'middle') + AR(72, 105, 86, 105) +
      R(88, 88, 70, 34, 'bx') + T(123, 109, 'Consent', 't', 'middle') + AR(158, 105, 172, 105) +
      R(174, 80, 100, 50, 'bx') + T(224, 102, 'Partner signals', 't', 'middle') + T(224, 117, '2 s budget, parallel', 's', 'middle') + AR(274, 105, 294, 105) +
      R(296, 84, 64, 42, 'bxb') + T(328, 109, 'Router', 'wt', 'middle');
    lanes.forEach(function (l, i) {
      var y = 8 + i * 54, m = y + 20;
      inner += '<path d="M360 105 H376 V' + m + ' H398" class="ln"/><polygon points="398,' + m + ' 391,' + (m - 3.5) + ' 391,' + (m + 3.5) + '" class="ah"/>' +
        R(400, y, 112, 40, 'bx') + R(408, y + 8, 9, 9, 'sq', 'fill="' + l[1] + '"') + T(424, y + 17, l[0], 't') + T(408, y + 32, i === 0 ? 'clean evidence' : i === 1 ? 'no match, timeout' : i === 2 ? 'medium risk' : 'flag or high risk', 's') +
        T(522, y + 17, l[2], 't2') + T(522, y + 31, l[3], 's');
    });
    inner += T(10, 230, 'Decision order: identity flag or high risk, then Red. Medium risk, then Amber. Any no-match, then Unscored. Otherwise Green.', 's');
    ILL.journey = S(640, 240, 'The applicant journey from quote to four lanes', inner);
  })();

  ILL.risks = S(640, 206, 'Three risks, each with a tripwire and a fallback',
    T(10, 14, 'RISK', 's') + T(222, 14, 'TRIPWIRE', 's') + T(452, 14, 'FALLBACK', 's') +
    [['Consent', 'DPDP and IRDAI', 'Consent refused or withdrawn', 'Skip that partner,', 'route to the short form'],
     ['Thin file', 'Tier-2/3 buyers', 'No match from the vendor', 'Unscored lane,', 'never Amber or Red'],
     ['Partner timeout', 'API slow or down', 'No reply inside 2 seconds', 'Unscored, capped,', 'checked, breaker opens']]
      .map(function (r, i) {
        var y = 26 + i * 58;
        return R(10, y, 176, 46, 'bx') + two(22, y + 20, r[0], r[1]) + AR(186, y + 23, 212, y + 23) +
          R(214, y, 214, 46, 'bxw') + T(228, y + 27, r[2], 't2') + AR(428, y + 23, 450, y + 23) +
          R(452, y, 178, 46, 'bxb') + T(464, y + 20, r[3], 'wt') + T(464, y + 35, r[4], 'sw');
      }).join('') +
    T(10, 202, 'Each tripwire is a number on the weekly page, so a failing control is seen the same week.', 's'));

  ILL.metrics = S(640, 232, 'A north star balanced by two guardrails',
    R(220, 8, 200, 50, 'bxb') + T(320, 29, 'NORTH STAR', 'sw', 'middle') + T(320, 47, 'Clean issuance rate', 'wt', 'middle') +
    L(320, 58, 320, 140) + L(130, 140, 510, 140, 'ln2') +
    L(150, 140, 150, 160) + L(490, 140, 490, 160) +
    '<polygon points="320,144 302,172 338,172" class="bxw"/>' +
    T(150, 130, 'pulls back when loss rises', 's', 'middle') + T(490, 130, 'pulls back when friction rises', 's', 'middle') +
    R(10, 160, 262, 62, 'bx') + T(22, 180, 'GUARDRAIL 1', 's') + T(22, 197, '90-day early-claim loss ratio', 't') + T(22, 212, 'Fraud cannot be bought back with friction', 's') +
    R(368, 160, 262, 62, 'bx') + T(380, 180, 'GUARDRAIL 2', 's') + T(380, 197, 'Step-up drop-off, with false positives', 't') + T(380, 212, 'Friction cannot be bought with fraud', 's'));

  ILL.diagnose = S(640, 200, 'Four questions in order, ending in a verdict per cell',
    [['1', 'Is it real?', 'Logging, traffic mix,', 'campaigns, season'], ['2', 'Where is it?', 'Split the 9 points', 'by lane'], ['3', 'Who is it?', 'Age, tier, plan type,', 'sum insured, no-match'], ['4', 'Right or wrong?', 'Tele-UW, test results,', '100-case review']]
      .map(function (s, i) {
        var x = 10 + i * 158;
        return R(x, 22, 140, 84, 'bx') + '<circle cx="' + (x + 18) + '" cy="42" r="10" class="bxb"/>' + T(x + 18, 46, s[0], 'wt', 'middle') + T(x + 36, 46, s[1], 't') + T(x + 14, 72, s[2], 's') + T(x + 14, 86, s[3], 's') + (i < 3 ? AR(x + 140, 64, x + 156, 64) : '');
      }).join('') +
    L(551, 106, 551, 124) + L(452, 124, 585, 124) + AR(452, 124, 452, 140) + AR(585, 124, 585, 140) +
    R(382, 140, 140, 44, 'bxw') + T(452, 160, 'Legitimate filtering', 't', 'middle') + T(452, 174, 'keep the rule', 's', 'middle') +
    R(530, 140, 100, 44, 'bxb') + T(580, 160, 'False positive', 'wt', 'middle') + T(580, 174, 'fix that cell', 'sw', 'middle') +
    T(10, 150, 'Stop at any step where the answer is "artefact".', 's') + T(10, 166, 'Each verdict is per cell, never for the engine as a whole.', 's'));

  ILL.recover = S(640, 184, 'The 48-hour relaxation applies to one segment, with a 5 percent holdout',
    R(10, 22, 150, 34, 'bxb') + R(160, 22, 190, 34, 'bxk') + R(350, 22, 280, 34, 'bxw') +
    T(22, 44, 'Relax', 'wt') + T(172, 44, 'Hold in Red', 'wt') + T(362, 44, 'Everything else', 't') +
    L(85, 56, 85, 72, 'lg') + L(255, 56, 255, 72, 'lg') + L(490, 56, 490, 72, 'lg') +
    T(10, 86, 'Individual plans, under 35,', 's') + T(10, 100, 'low sum insured, no match', 's') +
    T(172, 86, 'Floaters, high sum insured,', 's') + T(172, 100, 'flagged identities', 's') +
    T(362, 86, 'Keeps today\'s rules', 's') +
    R(10, 128, 620, 12, 'bxw') + R(10, 128, 31, 12, 'bxo') +
    T(52, 156, '5% shadow holdout: score logged, not acted on', 't') +
    T(10, 176, 'Schematic, not to scale. Each relaxed cell is reviewed daily and reverts if tele-underwriting or test outcomes worsen.', 's'));

  function loopSvg() {
    var cx = 320, cy = 112, rx = 200, ry = 66, ang = [-90, -18, 54, 126, 198], pts = [];
    ang.forEach(function (a) { var r = a * Math.PI / 180; pts.push([cx + rx * Math.cos(r), cy + ry * Math.sin(r), r]); });
    var inner = '';
    for (var i = 0; i < 5; i++) {
      var a = pts[i], b = pts[(i + 1) % 5];
      inner += '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' A' + rx + ' ' + ry + ' 0 0 1 ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '" class="lb"/>';
      var m = (a[2] + (i === 4 ? b[2] + 2 * Math.PI : b[2])) / 2, mx = cx + rx * Math.cos(m), my = cy + ry * Math.sin(m);
      var tx = -rx * Math.sin(m), ty = ry * Math.cos(m), t = Math.atan2(ty, tx), s = 6.5;
      inner += '<polygon points="' + [[mx + s * Math.cos(t), my + s * Math.sin(t)], [mx + s * Math.cos(t + 2.5), my + s * Math.sin(t + 2.5)], [mx + s * Math.cos(t - 2.5), my + s * Math.sin(t - 2.5)]].map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') + '" class="ahb"/>';
    }
    pts.forEach(function (p, i) { inner += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="12" class="bxb"/>' + T(p[0].toFixed(1), (p[1] + 4).toFixed(1), i + 1, 'wt', 'middle'); });
    inner += T(320, 20, 'Issue, and log lane and tier', 't', 'middle') +
      T(530, 88, 'Wait for the', 't') + T(530, 102, 'early-claim window', 's') +
      T(438, 194, 'Join claims back', 't', 'middle') + T(438, 207, 'to the tier given at application', 's', 'middle') +
      T(202, 194, 'Compare lanes and cells', 't', 'middle') + T(202, 207, 'against the 5% holdout', 's', 'middle') +
      T(110, 88, 'Move thresholds,', 't', 'end') + T(110, 102, 'shadow first', 's', 'end') +
      T(320, 116, 'Closes every month', 'h', 'middle') + T(320, 132, 'once a cohort has matured', 's', 'middle');
    return S(640, 216, 'The 90-day feedback loop from issuance to threshold review', inner);
  }
  ILL.loop = loopSvg();

  ILL.select = S(640, 216, 'The gateway as a foundation, the second fraud partner on top, two builds benched',
    T(10, 30, 'FUND THIS QUARTER', 's') + T(330, 30, 'BENCHED, EACH WITH A TRIGGER', 's') +
    T(330, 46, 'Back when pilot consent', 's') + T(330, 58, 'hits 50%, with A live', 's') + T(490, 46, 'Back when A is live and', 's') + T(490, 58, 'a second ask shows return', 's') +
    R(10, 72, 300, 62, 'bxb') + T(24, 94, 'C · Second fraud partner', 'wt') + T(24, 110, 'Built first on A\'s gateway. Lifts the 50% match rate', 'sw') + T(24, 123, 'in Tier-2/3 where honest buyers fall to no-match today', 'sw') +
    R(330, 72, 140, 62, 'bxd') + T(344, 98, 'B · ABHA records', 't') + T(344, 114, 'Benched', 's') +
    R(490, 72, 140, 62, 'bxd') + T(504, 98, 'D · E-pharmacy', 't') + T(504, 114, 'Benched', 's') +
    R(10, 142, 620, 50, 'bxk') + T(24, 164, 'A · Partner gateway', 'wt') + T(24, 180, 'Audit-ready consent logs, a sandbox, partner onboarding from 8 weeks to 1.5', 'sw') +
    T(10, 210, 'Every later partner plugs into A, which is why it is funded even though it adds no new signal.', 's'));

  ILL.tradeoffs = (function () {
    var tr = 390, x0 = 232;
    function bar(y, v, max, cls, lab, val) {
      return T(10, y + 12, lab, 't') + R(x0, y, tr, 16, 'bxw') + R(x0, y, Math.round(tr * v / max), 16, cls) + T(x0 + Math.round(tr * v / max) + 8, y + 12, val, 's');
    }
    return S(640, 176, 'Three figures from the brief, as bars',
      bar(18, 50, 100, 'bxb', 'Tier-2/3 matched by today\'s vendor', '50 of 100') +
      bar(52, 25, 100, 'bxb', 'ABHA OTP consent completion', 'about 25 of 100') +
      T(10, 98, 'Partner onboarding, weeks', 't') + R(x0, 86, tr, 16, 'bxw') + R(x0, 86, tr, 16, 'bxk') + T(x0 + tr - 8, 98, '8 weeks today', 'sw', 'end') +
      R(x0, 108, tr, 16, 'bxw') + R(x0, 108, Math.round(tr * 1.5 / 8), 16, 'bxb') + T(x0 + Math.round(tr * 1.5 / 8) + 8, 120, '1.5 weeks with the gateway', 's') +
      T(10, 152, 'The first two are shares of 100 applicants. The third is weeks per partner. All three are from the brief.', 's') +
      T(10, 168, 'Read together: C fixes a leak that exists now. B asks a quarter of users to do a step that most skip. A makes both cheaper.', 's'));
  })();

  ILL.note = S(640, 190, 'The four sentences of the note and what each one does',
    [['Decision', 'What I deferred and what I funded, in the first sentence'], ['Reason', 'The one number a CUO cares about: 25% OTP consent, so a blocking step repeats the damage'],
     ['Trigger', 'A date or a metric that brings it back: 50% consent completion with the gateway live'], ['Ask', 'One thing the reader can do: steer which chronic-care riders to prepare first']]
      .map(function (r, i) {
        var y = 8 + i * 44;
        return R(10, y, 620, 36, 'bxw') + '<circle cx="30" cy="' + (y + 18) + '" r="10" class="bxb"/>' + T(30, y + 22, i + 1, 'wt', 'middle') + T(52, y + 22, r[0], 't') + T(130, y + 22, r[1], 's');
      }).join('') +
    T(10, 186, 'A reader can stop after sentence two and still know what was decided and why.', 's'));

  /* ---------- the enrich helper ---------- */
  function ref(src, title, url, note) { return { src: src, title: title, url: url, note: note }; }
  function enrich(tab, o) {
    var wi = 0;
    tab.blocks.forEach(function (b, i) { if (b.k === 'why') wi = i; });
    var add = [];
    if (o.ill) add.push({ pv: 'ai', k: 'ill', t: o.illT, html: o.ill });
    if (o.more) add.push({ pv: 'ai', k: 'more', t: 'In more detail', i: o.more });
    if (o.ex) add.push({ pv: 'ai', k: 'ex', t: o.exT || 'Worked example, with illustrative applicants', i: o.ex });
    Array.prototype.splice.apply(tab.blocks, [wi, 0].concat(add));
    tab.blocks.push({ pv: 'ai', k: 'refs', t: 'Research and references', refs: o.refs });
  }

  /* shared references (all URLs were opened in search results before use) */
  var DPDP = ref('PIB, Government of India', 'DPDP Rules, 2025 notified', 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655', 'Consent managers and the phased dates behind the per-partner consent design.');
  var BEZOS = ref('Amazon', 'Letter to shareholders, 2016', 'https://www.aboutamazon.com/md/news/company-news/2016-letter-to-shareholders', 'Source of one-way and two-way doors: why a step-up moves fast and a decline needs more evidence.');
  var IRDAIHEALTH = ref('IRDAI, via policyholder.gov.in', 'Master Circular on Health Insurance Business, 29 May 2024', 'https://policyholder.gov.in/web/guest/circulars', 'The regulator\'s listing of the circular behind the five-year moratorium and the free-look window the post-issue check uses.');
  var FRAUD = ref('JSA, law firm', 'IRDAI Insurance Fraud Monitoring Framework Guidelines, 2025', 'https://www.jsalaw.com/?p=55350', 'Applies to insurers and distribution channels from 1 April 2026. It sets the bar partner fraud signals are held to.');
  var ABDM = ref('ABDM, National Health Authority', 'Health Information Exchange and Consent Manager', 'https://abdm.gov.in:8081/uploads/ABDM_HIE_CM_ea5d4c0559.pdf', 'How health records move only with the person\'s consent, which is why ABHA must stay opt-in.');
  var PRECISION = ref('Google for Developers', 'Classification: accuracy, precision and recall', 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall', 'Why a false-positive rate has to be read next to drop-off, and how thresholds trade one for the other.');
  var GROVE = ref('Penguin Random House', 'High Output Management, Andrew S. Grove', 'https://www.penguinrandomhouse.com/books/72467/high-output-management-by-andrew-s-grove-former-chairman-and-ceo-of-intel/', 'The source of paired indicators and of finding the limiting step.');
  var RICE = ref('Intercom', 'RICE: simple prioritization for product managers', 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers', 'Reach, impact, confidence and effort: the shape of the scorecard, which I adapt with regulatory readiness.');
  var OKR = ref('What Matters, John Doerr', 'How many OKRs should you have?', 'https://www.whatmatters.com/faqs/how-many-okrs-to-have', 'Less is more: a short list is easier to deliver, which is the logic of funding two of four.');
  var WB = ref('Amazon', 'An insider look at Amazon\'s culture and processes (Working Backwards)', 'https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes', 'Start from the customer experience, then build the engine. The journey is written as a promise first.');
  var NS = ref('Amplitude', 'The North Star Playbook', 'https://amplitude.com/books/north-star/about-north-star-framework', 'A single metric that captures the value customers get. I add two guardrails to keep it honest.');
  var FRI = ref('PIB, Department of Telecommunications', 'Financial Fraud Risk Indicator', 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2153065', 'A public example of telecom-derived risk: a mobile number classed medium, high or very high. Whether an insurer can use it directly is a question for Partnerships.');
  var PREMORTEM = ref('Harvard Business Review, Gary Klein', 'Performing a project premortem', 'https://hbr.org/2007/09/performing-a-project-premortem', 'Before relaxing a cell, assume it failed and write down why. That list becomes the revert conditions.');
  var NOTE1 = ref('Amazon', 'Letter to shareholders, 2024', 'https://aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-2024-letter-to-shareholders', 'Writing as a discipline: a narrative makes the reader ask the right why questions.');
  var NOTE2 = ref('Amazon, via GeekWire', 'Letter to shareholders, 2017 (full text)', 'https://www.geekwire.com/2017/full-text-annual-letter-amazon-ceo-jeff-bezos-explains-avoid-becoming-day-2-company/', 'Disagree and commit, and high-velocity decisions: the note asks for a steer, then commits.');
  var OKR2 = ref('What Matters, John Doerr', 'OKRs explained', 'https://www.whatmatters.com/okrs-explained', 'Short, fixed review cycles. The monthly threshold review follows this rhythm.');

  var D = CH[3].tabs, G = CH[4].tabs, P = CH[5].tabs;

  /* ----- Design ----- */
  enrich(D[0], {
    illT: 'Illustration: one partner, one job', ill: ILL.partners,
    more: [
      '<b>Why these three.</b> Each answers a different question. Is this person real (telecom and device). How much risk do they carry (bureau and alternate data). What is their health history (ABHA). One question per partner keeps the audit trail clean.',
      '<b>What the router consumes.</b> A normalised signal, not a raw feed: a flag, a score band and a match status. Raw partner fields stay inside the gateway.',
      '<b>What no partner does alone.</b> Telecom can send someone to Red only on a flag, never on a gap. Bureau data prices exposure and never declines by itself. ABHA never blocks.',
      '<b>What I would measure first.</b> Match rate by tier, because it decides how many applicants land in Unscored.'],
    ex: [
      '<b>Priya, 26, Pune.</b> Telecom: SIM over two years old, device seen once, PAN matches the mobile. Bureau: low-risk tier. She lands in Green and is issued in two seconds.',
      '<b>Ramesh, 31, Nagpur.</b> New number and no bureau file. No flag, no match. He goes to Unscored: six questions, a capped sum insured, a post-issue check. He is covered, not penalised.',
      '<b>A device on four applications.</b> Telecom raises a device-reuse flag. Red, with a request for the specific proof that resolves it.'],
    refs: [FRI, FRAUD, ABDM, DPDP]
  });
  enrich(D[1], {
    illT: 'Illustration: the journey, quote to lane', ill: ILL.journey,
    more: [
      '<b>The two-second budget.</b> Partner calls run in parallel. If the slowest misses the budget, the router uses what it has and treats the missing signal as no match.',
      '<b>Payment.</b> For Amber and Red the card is authorised, not captured. If verification clears, we capture. If not, the authorisation lapses and nothing is charged.',
      '<b>Reason codes.</b> Every lane carries a plain-language reason support can read out, for example: we could not match your number, so we asked six questions.',
      '<b>Straight-through versus targeted.</b> Green and Unscored are straight-through, Unscored with a cap and a check. Amber and Red are the targeted lanes, and only for the flagged risk.'],
    ex: [
      '<b>Ramesh.</b> Telecom and bureau both return no match. Decision order: any no-match, so Unscored. Six questions, capped sum insured, a post-issue check inside the free-look window.',
      '<b>Anita, 44, Mumbai.</b> Bureau returns medium risk. Decision order: medium risk, so Amber. One tele-underwriting call the same day. Her card is authorised, not charged, until it clears.',
      '<b>A buyer in Nashik.</b> The bureau call has not replied at 2.0 seconds. The router goes on with the telecom signal, marks the bureau as no match and sends her to Unscored. Checkout never waits.'],
    refs: [WB, BEZOS, IRDAIHEALTH]
  });
  enrich(D[2], {
    illT: 'Illustration: each risk, its tripwire and its fallback', ill: ILL.risks,
    more: [
      '<b>Consent.</b> One consent per partner, each stating its purpose in plain language and withdrawable in one tap. The log stores who consented, to what, when, and under which wording version. Refusing a partner changes the lane. It never blocks the sale.',
      '<b>Thin files.</b> No match is a data gap. The Unscored lane, vernacular prompts and a shared-mobile rule (families on one number) keep honest Tier-2/3 buyers moving.',
      '<b>Timeouts.</b> A circuit breaker stops calling a failing partner, so one slow vendor cannot slow every checkout. The weekly page shows timeout rate by partner.',
      '<b>Dates that matter.</b> DPDP consent-manager rules apply from 13 Nov 2026 and the core obligations from 13 May 2027. IRDAI\'s fraud monitoring guidelines apply to insurers and distribution channels from 1 April 2026.'],
    ex: [
      '<b>Consent refused.</b> A buyer declines the bureau check. The router skips that partner, treats the signal as missing and routes to Unscored. The sale continues.',
      '<b>Shared phone.</b> Four applications arrive from one household mobile. A shared-mobile rule reads this as a family purchase. Red is kept for a device reused across unrelated applicants.',
      '<b>Vendor outage.</b> The telecom partner fails for twenty minutes. The breaker opens after repeated timeouts, applicants go to Unscored with a cap and a check, and the on-call owner is paged.'],
    refs: [DPDP, ref('Bar and Bench', 'MeitY notifies final DPDP Rules, 2025', 'https://www.barandbench.com/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025', 'A practitioner overview of what the Rules require of data fiduciaries.'), FRAUD]
  });
  enrich(D[3], {
    illT: 'Illustration: a north star, held in balance', ill: ILL.metrics,
    more: [
      '<b>Why this north star.</b> Clean issuance rate rises only if more good customers are issued and fewer bad ones slip through. Conversion alone can be bought with fraud. Loss alone can be bought with friction.',
      '<b>How it is computed.</b> Policies issued per 100 quotes, excluding those with a fraud-attributed claim in the first 90 days. The newest cohort is incomplete until day 90, so I read leading inputs weekly and the north star by matured cohort.',
      '<b>Guardrail 2 needs a denominator.</b> Step-up drop-off is read with the false-positive rate. Until claims arrive, tele-underwriting and test outcomes are the proxy.',
      '<b>Input metrics, weekly.</b> Lane mix, match rate by tier and step-up completion. These move first and tell me where to look.'],
    exT: 'Worked example, three kinds of week',
    ex: [
      '<b>A good week.</b> Green share rises, step-up completion holds, early-claim loss ratio is flat. The north star is up and both guardrails are inside bounds. Carry on.',
      '<b>A warning week.</b> Conversion improves, but the early-claim loss ratio drifts up in the Unscored lane. The paired metric catches what conversion hides. Tighten that cell, not the engine.',
      '<b>A trap week.</b> Drop-off on Red falls because we stopped asking for tests. The false-positive read shows whether that is relief or leakage.'],
    refs: [NS, GROVE, PRECISION]
  });

  /* ----- Diagnose ----- */
  enrich(G[0], {
    illT: 'Illustration: four questions, then a verdict per cell', ill: ILL.diagnose,
    more: [
      '<b>Step 1, artefacts.</b> Check event definitions, traffic mix by channel and the campaign calendar. A 9% move in two weeks has cheap explanations that take hours to rule out.',
      '<b>Step 2, the split.</b> Conversion lost on a lane equals the share of applicants moved off Green times the drop-off on that lane. It shows whether the cost sits in Amber, Red or Unscored.',
      '<b>Step 3, cuts.</b> Age band, Tier-1 versus Tier-2/3, individual versus floater, sum insured, score band and no-match defaults. Look for the cell where flags rose most and confirmed problems did not.',
      '<b>Step 4, precision without claims.</b> No claim outcome exists yet, so use tele-underwriting outcomes on Amber, test results on Red, and a 100-case manual review per suspect cell.',
      '<b>Read the support calls.</b> The +45% is a lead. Tag the reasons: why was I asked for a test points at Red, and why was my number rejected points at match defaults.'],
    ex: [
      '<b>Suppose</b> no-match applicants are 20% of traffic and drop off 30 points more than Green once sent to Amber. Conversion lost there is 0.20 times 30, which is 6 points of the 9.',
      '<b>Then</b> the other 3 points sit in Red on real flags. That is legitimate filtering, a cost of doing business. The fix is the first cell, not the engine.',
      '<b>Cut check.</b> If that 20% is mostly under 35, in Tier-2/3, on individual plans, the 48-hour relaxation aims at exactly this cell.'],
    exT: 'Worked example, with assumed numbers',
    refs: [GROVE, PRECISION, ref('Google for Developers', 'Classification: ROC and AUC', 'https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc', 'How moving a threshold trades false positives against misses, which is what changing a lane cut-off does.')]
  });
  enrich(G[1], {
    illT: 'Illustration: relax one cell, hold the rest, keep a holdout', ill: ILL.recover,
    more: [
      '<b>Relax one cell, not the engine.</b> Individual plans, under 35, low sum insured, no match. Here the downside is small and the evidence is thinnest.',
      '<b>Keep protection where the loss is large.</b> Floaters, high sum insured and flagged identities stay in Red.',
      '<b>The holdout.</b> 5% of applicants keep the score logged but not acted on. It is the only way to learn what the engine would have caught.',
      '<b>Revert condition.</b> If tele-underwriting or test outcomes worsen in a relaxed cell, it goes back the next day. Underwriting owns the call and Data Science posts the daily read.'],
    ex: [
      '<b>Day 0.</b> A 24-year-old in Nashik, individual plan, low sum insured, no match. Under the old rule: Amber or Red. Now: Unscored, short form, capped, post-issue check.',
      '<b>Day 3.</b> Tele-underwriting outcomes in the relaxed cell look like the baseline. Keep the cell relaxed.',
      '<b>Day 6.</b> Post-issue checks in that cell find more mismatches than the holdout predicted. Revert the cell and open a review.'],
    exT: 'Worked example, three days in the 48 hours',
    refs: [BEZOS, PREMORTEM, IRDAIHEALTH]
  });
  enrich(G[2], {
    illT: 'Illustration: the 90-day loop, closing every month', ill: ILL.loop,
    more: [
      '<b>What gets joined.</b> Each issued policy carries its lane, tier and vendor score from application. Early-claim outcomes in the first 90 days are joined back on policy number.',
      '<b>What gets compared.</b> Early-claim rate by lane and cell against the 5% holdout. A lane safer than the holdout shows the engine adds value. A lane no different shows friction without benefit.',
      '<b>Cadence.</b> A weekly page on leading inputs, a monthly threshold review once a cohort has matured, and a quarterly review of what to stop.',
      '<b>Owner.</b> One named owner for the join across Product, Data Science and Claims (decision 4 in the Answer chapter).'],
    ex: [
      '<b>The March cohort, Unscored lane.</b> By day 90, early claims run at the holdout rate. The cap and the check are enough. Keep it, and consider widening the cell.',
      '<b>The March cohort, Amber lane.</b> Early-claim rate is no lower than the holdout. The call adds friction without catching more. Loosen Amber for that cell.',
      '<b>The March cohort, Red lane.</b> Early-claim rate is far lower than the holdout. Red is catching real risk. Change nothing.'],
    exT: 'Worked example, three readings of one cohort (assumed)',
    refs: [IRDAIHEALTH, OKR2, GROVE]
  });

  /* ----- Prioritise ----- */
  enrich(P[0], {
    illT: 'Illustration: the gateway as the foundation', ill: ILL.select,
    more: [
      '<b>Why C.</b> The current vendor matches only 50% in Tier-2/3, so half of those applicants fall to the no-match path today. A second vendor fixes a leak that exists now.',
      '<b>Why A with it.</b> Onboarding drops from 8 weeks to 1.5 and consent logs become audit-ready before the DPDP obligations of May 2027. It makes every later partner cheaper.',
      '<b>Why not B yet.</b> About 25% OTP consent completion means a blocking ABHA step would cost conversion. It returns as an opt-in accelerator once a pilot reaches 50% with the gateway live.',
      '<b>Why not D yet.</b> A bespoke e-pharmacy integration is the one-off the gateway exists to make cheap. It waits for the gateway and a second bespoke request.'],
    ex: [
      '<b>An illustrative quarter.</b> Early on, agree the gateway contract and shortlist the second vendor. Mid-quarter, C is live on the gateway for a pilot cohort. At the end, consent logs are audit-ready and Tier-2/3 match rate is reviewed.',
      '<b>A trigger in action.</b> A pilot of ABHA users shows 62% consent completion with the gateway live. That clears the 50% bar, and B moves up next quarter.'],
    exT: 'Worked example, a quarter and a trigger (assumed)',
    refs: [RICE, DPDP, ABDM]
  });
  enrich(P[1], {
    illT: 'Illustration: three figures from the brief', ill: ILL.tradeoffs,
    more: [
      '<b>Five criteria.</b> Impact now on conversion and loss, DPDP and IRDAI readiness, effort and dependency, compounding value for later partners, and confidence in the estimate. The weights are mine and sit in Exhibit 6.',
      '<b>Scores are assumptions.</b> The sliders let a reader change my weights and scores and see whether the order flips. ABHA overtakes the gateway only if its consent completion reaches about 72%.',
      '<b>Tie-breaker.</b> When two options score close, pick the one that is cheaper to reverse and makes the other cheaper later.',
      '<b>What would change my mind.</b> A pilot showing consent completion above 50% with the gateway live.'],
    ex: [
      '<b>Default weights.</b> C scores 4.20, A 3.20, B 2.55 and D 1.85. These are my scores, not data.',
      '<b>Try it.</b> In Exhibit 6, drag the ABHA consent slider to about 72%. B overtakes A, which is why the trigger is a measured number.'],
    exT: 'Worked example, using the scorecard',
    refs: [RICE, OKR, ABDM]
  });
  enrich(P[2], {
    illT: 'Illustration: what each sentence does', ill: ILL.note,
    more: [
      '<b>Audience.</b> The CUO owns the risk outcome and the underwriting rules, so the note speaks in conversion, fraud coverage and the date regulation bites.',
      '<b>Structure.</b> Four sentences: the decision, the reason, the trigger, the ask.',
      '<b>Tone.</b> No apology for deferring B. It is a sequence with a date and a test, not a no.',
      '<b>What it leaves out.</b> Architecture, vendor names and the scorecard. Those sit in the chapter for anyone who wants them.'],
    ex: [
      '<b>If it went to the VP Partnerships instead.</b> Sentences one to three stay. The ask changes to: confirm the second vendor shortlist and a contract date so C can build on the gateway.',
      '<b>A weaker version to avoid.</b> We are deprioritising ABHA due to bandwidth. It names no reason the reader cares about and no way back.'],
    exT: 'Worked example, the same note for another reader',
    refs: [NOTE1, NOTE2, BEZOS]
  });

  /* ---------- line motifs for the empty space under each brief ---------- */
  function M(label, inner, cap) { return { svg: S(380, 170, label, inner), cap: cap }; }
  function d(x1, y1, x2, y2) { return L(x1, y1, x2, y2, 'dr ln', 'pathLength="1"'); }

  var pyr = R(150, 8, 80, 26, 'bxb') + T(190, 25, 'Answer', 'wt', 'middle') + d(190, 34, 190, 50) + d(80, 50, 300, 50) + d(80, 50, 80, 58) + d(190, 50, 190, 58) + d(300, 50, 300, 58);
  [80, 190, 300].forEach(function (cx, i) {
    pyr += R(cx - 40, 58, 80, 26, 'bx') + T(cx, 75, ['Design', 'Diagnose', 'Prioritise'][i], 't', 'middle') + d(cx, 84, cx, 100);
    for (var k = -1; k <= 1; k++) pyr += R(cx + k * 26 - 10, 108, 20, 20, 'bxw');
  });
  pyr += T(10, 154, 'Evidence', 's');

  var grid = '';
  var fills = ['w0', 'w1', 'w2', 'w3', 'w0', 'w2', 'w3', 'w3'];
  for (var gi = 0; gi < 8; gi++) { grid += R(50 + (gi % 4) * 78, 26 + Math.floor(gi / 4) * 50, 76, 48, 'cell ' + fills[gi]); }
  grid += ['clean', 'unknown', 'risky', 'flagged'].map(function (n, i) { return T(88 + i * 78, 18, n, 's', 'middle'); }).join('') + T(46, 54, 'low', 's', 'end') + T(46, 104, 'high', 's', 'end') + T(10, 140, 'Evidence sets the lane. Exposure moves it one step.', 's');

  var split = '<circle cx="10" cy="80" r="4" class="bxk"/>' + d(10, 80, 110, 80);
  [[28, GRN], [66, GRY], [104, AMB], [142, RED]].forEach(function (p) {
    split += '<path d="M110 80 C190 80 210 ' + p[0] + ' 350 ' + p[0] + '" class="dr lb" pathLength="1"/><circle cx="356" cy="' + p[0] + '" r="5" fill="' + p[1] + '"/>';
  });
  split += T(16, 100, 'one applicant', 's');

  var step = d(20, 60, 190, 60) + d(190, 60, 190, 112) + d(190, 112, 360, 112) + L(190, 14, 190, 150, 'lg', 'stroke-dasharray="3 3"') + T(196, 24, '100% rollout', 's') +
    L(318, 60, 318, 112, 'lb') + T(326, 90, '−9%', 'h') + T(10, 156, 'Schematic. The brief reports −9% conversion after rollout.', 's');

  var sq = '';
  [['A', 'Gateway', 1], ['B', 'ABHA', 0], ['C', 'Second fraud', 1], ['D', 'E-pharmacy', 0]].forEach(function (q, i) {
    var x = 12 + i * 92;
    sq += R(x, 28, 76, 76, q[2] ? 'bxb' : 'bxd', q[2] ? '' : '') + T(x + 38, 76, q[0], q[2] ? 'big wt' : 'big', 'middle') + T(x + 38, 122, q[1], 's', 'middle');
  });
  sq += T(10, 154, 'Fund two. Bench two, each with a trigger.', 's');

  var tl = d(20, 70, 360, 70);
  [[50, 5, '48h'], [140, 7, 'Wk 1–2'], [230, 9, 'Day 30–90'], [320, 11, 'Quarter']].forEach(function (n, i) {
    tl += '<circle cx="' + n[0] + '" cy="70" r="' + n[1] + '" class="' + (i === 0 ? 'bxb' : 'bxw') + '"/>' + T(n[0], 104, n[2], 't', 'middle');
  });
  tl += T(10, 154, 'Stop the bleed, learn, prove, then build.', 's');

  CH[1].motif = M('Answer first, then reasons, then evidence', pyr, 'Answer first, then the reasons, then the evidence.');
  CH[2].motif = M('A grid of evidence against exposure', grid, 'Four kinds of evidence, two levels of exposure.');
  CH[3].motif = M('One applicant routed into four lanes', split, 'One line in, four lanes out.');
  CH[4].motif = M('A step down in conversion after rollout', step, 'A step down, then the question of who it was.');
  CH[5].motif = M('Two of four builds funded', sq, 'Four asks, two seats.');
  CH[6].motif = M('Four time horizons', tl, 'Four horizons, in order.');
})();
