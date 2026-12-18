# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18)

- **Live:** https://hungry-frames.vercel.app. The page itself last changed in commit `2f43e65` ("Redesign the landing page as a dark, film-led page"). The docs commit that followed did not change the site. No custom domain.
- **Branch:** `main`, pushed. The working tree is clean.
- **Quality:** build clean; `tsc --strict` clean on both page scripts; no console errors; audit 15/20 (Good). Open findings are T-01 to T-05.

### The page, top to bottom

One page, `src/pages/index.astro`.

| Section | Content | Media |
|---|---|---|
| Header | Wordmark; nav (Work, Package, How it works, Contact) from 700 px; films toggle. Clear over the hero, solid after it. | — |
| Hero | **"Salt, Camera, Action."** · "One shoot a month. A full month of content." · WhatsApp button · "See the work" cue | `hero-wide` on landscape screens, `hero-tall` on portrait screens |
| Work (`#work`) | "Work" plus one line; 8 film tiles with food captions | grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting, torch |
| Package (`#package`) | "The monthly package": one visit, around 20 short videos, around 12 photos, posted for you. Ads are an optional add-on. "Message us for pricing" | 6 photos |
| How a month works (`#month`) | We visit · We film · We deliver · We post. "Then we do it again next month." | — |
| Only restaurants, cafes and hospitality | One short paragraph | `dining-room` |
| Contact (`#contact`) | "Start with one shoot." WhatsApp and Call buttons, 07305 769100 | `bao` |
| Footer | Wordmark · "Food video and photos for London restaurants" · © 2026 | — |
| Phone dock | A fixed WhatsApp button under 700 px, shown only when no other WhatsApp button is on screen | — |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md).

## Last session

**2026-12-18 · Claude Code (Opus) · on `main` (docs commit pushed with the owner's go-ahead)**

1. **Redesign shipped (`2f43e65`).**
   - New footage cuts from all ten originals; the no-repetition ledger holds.
   - Fewer words; the canon layout.
   - The finish reviewer's 7 fixes were applied, and its verdict was "ship".
   - DESIGN.md and `.impeccable/design.json` were rewritten by the documenter.
   - Pushed with the owner's go-ahead, and checked live.
2. **Visual audit of the live site in Chrome.**
   - Scored 15/20. The report is in [AUDIT.md](AUDIT.md), and its findings became T-01 to T-05.
   - Nothing was fixed: the audit only documents.
3. **Docs set for several people and agents.**
   - AGENTS.md and CLAUDE.md were missing from disk and were restored with their known content.
   - Added: README.md, docs/HANDOFF.md, TASKS.md, FOOTAGE.md, DECISIONS.md, VERIFY.md and AUDIT.md.
   - No code changed.

## Next steps (in order)

1. **T-01 (P1):** hero offer line contrast at mid widths.
2. **T-02 (P2):** header solid state after a jump to a section. A small change in `src/scripts/chrome.ts`.
3. T-04 and T-05, then `/impeccable polish` and a fresh audit.
4. **Owner decisions:** T-07 (domain, then social sharing), T-08 (business names in PRODUCT.md), T-09 (package terms), T-10 (optional ideas).

## Environment

**Owner's machine**
- Windows 11, with Git Bash and PowerShell. Low on RAM: run one ffmpeg or headless-browser job at a time.
- Node 22.23 (Astro 7 needs 22 or newer).
- ffmpeg was installed by winget and is **not on PATH**. The export line is in [FOOTAGE.md](FOOTAGE.md#how-to-add-or-change-media).

**Originals**
- They exist only in `_clips/` on the owner's machine. A fresh clone has no `_clips/`.
- `npm run cut` then fails, but building and editing the page still work, because the web media is committed.

**Vercel**
- Project `hungry-frames`, on the owner's account, connected to `tanim-mishkat/Hungry-Frames`.
- `.env.local` holds a Vercel token: never read or print it.
- Reads are fine. Any change needs the owner.

**Impeccable**
- The skill and subagents are committed in `.claude/`.
- Its local state (`.impeccable/review/`, `mocks/`, `questions/`, `hook.cache.json`) is ignored by Git and exists only on the machine that made it.
- Tracked: `.impeccable/config.json`, `design.json`, and the page brief `surfaces/src-pages-index-astro.md`.

**Tests**
- The repo has no test suite and no headless-browser scripts.
- The checks used so far are described step by step in [VERIFY.md](VERIFY.md), so anyone can repeat them with a browser tool or DevTools.

## Gotchas learned the hard way

- **Contrast over film changes frame to frame.** Judge it with the `sweep()` in VERIFY.md, not with a screenshot.
- **Smooth scrolling:** `scroll-behavior: smooth` makes scripted screenshots land mid-scroll. Set it to `auto` first.
- **Chrome window width:** Chrome will not size a window below about 500 px. Use device emulation for 390 px.
- **Lazy films in full-page captures:** a full-page capture that never scrolls leaves the films blank, because they load only on screen. Scroll through the page, or capture section by section.
- **Edge-touching intersections:** an IntersectionObserver counts them as intersecting. That is the cause of T-02.
- **Removing posters:** `npm run posters` never deletes. When you remove a film, delete only its own files. One session deleted posters that were still in use, and `npm run posters` regenerated them.
- **ffmpeg exit codes:** ffmpeg sometimes exits with 1 even though its output is fine. Check the files.
- **Detector suppressions:** the impeccable command is `impeccable ignores ignore-value <rule> <value> --reason '…'`, not `impeccable ignore-value`.
- **Auto-deploys:** a push to `main` deploys, even for docs only.
