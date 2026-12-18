# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18, after the editorial redesign)

- **Live:** https://hungry-frames.vercel.app serves the newest commit on `main`. `git log origin/main` shows which. No custom domain yet.
- **Branches:** start new work on a fresh branch from `main`. `feat/editorial-redesign` was fast-forward merged and is finished. `feat/motion-variants` on GitHub is stale (T-16).
- **Not live yet:** `fix/photo-loading` (local branch, not pushed) holds a loading fix, T-19. It needs the owner's go-ahead.
- **Waiting on the owner:** T-19 (push the loading fix), T-18 (facts and footage the page still lacks), T-12 (listen to the films), T-13 (real phones), T-14 (logo), and decisions T-07 to T-09.

### The page, top to bottom

`src/layouts/Base.astro` holds the head, header, phone menu, hero, footer, dock and viewer. `src/pages/index.astro` holds the sections in between. All words live in `src/data/site.ts`.

| Section | Ground | Content | Media |
|---|---|---|---|
| Header | Clear over film, else the ground beneath it | Logo, Work, Services, Studio, "Let's talk". Hides on the way down, returns on the way up. A red dot marks the current section. Under 700 px: logo and menu button. | — |
| Hero | Film | "Salt, Camera, Action." lower left, the offer, WhatsApp, "Watch the films", a live shot label, "Pause films". | `hero-wide`, or `hero-tall` in portrait |
| Work (`#work`) | Ivory | "Selected work." Chilli prawns fills the screen, then pulls back into the layout (wide screens). Seven captioned films, HF 001 to 007; "Watch all eight films" opens the viewer. | HF 001–007; HF 008 in the viewer |
| Statement | Oxblood | "People eat with their eyes first. We give them something to look at." | — |
| Photographs | Ivory | "Still hungry?" Patisserie, Coffee, Dining, then one wide table. Fig. 1 to 7. | 7 photos |
| Package (`#package`) | Ivory | "One shoot. A month of content." 1 visit, Around 20 videos, Around 12 photos, All posted. Ads line. "Message us for pricing". | — |
| Process (`#month`) | Black | "From kitchen to screen." Four steps; the step being read shows its photo. | 4 photos |
| Studio (`#studio`) | Film | "The people. The plates. The place." The room opens from a card to the full screen (wide screens). | `dining-room` |
| Questions | Ivory | "Before you ask." Five answers, all confirmed by PRODUCT.md. | — |
| Contact (`#contact`) | Black | "Let's make them hungry." WhatsApp, or call. | `bao` |
| Footer | Black | Links, WhatsApp, phone, a wordmark the width of the page. | — |
| Viewer | Black | One film at a time, full screen. Arrows, Space, Escape, swipe, seek, sound, full screen. | All 8 Work films |
| Phone button (< 700 px) | — | "Message us", after the portfolio, on the way up, when no other enquiry button is in view. | — |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md).

## Last session

**2026-12-18 · Claude Code (Opus 5.5, with finish-reviewer, reviewer and documenter agents) · `feat/editorial-redesign` → `main`**

The owner pasted a full design audit of the live site, written with ChatGPT, and asked: "Fix the website and then push it." Asked how to treat their earlier picks where the two clash, they chose "Audit wins, hero too". That is D-30; D-31 to D-33 hold the detail, and D-34 lists what was left out and why.

1. **Everything was rebuilt** except the logo, the tagline and the phone menu's circle opening: type, colour, layout, hero, header, sections, viewer, footer and scripts.
2. **Media.** Both hero films re-cut with more variety, dim sum cut at full width, five new photos.
3. **Faults found and fixed on the way:**
   - `bao` opened on a frame of another dish, and `frosting` on a frame of another shot, on every loop. Both were already live.
   - A still of sliders was dropped: the buns carry a seared letter, which is venue branding.
   - Films are cached for a week, so their URLs now carry a version (`clipsVersion` in `site.ts`).
   - The phone menu could open with its close button off screen.
4. **Checked** at 320, 390, 768, 1024, 1440, 1920 and 2560 px with driven tests (VERIFY.md §8), a design review and a code review. Not checked on a real phone (T-13).

