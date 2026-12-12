**Live site:** https://mayank1013.github.io/Prudential-mayank/

# Friction or fraud? Price both.

An interactive business-report answer to the Technology Product Manager written assessment (Indian health insurance, partner signal orchestration), by Mayank.

## How to read it

- The cover says how to read the site and how I think: a small ASCII loop of how it was made (I decide, the AI drafts, I overrule), three ways in by time (2 minutes, 10 minutes, the person), and five questions I ask before any recommendation. A second tab shows the solution in one picture.
- Seven pages, one screen each, no page scroll on a laptop: Cover, Answer, Task 1 Design, Task 2 Diagnose, Task 3 Prioritise, Playbook, Why me. Every page reads the same way: the task as asked, then the answer, then the exhibit beside my answer. A Terms panel defines the vocabulary.
- Move with the bar at the bottom (one line per page, with Back and Next named), the arrow keys (left and right for pages, up and down for tabs), or the number keys 0 to 6.
- Every block is tagged `MY CALL` (judgement, defended by me), `AI-BUILT` (drafting and structure) or `AI IN THE PRODUCT` (where the solution itself uses AI). Orange, grey and teal.
- Every task has an **AI-first** tab. It marks on the solution where AI does the work, at what level of autonomy (assists, recommends, acts), where a person stays in charge, and how each use gets better.
- Why me has three views: skills mapped to the role by past job, 2020 against 2027, and the AWS Certified AI Business Strategist certification mapped to where it shows up in this report.
- Exhibits are interactive. Exhibits 1, 2 and 3 use illustrative or assumed numbers and say so on the page. Only the figures from the assessment brief are taken as given.

## Run it

No build step. Open `dist/report.html` in a browser, or serve this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: shell, cover, Why me, Terms.
- `styles.css`: design system (light, flat, orange only for My call, blue for navigation, zero corner radius).
- `fonts/`: Inter.
- `content.js` to `content6.js`: copy and exhibit markup. `content6.js` merges Answer and Framework and renumbers the chapters. `content7.js` adds the AI-first tab and its exhibit to the Answer and each task.
- `skills.js`: the skills-to-role map and the certification view on Why me.
- `ascii.js`: the cover loop, the router and the hand-over lines. Paused off screen, static under reduced motion.
- `app.js`: navigation, tabs, counters and the five exhibits.
- `dist/report.html`: the same site inlined into one file.

Fonts are bundled in `fonts/` (Inter only; ASCII art uses the system monospace), so nothing loads from the network.

## Sources

- DPDP Rules 2025 notified 13 Nov 2025; core obligations apply from 13 May 2027.
- IRDAI Master Circular on health insurance, 29 May 2024: moratorium cut from 8 to 5 years, PED waiting period from 4 to 3 years.

## Design rules applied

- **Colour has one job each.** Blue is navigation and the task as asked. Orange marks my own calls, with an outline, a wash and a solid tag. Teal marks where AI works inside the solution. Stone shading is AI-built or secondary.
- **Type has one rule.** Inter for everything. Monospace appears only in ASCII art.
- **Hierarchy follows the inverted pyramid and progressive disclosure.** The task and my call are full contrast; detail, examples, reasoning and references are shaded and lift on hover. (See Few on dashboard hierarchy, and Nielsen on progressive disclosure.)
- **Every task tab ends in a short action plan** with an owner, a timing and a done-when. Owners and timings are proposals.

**Update:** one typeface only (Inter). Detail, examples, reasoning and references are collapsed by default. Light green, yellow and red sections mark outcomes, highlights and risks. The Task 3 note is shown as an email.
