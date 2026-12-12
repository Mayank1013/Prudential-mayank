**Live site:** https://mayank1013.github.io/Prudential-mayank/

# Friction or fraud? Price both.

An interactive business-report answer to the Technology Product Manager written assessment (Indian health insurance, partner signal orchestration), by Mayank.

## How to read it

- Eight chapters, one screen each: Cover, The answer, Framework, Design, Diagnose, Prioritise, Playbook, Why me.
- Move with the left rail, the arrow keys, or the number keys 0 to 7.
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
- `styles.css`: design system (light, flat, one accent, zero corner radius).
- `fonts/`: Inter and Newsreader variable fonts.
- `content.js`, `content2.js, content3.js`: copy and exhibit markup for chapters 01 to 06.
- `app.js`: navigation, tabs, counters and the five exhibits.
- `dist/report.html`: the same site inlined into one file.

Fonts are bundled in `fonts/` (Newsreader for headlines, Inter for everything else), so nothing loads from the network.

## Sources

- DPDP Rules 2025 notified 13 Nov 2025; core obligations apply from 13 May 2027.
- IRDAI Master Circular on health insurance, 29 May 2024: moratorium cut from 8 to 5 years, PED waiting period from 4 to 3 years.
