# Footage ledger

Every original clip, every placement on the page, and what is still free to use. **Read this before you touch any film, poster or photo.** The rules are in [AGENTS.md](../AGENTS.md#footage-and-images). In short:

- **No repetitions.** Each moment of footage and each **dish** appears once on the page. A different moment of a dish already on the page still counts as a repeat.
- **Stills come only from moments that are not used as video.**
- **Never upscale.** The output size must not exceed the crop, or the source frame if there is no crop.
- **No business names here or anywhere beside footage.** Describe the food. The originals are referred to by number.
- `scripts/cut.mjs` is the source of truth. If this ledger and the script disagree, the script wins: fix the ledger.

Last checked against `scripts/cut.mjs` and `src/data/site.ts` on 2026-12-22 (branch `codex/portfolio-playback`).

## Originals

They live in `_clips/` on the owner's machine only. They are never committed or uploaded (`.gitignore` and `.vercelignore` both exclude `_clips/`). All ten are cleared to publish, and Hungry Frames filmed all of them.

| # | Key in `cut.mjs` | Shape | Length | What is on it (as used so far) | Watch out for |
|---|---|---|---|---|---|
| 01 | `restaurant` | 1920×1080 (16:9) | 71.1 s | Kitchen and plating, dim sum, dining room, prep line | |
| 02 | `plates` | 1080×1350 (4:5) | 35.1 s | Chilli prawns, bao | |
| 03 | `dumplings` | 720×900 (4:5) | 25.6 s | Black dumplings dusted with gold | |
| 04 | `valentine` | 1080×1920 (9:16) | 32.9 s | Pink dumplings, raised glasses | The lamb shank (10.85–15.2) was the phone hero until D-53 |
| 05 | `chef` | 720×1280 (9:16) | 22.4 s | Torch on vine tomatoes, scallops | CircleMotion Studio mark at the foot of the frame. Crops `[720,900,0,140]` stop above it. |
| 06 | `steakhouse` | 720×1280 (9:16) | 40.7 s | Cocktails, grill | |
| 07 | `bakery` | 1280×720 (16:9) | 80.8 s | Cinnamon rolls, espresso, latte | |
| 08 | `cakes` | 1080×1920 (9:16) | 19.5 s | Blueberry cheesecake | |
| — | `cherry` (`Cake.mp4`) | 9:16 | 16.4 s | Cherry cake, spoon lift | A faint reflection on the glaze is accepted as it is (PRODUCT.md). |
| — | `hearts` (`Cake 1.mp4`) | 9:16 | 14.6 s | Heart cake | Overlay text and a business mark. The crop sits between them. |

CircleMotion Studio is a separate name, not part of Hungry Frames, and the owner allows its clips. Prefer moments without its mark. Never blur, clone or paint a mark out: frame the crop so it falls outside.

## Placements on the page

Times are seconds in the original. Crop is `[w, h, x, y]` in source pixels. Output sizes are never larger than the crop or source.

**Display rule:** a film or photo is never rendered wider, in CSS pixels, than its output width, at any breakpoint or at any point in an animation. Its output width is its sharpness limit.

### Films (`public/clips/<name>.mp4`, poster `<name>.jpg`, WebP posters in `public/clips/posters/`)

| Where | File | From | Parts (s) | Crop | Output | Dishes and moments |
|---|---|---|---|---|---|---|
| Hero, landscape screens | `hero-wide` | 01 | 37.97–39.5, 39.58–40.85, 52.1–53.55, 36.0–37.9 | — | 1920×1080, crf 27 | Wok in flames, vegetables tipped onto a plate, warm sauce poured over a chocolate dome, sauce piped onto a black plate |
| Hero, portrait screens | `hero-tall` | stock | 0.1–1.75 (12171), 2.5–4.15 (3084), 0.25–1.9 (100348), 6.3–7.95 (4860) | 12171 whole; 1215×2160 at 1200,0; 1000,0; 620,0 | 1080×1920, crf 28, 24 fps | Parmesan falling on spaghetti and meatballs, a fork breaking an egg yolk beside pink onions, cheese falling on a salad, honey on pancakes with berries |
| Work 1 | `chilli-prawns` | 02 | 0.95–2.7, 3.8–5.48, 5.82–7.65, 7.76–10.1 | — | 1080×1350, crf 27 | Prawns plated on lettuce, finished with coriander and served in a teal bowl |
| Work 2 | `grill` | 06 | 18.64–19.2, 19.28–20.04, 22.2–23.04, 23.12–24.12, 24.2–25.24, 25.5–26.35, 26.55–27.78 | — | 720×1280 | Grill, lamb garnish, saucing and cutting at the table, then the first bite |
| Work 3 | `gold-dumplings` | 03 | 0.68–3.0, 8.0–10.8, 12.0–16.2 | — | 720×900 | Gold dust on one dumpling, then two angles of the finished spoons |
| Work 4 | `cocktails` | 06 | 1.0–2.08, 10.12–13.88, 2.16–2.8 | — | 720×1280 | Smoke reveal, martini pour, toast and tasting, then the finished drinks |
| Work 5 | `dim-sum` | 01 | 47.94–48.86, 40.93–42.35, 42.42–44.1 | 864×1080 at 528,0 | 864×1080 | Kitchen prep, then a bamboo steamer set down and opened on dim sum |
| Work 6 | `cherry-lift` | cherry | 10.03–13.26, 13.64–14.19, 14.38–15.14 at 0.8× speed | — | 720×1280 | Spoon lift, overhead cut, then a closer look at the cherries |
| Work 7 | `torch` | 05 | 16.42–17.18, 20.38–21.6, 5.36–6.37, 6.43–7.78 at 0.85× speed | 720×900 at 0,140 | 720×900 | Steak over the grill, plated, then vine tomatoes finished with a torch |
| Work 8 | `frosting` | 07 | 6.35–7.65, 9.5–10.75, 11.8–14.24, 14.44–15.11, 15.22–15.49, 16.17–17.37, 19.5–20.64, 22.25–23.62 | 576×720 at 352,0 | 576×720 | Cinnamon spread, rolls shaped and baked, then frosted and finished with chocolate. Skips the green frame at 15.16 and the visible knife engraving at 18.0–19.0. |
| "Only restaurants…" section | `dining-room` | 01 | 18.6–20.74, 20.8–21.78, 21.84–22.83 | — | 1920×1080, crf 28 | Dining room under warm pendant lights |
| Contact | `bao` | 02 | 10.36–12.88 | — | 1080×1350 | Bao in a bamboo basket with steam |
| Month, We visit | `step-visit` | 01 | 27.8–30.4 | — | 1920×1080, crf 30, black and white | A set table by a round window, tracking past slatted screens. Our own footage. Another part of the restaurant in `dining-room` |
| Month, We film | `step-film` | stock | 0.1–3.7 | 2304×1296 at 1536,480 | 1920×1080, crf 30, black and white | A camera lens. The crop and the end point keep the camera's brand out |
| Month, We deliver | `step-deliver` | stock | 2.6–5.6 | 1920×1080 at 1920,1000 | 1920×1080, crf 30, black and white | Colour wheels and a timeline on an editing screen. The crop keeps the dish on that screen out, because it is not our film; a menu opens after 5.69 |
| Month, We post | `step-post` | stock | 1.0–5.0 | — | 1920×1080, crf 30, black and white | Hands typing on a phone |

**Cut inside the shot, never on its edge.** A part that starts or ends one frame out picks up the neighbouring shot, and a stray frame interrupts the edit. After any cut, step through **every** frame: the ends, each join, and the middle, where an original can carry a bad frame of its own (T-25).

**Keep 1080p films at H.264 level 4.0** (`-refs 4` in `cut.mjs`). The encoder's default gave 5.0, which many phone decoders do not claim to support.

### Stock

Free stock sits behind the month steps (D-49) and in the phone hero (D-53). It is never presented as our work, and never used in Work or the photos. The files live in `_clips/stock/`, so they are not in the repo.

| File | Source | Licence, checked 2026-12-19 |
|---|---|---|
| `mixkit-44076.mp4` | [Mixkit 44076](https://mixkit.co/free-stock-video/close-shot-on-a-dslr-camera-44076/) | Mixkit Stock Video Free License |
| `mixkit-50610.mp4` | [Mixkit 50610](https://mixkit.co/free-stock-video/computer-screen-view-of-the-work-on-a-video-editing-50610/) | Mixkit Stock Video Free License |
| `mixkit-4915.mp4` | [Mixkit 4915](https://mixkit.co/free-stock-video/hands-of-a-person-typing-on-a-cell-phone-4915/) | Mixkit Stock Video Free License |
| `mixkit-12171.mp4` | [Mixkit 12171](https://mixkit.co/free-stock-video/serving-parmesan-cheese-in-spaghetti-bolognese-close-up-engraving-12171/) | Mixkit Stock Video Free License |
| `mixkit-3084.mp4` | [Mixkit 3084](https://mixkit.co/free-stock-video/cutlery-breaking-an-egg-in-a-ramen-bowl-3084/) | Mixkit Stock Video Free License |
| `mixkit-100348.mp4` | [Mixkit 100348](https://mixkit.co/free-stock-video/parmesan-cheese-sprinkled-in-slow-motion-over-a-green-delicious-salad-100348/) | Mixkit Stock Video Free License |
| `mixkit-4860.mp4` | [Mixkit 4860](https://mixkit.co/free-stock-video/plate-with-a-tower-of-hot-cakes-for-breakfast-4860/) | Mixkit Stock Video Free License |

**Check the licence on each clip's own page.** Some Mixkit clips carry the *Restricted* License, which does not cover commercial use. The unused files in `_clips/stock/` are left from earlier versions of the page.

### Photos (`public/photos/<name>-480.webp` and `-<full>.webp`)

Sixteen stills beside the package terms, in page order. Every photo is 4:5 and is a single frame of our own footage. Full width is `min(960, crop width)`. Each is lightly sharpened; `beef` is also graded.

| File | From | At (s) | Crop | Full width | Subject |
|---|---|---|---|---|---|
| `smoke` | 01 | 55.251 | 864×1080 at 230,0 | 864 | Smoke rolling off a golden cocktail in a margarita glass |
| `dumplings` | 04 | 8.8 | 1080×1350 at 0,130 | 960 | Four pink dumplings in a bamboo steamer on red rose petals |
| `wings` | 05 | 13.1 | 720×900 at 0,140 | 720 | Glazed chicken wings with red chilli and a dark drizzle |
| `latte` | 07 | 52.61 | 576×720 at 400,0 | 576 | Milk being poured into a latte |
| `salmon` | 05 | 13.533 | 720×900 at 0,140 | 720 | Crisp salmon with vine tomatoes, broccoli and lime |
| `glasses` | 04 | 16.8 | 1080×1350 at 0,400 | 960 | Two tall glasses of a deep red drink raised together |
| `cocoa` | 01 | 49.3 | 864×1080 at 560,0 | 864 | Chocolate sauce piped over a cocoa-dusted dessert |
| `salt` | 05 | 0.2 | 720×900 at 0,140 | 720 | A gloved hand scattering salt over a hot pan |
| `hearts` | hearts | 4.6 | 576×720 at 72,420 | 576 | A purple beaded cake topped with hearts |
| `wine` | 06 | 0.92 | 720×900 at 0,370 | 720 | Red wine being poured into a glass |
| `scallops` | 05 | 12.117 | 720×900 at 0,140 | 720 | Tweezers placing a red flower on seared scallops with micro herbs |
| `burgers` | 05 | 11.25 | 720×900 at 0,140 | 720 | Two small burgers in lettuce, held with bamboo picks |
| `espresso` | 07 | 45.32 | 576×720 at 400,0 | 576 | Freshly ground coffee falling into an espresso basket |
| `beef` | 01 | 51.892 | 720×900 at 690,180 | 720 | Glazed beef with red and green peppers |
| `blueberry` | 08 | 9.91 | 1080×1350 at 0,570 | 960 | Glossy blue pearls covering a blueberry cheesecake |
| `flowers` | 06 | 21.02 | 720×900 at 0,300 | 720 | A plate of bright leaves and edible flowers being served |

`wine` starts below the crest on the bottle's neck. The `chef` crops stop above the CircleMotion mark.

### Sound

- **Only the eight Work films carry sound** (`audio: true` in `scripts/cut.mjs`): grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting and torch. Every other film is cut with `-an`.
- The sound comes from the same original. It runs **unbroken from the first part's start** for the film's length, so it does not jump at the picture's cuts. It is slowed to match any speed change and faded for 80 ms at the ends.
- It is levelled to −18 LUFS, so the films play at about the same loudness (mean −19 to −22 dB). AAC at 128 kb/s, stereo.
- **Music rights are settled (D-41).** If a film's sound names a business, re-cut that film without `audio: true`.
- Work captions stay in `src/data/site.ts` as screen-reader text and link names. The gallery shows posters, and each link opens one film in the viewer.

## Dishes already on the page

Do not add another moment of any of these: vegetables from the wok, chocolate dome, sauce piped on a black plate, spaghetti with meatballs, the egg bowl, the cheese salad, pancakes, steak, skewers, lamb chops, cocktails (smoke cloche, row, martini, golden with smoke), dim sum, cherry cake, chilli prawns, black gold dumplings, cinnamon rolls, torched vine tomatoes on steak, the dining room, bao, pink dumplings, raised red glasses, cocoa dessert, beef with peppers, salt in a pan, glazed wings, small burgers, scallops, salmon, flower salad, red wine pour, latte, espresso, blueberry cheesecake, the heart cake.

**Accepted near-repeats,** each a different dish or drink:
- three bamboo steamers: dim sum (01), bao (02) and the pink dumplings (04)
- vine tomatoes on the torched steak and on the salmon (05)
- smoke over two different cocktails (06 and 01)
- salt over steaks (06) and into a pan (05)
- the dining room (01): the film and the We visit step show different parts of it
- the cheese salad (phone hero) and the flower salad (06), two different dishes

**Left out on purpose:** three of the sixteen stills from `d1ad3b2` (the chocolate dome, the lamb shank and the bao) played as films here when the set was chosen. The lamb shank no longer does (D-53), so it is free again. `cocoa`, `glasses` and `dumplings` take their places.

## Free to use

Anything outside the ranges above, as long as its **dish** is not already on the page. Check the frames themselves: neighbouring seconds often show the same dish.

Rough free spans (unchecked for content):
- **01:** 0–18.6, 22.83–27.8, 30.4–36.0, 44.1–47.94, 48.86–49.0, 55.5–71.1
- **02:** 0–0.95, 2.7–3.8, 5.48–5.82, 12.88–35.1
- **03:** 3.0–8.0, 10.8–12.0, 16.2–25.6. Mostly more gold dumplings: a repeat.
- **04:** 0–8.5, 10.85–15.2 (the lamb shank, dark), 17.0–32.9. Text and a business name appear at 0–4 and from 24.5: keep them out.
- **05:** 0.5–5.36, 7.78–11.0, 14.0–16.42, 17.18–20.38, 21.6–22.4. Mind the mark at the foot of the frame.
- **06:** 2.8–10.12, 13.88–18.64, 27.78–40.7 (the wine still is at 0.92, the flower salad at 21.02)
- **07:** 0–6.35, 7.65–9.5, 10.75–11.8, 17.37–19.5 (the knife's engraving is legible at 18.0–19.0), 23.62–80.8 except the frames at 45.32 and 52.61. **Business signage, a branded cup and branded plate rims** appear at 0–4, 21–23, 27–29 and 30–43 in the original. The tight crop of 22.25–23.62 shows only the roll.
- **08:** everything except the frame at 9.91
- **cherry:** 0–10.03, 13.26–13.64, 14.19–14.38, 15.14–16.4. Same cake: a repeat.
- **hearts:** everything except the frame at 4.6. Mind the text and mark.

## Removed in the redesign (`2f43e65`)

These files are gone. Do not revive them without checking for overlap:
- Films `salt-grill` and `steak-sauce`: their moments are now inside `grill`.
- Film `lamb-shank`: the lamb shank then became `hero-tall`, until D-53.
- Photo `smoked-cocktail`: it repeated the smoke cloche in `cocktails`.
- Photos `wine-pour` and `celebration-cake`: dropped as off-brief or murky.

## How to add or change media

1. Claim a task marked `media` in [TASKS.md](TASKS.md). Only one media task runs at a time.
2. Pick the moment. Check it against this ledger, for both the moment and the dish.
3. Look at the frames before you commit to them. A contact sheet helps:
   ```bash
   ffmpeg -ss 20 -t 8 -i "_clips/<original>" -vf "fps=2,scale=-1:240,tile=4x4" -frames:v 1 sheet.jpg
   ```
4. Add or edit the recipe in `scripts/cut.mjs`. Keep `size` at or below the crop. Cut only that item: `node scripts/cut.mjs <name>`.
5. Rebuild the WebP posters with `npm run posters -- <name>`, or omit the name to rebuild all posters. When you remove a film, delete its `.mp4`, `.jpg` and `posters/<name>-*.webp` yourself, and only those.
6. Update `src/data/site.ts`: raise `mediaVersion` if a file changed under the same name, because browsers keep `/clips/` for a week. The alt text describes what is on screen, and the caption describes the food. No business names.
7. Update this ledger in the same commit, then verify with [VERIFY.md](VERIFY.md).

**ffmpeg on the owner's machine:** winget installed it, but it is not on PATH. In Git Bash:

```bash
export PATH="$(dirname "$(find "$LOCALAPPDATA/Microsoft/WinGet/Packages" -name ffmpeg.exe | head -1 | tr '\\' '/' | sed 's#^C:#/c#')"):$PATH"
```

**Origin marks:**
- Every film carries `comment=Cut from <original>` in its metadata.
- Every photo (all our own) carries its origin and time in EXIF `ImageDescription`.
- Every WebP poster names its film in EXIF.
