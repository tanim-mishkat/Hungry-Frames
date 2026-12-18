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
| T-18 | **Owner: facts and footage the page still lacks** (D-34). <ul><li>Client names or logos we may show, and quotes with permission</li><li>One case study with real ad results</li><li>Instagram and TikTok handles</li><li>**Footage of you at work:** filming, editing, on your phones. It would replace the stock.</li></ul> | owner | open | — | Add each one only when the owner confirms it. Never invent them. |
| T-13 | **Check on real phones:** an iPhone (Safari) and an Android phone (Chrome). | ui | open | | Emulated phones pass. A real device can still differ. Check: <ul><li>the hero is silent; after a tap in the hero, sound starts on scrolling past it. **Safari is the one to watch:** it may wait for a second tap</li><li>the mute button stops the sound</li><li>the iPhone's silent switch and a locked screen</li><li>the menu and the viewer, opening and closing, with the page not scrolling behind</li><li>swiping between films</li><li>a tap in Low Power Mode starts the films</li><li>the WhatsApp and `tel:` links</li></ul> |
| T-14 | **Owner: approve the logo** (D-28), or ask for another round. | owner | open | — | `src/components/Mark.astro` and `public/favicon.svg`. Codex's round files were not kept, so a new round starts from the D-28 description. |
| T-16 | **Owner:** delete or keep the stale `feat/motion-variants` branch on GitHub. It sits at `1915e81`, and its Vercel preview still serves the old `/a`, `/b` and `/c`. | owner | open | — | The work is merged in `main` (`7d71b6c`). Deleting a remote branch needs the owner's go-ahead. |
| T-07 | Domain name, then social sharing: OG image, `og:` and `twitter:` meta, canonical URL. | owner, then ui | open | | No domain yet (PRODUCT.md open decision). The OG image must be a real frame from a moment **not** already on the page, or the owner must approve reusing one. That is a `media` task. The logo (`Mark.astro`) could also make an icon set (apple-touch-icon) at that point. |
| T-09 | Open product decisions: contract length and cancellation, separate productions, permission to name businesses. | owner | open | | From PRODUCT.md. The package and the ad spend are settled (D-37, D-45). |

## Done

| ID | Task | Done by · date | Result |
|---|---|---|---|
| T-23 | A clicked film opens with its sound on, even when the page is muted (D-46). | Claude Code · 2026-12-19 | Branch `fix/viewer-sound`, merged and pushed to `main` with the owner's go-ahead. |
| T-22 | Sixteen stills in their own section, a silent hero, better process photos, and a photo behind contact and footer (D-42 to D-44). `media` | Claude Code · 2026-12-18 | Branch `feat/work-photos`, merged and pushed to `main` with the owner's go-ahead. Code review applied. |
| T-08 | Business names beside footage in PRODUCT.md. | Claude Code · 2026-12-18 | Removed with the owner's go-ahead (D-45). They remain in the public Git history, which is never rewritten. |
| T-12 | Music rights for the website. | Owner · 2026-12-18 | The owner has permission to use it (D-41). |
| T-20 | Bring PRODUCT.md in line with the agency offer and look. | Claude Code · 2026-12-18 | Done with the owner's go-ahead. |
| T-21 | Agency repositioning: new offer, sound on by default, less text, no pause control (D-37 to D-40). | Claude Code · 2026-12-18 | Branch `feat/sound-on-less-text`, merged and pushed to `main` with the owner's go-ahead. Code review applied. |
| T-19 | Photos loaded late on a slow line: films left part-way kept downloading and held up the photos below. | Claude Code · 2026-12-18 | Branch `fix/photo-loading`, pushed to `main` with the owner's go-ahead. An unfinished film is dropped once it has faded out (D-36). At 290 KB/s, median photo load went from 4.7 s to 0.4 s at 1440 px, and from 3.6 s to 0.2 s at 390 px. |
| T-17 | Editorial redesign from the owner's audit (D-30 to D-34). | Claude Code (Opus, with finish-reviewer, reviewer and documenter agents) · 2026-12-18 | Branch `feat/editorial-redesign`, merged and pushed to `main` at the owner's request. Both reviews applied. |
| T-01, T-03 | Hero offer line and nav contrast over film. | Claude Code · 2026-12-18 | Overtaken by the new hero (D-31). Worst frame, any width: headline 3.08:1 (needs 3), nav 4.78:1 and offer 6.65:1 (need 4.5). |
| T-10, T-15 | First-review ideas, and a motion review of the pinned scenes. | — | Overtaken by D-30: the scenes they describe are gone. |
| T-11 | Rebuild everything below the hero as a motion-led showcase. Then the owner's mix (D-24), sound (D-25), the phone menu (D-26), the new footer (D-27) and the logo (D-28). | Claude Code (Opus, with coder, reviewer, finish-reviewer and documenter agents) · 2026-12-18 | Commit `7d71b6c`, fast-forward merged and pushed to `main` with the owner's go-ahead. Live, Vercel `READY`. Verified on the live site. |
| T-05 | Bring DESIGN.md in line with the CSS. | `impeccable-documenter` · 2026-12-18 | DESIGN.md and `.impeccable/design.json` rewritten from the shipped code. Detector: 0 findings. |
| T-06 | Check the true 390 px phone layout. | Claude Code · 2026-12-18 | Exact-size iframes in Chrome and headless Chrome with phone emulation, locally and live. A real device is still T-13. |
| T-02 | **[P2]** Header stayed transparent after a jump to `#work`. | Claude Code · 2026-12-18 | Fixed. The header now watches "See the work" (`chrome.ts`) and turns solid as it reaches the header, including after any jump. |
| T-04 | **[P3]** Phone films toggle 40 px → 44 px. | — | Superseded: the visible toggle is gone (D-20). The keyboard-only control remains. |
| T-D1 | Redesign the page to the canon direction, with no repetitions | Claude Code · 2026-12-18 | Commit `2f43e65`, pushed with the owner's go-ahead. |
| T-D2 | Visual and technical audit of the live site in Chrome | Claude Code · 2026-12-18 | [AUDIT.md](AUDIT.md): 15/20 (Good), for `2f43e65`. Findings were T-01 to T-05. |
| T-D3 | Shared docs set for several people and agents | Claude Code · 2026-12-18 | AGENTS.md and CLAUDE.md restored; README.md and docs/ written. Committed and pushed to `main` with the owner's go-ahead. |
