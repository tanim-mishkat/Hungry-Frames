# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-19, reverted to the version before the ChatGPT audit)

- **Branch `revert/pre-chatgpt-review`:** the site files are exactly those of `c5a5cd3` (D-47). **Not pushed.**
- **Live:** https://hungry-frames.vercel.app serves the newest commit on `main`. Until this branch is merged and pushed, that is still the agency page (`d1ad3b2`). No custom domain yet.
- **The undone work is safe** in Git: `6399489` to `d1ad3b2` on `main`.
- **Waiting on the owner:** the go-ahead to push, T-24 (the offer on the page), T-13 (real phones), T-14 (logo), and decisions T-07, T-09 and T-16.

### The page, top to bottom

`src/layouts/Base.astro` holds the head, header, phone menu, hero, footer and dock. `src/pages/index.astro` holds the sections in between.

| Section | Content | Media |
|---|---|---|
| Header | **Logo** (`Mark.astro`) and the "Hungry Frames" wordmark. The nav (Work, Package, How it works, Contact) shows from 700 px. Under 700 px a menu button opens the phone menu. Clear over the hero; solid once "See the work" reaches it. | — |
| Phone menu (< 700 px) | Full-screen sheet that opens as a circle growing from the button and closes in reverse. Links 01–04 on hairline rules with arrows, then WhatsApp, Call and the footer line. Escape, the X and any link close it; the page behind is `inert` and does not scroll. | — |
| Hero | **"Salt, Camera, Action."** · "One shoot a month. A full month of content." · WhatsApp button · "See the work" cue. Unchanged: the owner's favourite. | `hero-wide` on landscape screens, `hero-tall` on portrait |
| Work (`#work`) | "Work" plus one line. Chilli prawns fills the screen, then pulls back into a bento of all 8 films. **No visible captions**; they are screen-reader text. **Each film has a sound button.** | grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting, torch |
| Package (`#package`) | "The monthly package". Four terms with line icons, the ads add-on line, "Message us for pricing". The terms stick beside a photo masonry on wide screens. | 6 photos |
| How a month works (`#month`) | We visit · We film · We deliver · We post, each with an icon. Wide screens show one giant word at a time, pinned; phones and short screens get a list. Then "Then we do it again next month." | — |
| Only restaurants, cafes and hospitality | A card that opens to full bleed as you scroll | `dining-room` |
| Contact (`#contact`) | "Start with one shoot." WhatsApp and Call (07305 769100) | `bao` |
| Footer | Logo and wordmark lockup, the four links (2×2 on phones), round WhatsApp, Call and Back to top buttons, "Food video and photos for London restaurants · © year" | — |
| Phone dock | A fixed WhatsApp button under 700 px, shown only when no other WhatsApp button is on screen and the menu is closed | — |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md). Its "Sound" section covers the audio.

## Last session

**2026-12-19 · Claude Code (Opus 5.5) · `revert/pre-chatgpt-review`**

The owner asked to "revert back to the pre chatgpt review version". The ChatGPT audit came in on 2026-12-18 and became `6399489`, so the target is the commit before it, `c5a5cd3`.

1. **Restored from `c5a5cd3`:** `src/`, `public/`, `scripts/`, `vercel.json`, `.impeccable/`, DESIGN.md, FOOTAGE.md, VERIFY.md, AUDIT.md and CLAUDE.md. It is a new commit; no history was rewritten.
2. **Kept current:** PRODUCT.md, because the old one names businesses beside their footage and has the old offer. Its "Look" section still describes the undone page; only the owner may change it. DECISIONS.md and TASKS.md keep their history.
3. **Came back with the old page:**
   - the older offer: around 20 videos, around 12 photos, ads as an add-on (T-24)
   - a stray frame that flashes as `bao` and `frosting` loop (T-25)
   - hero offer-line contrast (T-01)
4. **Checked:** a clean build, and scroll-through captures at 390, 768, 1024 and 1440 px: no console errors, failed requests, broken images or sideways scroll. **Not checked again:** sound, the phone menu, reduced motion, real phones.

## Next steps (in order)

1. **Owner:** the go-ahead to merge and push this branch.
2. **T-24, owner:** whether the page should show the current offer.
3. **T-25:** re-cut the two looping films.
4. **T-13:** check on a real iPhone (Safari) and an Android phone.
5. **T-14, owner:** approve the logo, or ask for another round.
6. T-01, T-03 and T-15, then decisions T-07, T-09 and T-16.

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

- **Contrast over film changes frame to frame.** Judge it with the `sweep()` in VERIFY.md, not with a screenshot.
- **Smooth scrolling:** with motion on, Lenis drives scrolling, and a script's `scrollTo` lands at once. CSS `scroll-behavior: smooth` applies only when Lenis is off (`html:not(.lenis)`, so under reduced motion). If a scripted capture lands mid-scroll there, set it to `auto` first.
- **Chrome window width:** Chrome will not size a window below about 500 px. Use device emulation for 390 px.
- **Lazy films in full-page captures:** a full-page capture that never scrolls leaves the films blank, because they load only on screen. Scroll through the page, or capture section by section.
- **Edge-touching intersections:** an IntersectionObserver counts them as intersecting. That is the cause of T-02.
- **Removing posters:** `npm run posters` never deletes. When you remove a film, delete only its own files. One session deleted posters that were still in use, and `npm run posters` regenerated them.
- **ffmpeg exit codes:** ffmpeg sometimes exits with 1 even though its output is fine. Check the files.
- **Detector suppressions:** the impeccable command is `impeccable ignores ignore-value <rule> <value> --reason '…'`, not `impeccable ignore-value`.
- **Auto-deploys:** a push to `main` deploys, even for docs only.
- **Lenis anchors:** Lenis 1.3 already subtracts the page's `scroll-padding-top`. Never pass a header offset as well, or every jump lands one header-height too high.
- **Unmuting needs a real click:** browsers allow sound only inside a real user gesture. A script `.click()` is not one, so test sound with real clicks or taps.
- **390 px in a desktop Chrome:** write an iframe of exact size into a same-origin page, such as the 404 page at `/robots-none`, and drive it from there. Inside an iframe the header's solid state can look wrong, because IntersectionObserver roots are offset there; that is not a page bug.
- **The logo's source** is `src/components/Mark.astro`. The favicon repeats the same paths on a dark square; change both together.
- **Pinned scenes and extra triggers:** a ScrollTrigger whose trigger is a pinned section, created separately and especially later (for example in a SplitText `onSplit`), can fire at the wrong scroll position. It made the dining-room heading never show at 1440. Put such steps inside the pin's own timeline, or drive them from the pin's `onUpdate` progress, as the month scene does.
- **Scrubbed wipes rest half-done:** anything scrubbed by scroll can stop mid-change. Use scrub only for continuous effects (zoom, parallax, clip opening). Step changes must play in full (D-29).
- **Tweens started in scroll callbacks** sit outside the `gsap.matchMedia` context and are not reverted with it. Clean them up yourself in the scene's cleanup, as `monthScene` does.
- **Same element in two timelines:** reversing one timeline while another changes the same property leaves mixed states (two month steps showing at once). Tween each element straight to its target with `overwrite: true` instead.
- **Clip 07 (bakery) carries branding:** the business's signage, a branded cup and branded plate rims, plus a maker's name engraved on a palette knife. FOOTAGE.md lists the spans to avoid.
- **Films are cached for a week** (`vercel.json`), and their URLs carry no version. Re-cut a film under the same name and returning visitors keep the old one for up to seven days. `6399489` has a fix to copy: `clipUrl` and `mediaVersion`.
