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
| T-52 | Recheck hero source after a responsive poster finishes loading. | ui | done | Codex · 2026-12-22 · codex/hero-poster-resize | Fixed in c96292f, built and type-checked. Local 390→1440 resize passes and the deployed script matches the checked build. Vercel reports deployment success. |
| T-51 | Complete release QA, fix verified bugs and publish to GitHub and Vercel. | media | done | Codex · 2026-12-22 · codex/portfolio-playback | Published d3a7547 and follow-up c96292f to main. Vercel deployments succeed. Live browser checks and all 134 asset hashes pass; video ranges return HTTP 206. Detailed QA and remaining upstream dependency entries are in AUDIT.md. |
| T-50 | Align the desktop hero CTA under the supporting paragraph. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified alignment at four viewport sizes. Production requires GitHub authentication. |
| T-49 | Place the audience and headline over the playing hero, with the paragraph and CTA below. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified six layouts, muted autoplay and contrast across four shots per viewport. Production requires GitHub authentication. |
| T-48 | Put the hero video before its headline and enquiry copy. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified order at six viewports, silent playback and navigation. Production requires GitHub authentication. |
| T-47 | Put the WhatsApp mark in the hero CTA and give the desktop film a wider presentation. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified six layouts, four widescreen shots, muted playback and navigation. Production requires GitHub authentication. |
| T-46 | Add the five mobile clarity improvements and reduce gallery play cues. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified six viewports, package navigation, smaller play cues, menu/viewer and a mobile dock overlap sweep. Production requires GitHub authentication. |
| T-45 | Add the owner’s TikTok positioning line to the hero. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Hero point edit built and checked at six viewports. Production requires GitHub authentication. |
| T-44 | Clarify the booking outcome and next step with concise restaurant-owner copy. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified concise copy and action sizing at six viewports. Production requires GitHub authentication. |
| T-43 | Loop the hero video silently. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified automatic muted playback and natural looping on mobile and desktop. Production requires GitHub authentication. |
| T-42 | Simplify the hero and enquiry styling following the owner’s minimalism direction. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified six layouts, all ten previews, full-film playback and slow mobile Contact. Publishing requires GitHub authentication. |
| T-41 | Redesign the hero and enquiry CTA, and show all ten films together. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Checked six layouts, all ten inline previews, the viewer and the campaign-plan draft. |
| T-40 | Sharpen enquiry actions, move Work below the hero and reduce initial loading. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified responsive CTAs, gallery behaviour and the smaller mobile rendition. |
| T-39 | Refine the hero and booking copy, and improve lower-page film playback. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified local layout, keyboard controls and lower loops on a throttled mobile connection. |
| T-38 | Reposition the site for established London restaurants and refine the Work films. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Booking journey and services implemented. All ten films recut and checked locally. |
| T-37 | Remove full-film title cards and improve small-screen player fit. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | All ten full films re-exported with the original running times. Production awaits GitHub access. |
| T-36 | Loop all on-screen Work previews together. | ui | review | Codex · 2026-12-22 · codex/portfolio-playback | Keep the full-length player and pause controls. |
| T-35 | Full films and muted previews with a mobile-first enquiry path. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Full running times, mobile playback, and WhatsApp enquiry. |
| T-34 | Extend the portfolio edits and smooth film discovery, loading and seeking. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | All eight longer edits and the player passed local checks. Production remains pending GitHub authentication. |
| T-33 | Recut the Work films, stop the repeating playback, and make the gallery available on arrival. | media | review | Codex · 2026-12-22 · codex/portfolio-playback | Verified locally. GitHub authentication is needed to deploy and verify production. |
| T-15 | **Motion review** of the scroll scenes (Work zoom, package, month, dining room, footer) with the `impeccable-motion-reviewer` agent. | ui | open | | Open again with D-47. Capture by scrolling (VERIFY.md §8). |
| T-18 | **Owner: facts and footage the page still lacks** (D-34). <ul><li>Client names or logos we may show, and quotes with permission</li><li>One case study with real ad results</li><li>Instagram and TikTok handles</li><li>**Footage of you at work:** filming, editing, on your phones. It would replace the stock.</li></ul> | owner | open | — | Add each one only when the owner confirms it. Never invent them. |
| T-13 | **Check on real phones:** an iPhone (Safari) and an Android phone (Chrome). | ui | open | | Check: <ul><li>the menu opening and closing, with the page not scrolling behind it</li><li>a tapped Work film opening full screen with its sound on</li><li>the WhatsApp and `tel:` links</li><li>the dock hiding and showing</li><li>the address bar during the pinned scenes</li></ul> |
| T-14 | **Owner: approve the logo** (D-28), or ask for another round. | owner | open | — | `src/components/Mark.astro` and `public/favicon.svg`. Codex's round files were not kept, so a new round starts from the D-28 description. |
| T-16 | **Owner:** delete or keep the stale `feat/motion-variants` branch on GitHub. It sits at `1915e81`, and its Vercel preview still serves the old `/a`, `/b` and `/c`. | owner | open | — | The work is merged in `main` (`7d71b6c`). Deleting a remote branch needs the owner's go-ahead. |
| T-07 | Domain name, then social sharing: OG image, `og:` and `twitter:` meta, canonical URL. | owner, then ui | open | | No domain yet (PRODUCT.md open decision). The OG image must be a real frame from a moment **not** already on the page, or the owner must approve reusing one. That is a `media` task. The logo (`Mark.astro`) could also make an icon set (apple-touch-icon) at that point. |
| T-09 | Open product decisions: contract length and cancellation, separate productions, permission to name businesses. | owner | open | | From PRODUCT.md. The package and the ad spend are settled (D-37, D-45). |

