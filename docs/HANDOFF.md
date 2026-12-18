# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18, photos section and silent hero)

- **Live:** https://hungry-frames.vercel.app serves the newest commit on `main`. `git log origin/main` shows which. No custom domain yet.
- **Branches:** start new work on a fresh branch from `main`. `feat/work-photos` and `fix/viewer-sound` were fast-forward merged and are finished. `feat/motion-variants` on GitHub is stale (T-16).
- **Waiting on the owner:** T-18 (facts and footage), T-13 (real phones), T-14 (logo), and decisions T-07 and T-09.

### The page, top to bottom

`src/layouts/Base.astro` holds the head, header, phone menu, hero, footer and viewer. `src/pages/index.astro` holds the sections in between. All words live in `src/data/site.ts`.

| Section | Ground | Content | Media |
|---|---|---|---|
| Header | Clear over the hero, else the ground beneath it | Logo, Services, Work, sound, "Let's talk". Always in view. No sound button over the hero. Under 700 px: logo, sound, menu button. | — |
| Hero | Film | "Salt, Camera, Action.", what the agency does in two sentences, WhatsApp. Silent. | `hero-wide`, or `hero-tall` in portrait |
| Offer (`#services`) | Ivory | "Every month." 10 videos, 10 photos. | — |
| Ads | Oxblood | "Meta ads in your 20-mile radius, to drive traffic." "Message us for pricing". The radius pulses. | `Radius.astro` |
| Videos (`#work`) | Black | "Selected videos." Eight films, edge to edge, no captions. | 8 films |
| Photos | Ivory | "Selected photos." Sixteen stills, no captions. | 16 stills from our own footage |
| Process | Black | "From kitchen to screen." We film, edit, post, run the ads. | 4 stock photos |
| Contact (`#contact`) | Dimmed photo | "Let's make them hungry." WhatsApp, or the number. | 1 stock photo |
| Footer | The same photo | One copyright line. | — |
| Viewer | Black | One film at a time with its own music: sound, close, previous, next. | All 8 films |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md).

## Last session

**2026-12-19 · Claude Code (Opus 5.5) · `fix/viewer-sound` → `main`**

A film clicked in "Selected videos" now always opens with its sound on, with the button to mute it (D-46). Before, a muted page kept the viewer silent too. The viewer has its own sound state in `sound.ts`. Driven tests passed for all eight films, muted page, reduced motion, phone and keyboard. Pushed with the owner's go-ahead ("push").

**2026-12-18 · Claude Code (Opus 5.5, with a reviewer agent) · `feat/work-photos` → `main`**

The owner asked for four things (D-42 to D-44): sixteen premium stills in a section of their own, no music and no sound button in the hero, better images in "From kitchen to screen", and a photo under a dark overlay behind the footer.

1. **Photos.** Sixteen frames, 4:5, from eight of our ten originals. "16 most premium frames from each videos" was read as sixteen in all; the owner has been told and may correct it.
2. **Sound.** `sound.ts` watches the hero. Silent there, then music and button together.
3. **Stock.** Five new Unsplash photos. The process section is now on black.
4. **A fault found on the way:** with `decoding="async"`, Chrome loaded the first large still at 768 px and never painted it. The attribute is gone from `Photo.astro` and `Film.astro`. Do not put it back.
5. **Code review applied.** It found the last two large stills collapsed to slivers from 700 px, a brewery's name in a stock photo, a producer's crest on the wine bottle, and the film's cherry cake repeated in a still. All four are fixed.
6. **Checked** at 320, 390, 768, 1024, 1440, 1920 and 2560 px: scroll-step captures, paint and shape checks of every photo, driven sound tests on desktop and phone under Chrome's real autoplay policy, contrast over the footer photo, a 4 Mb/s phone line. **Not checked:** Safari and real phones (T-13). Safari's start of sound after the hero is written from its documented rules, not tested.

7. **Afterwards:** the owner settled the package and the ad spend, and the business names came out of PRODUCT.md (D-45). Documentation only.
8. **Pushed to `main`** with the owner's go-ahead ("push").

**Before that, the same day:** the agency repositioning (D-37 to D-41) went live as `15984f3`.

## Next steps (in order)

1. **T-18, owner:** footage of the team at work, client names, real ad results, social handles.
2. **T-13:** check on a real iPhone (Safari) and an Android phone.
3. **T-14, owner:** approve the logo, or ask for another round.
4. Decisions T-07, T-09 and T-16.

## Environment

**Owner's machine**
- Windows 11, with Git Bash and PowerShell. Low on RAM: run one ffmpeg or headless-browser job at a time.
- Node 22.23 (Astro 7 needs 22 or newer).
- ffmpeg was installed by winget and is **not on PATH**. The export line is in [FOOTAGE.md](FOOTAGE.md#how-to-add-or-change-media).

**Originals**
- They exist only in `_clips/` on the owner's machine, with the stock in `_clips/stock/`. A fresh clone has no `_clips/`.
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
- The checks are described step by step in [VERIFY.md](VERIFY.md), including the headless "scroll-step" capture method, so anyone can repeat them.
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
- **Sound needs a real press:** browsers refuse it before the first tap, click or key, and scrolling does not count. No code gets round this. The hero is silent by choice as well (D-43). Headless Chrome is laxer: see VERIFY.md §8.
- **Dark stock vanishes under the hero gradient.** A moody camera shot that looked good alone was nearly black on phones. Judge hero shots in place.
- **390 px in a desktop Chrome:** write an iframe of exact size into a same-origin page, such as the 404 page at `/robots-none`, and drive it from there. Inside an iframe the header's solid state can look wrong, because IntersectionObserver roots are offset there; that is not a page bug.
- **The logo's source** is `src/components/Mark.astro`. The favicon repeats the same paths on a dark square; change both together.
- **Scrubbed wipes rest half-done:** anything scrubbed by scroll can stop mid-change. Use scrub only for continuous effects (zoom, parallax, clip opening). Step changes must play in full (D-29).
- **Clip 07 (bakery) carries branding:** the business's signage, a branded cup and branded plate rims, plus a maker's name engraved on a palette knife. FOOTAGE.md lists the spans to avoid.
- **Films and sound are cached for a week** (`vercel.json`). Change a file in `public/clips` or `public/sound` and you must raise `mediaVersion` in `src/data/site.ts`.
- **Cut points:** start a part a frame too early and the previous shot flashes on every loop. Look at the first frames of every new cut.
- **The hero gradient is nearly as light as it can be.** The headline passes at 3.37:1 at 1440 px on the flames. Re-run the contrast sweep before touching it.
