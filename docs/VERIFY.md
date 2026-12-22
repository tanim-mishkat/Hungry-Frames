# Verify before you call it done

The Definition of done is in [AGENTS.md](../AGENTS.md#definition-of-done). This file explains how to meet it. A green build is not enough for visual work.

## 1. Build and types

```bash
npm ci
npm run build          # must finish with no errors or warnings you introduced
```

The page scripts are plain TypeScript, and `astro build` does not type-check them. Check them like this (it fetches TypeScript into the npm cache once):

```bash
npx --yes -p typescript@5 tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler --lib es2022,dom,dom.iterable --types vite/client src/scripts/*.ts
```

Last result: clean on all six scripts (TypeScript 5.9.3, 2026-12-18).

## 2. Look at it

```bash
npm run preview        # serves dist/ at http://localhost:4321
```

Check about **390, 768, 1024 and 1440 px** wide.
- **Chrome** will not shrink a window below about 500 px. For 390 px, use DevTools device mode or a headless browser.
- **Smooth scrolling:** with motion on, Lenis drives the scroll, and a script's `scrollTo` lands at once. Under reduced motion, CSS `scroll-behavior: smooth` applies instead. Set `document.documentElement.style.scrollBehavior = 'auto'` before scripted captures there.
- **Pinned scenes:** How a month works (from 700 px wide and 560 px tall) and Only restaurants pin while you scroll. Check them by scrolling through, not from one full-page screenshot (§8).

For each width:

| Area | What to check |
|---|---|
| Hero | The film plays. On portrait screens it is `hero-tall`: pasta, egg, salad, pancakes. The headline and offer line are readable on every frame. The WhatsApp button and the "See the work" cue sit inside the first screen. |
| Header | The logo and wordmark. It is clear over the hero, and solid (`.is-solid`) once the hero has passed, including right after a jump to `#work`. Under 700 px it shows the logo, the wordmark and the menu button. A nav link lands its section right under the header, not one header-height lower. |
| Phone menu (< 700 px) | The button opens the sheet with a growing circle; focus moves to "Work"; the page behind does not scroll. Escape, the X, a link, or the logo close it, and focus returns to the button. Widening to 700 px or more closes it. Nothing overflows at 320 px. |
| Work | All ten Work links are available on direct entry. Every visible muted 6–8 second preview plays together. Off-screen previews pause. Each has a play icon, full duration and title. Pause previews stops the loop. The visual order and keyboard order agree at all widths. |
| Film viewer | Tapping a Work preview opens its independently loaded full-length film with sound on; it does not pause it. Pause, Seek, Replay, Next, Previous, Mute and Close all work, and so do a tap on the film, a swipe, the arrow keys, Space and Escape. The poster stays visible while a film loads. Scrubbing previews the time and seeks when released. A film stops on its last frame and can be replayed. The films on the page stop behind it. After closing, the page has not moved and no film is heard. A tap beside the film only closes it; it never presses the page underneath. |
| Sound | No film on the page has a button on it or is ever heard. A Work film opens in the viewer with its sound on. Test with real clicks, not script clicks. |
| Package | At 1024 px and wider, with a window at least 800 px tall, the copy sticks while the 16 photos scroll. From 700 px the photos sit in 3 columns of 5, 6 and 5, laid like bricks; on phones, in 2 columns of 8. |
| How a month works | 4 steps, each over its own black and white film, then "Then we do it again next month." In the pinned scene only the visible step's film plays. On wide screens the pinned scene must rest on **one whole step** wherever you stop, after a fast fling, and after a nav jump. Read each `.month-step`'s computed `clip-path`: exactly one is `inset(0%)`. |
| Only restaurants… | The dining-room film plays behind the text, and the text is readable. |
| Contact | The WhatsApp and Call buttons, and the bao film. |
| Footer | The logo and wordmark lockup fits at 320 px. The links are a 2×2 grid on phones. The year never sits alone after a separator dot. |
| Phone dock (< 700 px) | Hidden while the hero, contact or footer buttons are on screen, or the menu is open; shown otherwise. It never covers the footer text. |
| Pausing | Outside Work, tapping a film pauses it and shows "Paused"; tapping again plays it. If the browser blocked autoplay, the first tap starts it. The keyboard-only "Pause films" control (Tab after "Skip to content") pauses every film, then resumes only those on screen. |
| Keyboard | The first Tab shows "Skip to content", and the second shows "Pause films". Every link and button shows a white focus ring. |

No sideways scroll at any width: `document.documentElement.scrollWidth > innerWidth` must be `false`.

## 3. States

- **Reduced motion** (DevTools > Rendering > `prefers-reduced-motion: reduce`): nothing autoplays and posters show. The hero copy does not animate. There are no pins and no reveals: the whole page is laid out and visible, and a full-page screenshot shows every section complete.
- **Data saver** (`navigator.connection.saveData`): same as reduced motion.
- **No JavaScript:** posters show and links work. Work links open their full MP4 directly.
- **Console:** no errors in any of the states above.

## 4. Contrast over film

Text sits on moving footage, so a single screenshot proves little. Sample the whole loop. Paste this into the console of the preview or the live page, or run it with a browser tool such as Claude in Chrome's `javascript_tool`. Films are same-origin, so the canvas can read them.

```js
// Worst-case contrast of white text over a section's film, across the whole loop.
// targets: [name, selector, text opacity, needed ratio]. Needed: 4.5 normal text, 3 large text
// (24px+, or 18.66px+ at weight 700+). Models the 52% scrim; ignores text-shadow, so it errs low.
async function sweep(sectionSel, targets, scrim = 0.52, frames = 24) {
  const v = document.querySelector(`${sectionSel} video`);
  if (!v || v.readyState < 2) return 'film not loaded: scroll it on screen and retry';
  const box = v.getBoundingClientRect(), vw = v.videoWidth, vh = v.videoHeight;
  const s = Math.max(box.width / vw, box.height / vh), ox = (box.width - vw * s) / 2, oy = (box.height - vh * s) / 2;
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(box.width), height: Math.round(box.height) });
  const g = c.getContext('2d', { willReadFrequently: true });
  const lin = (x) => ((x /= 255) <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  const lum = ([r, gg, b]) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(b);
  const els = targets.map(([name, sel, alpha, need]) => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { name, alpha, need, x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height, worst: 99, below: 0 };
  });
  const playing = !v.paused, t0 = v.currentTime; v.pause();
  for (let i = 0; i < frames; i++) {
    await new Promise((done) => { v.onseeked = done; v.currentTime = (v.duration * (i + 0.5)) / frames; });
    g.drawImage(v, ox, oy, vw * s, vh * s);
    for (const e of els) {
      const d = g.getImageData(Math.max(0, e.x | 0), Math.max(0, e.y | 0), Math.max(1, e.w | 0), Math.max(1, e.h | 0)).data, ratios = [];
      for (let p = 0; p < d.length; p += 16) {
        const bg = [0, 1, 2].map((k) => d[p + k] * (1 - scrim) + [8, 8, 10][k] * scrim);
        const fg = bg.map((x) => 255 * e.alpha + x * (1 - e.alpha));
        const a = lum(fg), b = lum(bg); ratios.push((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05));
      }
      ratios.sort((a, b) => a - b);
      const p10 = ratios[Math.floor(ratios.length * 0.1)];
      e.worst = Math.min(e.worst, p10); if (p10 < e.need) e.below++;
    }
  }
  v.onseeked = null; v.currentTime = t0; if (playing) v.play();
  return els.map((e) => `${e.name}: worst ${e.worst.toFixed(2)} (needs ${e.need}), frames below ${e.below}/${frames}`).join('\n');
}

await sweep('.why', [['heading', '.why h2', 1, 3], ['body', '.why p', 0.9, 4.5]]);
```

- **Text opacities** come from `global.css`: `.why p` is 90% white, `.scroll-cue` 86%, and the rest are white.
- **The hero** has light gradients and close text shadows, which this sweep cannot model (D-52). Measure it from screenshots: seek the film through its loop, hide the text colour but keep its shadows, and read the pixels within 2px of each letter. Sample at least 24 moments: 16 missed the nav's worst one. Worst on 2026-12-19, at nine sizes: headline 3.9:1 and wordmark 4.3:1 (both need 3), offer line 4.6:1, nav 4.9:1, scroll cue 5.0:1 (each needs 4.5).
- **Results:** see [AUDIT.md](AUDIT.md).

## 5. Footage

- Every film, poster and photo you added or moved is in [FOOTAGE.md](FOOTAGE.md).
- The gallery previews stay varied. Any overlap with the selected full films belongs to the original, separately opened timelines.
- No output is larger than its crop.

## 6. Design detector

```bash
.claude/skills/impeccable/scripts/impeccable detect src --json
```

On Windows without `sh`, use `impeccable.cmd`.
- The Inter `overused-font` warning is suppressed on purpose (`.impeccable/config.json`).
- Last result: **5 advisories, 0 warnings** (2026-12-19). Four are the black text shadows over film and one is the month cards' type size; DESIGN.md describes all five in its text, which the detector does not read. A new "outside DESIGN.md" advisory means you added a size, radius or colour: either document it in DESIGN.md, or use an existing one.
- Any new finding needs a fix or a stated reason.

## 7. After a deploy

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

**Reduced motion:** use a context with `reducedMotion: 'reduce'`. Scroll once through the page so the lazy posters load, then take a **full-page** capture. Here it is valid, because nothing pins.

**Phone menu (390×844, touch):** tap `[data-menu-button]`. Expect:
- `aria-expanded="true"`, focus on "01 Work", and `main.inert === true`
- Escape, the X, any link, or the logo to close it, with focus back on the button

**Month scene (wide screens):** the scene must rest on one whole step. At any stop, run this in the console:

```js
[...document.querySelectorAll('.month-step')].map((s) => getComputedStyle(s).clipPath)
```

Exactly one value should be `inset(0%)` (fully shown). Every other value should be `inset(0% 100% 0% 0%)` or `inset(0% 0% 0% 100%)`. Test these cases:
- 12 stops through the pin (its spacer is `#month`'s parent `.pin-spacer`), waiting 1.3 s at each
- a jump past the scene and back
- a fast fling back up: 0.9 → 0.6 → 0.1 of the pin, 300 ms apart
- a zig-zag
- a resize to 600 px wide, which should give the list with all four steps

**Only restaurants:** at 1440 and 1024, scroll through the pin. The heading and its line appear only as the frame finishes opening, and are complete at the end of the pin and after it.

**Sound (real clicks only):** press a Work film. The viewer's video has `muted === false` and every film on the page is paused and muted. Close it: visible previews and unfinished ambient films resume muted.

**Console:** collect `console` errors and `pageerror` events in every context. Expect none.

