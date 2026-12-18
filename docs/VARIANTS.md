# Design versions A, B and C (preview)

The owner keeps the hero and wants everything below it rebuilt as an award-level, motion-led showcase, to use when pitching restaurants face to face. Three directions are built side by side so the owner can pick one:

| Page | Direction | Built in |
|---|---|---|
| `/a` | **Zoom grid** | `src/pages/a.astro`, `src/styles/v-a.css`, `src/scripts/v-a.ts` |
| `/b` | **Cinema reel** | `src/pages/b.astro`, `src/styles/v-b.css`, `src/scripts/v-b.ts` |
| `/c` | **Editorial gallery** | `src/pages/c.astro`, `src/styles/v-c.css`, `src/scripts/v-c.ts` |

- **Branch:** `feat/motion-variants`.
- **Task:** T-11 in [TASKS.md](TASKS.md).
- **After the pick:** the chosen version becomes `index.astro`, and the other two are deleted, along with this file's per-version sections and the `.versions` switcher.

Owner decisions for this work (2026-12-18):
- **Pausing:** no pause or play buttons. Tapping a film pauses or plays it. A keyboard-only "Pause films" control appears on focus.
- **Motion:** GSAP (with ScrollTrigger and SplitText) and Lenis. **No WebGL or Three.js.**
- **Footage:** chilli prawns, dim sum and bao were re-cut larger. **No film is ever shown wider than its real pixels.**
- **Review:** a private Vercel preview from this branch. `main` and the live site stay unchanged until the owner picks.

## The contract (all versions)

### Files
- Edit **only** your version's three files. Shared files belong to the orchestrator: `Base.astro`, `global.css`, `films.ts`, `chrome.ts`, `motion.ts`, `site.ts`, `Film.astro` and `Icon.astro`.
- If you need a shared change, stop and say so in your report. Do not edit the shared file.

### What `Base.astro` already renders
- head, skip link, keyboard films toggle, header with nav, **the hero (do not change it)**
- your sections, through the default slot
- the footer: override it with `<footer slot="footer">…</footer>` if your design needs one
- the phone WhatsApp dock, the version switcher, and the `films.ts` and `chrome.ts` scripts

### Sections, in this order, inside `<Base variant="x">`

| Section | Required | Content |
|---|---|---|
| Work | `id="work"`, `aria-labelledby` | `copy.workTitle`, `copy.workIntro`, the 8 `work` films with their `caption` |
| Package | `id="package"` | `copy.packageTitle`, `copy.packageTerms` (4 lines), `copy.addOn`, the pricing button: `whatsappLink(messages.pricing)` with label `copy.pricing`, and the 6 `photos` |
| How a month works | `id="month"` | `copy.monthTitle`, `copy.steps` (4), `copy.monthNote` |
| Only restaurants… | `aria-labelledby` | `copy.whyTitle`, `copy.whyText`, the `diningRoom` film |
| Contact | `id="contact"` | `copy.contactTitle`, `copy.contactText`, the bao `contactFilm`, and the WhatsApp and Call buttons **inside one element with `data-contact-actions`**. The phone dock hides while that element is on screen. |

The header nav links to `#work`, `#package`, `#month` and `#contact`. They must land on the right place even with pinned sections, because Lenis handles the anchors.

### Copy
- Use only the strings in `src/data/site.ts`: `copy`, `work[].caption`, `work[].alt`, `photos[].alt` and `contact`.
- Do not add sentences, claims, numbers, client names or labels.
- **Allowed:** a film counter such as `03 / 08`, and step numbers `01`–`04`. Both carry sequence.
- **Banned:** small labels or "eyebrows" above headings; section numbers; gradient text.

### Media
- Render every film with `<Film clip={…} class="…" sizes="…" />`. It brings the poster, the lazy video, playback only while on screen, and tap-to-pause.
- Each of the 8 work films, `diningRoom`, `contactFilm` and the 6 photos appears **exactly once**. No duplicates, not even as a blurred background or a "ghost" copy.
- **Sharpness rule:** a film or photo's rendered CSS width must never exceed its native width, at any breakpoint or at any point in an animation. Size grids and zooms with this table, and set `sizes` to match.

| Film | Native | Shape |
|---|---|---|
| `grill`, `cocktails`, `cherry-lift` | 720 × 1280 | 9:16 |
| `chilli-prawns` | 1080 × 1350 | 4:5 |
| `dim-sum` | 864 × 1080 | 4:5 |
| `gold-dumplings`, `torch` | 720 × 900 | 4:5 |
| `frosting` | 576 × 720 | 4:5 |
| `diningRoom` | 1920 × 1080 | 16:9 |
| `contactFilm` (bao) | 1080 × 1350 | 4:5 |
| Photos | `width` in `photos[]`: 720 or 576 | 4:5 |

