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

Last result: clean on all eight scripts (2026-12-18).

## 2. Look at it

```bash
npm run preview        # serves dist/ at http://localhost:4321
```

Check about **390, 768, 1024 and 1440 px** wide.
- **Chrome** will not shrink a window below about 500 px. For 390 px, use DevTools device mode or a headless browser.
- **Smooth scrolling:** with motion on, Lenis drives the scroll, and a script's `scrollTo` lands at once. Under reduced motion, CSS `scroll-behavior: smooth` applies instead. Set `document.documentElement.style.scrollBehavior = 'auto'` before scripted captures there.
- **Scroll scenes:** Work and Studio hold the screen while you scroll, from 1024 px wide and 600 px tall. Check them by scrolling through, not from one full-page screenshot (§8).

For each width:

| Area | What to check |
|---|---|
| Hero | The film plays; portrait screens get `hero-tall`. The headline sits lower left and everything fits the first screen. The shot line matches the picture. "Pause films" holds the frame and becomes "Play films". |
| Header | Clear over film, otherwise the colour of the section beneath it. Hides on the way down, returns on the way up or on keyboard focus. The red dot marks the current section. |
| Nav jumps | Work, Services, Studio and "Let's talk" each land on a finished layout with the heading in view, from above and from below. |
| Phone menu (< 700 px) | Opens as a circle; focus moves in; the page does not scroll. Escape, the X, a link or the logo close it. **Open it, close it, scroll down, open it again: the X must be there.** |
| Work | Chilli prawns fills the screen, then settles beside the heading (wide screens). Seven films with captions. The viewfinder closes on hover. |
| One film at a time | Never more than one film playing, at any scroll position. The rest show posters. On a slow line (about 290 KB/s), the photos below are not blank when you reach them, and a film left part-way plays again when you return. |
| Sound | Pressing a film's sound button plays and unmutes only that film. Pressing another mutes the first. It goes quiet when pressed again, when it leaves the screen, or when the tab is hidden. Use real clicks. |
| Viewer | Opens from a film, "Watch the films" and "Watch all eight films". Starts muted. Arrows, Space, Escape, swipe, the position bar and full screen work. Space right after opening pauses; it must not close. Closing returns focus to the film. |
| Photographs | Three stories and one wide table that runs off the right edge. |
| Package | "Around" before 20 and 12. Ads are separate. No price. |
| Process | Wide screens: one large photo, following the step being read. Phones: a small photo in each row. |
| Studio | The room opens from a card to the full screen; the text arrives whole. |
| Questions | One answer open at a time. |
| Contact | WhatsApp and call are in view after a jump, also on a short laptop (1366×657). |
| Footer | The wordmark spans the column and fits at 320 px. |
| Phone button (< 700 px) | Away until the portfolio has passed, on the way down, and beside any other enquiry button. |
| Keyboard | The first Tab shows "Skip to content". Every link and button shows a focus ring. |

No sideways scroll at any width: `document.documentElement.scrollWidth > innerWidth` must be `false`.

## 3. States

- **Reduced motion** (DevTools > Rendering > `prefers-reduced-motion: reduce`): nothing autoplays, posters show, and the hero button reads "Play films". No scroll scenes and no reveals: the whole page is in place.
- **Data saver** (`navigator.connection.saveData`): same as reduced motion.
- **No JavaScript:** posters show, every link works, and the header stays at the top of the page. Buttons that need scripts are hidden.
- **Console:** no errors in any of the states above.

## 4. Contrast over film

Text sits on moving footage, so a single screenshot proves little. Sample the whole loop, at 320, 390, 768, 1024, 1440 and 1920 px:
1. Bring the section's film fully on screen and note the box of each piece of text.
2. Hide the text, pause the film, and step `currentTime` through the loop every 0.35 s.
3. Screenshot each step. This includes the real gradient, so nothing has to be modelled.
4. In each text box, take the 95th-percentile brightest pixel and work out its contrast with the text colour (`#fcf9f2`).

**Needed at the worst frame:** 3:1 for the hero and studio headings and the wordmark; 4.5:1 for everything else (hero copy, links, shot line, nav, studio paragraph).

**Last result (2026-12-18):** all pass at every width. The tightest are the hero headline at 1440 px (3.08), the studio heading at 320 px (3.34) and the nav at 1920 px (4.78).

## 5. Footage

- Every film, poster and photo you added or moved is in [FOOTAGE.md](FOOTAGE.md).
- No moment and no dish appears twice.
- No output is larger than its crop.
- The first and last frames of every new film belong to the right shot.
- `clipsVersion` in `src/data/site.ts` was raised if any file in `public/clips` changed.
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

## 8. Scripted checks (scroll scenes, sound, menu)

The repo has no browser scripts, to stay dependency-free. These are the checks used on 2026-12-18. They can be repeated in DevTools, or with `playwright-core` driving the installed Chrome (`chromium.launch({ channel: 'chrome' })`) from a scratch folder. **On the owner's machine, run one browser at a time.**

**Scroll-step captures.** A single full-page screenshot of a motion page is not valid: pins and reversing reveals depend on where the page is scrolled. Instead, at each width, do this:
1. Load the page and wait 2 s.
2. Scroll down in steps of 0.9 screen heights, waiting 1.5 s at each step.
3. Take a screen-sized capture at each step.

Phones get `isMobile` and `hasTouch`. Put captures in `.impeccable/review/`, cleared first, so that every capture is newer than the last edit.

At each step, also count the films playing: never more than one.

**Cases worth scripting.** Each one caught a real fault:
- Phone: open the menu, close it, scroll down, open it. The X is on screen.
- Phone: `#work` from the footer. The heading is clear of the header.
- Viewer: press Space right after opening, then again with the position bar focused. It pauses, then plays.
- Sound on a film that is mostly off screen: it plays.
- Reject `HTMLMediaElement.play` until a press, as Low Power Mode does. One tap on the hero starts it.
- Turn a tablet from 820×1180 to 1180×820 halfway down. Nothing already seen fades in again.
- Reduced motion: sound on, then off. The film stops.

**Console:** collect `console` errors and `pageerror` events in every context. Expect none.

