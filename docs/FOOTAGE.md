# Footage ledger

Every original clip, every placement on the page, and what is still free to use. **Read this before you touch any film, poster or photo.** The rules are in [AGENTS.md](../AGENTS.md#footage-and-images). In short:

- **No repetitions.** Each moment of footage and each **dish** appears once on the page. A different moment of a dish already on the page still counts as a repeat.
- **Stills come only from moments that are not used as video.**
- **Never upscale.** The output size must not exceed the crop, or the source frame if there is no crop.
- **No business names here or anywhere beside footage.** Describe the food. The originals are referred to by number.
- `scripts/cut.mjs` is the source of truth. If this ledger and the script disagree, the script wins: fix the ledger.

Last checked against `scripts/cut.mjs` and `src/data/site.ts` on 2026-12-18 (branch `feat/motion-variants`). There, chilli prawns, dim sum and bao were re-cut at their full crop size, so the larger grids stay sharp.

## Originals

They live in `_clips/` on the owner's machine only. They are never committed or uploaded (`.gitignore` and `.vercelignore` both exclude `_clips/`). All ten are cleared to publish, and Hungry Frames filmed all of them.

| # | Key in `cut.mjs` | Shape | Length | What is on it (as used so far) | Watch out for |
|---|---|---|---|---|---|
| 01 | `restaurant` | 1920×1080 (16:9) | 71.1 s | Kitchen and plating, dim sum, dining room, prep line | |
| 02 | `plates` | 1080×1350 (4:5) | 35.1 s | Chilli prawns, bao | |
| 03 | `dumplings` | 720×900 (4:5) | 25.6 s | Black dumplings dusted with gold | |
| 04 | `valentine` | 1080×1920 (9:16) | 32.9 s | Lamb shank | |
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
| Hero, portrait screens | `hero-tall` | 04 | 10.85–15.2 | — | 1080×1920, crf 27 | Lamb shank |
| Work 1 | `grill` | 06 | 18.64–19.2, 19.28–20.04, 22.2–23.04, 23.12–24.12, 25.48–26.4 | — | 720×1280 | Salt on steaks, flames over skewers, sauce over steak, lamb chops, a steak being cut |
| Work 2 | `cocktails` | 06 | 1.0–2.08, 2.16–2.8, 10.12–11.08 | — | 720×1280 | Smoke cloche lifted off a red cocktail, a row of cocktails, a martini pour |
| Work 3 | `dim-sum` | 01 | 40.9–42.35, 42.42–43.55 | 864×1080 at 528,0 | 864×1080 | Bamboo steamer set down and opened on dim sum |
| Work 4 | `cherry-lift` | cherry | 10.0–13.25 at 0.8× speed | — | 720×1280 | Gold spoon lifting a cherry from a cake |
| Work 5 | `chilli-prawns` | 02 | 5.8–7.64, 7.75–10.15 | — | 1080×1350 | Coriander on chilli prawns, served in a teal bowl |
| Work 6 | `gold-dumplings` | 03 | 0.3–2.4, 12.4–16.5 | — | 720×900 | Gold dust on a black dumpling in a spoon, then a row of them |
| Work 7 | `frosting` | 07 | 14.3–15.5, 16.0–17.25, 19.5–20.64 | 576×720 at 352,0 | 576×720 | Glazed rolls in the oven, the tray pulled out, frosting smoothed on. **Skips 18.0–19.0:** a maker's name engraved on the palette knife can be read there. |
| Work 8 | `torch` | 05 | 5.3–6.38, 6.5–7.6 | 720×900 at 0,140 | 720×900 | Torch blistering vine tomatoes on a plated steak |
| "Only restaurants…" section | `dining-room` | 01 | 18.6–20.74, 20.8–21.78, 21.84–22.83 | — | 1920×1080, crf 28 | Dining room under warm pendant lights |
| Contact | `bao` | 02 | 10.28–12.88 | — | 1080×1350 | Bao in a bamboo basket with steam |

### Photos (`public/photos/<name>-360.webp` and `-<full>.webp`)

Every photo is 4:5 and is a single frame. Full width is `min(720, crop width)`.

| Order | File | From | At (s) | Crop | Full width | Subject |
|---|---|---|---|---|---|---|
| 1 | `scallops` | 05 | 12.0 | 720×900 at 0,140 | 720 | Tweezers placing a red flower on seared scallops |
| 2 | `latte-pour` | 07 | 52.4 | 576×720 at 360,0 | 576 | Milk poured into a latte |
| 3 | `cheesecake` | 08 | 9.8 | 1080×1350 at 0,570 | 720 | Blueberry cheesecake with glossy blue pearls |
| 4 | `prep-line` | 01 | 48.6 | 864×1080 at 528,0 | 720 | Kitchen prep line of steel trays |
| 5 | `heart-cake` | hearts | 4.55 | 576×720 at 72,420 | 576 | Purple beaded cake topped with two hearts |
| 6 | `espresso` | 07 | 45.9 | 576×720 at 400,0 | 576 | Ground coffee in an espresso basket |

### Sound

- **Only the eight Work films carry sound** (`audio: true` in `scripts/cut.mjs`): grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting and torch. Every other film is cut with `-an`.
- The sound comes from the same original. It runs **unbroken from the first part's start** for the film's length, so it does not jump at the picture's cuts. It is slowed to match any speed change (cherry-lift, 0.8×) and faded for 80 ms at the loop ends.
- It is levelled to −18 LUFS, so the films play at about the same loudness (mean −19 to −22 dB). AAC at 128 kb/s, stereo.
- **Not yet listened to by a person (T-12).** If a film's sound is library music licensed only for a social app, or names a business, re-cut that film without `audio: true`.
- Work captions are no longer shown on the page. They remain in `src/data/site.ts` as screen-reader text and as the sound button's name, and still describe the food only.

## Dishes already on the page

Do not add another moment of any of these: vegetables from the wok, chocolate dome, sauce piped on a black plate, lamb shank, steak, skewers, lamb chops, cocktails (smoked, row, martini), dim sum, cherry cake, chilli prawns, black gold dumplings, cinnamon rolls, torched vine tomatoes on steak, the dining room, bao, scallops, latte, blueberry cheesecake, the prep line, the heart cake, espresso.

**Accepted near-repeat:** two bamboo steamers, the dim sum tile (01) and the bao contact film (02). They are different dishes from different originals, and the reviewer accepted this at ship.

## Free to use

Anything outside the ranges above, as long as its **dish** is not already on the page. Check the frames themselves: neighbouring seconds often show the same dish.

Rough free spans (unchecked for content):
- **01:** 0–18.6, 22.83–36.0, 43.55–48.6 (a still was taken at 48.6), 53.55–71.1
- **02:** 0–5.8, 12.88–35.1
- **03:** 2.4–12.4, 16.5–25.6. Mostly more gold dumplings: a repeat.
- **04:** 0–10.85, 15.2–32.9
- **05:** 0–5.3, 7.6–12.0, 12.0–22.4. Mind the mark at the foot of the frame.
- **06:** 2.8–10.12, 11.08–18.64, 26.4–40.7
- **07:** 0–14.3, 15.5–16.0, 17.25–19.5 (the knife's engraving is legible at 18.0–19.0), 20.64–45.9, 45.9–52.4, 52.4–80.8. **Business signage, a branded cup and branded plate rims** appear at 0–4, 21–23, 27–29 and 30–43: keep them out.
- **08:** everything except the frame at 9.8
- **cherry:** 0–10.0, 13.25–16.4. Same cake: a repeat.
- **hearts:** everything except the frame at 4.55. Mind the text and mark.

## Removed in the redesign (`2f43e65`)

These files are gone. Do not revive them without checking for overlap:
- Films `salt-grill` and `steak-sauce`: their moments are now inside `grill`.
- Film `lamb-shank`: the lamb shank is now `hero-tall`.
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
5. Rebuild the WebP posters: `npm run posters`. It rebuilds every poster from `public/clips/*.jpg`, and it never deletes. When you remove a film, delete its `.mp4`, `.jpg` and `posters/<name>-*.webp` yourself, and only those.
6. Update `src/data/site.ts`: the alt text describes what is on screen, and the caption describes the food. No business names.
7. Update this ledger in the same commit, then verify with [VERIFY.md](VERIFY.md).

**ffmpeg on the owner's machine:** winget installed it, but it is not on PATH. In Git Bash:

```bash
export PATH="$(dirname "$(find "$LOCALAPPDATA/Microsoft/WinGet/Packages" -name ffmpeg.exe | head -1 | tr '\\' '/' | sed 's#^C:#/c#')"):$PATH"
```

**Origin marks:**
- Every film carries `comment=Cut from <original>` in its metadata.
- Every photo carries its origin and time in EXIF `ImageDescription`.
- Every WebP poster names its film in EXIF.