- **Frame shape:** keep each frame close to its film's shape. Films use `object-fit: cover`, so a frame much wider than its film crops it badly.
- **Clicks:** never put a link or a click handler on a `.film`. A tap must reach it, because tapping pauses the film. Hover effects are fine.

### Motion
- **Import:** everything from `./motion`: `gsap`, `ScrollTrigger`, `SplitText`, `lenis` (null under reduced motion), `reduced`, and `ready(fn)`.
  - Run setup inside `ready()`. It waits for the web font, then refreshes ScrollTrigger.
  - Use `gsap.matchMedia()` for breakpoints and `(prefers-reduced-motion: reduce)`.
  - Other GSAP plugins shipped in the `gsap` package (for example `gsap/ScrambleTextPlugin`, `gsap/Flip`) are allowed: register them in your own script. **No new npm packages.**
- **Visible without JavaScript:** the CSS default is the final, readable state. Set start states from JavaScript only (`gsap.from`, `fromTo` or `set`). Never `opacity: 0` in CSS.
- **Reduced motion:** a static layout. No pinning, no horizontal scroll hijack, no scrubbed transforms. At most short fades.
- **Performance:**
  - Animate `transform`, `opacity` and `clip-path`. `filter: blur()` only on small, short-lived elements.
  - No animating width, height, top, left or margin.
  - `will-change` only while animating.
  - Avoid heavy `onUpdate` work. Aim for 60 fps on a mid-range phone.
- **Phones (360–430 px) are first-class:**
  - Touch scrolling stays native (Lenis leaves touch alone).
  - Pinned scenes on phones stay short, around 150 svh at most.
  - No sideways overflow: clip it per section.
  - Tap targets at least 44 px.
  - Breakpoints in use: 700 px (phone header and dock) and 1024 px (desktop).
- **One focal moment per version.** It carries the "wow"; supporting motion stays quieter. A version where every section shouts the same way fails.
- **Easing:** exponential ease-out by default (`expo.out`, `power4.out`, or the CSS `--ease` token). No bounce or elastic.

### Visual world (keep it)
- **Colour:** dark ground `var(--bg)`, with bands in `var(--band)`. White type, and `var(--soft)` for secondary text. **One red, `var(--accent)`, for actions only.** The food is the colour.
- **Type:** Inter 800 headlines, tracking about -0.035em and no tighter than -0.04em. Display type up to about 6rem. One kinetic moment per version may go larger.
- **Reuse:** `.wrap`, `.button`, `.primary`, `.outline`, `--pad`, `--space`, `--ease` and `--header` from `global.css`.
- **Contrast:** text over film meets 4.5:1 (3:1 for large text) on every frame. Use `var(--scrim)`, or keep text off the film.
- **Refuse:** glass or blur as decoration, hard offset shadows, same-size card grids, and gradient text.

### Checking your work
- **Type-check:**
  ```bash
  npx --yes -p typescript@5 tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler --lib es2022,dom,dom.iterable --types vite/client src/scripts/motion.ts src/scripts/v-x.ts
  ```
- **Build into your own folder.** Never into `dist/`; three agents share this repo:
  ```bash
  npx astro build --outDir "<your scratch folder>/dist-x"
  ```
- **Do not** start dev servers or headless browsers. The machine is low on RAM. The orchestrator checks every version in Chrome at 390, 768, 1024 and 1440 px, and sends you fixes.

### Report back
Return, in this order:
1. The files you changed.
2. Section by section, what the visitor sees and what moves, on desktop and on phones.
3. The focal moment.
4. The reduced-motion behaviour.
5. Any shared-file change you need.
6. Known gaps.
7. Type-check and build results.

## A · Zoom grid

**Focal moment: pull back to the grid.** Scrolling into Work, one film fills the screen, then pulls back as the grid of all eight films assembles around it. Clients end on a proper grid where the whole body of work is visible at once.

- **Work**
  - A tall section with a sticky stage. At the start, `chilli-prawns` (the sharpest film, 1080 wide) fills the screen **height**, centred, framed in the dark ground. It is never wider than 1080 px.
  - Scrubbing down, it scales into its slot while the other seven fly in from beyond the edges, staggered by their distance from the centre. Then the heading and intro rise out of masks (SplitText lines), and the captions fade in.
  - The final grid is large and asymmetric, not small equal blocks:
    - desktop: a 12-column bento with the 9:16 films as tall cells and the 4:5 films as large or medium cells
    - phones: 2 columns, with the first film full width
  - Unpin, and leave the grid as a normal, scrollable grid.
