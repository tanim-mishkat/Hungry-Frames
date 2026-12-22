# Footage ledger

Every original clip, every placement on the page, and what is still free to use. **Read this before you touch any film, poster or photo.** The rules are in [AGENTS.md](../AGENTS.md#footage-and-images). In short:

- **Previews and full films.** Keep the short browsing previews varied. Each has a matching full film opened on request, as approved in D-58.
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

## Full films and previews

The Work gallery presents portfolio edits of all ten Drive originals, from about 14 to 31 seconds as requested in D-61. It uses H.264/AAC MP4 files in `public/clips/full/` and lightweight, silent 6–8 second loops in `public/clips/previews/`. The originals remain in the ignored `_clips/` directory. The exact cuts, crops and preview windows live in `scripts/portfolio.mjs`.

| Film | Source | Running time | Closing shot |
| --- | --- | ---: | --- |
| Dining room to kitchen | 01 | 30.96 s | Plated dim sum |
| From grill to table | 06 | 21.88 s | Dining room and set tables |
| A Valentine’s dinner | 04 | 17.79 s | Camera withdraws from the table |
| Chilli prawns and bao | 02 | 18.88 s | Finished prawns from overhead |
| Gold dumplings | 03 | 16.17 s | The row of finished spoons |
| At the pass | 05 | 15.67 s | Final garnish over the plate |
| Cinnamon rolls and coffee | 07 | 25.42 s | Cinnamon rolls served at the table |
| Cherry cake | Cherry | 13.71 s | Cut edge and cherries |
| Seasonal cakes | 08 | 14.50 s | Blueberry cheesecake detail |
| Heart cakes | Hearts | 14.25 s | The pink heart cake |

Reframes and moving inserts from the same source avoid visible branding and title graphics. A separate set of edit ranges removes repeated or slow sections. The original soundtrack excerpt plays continuously and each closing shot fades with the audio. The browser plays muted previews as they enter view and starts the portfolio edit after a selection. Data Saver and reduced motion show stills by default.

The audience and contact films dissolve back into their opening shots at the loop point. Their exports use smaller frames for the size at which the page displays them.

## Placements on the page

Times are seconds in the original. Crop is `[w, h, x, y]` in source pixels. Output sizes are never larger than the crop or source.

**Display rule:** a film or photo is never rendered wider, in CSS pixels, than its output width, at any breakpoint or at any point in an animation. Its output width is its sharpness limit.

### Films (`public/clips/<name>.mp4`, poster `<name>.jpg`, WebP posters in `public/clips/posters/`)

The hero displays at 21:9 from 850px, with the frame centred at 53% vertically. Short phone landscape also uses 21:9. Upright phones use a square display crop at 62% horizontal position, with the audience and headline above a contrast gradient. Its maximum display width is 1320px, within the 1440px export. The four source shots were checked in this presentation.

| Where | File | From | Parts (s) | Crop | Output | Dishes and moments |
|---|---|---|---|---|---|---|
| Hero | `hero-wide` | 01 | 52.1–53.55, 37.97–39.5, 36.0–37.9, 39.58–40.85 | — | 1440×810, crf 28, 24 fps | Chocolate dessert finished, wok in flames, sauce piped onto a plate, vegetables plated |
| Hero, phones | `hero-mobile` | 01 | Same ranges as `hero-wide` | — | 768×432, crf 29, 24 fps | Mobile encoding of the same cut, using the same responsive poster |
| Work 1 | `chilli-prawns` | 02 | 0.72–5.64, 5.82–7.65, 7.76–10.10, 13.26–16.92 at 0.94× | Last shot 720×900 at 180,440 | 720×900 | Lettuce and prawn plating, coriander, finished bowl from the side, then overhead. The overhead crop excludes the bao basket. |
| Work 2 | `grill` | 06 | 32.30–32.99, 18.64–20.04, 22.20–25.16, 25.50–27.96, 28.18–30.66 | — | 720×1280 | Table lamp, grill, lamb garnish, tableside saucing and cutting, dinner service. |
| Work 3 | `gold-dumplings` | 03 | 0.62–6.72, 7.75–11.50, 11.95–16.46 | — | 720×900 | Gold dust, black dumplings revealed in a steamer, then two angles of the finished spoons. |
| Work 4 | `cocktails` | 06 | 4.75–6.01, 6.21–7.38, 1.0–2.08, 10.12–13.90, 2.16–2.8, 33.36–34.06 at 0.91× | — | 720×1280 | Room details, smoke reveal, martini pour and toast, finished drinks, evening room. |
| Work 5 | `dim-sum` | 01 | 17.18–17.69, 23.89–25.57, 26.91–27.58, 48.04–49.00, 40.93–44.08 at 0.85× | 864×1080 at 528,0 | 864×1080 | Table details, kitchen prep, then a bamboo steamer opened on dim sum. |
| Work 6 | `cherry-lift` | cherry | 9.46–9.93, 10.03–13.54, 13.56–14.33, 14.36–15.18 at 0.68× | First shot 504×896 at 108,384 and the cutaway 432×768 at 160,40 | 432×768 | Cake at the table, spoon lift, overhead cut and a close view of the cherries. |
| Work 7 | `torch` | 05 | 1.69–2.91, 15.77–16.16, 16.32–16.66, 20.67–21.64, 21.76–22.19, 5.36–6.37, 6.43–7.78 at 0.73× | 720×900 at 0,140 | 720×900 | Pan flare, steak over the grill, plating, garnish and torch finish. |
| Work 8 | `frosting` | 07 | 5.94–6.32, 6.35–7.65, 7.98–9.18, 9.50–11.72, 11.80–14.24, 14.44–15.11, 15.22–15.49, 15.66–16.10, 16.17–17.37, 19.50–20.86, 22.25–23.65 at 0.94× | 576×720 at 352,0 | 576×720 | Dough rolled, cinnamon spread, rolls shaped and baked, then frosting and chocolate. Skips the green frame at 15.16 and the visible knife engraving at 18.0–19.0. |
| Audience section | `dining-room` | 01 | 18.6–20.74, 20.8–21.78, 21.84–22.83 | — | 1280×720, crf 29, 24 fps | Dining room under warm pendant lights |
| Contact | `bao` | 02 | 10.36–12.88 | — | 720×900, crf 27, 24 fps | Bao in a bamboo basket with steam |
| Month, We visit | `step-visit` | 01 | 27.8–30.4 | — | 1920×1080, crf 30, black and white | A set table by a round window, tracking past slatted screens. Our own footage. Another part of the restaurant in `dining-room` |
| Month, We film | `step-film` | stock | 0.1–3.7 | 2304×1296 at 1536,480 | 1920×1080, crf 30, black and white | A camera lens. The crop and the end point keep the camera's brand out |
| Month, We deliver | `step-deliver` | stock | 2.6–5.6 | 1920×1080 at 1920,1000 | 1920×1080, crf 30, black and white | Colour wheels and a timeline on an editing screen. The crop keeps the dish on that screen out, because it is not our film; a menu opens after 5.69 |
| Month, We post | `step-post` | stock | 1.0–5.0 | — | 1920×1080, crf 30, black and white | Hands typing on a phone |

Responsive posters use 320, 480, 720, 1080, 1440 and 1920px candidates where the source supports them, plus each source’s native width. Only the 17 currently displayed posters were regenerated in T-51. No upscaling or source-moment changes were made. Lazy posters and photos use automatic rendered-size selection with explicit fallback hints.

**Cut inside the shot, never on its edge.** A part that starts or ends one frame out picks up the neighbouring shot, and a stray frame interrupts the edit. After any cut, step through **every** frame: the ends, each join, and the middle, where an original can carry a bad frame of its own (T-25).

**Keep 1080p films at H.264 level 4.0** (`-refs 4` in `cut.mjs`). The encoder's default gave 5.0, which many phone decoders do not claim to support.

### Stock

Free stock sits behind the process steps (D-49). The stock portrait hero export from D-53 is retained as an earlier version. The files live in `_clips/stock/`.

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

### Photos (`public/photos/<name>-240.webp`, `-480.webp` and `-<full>.webp`)

The six active service stills are smoke, dumplings, cocoa, wine, scallops and flowers. Each has a 240px thumbnail in addition to the existing 480px and full-width output. The table also retains earlier stills that are no longer displayed. The heart cake and blueberry cheesecake moved into Work as films. Every photo is 4:5 and is a single frame of our own footage. Full width is `min(960, crop width)`. Each is lightly sharpened; `beef` is also graded.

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
| `wine` | 06 | 0.92 | 720×900 at 0,370 | 720 | Red wine being poured into a glass |
| `scallops` | 05 | 12.117 | 720×900 at 0,140 | 720 | Tweezers placing a red flower on seared scallops with micro herbs |
| `burgers` | 05 | 11.25 | 720×900 at 0,140 | 720 | Two small burgers in lettuce, held with bamboo picks |
| `espresso` | 07 | 45.32 | 576×720 at 400,0 | 576 | Freshly ground coffee falling into an espresso basket |
| `beef` | 01 | 51.892 | 720×900 at 690,180 | 720 | Glazed beef with red and green peppers |
| `flowers` | 06 | 21.02 | 720×900 at 0,300 | 720 | A plate of bright leaves and edible flowers being served |

`wine` starts below the crest on the bottle's neck. The `chef` crops stop above the CircleMotion mark.

### Sound

- **The eight earlier portfolio cuts carry sound** (`audio: true` in `scripts/cut.mjs`): grill, cocktails, dim-sum, cherry-lift, chilli-prawns, gold-dumplings, frosting and torch. Every other film is cut with `-an`.
- The sound comes from the same original. It runs **unbroken from the first part's start** (from 18.64 s for the reordered grill edit) for the film's length, so it does not jump at the picture's cuts. It is slowed to match any speed change with a 100 ms fade in and a 180 ms fade out.
- It is levelled to −18 LUFS, so the films play at about the same loudness (mean −19 to −22 dB). AAC at 128 kb/s, stereo.
- **Music rights are settled (D-41).** If a film's sound names a business, re-cut that film without `audio: true`.
- Work shows a poster until the visible preview plays. Its play icon, film title and full runtime identify the same link. The selected film opens separately with sound.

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
Use the exact ranges in the recipes above. Check neighbouring frames for logos, duplicate dishes, fades and title cards. The lamb shank in 04 remains unused. Clip 05 carries a mark at the foot of the frame. Clip 07 carries brand names on signage, a cup, plate rims and a palette knife. Expanded cuts use reviewed crops or stay clear of those sections.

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
6. Update the affected film dimensions and runtime in `src/data/site.ts`. Use the runtime rounded to the nearest second. Raise `mediaVersion` if a file changed under the same name, because browsers keep `/clips/` for a week. The alt text describes what is on screen, and the caption describes the food. No business names.
7. Update this ledger in the same commit, then verify with [VERIFY.md](VERIFY.md).

**ffmpeg on the owner's machine:** winget installed it, but it is not on PATH. In Git Bash:

```bash
export PATH="$(dirname "$(find "$LOCALAPPDATA/Microsoft/WinGet/Packages" -name ffmpeg.exe | head -1 | tr '\\' '/' | sed 's#^C:#/c#')"):$PATH"
```

**Origin marks:**
- Every film carries `comment=Cut from <original>` in its metadata.
- Every photo (all our own) carries its origin and time in EXIF `ImageDescription`.
- Every WebP poster names its film in EXIF.
