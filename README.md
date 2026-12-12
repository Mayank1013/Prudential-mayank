**Live site:** https://mayank1013.github.io/Prudential-mayank/

# Friction or fraud? Price both.

An interactive business-report answer to the Technology Product Manager written assessment (Indian health insurance, partner signal orchestration), by Mayank.

## How to read it

- Seven chapters, one screen each, no page scroll on a laptop: Cover (context, solution architecture, links to every page), Answer (with the framework), Design, Diagnose, Prioritise, Playbook, Why me. A Terms panel defines the vocabulary.
- Each task page shows the call and its exhibit. "Open the detail" slides in the illustration, action plan, worked example and references.
- Move with the stepper in the header (blue line shows progress), the Back and Next buttons, the arrow keys (left and right for pages, up and down for tabs), or the number keys 0 to 6.
- Every block is tagged `MY CALL` (judgement, defended by me) or `AI-BUILT` (drafting and structure). The "Note on method" panel counts the tags straight from the page, so the split cannot drift from the content.
- Exhibits are interactive. Exhibits 1, 2 and 3 use illustrative or assumed numbers and say so on the page. Only the six figures on the cover come from the assessment brief.

## Run it

No build step. Open `dist/report.html` in a browser, or serve this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: shell, cover, Why me, the Note on method.
- `styles.css`: design system (light, flat, orange only for My call, blue for navigation, zero corner radius).
- `fonts/`: Inter.
- `content.js` to `content6.js`: copy and exhibit markup. `content6.js` merges Answer and Framework and renumbers the chapters.
- `ascii.js`: the cover router and the hand-over lines. Paused off screen, static under reduced motion.
- `app.js`: navigation, tabs, counters and the five exhibits.
- `dist/report.html`: the same site inlined into one file.

Fonts are bundled in `fonts/` (Inter only; ASCII art uses the system monospace), so nothing loads from the network.

## Sources

- DPDP Rules 2025 notified 13 Nov 2025; core obligations apply from 13 May 2027.
- IRDAI Master Circular on health insurance, 29 May 2024: moratorium cut from 8 to 5 years, PED waiting period from 4 to 3 years.

## Design rules applied

- **Colour has one job each.** Blue is navigation and the task as asked. Orange marks my own calls, with an outline, a wash and a solid tag. Stone shading is AI-built or secondary.
- **Type has one rule.** Inter for everything. Monospace appears only in ASCII art.
- **Hierarchy follows the inverted pyramid and progressive disclosure.** The task and my call are full contrast; detail, examples, reasoning and references are shaded and lift on hover. (See Few on dashboard hierarchy, and Nielsen on progressive disclosure.)
- **A red dot leads the reader** through the rail, the tabs and a Next button, so the storyline needs no instructions.
- **Every task tab ends in a short action plan** with an owner, a timing and a done-when. Owners and timings are proposals.

**Update:** one typeface only (Inter). Detail, examples, reasoning and references are collapsed by default. Light green, yellow and red sections mark outcomes, highlights and risks. The Task 3 note is shown as an email.