- **Package**
  - The 6 photos start stacked like prints in a pile, each slightly rotated, then deal out into a clean 3 × 2 grid (2 × 3 on phones) as you scroll.
  - The terms sit alongside and reveal line by line through masks.
  - The add-on line and the pricing button follow.
- **How a month works:** plates on the pass. Four full-width cards, one per step: "01 We visit" and so on, in huge type. Each new card slides up and covers the last, which scales down slightly and dims (sticky stacking). The note follows.
- **Only restaurants…:** the dining-room film starts as a small, centred card and opens to full-bleed (scrubbed `clip-path` inset) under the scrim. The heading reveals word by word.
- **Contact:** "Start with one shoot." scrambles in (ScrambleTextPlugin or a hand-rolled scramble, run once). Big type on the left, the bao film on the right. On desktop, the buttons get a subtle magnetic pull.
- **Phones:** the same story, shorter. The zoom starts with one film full width, and a 2-column grid builds. Stacking cards keep working. Pins stay short.

## B · Cinema reel

**Focal moment: the reel.** Work pins, and vertical scroll drives a sideways reel of large films. It feels like scrubbing through a showreel.

- **Work**
  - The section pins. A track of the 8 films as tall frames, about 72–78 svh high, with width from each film's shape (within the sharpness table) and generous gaps.
  - Scrubbing moves the track left. Scroll velocity adds a slight skew (clamped to ±5°) and a slight scale dip that eases back.
  - A counter `01 / 08` and the active film's caption sit in a fixed caption bar, and the caption re-reveals by characters (SplitText) when the active film changes.
  - A thin progress rail runs along the bottom.
  - The heading "Work" and the intro open the scene.
- **Package**
  - The terms are large lines that wipe in.
  - The 6 photos open like camera shutters: a `clip-path` opening from a horizontal centre line, staggered, in a contact-sheet grid.
  - The add-on line and the pricing button follow.
- **How a month works**
  - A pinned scene: four huge words take the full width one after another ("We visit" → "We film" → "We deliver" → "We post"). Each wipes in with a `clip-path` while the previous one wipes out.
  - A 4-tick rail shows progress, and the note lands after the last word.
- **Only restaurants…:** a full-bleed dining-room film behind letterbox bars. Black bars at the top and bottom (about 18% each) open to nothing as the section enters, as if the film went full screen. The heading reveals word by word, and the film drifts slower than the page (parallax).
- **Contact:** the heading reveals by lines; the bao film enters through a curtain wipe; then the buttons.
- **Phones:** no scroll hijack.
  - The reel becomes a native horizontal swipe strip with `scroll-snap` (cards about 80 vw, never wider than native). Mark it `data-lenis-prevent-horizontal`. The counter and caption update from the snapped card.
  - The month scene becomes a short pin (at most about 150 svh) or a static, large-type list.

## C · Editorial gallery

**Focal moment: the curtain grid.** Each film in a large magazine grid is revealed by a curtain wipe as it enters, with the footage drifting slower than its frame.

- **Work**
  - The heading "Work" is huge and reveals by lines through a mask. The intro follows.
  - The gallery is an asymmetric 12-column magazine grid on desktop, with mixed spans and some cells offset vertically for rhythm. Example:
    - `chilli-prawns` large (about 7 columns)
    - `grill` tall (about 5 columns, offset)
    - `dim-sum` large
    - `cocktails` and `cherry-lift` tall
    - `gold-dumplings`, `torch` and `frosting` medium
  - **Respect the sharpness table at 1440 px.**
  - Each film reveals with a curtain (`clip-path: inset(100% 0 0 0)` → `inset(0)`). Its picture and video settle from 1.15 to 1 scale, and drift slower than the frame (parallax inside an `overflow: hidden` frame, on the poster and video together).
  - Captions are set editorially under each film.
  - Desktop hover dims the other films to about 35% and lifts the hovered caption.
  - Phones: one column, full width (within native widths), keeping the curtain reveals.
- **Package:** a two-column spread. The heading and terms are sticky on the left, with each term's rule drawing across (`scaleX`). On the right, the 6 photos sit in a staggered two-column masonry, each column at a different parallax speed.
- **How a month works:** four steps as huge full-width rows. A rule draws across, then the word rises out of its mask, row by row. Calm and confident. The note last.
- **Only restaurants…:** the dining-room film in a large inset frame (not full bleed), with the heading overlapping the frame's edge. Where the text sits over film, use the scrim for contrast. The frame scales from 0.9 to 1 as it enters.
- **Contact:** a big type spread with line reveals; the bao film enters with the same curtain as the gallery; then the buttons.
- **Phones:** the same editorial rhythm in one column, with lighter parallax.
