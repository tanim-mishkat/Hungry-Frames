# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18)

- **Live:** https://hungry-frames.vercel.app. The page itself last changed in commit `2f43e65` ("Redesign the landing page as a dark, film-led page"). The docs commit that followed did not change the site. No custom domain.
- **Branch:** `main` is unchanged and live. Work in progress is on **`feat/motion-variants`** (T-11): three motion-led versions of everything below the hero, at `/a`, `/b` and `/c`, waiting for the owner to pick one. The branch has its own Vercel preview link; `main` and production are untouched.
- **Quality:** build clean; `tsc --strict` clean on both page scripts; no console errors; audit 15/20 (Good). Open findings are T-01 to T-05.

### The page, top to bottom

One page, `src/pages/index.astro`.

| Section | Content | Media |
|---|---|---|
| Header | Wordmark; nav (Work, Package, How it works, Contact) from 700 px. Clear over the hero, solid after it. (On the branch: no films toggle; tap a film to pause.) | — |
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

**2026-12-18 · Claude Code (Opus, orchestrating three coder agents) · branch `feat/motion-variants`**

The owner liked the hero and asked for everything below it to become an award-level, motion-led showcase for face-to-face pitches. Their choices: tap a film to pause (no buttons), GSAP only (no 3D), re-cut three films larger to stay sharp, and a private preview of all three directions.

1. **Shared base (commit `7a1488b`).**
   - `src/layouts/Base.astro` holds the head, header, hero, footer and dock for `/` and the three versions. A version adds `noindex` and the A / B / C switcher.
   - Tap-to-pause replaces the films toggle. A keyboard-only "Pause films" control appears on the second Tab (D-20).
   - GSAP and Lenis are set up in `src/scripts/motion.ts` and load only on `/a`, `/b` and `/c`, at about 53 KB gzip (D-21).
   - Chilli prawns and bao were re-cut at 1080×1350 and dim sum at 864×1080 (D-23).
   - T-02 is fixed: the header turns solid after a jump to `#work`.
   - `/` looks as before; its section styles moved to `src/styles/sections-current.css`.
2. **Three versions, each in its own three files** (`src/pages/x.astro`, `src/styles/v-x.css`, `src/scripts/v-x.ts`). The brief and contract are in [VARIANTS.md](VARIANTS.md).
   - **A Zoom grid:** chilli prawns fills the screen, then pulls back into a bento of all eight films. Photos deal out from a pile. Steps are stacking cards. The dining room opens from a card to full bleed.
   - **B Cinema reel:** a pinned sideways reel with a caption bar, counter and progress rail. Photos open like shutters. One giant step word at a time. Letterbox bars over the dining room. Phones get a swipe strip.
   - **C Editorial gallery:** a magazine grid with curtain reveals and parallax. Sticky package terms beside a photo masonry. Stepped rows. An inset dining-room frame with an overlapping heading.
3. **Checked in Chrome** at 1359×867 and in a 390×844 frame.
   - Fixed after the browser check:
     - B's caption bar was off screen.
     - B's step words never rested.
     - B's phone caption sat under the dock.
     - A's stacking cards showed through each other.
     - A's package photos were too small.
   - No sideways scroll and no console errors from the pages.
   - Text over the dining-room film passes on all three: headings at least 7.05:1 and body at least 7.62:1.
   - `tsc --strict` and the build are clean.
   - **Not yet checked:** reduced motion in a real browser (each version returns early and shows a static layout, per code), 768 and 1024 px, a real phone, and an Impeccable motion capture and review.

## Next steps (in order)

1. **Owner picks A, B or C** from the branch's Vercel preview. Mixing parts is fine, but name them.
2. **Promote the pick:**
   - Move its markup into `src/pages/index.astro`, and its CSS and script into the page's own files.
   - Delete the other two versions, `/a`, `/b` and `/c`, the `.versions` switcher (global.css and Base.astro) and `sections-current.css`.
   - Trim VARIANTS.md down to a record.
3. Check reduced motion, 768 and 1024 px and a real phone. Then run the motion capture and the `impeccable-motion-reviewer`, the finish reviewer, and the documenter (DESIGN.md).
4. Merge to `main` **only with the owner's go-ahead for that push**.
5. Then T-01 (offer line contrast, hero unchanged), T-05, and the owner decisions T-07 to T-10.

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
