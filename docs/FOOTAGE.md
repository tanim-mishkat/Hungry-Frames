# Footage ledger

Every original clip, every placement on the page, and what is still free to use. **Read this before you touch any film, poster or photo.** The rules are in [AGENTS.md](../AGENTS.md#footage-and-images). In short:

- **No repetitions.** Each moment of footage and each **dish** appears once on the page. A different moment of a dish already on the page still counts as a repeat.
- **Stills come only from moments that are not used as video.**
- **Never upscale.** The output size must not exceed the crop, or the source frame if there is no crop.
- **No business names here or anywhere beside footage.** Describe the food. The originals are referred to by number.
- `scripts/cut.mjs` is the source of truth. If this ledger and the script disagree, the script wins: fix the ledger.

Last checked against `scripts/cut.mjs` and `src/data/site.ts` on 2026-12-18 (branch `feat/editorial-redesign`).

## Originals

They live in `_clips/` on the owner's machine only. They are never committed or uploaded (`.gitignore` and `.vercelignore` both exclude `_clips/`). All ten are cleared to publish, and Hungry Frames filmed all of them.

| # | Key in `cut.mjs` | Shape | Length | What is on it (as used so far) | Watch out for |
|---|---|---|---|---|---|
| 01 | `restaurant` | 1920×1080 (16:9) | 71.1 s | Kitchen and plating, dim sum, dining room, laid table, smoked cocktail, prep line | **The end card shows a street address outside London.** Never caption a film with a place. |
| 02 | `plates` | 1080×1350 (4:5) | 35.1 s | Chilli prawns, bao | |
| 03 | `dumplings` | 720×900 (4:5) | 25.6 s | Black dumplings dusted with gold | |
| 04 | `valentine` | 1080×1920 (9:16) | 32.9 s | Pink dumplings, two glasses raised, lamb shank | |
| 05 | `chef` | 720×1280 (9:16) | 22.4 s | Torch on vine tomatoes, scallops, salt into a pan | A venue logo is visible near 9.1 s. CircleMotion Studio mark at the foot of the frame. Crops `[720,900,0,140]` stop above it. |
| 06 | `steakhouse` | 720×1280 (9:16) | 40.7 s | Cocktails, grill, the bar, plated flowers, table lamp | **Venue branding:** a lit logo at 14.5–15.7 s, a menu cover at 15.8–16.4 s, a letter seared into the slider buns at 16.5–18.6 s, and a window sign at 32.8–34.5 s. |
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
| Hero, landscape screens | `hero-wide` | 01 | 37.97–39.5, 39.58–40.85, 36.0–37.9, 54.7–55.8, 52.1–53.55 | — | 1920×1080, crf 27 | Wok in flames, vegetables tipped onto a plate, sauce piped onto a black plate, an amber cocktail under smoke, warm sauce poured over a chocolate dome |
| Hero, portrait screens | `hero-tall` | 04 | 7.5–10.4, 15.9–19.0, 10.85–13.6 | — | 1080×1920, crf 27 | Pink dumplings on rose petals, two dark red glasses raised, lamb shank |
| HF 002 | `grill` | 06 | 18.64–19.2, 19.28–20.04, 22.2–23.04, 23.12–24.12, 25.48–26.4 | — | 720×1280 | Salt on steaks, flames over skewers, sauce over steak, lamb chops, a steak being cut |
| HF 003 | `cocktails` | 06 | 1.0–2.08, 2.16–2.8, 10.12–11.08 | — | 720×1280 | Smoke cloche lifted off a red cocktail, a row of cocktails, a martini pour |
| HF 004 | `dim-sum` | 01 | 40.9–42.35, 42.42–43.55 | — | 1920×1080, crf 27 | Bamboo steamer set down and opened on dim sum |
| HF 006 | `cherry-lift` | cherry | 10.0–13.25 at 0.8× speed | — | 720×1280 | Gold spoon lifting a cherry from a cake |
| HF 001 | `chilli-prawns` | 02 | 5.8–7.64, 7.75–10.15 | — | 1080×1350 | Coriander on chilli prawns, served in a teal bowl |
| HF 005 | `gold-dumplings` | 03 | 0.3–2.4, 12.4–16.5 | — | 720×900 | Gold dust on a black dumpling in a spoon, then a row of them |
| HF 008, **viewer only** | `frosting` | 07 | 14.44–15.5, 16.0–17.25, 19.5–20.64 | 576×720 at 352,0 | 576×720 | Glazed rolls in the oven, the tray pulled out, frosting smoothed on. **Skips 18.0–19.0:** a maker's name engraved on the palette knife can be read there. |
| HF 007 | `torch` | 05 | 5.3–6.38, 6.5–7.6 | 720×900 at 0,140 | 720×900 | Torch blistering vine tomatoes on a plated steak |
| Studio section | `dining-room` | 01 | 18.6–20.74, 20.8–21.78, 21.84–22.83 | — | 1920×1080, crf 28 | Dining room under warm pendant lights |
| Contact | `bao` | 02 | 10.36–12.88 | — | 1080×1350 | Bao in a bamboo basket with steam |

### Photos (`public/photos/<name>-360.webp` and `-<full>.webp`)

Every photo is a single frame. All are 4:5 except `laid-table` (16:9). Full width is `min(720, crop width)` unless noted.

| Where | File | From | At (s) | Crop | Full width | Subject |
|---|---|---|---|---|---|---|
| Fig. 1, Patisserie | `cheesecake` | 08 | 9.8 | 1080×1350 at 0,570 | 720 | Blueberry cheesecake with glossy blue pearls |
| Fig. 2, Patisserie | `heart-cake` | hearts | 4.55 | 576×720 at 72,420 | 576 | Purple beaded cake topped with two hearts |
| Fig. 3, Coffee | `espresso` | 07 | 45.9 | 576×720 at 400,0 | 576 | Ground coffee in an espresso basket |
| Fig. 4, Coffee | `latte-pour` | 07 | 52.4 | 576×720 at 360,0 | 576 | Milk poured into a latte |
| Fig. 5, Dining | `scallops` | 05 | 12.0 | 720×900 at 0,140 | 720 | Tweezers placing a red flower on seared scallops |
| Fig. 6, Dining | `prep-line` | 01 | 48.6 | 864×1080 at 528,0 | 720 | Kitchen prep line of steel trays |
| Fig. 7 | `laid-table` | 01 | 25.0 | — | 1920 (also 720, 1280) | Round table laid with white linen and red napkins |
| Step 01 | `bar` | 06 | 8.2 | 720×900 at 0,190 | 720 | Glowing amber bar with two stools |
| Step 02 | `salt` | 05 | 0.2 | 720×900 at 0,140 | 720 | Salt falling from a gloved hand into a pan |
| Step 03 | `flower-plate` | 06 | 21.2 | 720×900 at 0,300 | 720 | Plate dressed with edible flowers |
| Step 04 | `lamp` | 06 | 32.4 | 720×900 at 0,300 | 720 | Small brass lamp on a laid table |

### Sound

- **Only the eight Work films carry sound** (`audio: true` in `scripts/cut.mjs`): grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting and torch. Every other film is cut with `-an`.
- The sound comes from the same original. It runs **unbroken from the first part's start** for the film's length, so it does not jump at the picture's cuts. It is slowed to match any speed change (cherry-lift, 0.8×) and faded for 80 ms at the loop ends.
- It is levelled to −18 LUFS, so the films play at about the same loudness (mean −19 to −22 dB). AAC at 128 kb/s, stereo.
- **Not yet listened to by a person (T-12).** If a film's sound is library music licensed only for a social app, or names a business, re-cut that film without `audio: true`.
- Work captions are visible again (D-30). They live in `src/data/site.ts` and describe the food only.

## Dishes already on the page

Do not add another moment of any of these: vegetables from the wok, chocolate dome, sauce piped on a black plate, the smoked amber cocktail, pink dumplings on petals, the two raised glasses, lamb shank, steak, skewers, lamb chops, cocktails (smoked red, row, martini), dim sum, cherry cake, chilli prawns, black gold dumplings, cinnamon rolls, torched vine tomatoes on steak, the dining room, the laid table, the bar, bao, scallops, the salted pan dish, the flower plate, the table lamp, latte, blueberry cheesecake, the prep line, the heart cake, espresso.

**Accepted near-repeats.** All are different dishes or drinks, from different originals. The owner may overrule any of them.
- Three bamboo steamers: dim sum (01), bao (02) and, on portrait screens only, the pink dumplings (04).
- Two smoked cocktails: an amber one in the landscape hero (01) and a red one in `cocktails` (06).
- Falling salt: over raw steaks in `grill` (06) and over a pan in `salt` (05).

## Free to use

Anything outside the ranges above, as long as its **dish** is not already on the page. Check the frames themselves: neighbouring seconds often show the same dish.

Rough free spans (unchecked for content):
- **01:** 0–18.6, 22.83–25.0, 25.0–36.0, 43.55–48.6 (stills were taken at 25.0 and 48.6), 53.55–54.7, 55.8–71.1. Keep the end card out.
- **02:** 0–5.8, 12.88–35.1
- **03:** 2.4–12.4, 16.5–25.6. Mostly more gold dumplings: a repeat.
- **04:** 0–7.5, 13.6–15.9, 19.0–32.9
- **05:** 0.2–5.3, 7.6–12.0, 12.0–22.4. A venue logo is visible near 9.1. Mind the mark at the foot of the frame.
- **06:** 2.8–10.12, 11.08–18.64, 26.4–40.7 (stills were taken at 8.2 and 32.4). Mind the branding listed under Originals.
- **07:** 0–14.44, 15.5–16.0, 17.25–19.5 (the knife's engraving is legible at 18.0–19.0), 20.64–45.9, 45.9–52.4, 52.4–80.8. **Business signage, a branded cup and branded plate rims** appear at 0–4, 21–23, 27–29 and 30–43: keep them out.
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
4. Add or edit the recipe in `scripts/cut.mjs`. Keep `size` at or below the crop. Cut only that item: `node scripts/cut.mjs <name>`. **Look at the first and last frames of the result:** a part that starts a frame too early shows a flash of the shot before it on every loop.
   For a film, also raise `clipsVersion` in `src/data/site.ts`, or returning visitors keep the old file for a week.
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
