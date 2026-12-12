**Live site:** https://mayank1013.github.io/Prudential-mayank/

# Friction or fraud? Price both.

An interactive business-report answer to the Technology Product Manager written assessment (Indian health insurance, partner signal orchestration), by Mayank.

## How to read it

- The cover says how to read the site and how I think: a minimal start (the Prudential logo, one headline, "Hi, I'm Mayank" with three lines on the assignment, one button, a one-line ticker of who did what, and a five-step chain of my reasoning (what is broken, assumed, built, costs, funded first), each card tagged with where it lives in the report), then a How I think tab with the five questions I ask before any recommendation, and a third tab with the solution in one picture.
- Seven pages, one screen each, no page scroll on a laptop: Cover, Answer, Task 1 Design, Task 2 Diagnose, Task 3 Prioritise, Playbook, Why me. Task pages scroll naturally, with the question rail staying in view. Every page reads the same way: the task as asked, then a question rail down the left (each ask with its one-line answer), then the exhibit for the selected ask with a one-line how to read it, then my answer. Exhibits change with the question. Figures given in the brief are marked as such; the rest are my assumptions. A Terms panel defines the vocabulary.
- Move with the bar at the bottom (one line per page, with Back and Next named), the arrow keys (left and right for pages, up and down for tabs), or the number keys 0 to 6.
- Every block is tagged `MY CALL` (judgement, defended by me), `AI-BUILT` (drafting and structure) or `AI IN THE PRODUCT` (where the solution itself uses AI). Black chip, grey outline chip and signal blue.
- Every task has an **AI-first** tab. It marks on the solution where AI does the work, at what level of autonomy (assists, recommends, acts), where a person stays in charge, and how each use gets better.
- Why me is one page: skills mapped to the role by past job (one colour per employer, click a row for the evidence), what stays scarce from 2020 to 2027, and the AWS Certified AI Business Strategist certification, with links to where it shows up in this report.
- Exhibits are interactive. Exhibits 1, 2 and 3 use illustrative or assumed numbers and say so on the page. Only the figures from the assessment brief are taken as given.

## Run it

No build step. Open `dist/report.html` in a browser, or serve this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: shell, cover, Why me, Terms.
- `styles.css`: base layout and components.
- `theme.css`: the current look, loaded after `styles.css`. Monochrome, light-weight Inter, rounded white cards floating on a grey page, a pill dock for navigation, signal blue for connectors and AI in the product.
- `prudential.png`: the logo as supplied by me, cropped and resized, shown beside the "Prepared for" line on the cover.
- `theme.js`: two-tone headlines, the cover's reasoning chain, the question rail with its per-ask exhibits, and the node-and-connector wiring on the How I think view.
- `fonts/`: Inter.
- `content.js` to `content6.js`: copy and exhibit markup. `content6.js` merges Answer and Framework and renumbers the chapters. `content7.js` adds the AI-first tab and its exhibit to the Answer and each task.
- `skills.js`: the skills-to-role map on Why me.
- `ascii.js`: the cover ticker, the router and the hand-over lines. Paused off screen, static under reduced motion.
- `app.js`: navigation, tabs, counters and the five exhibits.
- `dist/report.html`: the same site inlined into one file.

Fonts are bundled in `fonts/` (Inter only; ASCII art uses the system monospace), so nothing loads from the network.

## Sources

- DPDP Rules 2025 notified 13 Nov 2025; core obligations apply from 13 May 2027.
- IRDAI Master Circular on health insurance, 29 May 2024: moratorium cut from 8 to 5 years, PED waiting period from 4 to 3 years.

## Design rules applied

- **Colour has one job each.** Black marks my own calls: a solid chip and a lifted card with an ink outline. Signal blue marks where AI works inside the solution, and the connectors that join ideas. Grey outline marks AI-built work. Everything else is neutral.
- **Type has one rule.** Inter for everything. Monospace appears only in ASCII art.
- **Hierarchy follows the inverted pyramid and progressive disclosure.** The task and my call are full contrast; detail, examples, reasoning and references are shaded and lift on hover. (See Few on dashboard hierarchy, and Nielsen on progressive disclosure.)
- **Every task tab ends in a short action plan** with an owner, a timing and a done-when. Owners and timings are proposals.

**Update:** one typeface only (Inter). Detail, examples, reasoning and references are collapsed by default. Light green, yellow and red sections mark outcomes, highlights and risks. The Task 3 note is shown as an email.

The red is taken from the Prudential logo: it marks what comes from the brief and where you are. Ink marks my own work and blue marks AI in the product.