5. **Pushed and checked live** as `6399489`. The live check found one more fault: on a slow line, photos stayed blank for up to 5 s, because films left part-way kept downloading. The fix is on `fix/photo-loading` and is **not pushed** (T-19).

## Next steps (in order)

0. **T-19, owner:** say yes to pushing `fix/photo-loading` to `main`.
1. **T-18, owner:** send the missing facts and footage. They are what the audit asks for that the page still lacks.
2. **T-12, owner:** listen to the eight Work films with sound on.
3. **T-13:** check on a real iPhone (Safari) and an Android phone.
4. **T-14, owner:** approve the logo, or ask for another round.
5. Decisions T-07 to T-09 and T-16.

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
- The repo has no test suite and no committed browser scripts. That keeps it free of dependencies.
- The checks are described step by step in [VERIFY.md](VERIFY.md), including the headless "scroll-step" capture method and the month-state check, so anyone can repeat them.
- The Playwright scripts used on 2026-12-18 lived in a session scratch folder and are gone. Rebuild them from VERIFY.md §8 if needed, with `playwright-core` driving the installed Chrome (`channel: 'chrome'`).

**Codex CLI**
- It is installed on the owner's machine at `%LOCALAPPDATA%\Programs\OpenAI\Codex\bin\codex`. It was used for the logo.
- Run it with `codex exec --skip-git-repo-check -s workspace-write -C <scratch dir> -`, with the prompt on stdin.

## Gotchas learned the hard way

- **Contrast over film changes frame to frame.** Sample the whole loop as VERIFY.md §4 describes; one screenshot proves little.
- **Smooth scrolling:** with motion on, Lenis drives scrolling, and a script's `scrollTo` lands at once. CSS `scroll-behavior: smooth` applies only when Lenis is off (`html:not(.lenis)`, so under reduced motion). If a scripted capture lands mid-scroll there, set it to `auto` first.
- **Chrome window width:** Chrome will not size a window below about 500 px. Use device emulation for 390 px.
- **Lazy films in full-page captures:** a full-page capture that never scrolls leaves the films blank, because they load only on screen. Scroll through the page, or capture section by section.
- **Removing posters:** `npm run posters` never deletes. When you remove a film, delete only its own files. One session deleted posters that were still in use, and `npm run posters` regenerated them.
- **ffmpeg exit codes:** ffmpeg sometimes exits with 1 even though its output is fine. Check the files.
- **Detector suppressions:** the impeccable command is `impeccable ignores ignore-value <rule> <value> --reason '…'`, not `impeccable ignore-value`.
- **Auto-deploys:** a push to `main` deploys, even for docs only.
- **Lenis anchors:** Lenis 1.3 already subtracts the page's `scroll-padding-top`. Never pass a header offset as well, or every jump lands one header-height too high.
- **Unmuting needs a real click:** browsers allow sound only inside a real user gesture. A script `.click()` is not one, so test sound with real clicks or taps.
- **390 px in a desktop Chrome:** write an iframe of exact size into a same-origin page, such as the 404 page at `/robots-none`, and drive it from there. Inside an iframe the header's solid state can look wrong, because IntersectionObserver roots are offset there; that is not a page bug.
- **The logo's source** is `src/components/Mark.astro`. The favicon repeats the same paths on a dark square; change both together.
- **Scrubbed wipes rest half-done:** anything scrubbed by scroll can stop mid-change. Use scrub only for continuous effects (zoom, parallax, clip opening). Step changes must play in full (D-29).
- **Clip 07 (bakery) carries branding:** the business's signage, a branded cup and branded plate rims, plus a maker's name engraved on a palette knife. FOOTAGE.md lists the spans to avoid.
- **Sticky scenes, not pins.** Work and Studio use CSS `position: sticky` with a taller wrapper (`.is-scene`, set by `home.ts`). The `.anchor` inside holds the section's id and sits where the scene has settled, so a nav jump lands on the finished layout.
- **Films are cached for a week** (`vercel.json`). Change a file in `public/clips` and you must raise `clipsVersion` in `src/data/site.ts`.
- **Cut points:** start a part a frame too early and the previous shot flashes on every loop. Look at the first frames of every new cut.
- **The hero gradient is as light as it can be.** The headline passes at 3.08:1 at 1440 px on the brightest frame. Re-run the contrast sweep before touching it.
