# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State (2026-12-18)

- **Live:** https://hungry-frames.vercel.app. No custom domain.
  - The owner's mix of the three motion versions (D-24) shipped to `main` on 2026-12-18, with the owner's go-ahead ("once done, push it").
  - It brings the logo, sound on the Work films, the phone menu and the new footer.
- **Branch:** `feat/motion-variants` was fast-forward merged into `main`. Start new work on a fresh branch from `main`.
- **Quality:**
  - The build and `tsc --strict` are clean, with no console errors.
  - Checked in Chrome at 390, 768, 1024, 1440 and 1920 px.
  - An independent code review was applied.
  - Open: T-12 (the owner listens to the sound), T-01, T-05, T-07 to T-10.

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

**2026-12-18 · Claude Code (Opus orchestrating; coder, reviewer, finish-reviewer and documenter agents; Codex for the logo) · `feat/motion-variants` → `main`**

The owner reviewed the three previews and asked for a mix. Their words were: "work from a, but no per video short description … the monthly package from c … How a month works from b … Start with one shoot from c … a nice footer … icons, minimal text … nice open and close animations". They then asked for:
- a Codex-made, high-end logo
- sound on the portfolio films, one at a time
- a push, with checks in Chrome at several sizes

1. **The mix is now the real page (D-24).**
   - The previews `/a`, `/b` and `/c`, their files, the switcher and `sections-current.css` are deleted.
   - New files: `src/styles/home.css`, `src/scripts/home.ts`, `src/scripts/menu.ts`.
   - "Only restaurants…" comes from A; the owner did not mention it.
2. **Logo (D-28).**
   - Codex made three rounds; the files are in the session's scratch folder and are not kept. The pick was round 3, "mark-2": a viewfinder with a bite out of its top-right corner and a rose-red recording light.
   - It lives in `src/components/Mark.astro`, in the header, the footer lockup and `public/favicon.svg`.
3. **Sound (D-25).**
   - The eight Work films were re-cut with `audio: true` in `scripts/cut.mjs`. Their sound runs unbroken (not cut with the picture) and is levelled to −18 LUFS.
   - `films.ts` keeps one film with sound at a time. A film goes quiet when it is paused, leaves the screen, or the tab is hidden.
   - **Nobody has listened to it yet (T-12).**
4. **Phone menu (D-26) and footer (D-27).**
5. **Fixes from Chrome checks and the code review:**
   - Anchors landed one header-height too high, because Lenis already honours `scroll-padding-top`; it is now `anchors: true`.
   - The "later" Work films now use `pinnedContainer`.
   - Sound is muted on `visibilitychange`.
   - Sound buttons are `hidden` until JS starts and have a fixed label.
   - Off-stage Work cells are `inert` during the pin.
   - Menu: focus is moved on a forced close, and any `#` link closes it.
   - The month words are capped at 15rem.
   - Phone footer: the 2×2 links, and the year on its own line.
6. **Fixes from the design reviewer** (`impeccable-finish-reviewer`):
   - **Frosting re-cut:** a maker's name engraved on the palette knife was legible at 18.0–19.0 s of clip 07. The film now runs 14.3–15.5, 16.0–17.25 and 19.5–20.64.
   - **Dining-room heading and line:** they are now steps in the pinned timeline. Before, they never showed at 1440 and showed too early at 1024.
   - **Month scene:** step changes are no longer scrubbed. The pin (2.8 screen heights) is split into one share per step. Crossing a share plays the change in full, and every step tweens straight to its state with `overwrite`, so any stop, fling or jump lands on one whole step. This was measured at 1440 and 1024 over 17 stops, flings, zig-zags, jumps and a resize.
   - **Header:** it turns solid as "See the work" reaches it.
   - **Header links:** they are 44 px tall.
7. **Checked in Chrome**, at 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080, in exact-size iframes:
   - no sideways scroll
   - no console errors
   - the sound switching, tested with real clicks
   - the menu open and close: focus, `inert`, Escape and links
   - the logo at real sizes

## Next steps (in order)

1. **T-12, the owner:** listen to the eight Work films with sound on. Any film with library music licensed only for a social app, or a spoken business name, gets re-cut without `audio: true`.
2. T-01 (offer line contrast; the hero is otherwise unchanged), then T-05.
3. Owner decisions T-07 to T-10.
4. Not yet done:
   - an Impeccable motion capture with `impeccable-motion-reviewer`
   - a check on a real phone, with iOS Safari's address bar and the WhatsApp deep link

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
- **Lenis anchors:** Lenis 1.3 already subtracts the page's `scroll-padding-top`. Never pass a header offset as well, or every jump lands one header-height too high.
- **Unmuting needs a real click:** browsers allow sound only inside a real user gesture. A script `.click()` is not one, so test sound with real clicks or taps.
- **390 px in a desktop Chrome:** write an iframe of exact size into a same-origin page, such as the 404 page at `/robots-none`, and drive it from there. Inside an iframe the header's solid state can look wrong, because IntersectionObserver roots are offset there; that is not a page bug.
- **The logo's source** is `src/components/Mark.astro`. The favicon repeats the same paths on a dark square; change both together.

