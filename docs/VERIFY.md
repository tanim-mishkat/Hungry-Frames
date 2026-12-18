# Verify before you call it done

The Definition of done is in [AGENTS.md](../AGENTS.md#definition-of-done). This file explains how to meet it. A green build is not enough for visual work.

## 1. Build and types

```bash
npm ci
npm run build          # must finish with no errors or warnings you introduced
```

The page scripts are plain TypeScript, and `astro build` does not type-check them. Check them like this (it fetches TypeScript into the npm cache once):

```bash
npx --yes -p typescript@5 tsc --noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler --lib es2022,dom,dom.iterable --types vite/client src/scripts/*.ts
```

Last result: clean on all scripts (2026-12-18).

## 2. Look at it

```bash
npm run preview        # serves dist/ at http://localhost:4321
```

Check about **390, 768, 1024 and 1440 px** wide.
- **Chrome** will not shrink a window below about 500 px. For 390 px, use DevTools device mode or a headless browser.
- **Smooth scrolling:** with motion on, Lenis drives the scroll, and a script's `scrollTo` lands at once. Under reduced motion, CSS `scroll-behavior: smooth` applies instead. Set `document.documentElement.style.scrollBehavior = 'auto'` before scripted captures there.

For each width:

| Area | What to check |
|---|---|
| Hero | The film plays; portrait screens get `hero-tall`. It opens on the phone filming pastries. Headline, two sentences and one button fit the first screen. |
| Header | Always in view. Clear over the hero until its words arrive, otherwise the colour of the section beneath it. The red dot marks the current section. |
| Nav jumps | Services, Work and "Let's talk" land with the heading in view, from above and from below. |
| Phone menu (< 700 px) | Opens as a circle; focus moves in; the page does not scroll. Escape, the X, a link or the logo close it. |
| Sound | The hero is silent and has no sound button, even after a click. Past it, the button appears, and the music plays if there has been a click, tap or key; scrolling alone does not start it. Back up in the hero it stops. The button shows the true state, mutes it, and the choice survives a reload. Use real clicks. |
| Offer and ads | "10 videos", "10 photos" and "Meta ads in your 20-mile radius, to drive traffic." No price. The radius pulses only on screen. |
| Videos | Eight films, edge to edge: 4 across from 700 px, 2 on phones. The films take turns. A hovered film plays. |
| Photos | Sixteen stills, 4:5: 2 across on phones; from 700 px four columns, with four large ones and no gaps. Every one is painted, not just loaded. |
| One film at a time | Never more than one film playing, at any scroll position. On a slow line, the photos below are not blank when you reach them. |
| Viewer | Opens from any film with that film's own music **on, even when the page is muted**; the button mutes it. Arrows, swipe, Space, Escape and the buttons work. Space and a press on the film pause picture and sound together. Closing returns focus to the film and the page's music. |
| Process | Wide screens: one large photo, following the step being read. Below 1024 px: four small photos, two across. |
| Contact | Fills the last screen, over a dimmed photo that runs on under the footer line. WhatsApp and the number are in view after a jump. |
| Keyboard | The first Tab shows "Skip to content". Every link and button shows a focus ring. |

No sideways scroll at any width: `document.documentElement.scrollWidth > innerWidth` must be `false`.

## 3. States

- **Reduced motion** (DevTools > Rendering > `prefers-reduced-motion: reduce`): films stay on posters, the radius is still, nothing rises, and sound waits for its button.
- **Data saver** (`navigator.connection.saveData`): films and sound as in reduced motion.
- **No JavaScript:** posters show, every link works, every step shows its photo, and the header stays at the top of the page. Buttons that need scripts are hidden.
- **Console:** no errors in any of the states above.

## 4. Contrast over film

Text sits on moving footage, so a single screenshot proves little. Sample the whole loop, at 320, 390, 768, 1024, 1440 and 1920 px:
1. Bring the section's film fully on screen and note the box of each piece of text.
2. Hide the text, pause the film, and step `currentTime` through the loop every 0.35 s.
3. Screenshot each step. This includes the real gradient, so nothing has to be modelled.
4. In each text box, take the 95th-percentile brightest pixel and work out its contrast with the text colour (`#fcf9f2`).

**Needed at the worst frame:** 3:1 for the hero headline and the wordmark; 4.5:1 for everything else (hero copy, nav, "Let's talk", the sound button).

**Last result (2026-12-18):** all pass at every width. The tightest are the hero headline at 1440 px (3.37) and the nav at 1920 px (5.04).

**Contact and footer:** one still photo, so one capture per width is enough. Compare each letter with the pixels behind it once the text is hidden. Last result (2026-12-18, 320 to 2560 px), worst pixel: headline 5.0, phone number 5.46, copyright line 6.16.

## 5. Footage

- Every film, poster and photo you added or moved is in [FOOTAGE.md](FOOTAGE.md).
- No moment and no dish appears twice.
- No output is larger than its crop.
- The first and last frames of every new film belong to the right shot.
- `mediaVersion` in `src/data/site.ts` was raised if any file in `public/clips` or `public/sound` changed.
- No logo, sign or marked food (a letter on a bun counts) is in frame.

## 6. Design detector

```bash
.claude/skills/impeccable/scripts/impeccable detect src --json
```

On Windows without `sh`, use `impeccable.cmd`.
- The Instrument Serif `overused-font` warning is suppressed on purpose (`.impeccable/config.json`): the owner's audit names the typeface.
- Last result: **0 findings** (2026-12-18, after DESIGN.md was rewritten from the shipped code). A new "outside DESIGN.md" advisory means you added a size, radius or colour: either document it in DESIGN.md, or use an existing one.
- Any new finding needs a fix or a stated reason.

## 7. After a deploy (owner-approved pushes only)

- **Vercel:** the newest production deployment is `READY` and aliased to https://hungry-frames.vercel.app. Read-only checks only: the dashboard, `vercel ls`, or the Vercel MCP `list_deployments` and `get_deployment`.
- **Media:** new files return 200, for example `curl -sI https://hungry-frames.vercel.app/clips/<name>.mp4`. Removed files are no longer referenced in the page.
- **The live page:** repeat §2 and §8 against https://hungry-frames.vercel.app, at least at 390 and 1440. In Chrome, write the exact-size iframe into `https://hungry-frames.vercel.app/robots-none`, a 404 page on the same origin. Test sound with real clicks.
- **If the site looks old:** check you are not on a branch preview URL (`hungry-frames-git-…`), then hard-refresh.

## 8. Scripted checks (scrolling, sound, menu)

The repo has no browser scripts, to stay dependency-free. These are the checks used on 2026-12-18. They can be repeated in DevTools, or with `playwright-core` driving the installed Chrome (`chromium.launch({ channel: 'chrome' })`) from a scratch folder. **On the owner's machine, run one browser at a time.**

**Scroll-step captures.** A single full-page screenshot of a motion page is not valid: pins and reversing reveals depend on where the page is scrolled. Instead, at each width, do this:
1. Load the page and wait 2 s.
2. Scroll down in steps of 0.9 screen heights, waiting 1.5 s at each step.
3. Take a screen-sized capture at each step.

Phones get `isMobile` and `hasTouch`. Put captures in `.impeccable/review/`, cleared first, so that every capture is newer than the last edit.

At each step, also count the films playing: never more than one.

**Sound needs Chrome's real policy.** Headless Chrome allows sound freely. Launch it with `--autoplay-policy=document-user-activation-required`, and use real clicks.

**Cases worth scripting.** Each one caught a real fault, or guards a rule:
- Sound: silent in the hero even after a click, on past it, off with the button, still off after another click and after a reload. Without any click, silent while scrolling too.
- **A script's scroll can count as a press.** Playwright's `evaluate` unlocks sound. To test "no press yet", scroll with `mouse.wheel`, or with touch events sent through CDP.
- Photos: at each scroll step, check that every photo on screen is painted as well as loaded. With `decoding="async"`, Chrome loaded one large still and left it blank, so neither `Photo.astro` nor `Film.astro` sets it.
- Photos, shape: at 320, 390, 699, 700, 768, 1023, 1024, 1440, 1920 and 2560 px, measure every photo. Stills are 4:5, process photos 3:2, none is drawn wider than its file, and the stills fill their grid. This catches a collapsed row: the last two large stills have no small ones beside them to give their rows a height.
- First press on the sound button itself: it turns sound on, not off.
- Sound, when things go wrong: block the file once, then press again; refuse `play()` later on, then press again. Both times the button shows off, then the music plays.
- Process, from 1024 px: move the mouse onto the photo. The step must not change.
- Wall: sample every 0.9 s for 12 s. The films take turns, and never two at once.
- Viewer: press Space right after opening. It pauses; it must not close. Muting there does not pause the film.
- Viewer sound (D-46): with the page muted, with reduced motion, and as the very first click, each of the eight films opens with sound. Muted in the viewer, it stays muted on the next film and after closing, and the next clicked film has sound again. Muting then unmuting brings the page's music back on closing.
- Phone: open the menu, close it, scroll down, open it. The X is on screen.
- Reject `HTMLMediaElement.play` until a press, as Low Power Mode does. One tap starts the films.

**Console:** collect `console` errors and `pageerror` events in every context. Expect none.

