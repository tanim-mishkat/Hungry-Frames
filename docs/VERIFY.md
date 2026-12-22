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

Last result: clean on the current page scripts (TypeScript 5.9.3, 2026-12-22).

## 2. Look at it

```bash
npm run preview        # serves dist/ at http://localhost:4321
```

Check about **390, 768, 1024 and 1440 px** wide.
- **Chrome** will not shrink a window below about 500 px. For 390 px, use DevTools device mode or a headless browser.
- **Scrolling:** content remains in normal document flow. Use instant scrolling for scripted layout measurements.

For each width:

| Area | What to check |
|---|---|
| Hero | The audience and “Bring nearby diners to your tables.” sit over the lower part of the playing film. The paragraph and ivory enquiry sit beneath the stage. The enquiry and package shortcut sit below the supporting paragraph on its left edge, including desktop. Phone stages are square and short landscape is wide. “Get a campaign plan” includes the original green WhatsApp mark and opens a draft for the venue and a concrete campaign goal. “What’s included” jumps directly to Services below the fixed header. Below 700 px the video request uses `hero-mobile.mp4`. With normal motion settings the hero autoplays muted, loops past its ending and resumes on returning to view. |
| Header | The desktop header has a visible enquiry link. Under 700 px the menu button replaces the desktop navigation. Section links clear the fixed header. |
| Phone menu (< 700 px) | The CSS sheet opens and moves focus to Work. The page behind stays inert. Escape, the close button and links close the sheet and release scroll lock. Widening to 700 px or more closes it. |
| Work | “Work we are proud of” follows the hero with all ten films visible in the gallery. Each preview starts muted as it enters the viewport. The viewer and the direct links include all ten films. Play circles are 40px with an 18px glyph, while the full tile remains interactive. |
| Film viewer | Tapping a Work preview opens its independently loaded full-length film with sound on; it does not pause it. Pause, Seek, Replay, Next, Previous, Mute and Close all work, and so do a tap on the film, a swipe, the arrow keys, Space and Escape. The poster stays visible while a film loads. Scrubbing previews the time and seeks when released. A film stops on its last frame and can be replayed. The films on the page stop behind it. After closing, the page has not moved and no film is heard. A tap beside the film only closes it; it never presses the page underneath. |
| Sound | No film on the page has a button on it or is ever heard. A Work film opens in the viewer with its sound on. Test with real clicks, not script clicks. |
| Booking journey | Expand each of the three answers by touch, click and keyboard. One opens at a time in browsers that support grouped `details`. |
| Services | All five descriptions are visible in their rows. From 1024 px wide and 1080 px tall the service copy sticks beside the photo grid. |
| How we work | All four headings and descriptions are readable in the grid. Each video in view plays once. |
| Audience | The dining-room film paints a poster, loads near the viewport and loops in view. Its frame and headline are visible without a scroll animation. |
| Contact | The text asks for the restaurant and a concrete goal, using Tuesday dinner as an example, and explains the suggested campaign. The WhatsApp and Call buttons fit on phones. The bao frame has positive width and height and the video advances and loops in view. |
| Footer | The logo and wordmark lockup fits at 320 px. The links are a 2×2 grid on phones. The year never sits alone after a separator dot. |
| Phone dock (< 700 px) | Hidden while a main enquiry is on screen, protected reading areas approach the bottom 120px strip, or the menu or viewer is open. Scroll through captions and process descriptions, and resize the viewport, to check the button stays clear of text and remains available between reading areas. |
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

await sweep('.why', [['heading', '.why h2', 1, 3]]);
```

- **Audience heading:** for a precise check, sample the composite background including the actual bottom gradient. The canvas helper uses a uniform approximation.
- **The hero:** sample the audience and heading against all four moving shots, including bright plates and flames. The small audience line needs 4.5:1 and the large headline needs 3:1. The supporting paragraph sits on Ground.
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

## 8. Scripted checks

Use DevTools or an installed Chrome harness at phone portrait, phone landscape, tablet and desktop sizes.

- Check the hero, each booking answer, the gallery and the footer. Repeat with reduced motion enabled.
- Open and close the mobile menu with Escape, a section link and the close button. Verify focus and scroll lock.
- Throttle the connection and open at `#contact`. Confirm a visible poster, a film with non-zero layout dimensions and advancing playback. Scroll back to the dining room and repeat. Both films should loop in view and pause off screen.
- Jump directly to Work. Use the keyboard films control to pause and resume the visible previews. Check that opening the viewer stops the page’s films and that closing restores them.

**Sound (real clicks only):** press a Work film. The viewer's video has `muted === false` and every film on the page is paused and muted. Close it: visible previews and unfinished ambient films resume muted.

**Console:** collect `console` errors and `pageerror` events in every context. Expect none.


## Release QA recorded on 22 December 2026

See [AUDIT.md](AUDIT.md) for the final local results and publication blocker. Repeat the functional journeys after deployment. Verify gallery accessible names include the visible title and runtime, and the keyboard films control uses Inter and is at least 44px high. Resize a playing hero across 700px and confirm its rendition changes, remains muted and continues near the previous position. All lazy-image srcset candidates must exist and successfully decode.

The release was checked in Chrome, WebKit and Firefox at phone, short-landscape, tablet and desktop widths, with extra Chrome boundaries from 320 to 1920px. Recovery tests include failed video, stalled loading, closing during loading, rapid selection changes and Data Saver. macOS WebKit link navigation may require Alt+Tab according to system settings. These checks do not replace physical phones.

When checking responsive hero loading, include a cold poster request after crossing 700px. If the new image is still loading when the breakpoint event fires, verify that its later load retries source selection. The phone rendition must become the wide rendition without needing to scroll away and back.
