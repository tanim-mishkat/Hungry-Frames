# Verify before you call it done

The Definition of done is in [AGENTS.md](../AGENTS.md#definition-of-done). This file explains how to meet it. A green build is not enough for visual work.

## 1. Build and types

```bash
npm ci
npm run build          # must finish with no errors or warnings you introduced
```

The page scripts are plain TypeScript, and `astro build` does not type-check them. Check them like this (it fetches TypeScript into the npm cache once):

```bash
npx --yes -p typescript@5 tsc --noEmit --strict --target es2022 --module esnext --lib es2022,dom,dom.iterable src/scripts/films.ts src/scripts/chrome.ts
```

Last result: clean (TypeScript 5.9.3, 2026-12-18).

## 2. Look at it

```bash
npm run preview        # serves dist/ at http://localhost:4321
```

Check about **390, 768, 1024 and 1440 px** wide.
- **Chrome** will not shrink a window below about 500 px. For 390 px, use DevTools device mode or a headless browser.
- **Smooth scrolling:** the page has `scroll-behavior: smooth`. Before scripted scrolling or screenshots, set `document.documentElement.style.scrollBehavior = 'auto'`, or captures land mid-scroll.

For each width:

| Area | What to check |
|---|---|
| Hero | The film plays. On portrait screens it is `hero-tall`, the lamb shank. The headline and offer line are readable on every frame. The WhatsApp button and the "See the work" cue sit inside the first screen. |
| Header | The logo and wordmark. It is clear over the hero, and solid (`.is-solid`) once the hero has passed, including right after a jump to `#work`. Under 700 px it shows the logo, the wordmark and the menu button. A nav link lands its section right under the header, not one header-height lower. |
| Phone menu (< 700 px) | The button opens the sheet with a growing circle; focus moves to "Work"; the page behind does not scroll. Escape, the X, a link, or the logo close it, and focus returns to the button. Widening to 700 px or more closes it. Nothing overflows at 320 px. |
| Work | Chilli prawns fills the screen, then pulls back into the 8-film bento. No visible captions. Only films on screen play. |
| Sound | Each Work film has a sound button. Pressing one unmutes only that film; pressing another mutes the first. Pausing, scrolling it off screen, or switching tabs mutes it and resets the button. Test with real clicks, not script clicks. |
| Package | At 1024 px and wider, with a window at least 800 px tall, the copy sticks while the 6 photos scroll. Photos sit in 2 columns, or 3 at 700–1023 px. |
| How a month works | 4 steps, then "Then we do it again next month." On wide screens the pinned scene must rest on **one whole step** wherever you stop, after a fast fling, and after a nav jump. Read each `.month-step`'s computed `clip-path`: exactly one is `inset(0%)`. |
| Only restaurants… | The dining-room film plays behind the text, and the text is readable. |
| Contact | The WhatsApp and Call buttons, and the bao film. |
| Footer | The logo and wordmark lockup fits at 320 px. The links are a 2×2 grid on phones. The year never sits alone after a separator dot. |
| Phone dock (< 700 px) | Hidden while the hero, contact or footer buttons are on screen, or the menu is open; shown otherwise. It never covers the footer text. |
| Pausing | Tapping a film pauses it and shows "Paused"; tapping again plays it. The keyboard-only "Pause films" control (Tab after "Skip to content") pauses every film, then resumes only those on screen. |
| Keyboard | The first Tab shows "Skip to content", and the second shows "Pause films". Every link and button shows a white focus ring. |

No sideways scroll at any width: `document.documentElement.scrollWidth > innerWidth` must be `false`.

## 3. States

- **Reduced motion** (DevTools > Rendering > `prefers-reduced-motion: reduce`): nothing autoplays, posters show, and the hero copy does not animate.
- **Data saver** (`navigator.connection.saveData`): same as reduced motion.
- **No JavaScript:** posters show, and every link works.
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

await sweep('.hero', [
  ['headline', '.hero h1', 1, 3],
  ['offer line', '.hero p', 0.9, 4.5],   // use 3 only where it renders at 24px or larger
  ['scroll cue', '.scroll-cue', 0.86, 4.5],
  ['nav', '.header nav', 1, 4.5],
]);
```

- **Text opacities** come from `global.css`: `.hero p` and `.why p` are 90% white, `.scroll-cue` 86%, and the rest are white.
- **The `why` section** uses the same `--scrim` (52%). Run it as `await sweep('.why', [['heading', '.why h2', 1, 3], ['body', '.why p', 0.9, 4.5]])`.
- **Results:** see [AUDIT.md](AUDIT.md).

## 5. Footage

- Every film, poster and photo you added or moved is in [FOOTAGE.md](FOOTAGE.md).
- No moment and no dish appears twice.
- No output is larger than its crop.

## 6. Design detector

```bash
.claude/skills/impeccable/scripts/impeccable detect src --json
```

On Windows without `sh`, use `impeccable.cmd`.
- The Inter `overused-font` warning is suppressed on purpose (`.impeccable/config.json`).
- On 2026-12-18 the detector reported 7 advisories: type sizes and shadow colours that DESIGN.md does not list. See TASKS.md, T-05.
- Any new finding needs a fix or a stated reason.

## 7. After a deploy (owner-approved pushes only)

- **Vercel:** the newest production deployment is `READY` and aliased to https://hungry-frames.vercel.app. Read-only checks only: the dashboard, `vercel ls`, or the Vercel MCP `list_deployments` and `get_deployment`.
- **Media:** new files return 200, for example `curl -sI https://hungry-frames.vercel.app/clips/<name>.mp4`. Removed files are no longer referenced in the page.
