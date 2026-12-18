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
| T-12 | **Owner: listen to the eight Work films with sound on.** Any film whose sound is library music licensed only for a social app, or that names a business, gets re-cut without `audio: true` in `scripts/cut.mjs`. | owner, media | open | — | D-25, FOOTAGE.md "Sound". The originals look like Instagram downloads, so this is a real rights question, not a formality. |
| T-13 | **Check on real phones:** an iPhone (Safari) and an Android phone (Chrome). | ui | open | | Emulated 390 px passed, locally and live. A real device can still differ. Check: <ul><li>the menu open and close, and the page not scrolling behind it</li><li>sound buttons on touch, with only one film heard at a time</li><li>the WhatsApp deep link and the `tel:` link</li><li>the dock hiding and showing</li><li>the address-bar show and hide during the Work and month pins</li><li>`svh` heights</li></ul> |
| T-14 | **Owner: approve the logo** (D-28), or ask for another round. | owner | open | — | `src/components/Mark.astro` and `public/favicon.svg`. Codex's round files were not kept, so a new round starts from the D-28 description. |
| T-15 | **Motion review:** capture the scroll scenes (Work zoom, package, month, dining room, footer) and run the `impeccable-motion-reviewer` agent. | ui | open | | Not yet done for the shipped page. Capture by scrolling: a single full-page shot cannot show pinned scenes (VERIFY.md §8). |
| T-16 | **Owner:** delete or keep the stale `feat/motion-variants` branch on GitHub. It sits at `1915e81`, and its Vercel preview still serves the old `/a`, `/b` and `/c`. | owner | open | — | The work is merged in `main` (`7d71b6c`). Deleting a remote branch needs the owner's go-ahead. |
| T-01 | **[P1]** Lift the hero offer line to AA contrast at about 1000–1260 px wide. It is 3.71:1 on bright frames, with 5 of 24 below 4.5:1. | ui | open | | AUDIT.md P1. `.hero p` in global.css. The hero is the owner's favourite, so change only the offer line's contrast. Options: full white, 24 px from about 1000 px, or a scrim behind the copy only (needs owner sign-off, because of "Scrim Not Shadow"). Re-run the VERIFY.md sweep at 1024, 1087 and 1280 px. |
| T-03 | **[P3]** Nav link contrast over the hero is marginal ("How it works", 4.44:1 in 1 of 24 frames at 1440 px). | ui | open | | Probably fixed by the text-shadow already. Re-check after T-01. The header now turns solid earlier (as "See the work" reaches it), but at the top of the page it is still clear over the film. |
| T-07 | Domain name, then social sharing: OG image, `og:` and `twitter:` meta, canonical URL. | owner, then ui | open | | No domain yet (PRODUCT.md open decision). The OG image must be a real frame from a moment **not** already on the page, or the owner must approve reusing one. That is a `media` task. The logo (`Mark.astro`) could also make an icon set (apple-touch-icon) at that point. |
| T-08 | PRODUCT.md "Evidence on Hand" names two businesses next to descriptions of their footage. AGENTS.md says never to commit a business's name beside its footage. | owner | open | | The owner decides whether to reword PRODUCT.md. Agents must not edit PRODUCT.md without the owner. |
| T-09 | Open product decisions: final video and photo counts, contract length and cancellation, separate productions, permission to name businesses. | owner | open | | From PRODUCT.md. Copy stays "Around 20" and "Around 12" until confirmed. |
| T-10 | Ideas from the first finish review, **not approved**. | owner | open | | Overtaken by the shipped page: the lead film in the grid (the Work zoom), caption voice (captions are hidden now), and the richer footer (D-27). Still open: a motion link from the hero into the Work grid. Ask the owner before you start. |

## Done

| ID | Task | Done by · date | Result |
|---|---|---|---|
| T-11 | Rebuild everything below the hero as a motion-led showcase. Then the owner's mix (D-24), sound (D-25), the phone menu (D-26), the new footer (D-27) and the logo (D-28). | Claude Code (Opus, with coder, reviewer, finish-reviewer and documenter agents) · 2026-12-18 | Commit `7d71b6c`, fast-forward merged and pushed to `main` with the owner's go-ahead. Live, Vercel `READY`. Verified on the live site. |
| T-05 | Bring DESIGN.md in line with the CSS. | `impeccable-documenter` · 2026-12-18 | DESIGN.md and `.impeccable/design.json` rewritten from the shipped code. Detector: 0 findings. |
| T-06 | Check the true 390 px phone layout. | Claude Code · 2026-12-18 | Exact-size iframes in Chrome and headless Chrome with phone emulation, locally and live. A real device is still T-13. |
| T-02 | **[P2]** Header stayed transparent after a jump to `#work`. | Claude Code · 2026-12-18 | Fixed. The header now watches "See the work" (`chrome.ts`) and turns solid as it reaches the header, including after any jump. |
| T-04 | **[P3]** Phone films toggle 40 px → 44 px. | — | Superseded: the visible toggle is gone (D-20). The keyboard-only control remains. |
| T-D1 | Redesign the page to the canon direction, with no repetitions | Claude Code · 2026-12-18 | Commit `2f43e65`, pushed with the owner's go-ahead. |
| T-D2 | Visual and technical audit of the live site in Chrome | Claude Code · 2026-12-18 | [AUDIT.md](AUDIT.md): 15/20 (Good), for `2f43e65`. Findings were T-01 to T-05. |
| T-D3 | Shared docs set for several people and agents | Claude Code · 2026-12-18 | AGENTS.md and CLAUDE.md restored; README.md and docs/ written. Committed and pushed to `main` with the owner's go-ahead. |