## Done

| ID | Task | Done by · date | Result |
|---|---|---|---|
| T-32 | No buttons on the Work films; sound and controls only in the full-screen player (D-55). | Claude Code · 2026-12-19 | Branch `feat/clean-work-films`, merged and pushed to `main`. |
| T-31 | A brighter phone hero: four short shots instead of one dark one (D-53). `media` | Claude Code · 2026-12-19 | Branch `feat/bright-phone-hero`, merged and pushed to `main`. Lowest contrast over 24 moments at eight upright sizes: headline 4.3:1 and wordmark 3.3:1 (need 3), offer line 4.6:1, cue 4.7:1, nav 6.1:1 (need 4.5). |
| T-29 | Pressing a Work film opens it full screen with player controls (D-51). | Claude Code · 2026-12-19 | Branch `feat/film-viewer`, merged and pushed to `main` with the owner's go-ahead. |
| T-30 | A lighter hero that keeps its text contrast (D-52). | Claude Code · 2026-12-19 | Same branch. |
| T-01 | Hero offer line contrast. | Claude Code · 2026-12-19 | Same branch, with D-52: 4.6:1 at worst, from 1024 to 1920 px. |
| T-03 | Nav link contrast over the hero. | Claude Code · 2026-12-19 | Same branch: 4.9:1 at worst. |
| T-27 | Sixteen better stills beside the package, and a film behind each month step (D-49, D-50). `media` | Claude Code · 2026-12-19 | Branch `feat/stills-and-step-films`, merged and pushed to `main` with the owner's go-ahead. |
| T-25 | A stray frame flashed each time `bao` and `frosting` looped. `media` | Claude Code · 2026-12-19 | Same branch. Both starts trimmed. `frosting` also lost two stray frames at its second join and one green frame in the middle. Every frame of every film was then compared with its neighbours: clean. |
| T-28 | The hero film did not play on the owner's Android phone. `media` | Claude Code · 2026-12-19 | Same branch. The phone had started the film (its screenshot matches the frame at 0.6 s), so it probably froze. The seven 1080p films were encoded at H.264 level 5.0; they are now 4.0, with the same picture. A tap also starts a film when the phone has blocked autoplay; before, it marked it "Paused". **The owner still has to confirm on the phone.** |
| T-24 | Show the current offer on the restored page (D-48). | Claude Code · 2026-12-19 | `site.ts`, `index.astro`, `home.css` and the meta description. Merged and pushed to `main` with the owner's go-ahead. |
| T-26 | Revert the page to the version before the ChatGPT audit (D-47). | Claude Code · 2026-12-19 | Branch `revert/pre-chatgpt-review`, from `c5a5cd3`. Merged and pushed to `main` with the owner's go-ahead. It undoes the page work in T-17 and T-19 to T-23. |
| T-23 | A clicked film opens with its sound on, even when the page is muted (D-46). | Claude Code · 2026-12-19 | Branch `fix/viewer-sound`, merged and pushed to `main` with the owner's go-ahead. |
| T-22 | Sixteen stills in their own section, a silent hero, better process photos, and a photo behind contact and footer (D-42 to D-44). `media` | Claude Code · 2026-12-18 | Branch `feat/work-photos`, merged and pushed to `main` with the owner's go-ahead. Code review applied. |
| T-08 | Business names beside footage in PRODUCT.md. | Claude Code · 2026-12-18 | Removed with the owner's go-ahead (D-45). They remain in the public Git history, which is never rewritten. |
| T-12 | Music rights for the website. | Owner · 2026-12-18 | The owner has permission to use it (D-41). |
| T-20 | Bring PRODUCT.md in line with the agency offer and look. | Claude Code · 2026-12-18 | Done with the owner's go-ahead. |
| T-21 | Agency repositioning: new offer, sound on by default, less text, no pause control (D-37 to D-40). | Claude Code · 2026-12-18 | Branch `feat/sound-on-less-text`, merged and pushed to `main` with the owner's go-ahead. Code review applied. |
| T-19 | Photos loaded late on a slow line: films left part-way kept downloading and held up the photos below. | Claude Code · 2026-12-18 | Branch `fix/photo-loading`, pushed to `main` with the owner's go-ahead. An unfinished film is dropped once it has faded out (D-36). At 290 KB/s, median photo load went from 4.7 s to 0.4 s at 1440 px, and from 3.6 s to 0.2 s at 390 px. |
| T-17 | Editorial redesign from the owner's audit (D-30 to D-34). | Claude Code (Opus, with finish-reviewer, reviewer and documenter agents) · 2026-12-18 | Branch `feat/editorial-redesign`, merged and pushed to `main` at the owner's request. Both reviews applied. |
| T-10 | First-review ideas. | — | Overtaken by D-30: the scenes they describe are gone. |
| T-11 | Rebuild everything below the hero as a motion-led showcase. Then the owner's mix (D-24), sound (D-25), the phone menu (D-26), the new footer (D-27) and the logo (D-28). | Claude Code (Opus, with coder, reviewer, finish-reviewer and documenter agents) · 2026-12-18 | Commit `7d71b6c`, fast-forward merged and pushed to `main` with the owner's go-ahead. Live, Vercel `READY`. Verified on the live site. |
| T-05 | Bring DESIGN.md in line with the CSS. | `impeccable-documenter` · 2026-12-18 | DESIGN.md and `.impeccable/design.json` rewritten from the shipped code. Detector: 0 findings. |
| T-06 | Check the true 390 px phone layout. | Claude Code · 2026-12-18 | Exact-size iframes in Chrome and headless Chrome with phone emulation, locally and live. A real device is still T-13. |
| T-02 | **[P2]** Header stayed transparent after a jump to `#work`. | Claude Code · 2026-12-18 | Fixed. The header now watches "See the work" (`chrome.ts`) and turns solid as it reaches the header, including after any jump. |
| T-04 | **[P3]** Phone films toggle 40 px → 44 px. | — | Superseded: the visible toggle is gone (D-20). The keyboard-only control remains. |
| T-D1 | Redesign the page to the canon direction, with no repetitions | Claude Code · 2026-12-18 | Commit `2f43e65`, pushed with the owner's go-ahead. |
| T-D2 | Visual and technical audit of the live site in Chrome | Claude Code · 2026-12-18 | [AUDIT.md](AUDIT.md): 15/20 (Good), for `2f43e65`. Findings were T-01 to T-05. |
| T-D3 | Shared docs set for several people and agents | Claude Code · 2026-12-18 | AGENTS.md and CLAUDE.md restored; README.md and docs/ written. Committed and pushed to `main` with the owner's go-ahead. |
