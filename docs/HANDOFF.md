# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-19, reverted page with better stills and step films)

- **Live:** https://hungry-frames.vercel.app serves the newest commit on `main`. No custom domain yet.
- **The page** is the one from `c5a5cd3` (D-47) with the current offer (D-48), sixteen better stills beside the package (D-50) and a film behind each month step (D-49). `revert/pre-chatgpt-review` and `feat/stills-and-step-films` are merged and finished.
- **The undone work is safe** in Git: `6399489` to `d1ad3b2` on `main`.
- **Waiting on the owner:** T-13 (real phones), T-14 (logo), and decisions T-07, T-09 and T-16.

### The page, top to bottom

`src/layouts/Base.astro` holds the head, header, phone menu, hero, footer and dock. `src/pages/index.astro` holds the sections in between.

| Section | Content | Media |
|---|---|---|
| Header | **Logo** (`Mark.astro`) and the "Hungry Frames" wordmark. The nav (Work, Package, How it works, Contact) shows from 700 px. Under 700 px a menu button opens the phone menu. Clear over the hero; solid once "See the work" reaches it. | — |
| Phone menu (< 700 px) | Full-screen sheet that opens as a circle growing from the button and closes in reverse. Links 01–04 on hairline rules with arrows, then WhatsApp, Call and the footer line. Escape, the X and any link close it; the page behind is `inert` and does not scroll. | — |
| Hero | **"Salt, Camera, Action."** · "One shoot a month. A full month of content." · WhatsApp button · "See the work" cue. Unchanged: the owner's favourite. | `hero-wide` on landscape screens, `hero-tall` on portrait |
| Work (`#work`) | "Work" plus one line. Chilli prawns fills the screen, then pulls back into a bento of all 8 films. **No visible captions**; they are screen-reader text. **Each film has a sound button.** | grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting, torch |
| Package (`#package`) | "The monthly package". Five terms with line icons, "Message us for pricing". The terms stick beside a wall of photos on wide screens. | 16 photos |
| How a month works (`#month`) | We visit · We film · We deliver · We post, each with an icon. Each sits over its own black and white film. Wide screens show one step at a time, full screen and pinned; phones and short screens get four cards. Then "Then we do it again next month." | `step-visit` (ours); `step-film`, `step-deliver`, `step-post` (free stock) |
| Only restaurants, cafes and hospitality | A card that opens to full bleed as you scroll | `dining-room` |
| Contact (`#contact`) | "Start with one shoot." WhatsApp and Call (07305 769100) | `bao` |
| Footer | Logo and wordmark lockup, the four links (2×2 on phones), round WhatsApp, Call and Back to top buttons, "Food video and photos for London restaurants · © year" | — |
| Phone dock | A fixed WhatsApp button under 700 px, shown only when no other WhatsApp button is on screen and the menu is closed | — |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md). Its "Sound" section covers the audio.

## Last session

**2026-12-19 · Claude Code (Opus 5.5) · `feat/stills-and-step-films` → `main`**

The owner asked to fix the two looping films, to use the sixteen better stills from the undone version, and allowed premium stock video.

1. **Loops (T-25):** `bao` and `frosting` no longer flash a stray frame. `frosting` also had two stray frames at its second join and a green one in the middle; those are gone too.
2. **Stills (D-50):** sixteen replace six. Three of the old set already play as films here, so unused moments took their places.
3. **Step films (D-49):** each month step wipes in with its own film. Three are free stock, black and white. Only the visible one plays.
4. **Copy:** the Work line now ends "We filmed every one." The old line, "We filmed everything on this page", stopped being true.
5. **Media URLs carry a version** (`mediaVersion` in `site.ts`), so returning visitors get re-cut files at once. It starts at 4, because the undone version used up to 3.
6. **Hero film on the owner's phone (T-28):** it started, then most likely froze. The 1080p films are re-encoded for phone decoders, and a tap now starts a film the phone has blocked. Not confirmed on the phone yet.
7. **Reviewed** by `impeccable-finish-reviewer`; all five fixes applied.
8. **Checked:** a clean build; captures at 390, 768, 1024 and 1440 px, plus 2560, a tall tablet and laptop windows 560 and 600 px tall; contrast over the moving step films (worst 4.1:1 on the title, 4.7:1 on small text); pausing, fast scrolling, resizing, reduced motion, and all eight sound buttons. No console errors. **Not checked:** real phones (T-13).

Before this, the same day: the page went back to `c5a5cd3` (D-47) and took the current offer (D-48). PRODUCT.md's "Look" section still describes the undone page; only the owner may change it.

## Next steps (in order)

1. **T-28, owner:** does the hero film now play on your phone?
2. **T-13:** check on a real iPhone (Safari) and an Android phone. Watch that only the visible month step plays.
3. **T-18, owner:** footage of the team at work would replace the stock.
4. **T-14, owner:** approve the logo, or ask for another round.
5. T-01, T-03 and T-15, then decisions T-07, T-09 and T-16.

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
- **Films and posters are cached for a week** (`vercel.json`). Re-cut one under the same name and returning visitors keep the old file, unless you raise `mediaVersion` in `site.ts`.
- **Stray frames at cuts:** a part that starts or ends on the edge of a shot picks up a frame of its neighbour. The middle of a shot can carry a bad frame too, so step through every frame.
