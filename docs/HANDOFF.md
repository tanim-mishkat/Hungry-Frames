# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18, end of day)

- **Live:** https://hungry-frames.vercel.app serves commit **`7d71b6c`** ("Ship the owner's mix…").
  - Vercel production deployment `dpl_CxSAVxcacQbCcSWuQPxMk6E451bK` is `READY`.
  - No custom domain yet.
  - The rest of this docs pass may sit in a later commit. `git log origin/main` shows what is pushed.
- **Branches:**
  - `main` is the only branch that matters. Start new work on a fresh branch from it.
  - `feat/motion-variants` was fast-forward merged into `main` and is finished.
  - Its copy on GitHub is stale, at `1915e81`, and so is its Vercel preview: it still shows the old `/a`, `/b` and `/c` previews. Deleting it is the owner's call (T-16).
- **Quality at `7d71b6c`:**
  - The build is clean, `tsc --strict` passes on all six scripts, and the Impeccable detector finds 0 issues.
  - There are no console errors at any size.
  - Checked locally and **on the live site** at 390, 768, 1024 and 1440 px, plus 1920 locally.
  - An independent code review and a design review (`impeccable-finish-reviewer`) were applied.
  - The design review's last item, the month scene, was fixed and then verified by measurement rather than re-reviewed.
- **Waiting on the owner:**
  - T-12: listen to the films' sound.
  - T-14: approve the logo.
  - T-13: check on a real phone.
  - Decisions T-07 to T-10.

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

**2026-12-18 · Claude Code (Opus 5.5, orchestrating coder, reviewer, finish-reviewer and documenter agents; Codex CLI for the logo) · `feat/motion-variants` → `main` (`7d71b6c`)**

The owner reviewed the three previews and asked for a mix. Their words were: "work from a, but no per video short description … the monthly package from c … How a month works from b … Start with one shoot from c … a nice footer … icons, minimal text … nice open and close animations". They then asked for:
- a Codex-made, high-end logo
- sound on the portfolio films, one at a time
- "push it", with checks in Chrome at several sizes, "no UI bugs … premium design"

1. **The mix is now the real page (D-24).**
   - The previews `/a`, `/b` and `/c`, their files, the switcher and `sections-current.css` are deleted. So is `docs/VARIANTS.md`.
   - New files: `src/styles/home.css`, `src/scripts/home.ts` and `src/scripts/menu.ts`.
   - "Only restaurants…" comes from A; the owner did not mention it.
2. **Logo (D-28).**
   - Codex (`codex exec`, run from a scratch folder) made three rounds. Their files were not kept.
   - The pick is round 3's "mark-2": a viewfinder with a bite out of its top-right corner and a rose-red recording light. Codex recommended a side-bite variant instead.
   - The source is `src/components/Mark.astro`, used in the header and the footer lockup. `public/favicon.svg` repeats its paths on a dark square.
   - The owner has not yet said yes to the design (T-14).
3. **Sound (D-25).**
   - The eight Work films were re-cut with `audio: true`. Their sound runs unbroken from the first part, levelled to −18 LUFS.
   - `films.ts` keeps one film with sound at a time. A film goes quiet when it is paused, leaves the screen, or the tab is hidden.
   - **Nobody has listened to it yet (T-12).**
4. **Phone menu (D-26) and footer (D-27).**
5. **Fixes from the Chrome checks and the code review:**
   - Anchors landed one header-height low; Lenis already honours `scroll-padding-top`.
   - `pinnedContainer` was added for the later Work films.
   - Sound mutes when the tab is hidden.
   - Sound buttons are `hidden` without JS and have a fixed label.
   - Off-stage Work cells are `inert` during the pin.
   - Menu: focus is handled on a forced close, and any `#` link closes it.
   - The month words are capped at 15rem.
   - Phone footer: the links form a 2×2 grid, and the year sits on its own line.
6. **Fixes from the design reviewer:**
   - **Frosting re-cut.** A maker's name engraved on the palette knife was legible at 18.0–19.0 s of clip 07. The film now uses 14.3–15.5, 16.0–17.25 and 19.5–20.64 s.
   - **Dining-room heading and line.** They are now steps in the pinned scrub timeline. Before, they never showed at 1440 and showed too early at 1024.
   - **Month scene.** Step changes are no longer scrubbed. The pin (2.8 screen heights) has one share per step, and crossing a share plays the whole change. Every step tweens straight to its state with `overwrite`, so any stop, fling or jump lands on one whole step (D-29).
   - **Header.** It turns solid as "See the work" reaches it.
   - **Header links.** They now have 44 px targets.
7. **DESIGN.md and `.impeccable/design.json`** were rewritten from the shipped code by the documenter. The detector went from 19 findings to 0.
8. **Shipped.**
   - `7d71b6c` was fast-forward merged into `main` and pushed, with the owner's go-ahead ("once done, push it").
   - Vercel built it in about 8 s and reports `READY`.
9. **Verified on the live site:**
   - Chrome at 390 px: the logo, all 8 sound buttons and the favicon, with no sideways scroll.
   - The menu opened with a real click, and Escape closed it.
   - Sound with real clicks: grill on, then dumplings on (grill muted), then off (0 unmuted, all still playing).
   - A headless pass (Playwright) at 390, 768, 1024 and 1440 px, with the menu open and reduced motion: 0 console errors and no sideways scroll.
   - The month-state test passed every stop, fling, zig-zag and jump at 1440 and 1024.
   - The local preview server was stopped and the test tabs closed.
10. **After the ship:**
    - The owner asked to "push to live" again. Nothing was unpushed, so nothing was pushed.
    - Their open tab was the stale branch preview, not the live site.
    - Then this docs pass.

## Next steps (in order)

1. **T-12, owner:** listen to the eight Work films with sound on. Any film with library music licensed only for a social app, or a spoken business name, gets re-cut without `audio: true`.
2. **T-13:** check on a real iPhone (Safari) and an Android phone:
   - the menu
   - sound buttons on touch
   - the WhatsApp and `tel:` links
   - the dock
   - the address-bar resize during the pinned scenes
3. **T-14, owner:** approve the logo, or ask for another round.
4. **T-15:** a motion capture with `impeccable-motion-reviewer`, which has not run yet.
5. T-01 (hero offer-line contrast; the hero is otherwise frozen), then T-03.
6. Owner decisions T-07 to T-10, and T-16 (the stale branch).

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
