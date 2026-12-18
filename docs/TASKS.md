# Tasks

The work queue. **A claim is the lock.** Before you start, put your name or agent, the date and your branch in the task's row, and commit that change with your first commit. Do not take a task someone else has claimed. If a claim is older than 7 days with no branch activity, ask before you take it over.

**Types:**
- `ui`: page code (index.astro, global.css, scripts). Hot files, so keep edits inside the section's block.
- `media`: changes `scripts/cut.mjs`, `public/clips` or `public/photos`. **One at a time**, because the no-repetition ledger is global.
- `docs`: documentation only.
- `owner`: needs the owner's decision before anyone can act.

**Status:** `open` → `claimed` → `review` → `done`. Severity tags (P0–P3) come from [AUDIT.md](AUDIT.md).

## Open

| ID | Task | Type | Status | Claimed by · date · branch | Notes |
|---|---|---|---|---|---|
| T-11 | **Rebuild everything below the hero** as a motion-led showcase. The owner picked a mix of the three previews (D-24), plus sound (D-25), a phone menu (D-26), a new footer (D-27) and a logo. | ui, media | done | Claude Code (orchestrator) and coder agents · 2026-12-18 · feat/motion-variants | Checked in Chrome at 390, 768, 1024, 1440 and 1920; code review applied. Merged to `main` with the owner's go-ahead. |
| T-12 | **Owner: listen to the eight Work films with sound on.** Any film whose sound is library music licensed only for a social app, or that names a business, gets re-cut without `audio: true` in `scripts/cut.mjs`. | owner, media | open | — | D-25, FOOTAGE.md "Sound". |
| T-01 | **[P1]** Lift the hero offer line to AA contrast at about 1000–1260 px wide. It is 3.71:1 on bright frames, with 5 of 24 below 4.5:1. | ui | open | | AUDIT.md P1. `.hero p` in global.css. Options: full white, reach 24 px from about 1000 px, or a scrim behind the copy only (needs owner sign-off, because "Scrim Not Shadow"). Re-run the VERIFY.md sweep at 1024, 1087 and 1280 px. |
| T-02 | **[P2]** Header stays transparent after a jump to `#work` (nav link or "See the work"). | ui | done | Claude Code · 2026-12-18 · feat/motion-variants | AUDIT.md P2. `src/scripts/chrome.ts`: the edge-touching intersection counts as intersecting. Use an inclusive boundary (`rootMargin` of header + 1 px, or a 1 px sentinel). Check every nav link and the cue. |
| T-03 | **[P3]** Nav link contrast over the hero is marginal ("How it works", 4.44:1 in 1 of 24 frames at 1440 px). | ui | open | | Probably fixed by the text-shadow already. Re-check after T-01. |
| T-04 | **[P3]** Phone films toggle: 40 px → 44 px. | ui | superseded | Claude Code · 2026-12-18 · feat/motion-variants | `.films-toggle` in global.css, under 700 px. Superseded on the branch: the toggle is now keyboard-only, and pointer users tap a film. |
| T-05 | **[P3]** Bring DESIGN.md in line with the CSS: add 1.25rem, 1.125rem, the fluid endpoints 1.0625rem, 1.75rem and 2.75rem, and the text-shadow colours `rgb(0 0 0 / .4)` and `rgb(0 0 0 / .5)`. Or align the CSS to the ramp. | docs | open | | Detector advisories. Use the `impeccable-documenter` agent or `/impeccable document`. Keep `.impeccable/design.json` in step. |
| T-06 | Check true 390 px phone layout in a browser with device emulation. | ui | open | | Chrome windows stop at about 500 px. Use DevTools device mode or a headless browser. |
| T-07 | Domain name, then social sharing: OG image, `og:` and `twitter:` meta, canonical URL. | owner, then ui | open | | No domain yet (PRODUCT.md open decision). The OG image must be a real frame from a moment **not** already on the page, or the owner must approve reusing one. That is a `media` task. |
| T-08 | PRODUCT.md "Evidence on Hand" names two businesses next to descriptions of their footage. AGENTS.md says never to commit a business's name beside its footage. | owner | open | | The owner decides whether to reword PRODUCT.md. Agents must not edit PRODUCT.md without the owner. |
| T-09 | Open product decisions: final video and photo counts, contract length and cancellation, separate productions, permission to name businesses. | owner | open | | From PRODUCT.md. Copy stays "Around 20" and "Around 12" until confirmed. |
| T-10 | Ideas from the finish review, **not approved**: a lead film in the work grid, caption voice, a motion link from the hero into the grid, a richer footer. | owner | open | | Ask the owner before you start any of them. A lead film or a new film is `media`. |

## Done

| ID | Task | Done by · date | Result |
|---|---|---|---|
| T-D1 | Redesign the page to the canon direction, with no repetitions | Claude Code · 2026-12-18 | Commit `2f43e65`, pushed with the owner's go-ahead. Live, Vercel `READY`. |
| T-D2 | Visual and technical audit of the live site in Chrome | Claude Code · 2026-12-18 | [AUDIT.md](AUDIT.md): 15/20 (Good). Findings are T-01 to T-05. |
| T-D3 | Shared docs set for several people and agents | Claude Code · 2026-12-18 | AGENTS.md and CLAUDE.md restored; README.md and docs/ written. Committed and pushed to `main` with the owner's go-ahead. |
