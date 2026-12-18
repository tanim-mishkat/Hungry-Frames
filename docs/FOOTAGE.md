# Footage ledger

Every original clip, every placement on the page, and what is still free to use. **Read this before you touch any film, poster or photo.** The rules are in [AGENTS.md](../AGENTS.md#footage-and-images). In short:

- **No repetitions.** Each moment of footage and each **dish** appears once on the page. A different moment of a dish already on the page still counts as a repeat.
- **Stills come only from moments that are not used as video.**
- **Never upscale.** The output size must not exceed the crop, or the source frame if there is no crop.
- **The portfolio is our own footage only.** Free stock is allowed for process and agency imagery (D-39).
- **No business names here or anywhere beside footage.** Describe the food. The originals are referred to by number.
- `scripts/cut.mjs` is the source of truth. If this ledger and the script disagree, the script wins: fix the ledger.

Last checked against `scripts/cut.mjs` and `src/data/site.ts` on 2026-12-18 (branch `feat/work-photos`).

## Originals

They live in `_clips/` on the owner's machine only. They are never committed or uploaded (`.gitignore` and `.vercelignore` both exclude `_clips/`). All ten are cleared to publish, and Hungry Frames filmed all of them.

| # | Key in `cut.mjs` | Shape | Length | What is on it (as used so far) | Watch out for |
|---|---|---|---|---|---|
| 01 | `restaurant` | 1920×1080 (16:9) | 71.1 s | Kitchen and plating, dim sum, dining room, laid table, smoked cocktail, prep line, chocolate dome, beef with peppers | **The end card shows a street address outside London.** Never caption a film with a place. |
| 02 | `plates` | 1080×1350 (4:5) | 35.1 s | Chilli prawns, bao | |
| 03 | `dumplings` | 720×900 (4:5) | 25.6 s | Black dumplings dusted with gold | |
| 04 | `valentine` | 1080×1920 (9:16) | 32.9 s | Pink dumplings, two glasses raised, lamb shank | |
| 05 | `chef` | 720×1280 (9:16) | 22.4 s | Torch on vine tomatoes, scallops, salt into a pan, mini burgers, wings, salmon | A venue logo is visible near 9.1 s. CircleMotion Studio mark at the foot of the frame. Crops `[720,900,0,140]` stop above it. |
| 06 | `steakhouse` | 720×1280 (9:16) | 40.7 s | Wine pour (a crest on the bottle's neck), cocktails, grill, the bar, plated flowers, table lamp | **Venue branding:** a lit logo at 14.5–15.7 s, a menu cover at 15.8–16.4 s, a letter seared into the slider buns at 16.5–18.6 s, and a window sign at 32.8–34.5 s. |
| 07 | `bakery` | 1280×720 (16:9) | 80.8 s | Cinnamon rolls, espresso, latte | |
| 08 | `cakes` | 1080×1920 (9:16) | 19.5 s | Blueberry cheesecake | |
| — | `cherry` (`Cake.mp4`) | 9:16 | 16.4 s | Cherry cake, spoon lift | A faint reflection on the glaze is accepted as it is (PRODUCT.md). |
| — | `hearts` (`Cake 1.mp4`) | 9:16 | 14.6 s | Purple heart cake, petits gateaux | Overlay text and a business mark. The crop sits between them. |

CircleMotion Studio is a separate name, not part of Hungry Frames, and the owner allows its clips. Prefer moments without its mark. Never blur, clone or paint a mark out: frame the crop so it falls outside.

## Placements on the page

Times are seconds in the original. Crop is `[w, h, x, y]` in source pixels. Output sizes are never larger than the crop or source.

**Display rule:** a film or photo is never rendered wider, in CSS pixels, than its output width, at any breakpoint or at any point in an animation. Its output width is its sharpness limit. Two exceptions fill the screen at any size: the hero films, and the photo behind contact (2560 px).

### Films (`public/clips/<name>.mp4`, poster `<name>.jpg`, WebP posters in `public/clips/posters/`)

All films are silent files. Stock parts are marked **S**; their sources are below.

| Where | File | From | Parts (s) | Crop | Output | Dishes and moments |
|---|---|---|---|---|---|---|
| Hero, landscape screens | `hero-wide` | 01 and stock | **S** `phone` 2.9–4.7; 37.97–39.5; **S** `grading` 2.6–4.6; 39.58–40.85 | phone: 2304×1296 at 900,560 | 1920×1080, crf 27 | A phone filming pastries, a wok in flames, a food film being edited, vegetables tipped onto a plate |
| Hero, portrait screens | `hero-tall` | 04 and stock | **S** `phone` 2.9–4.7; 7.5–9.4; **S** `grading` 2.6–4.6; 15.9–17.6 | phone: 1080×1920 at 1760,240; grading: 1215×2160 at 560,0 | 1080×1920, crf 27 | A phone filming pastries, pink dumplings on rose petals, a food film being edited, two dark red glasses raised |
| Work 1 | `grill` | 06 | 18.64–19.2, 19.28–20.04, 22.2–23.04, 23.12–24.12, 25.48–26.4 | — | 720×1280 | Salt on steaks, flames over skewers, sauce over steak, lamb chops, a steak being cut |
| Work 2 | `chilli-prawns` | 02 | 5.8–7.64, 7.75–10.15 | — | 1080×1350 | Coriander on chilli prawns, served in a teal bowl |
| Work 3 | `cocktails` | 06 | 1.0–2.08, 2.16–2.8, 10.12–11.08 | — | 720×1280 | Smoke cloche lifted off a red cocktail, a row of cocktails, a martini pour |
| Work 4 | `gold-dumplings` | 03 | 0.3–2.4, 12.4–16.5 | — | 720×900 | Gold dust on a black dumpling in a spoon, then a row of them |
| Work 5 | `cherry-lift` | cherry | 10.0–13.25 at 0.8× speed | — | 720×1280 | Gold spoon lifting a cherry from a cake |
| Work 6 | `torch` | 05 | 5.3–6.38, 6.5–7.6 | 720×900 at 0,140 | 720×900 | Torch blistering vine tomatoes on a plated steak |
| Work 7 | `dim-sum` | 01 | 40.9–42.35, 42.42–43.55 | — | 1920×1080, crf 27 | Bamboo steamer set down and opened on dim sum |
| Work 8 | `frosting` | 07 | 14.44–15.5, 16.0–17.25, 19.5–20.64 | 576×720 at 352,0 | 576×720 | Glazed rolls in the oven, the tray pulled out, frosting smoothed on. **Skips 18.0–19.0:** a maker's name engraved on the palette knife can be read there. |

### Stills (`public/photos/<name>-480.webp` and `-<full>.webp`)

"Selected photos": sixteen frames of our own footage, 4:5, none from a moment or a dish that a film shows (D-42). Their order in `site.ts` sets the grid: the 1st, 8th, 15th and 16th are large.

| File | From | Time (s) | Crop | Full width | Subject |
|---|---|---|---|---|---|
| `dome` (large) | 01 | 52.6 | 864×1080 at 700,0 | 864 | Chocolate sauce poured over a gold-dusted chocolate dome |
| `wings` | 05 | 13.1 | 720×900 at 0,140 | 720 | Glazed wings with red chilli |
| `latte` | 07 | 52.61 | 576×720 at 400,0 | 576 | Milk poured into a latte |
| `scallops` | 05 | 12.117 | 720×900 at 0,140 | 720 | Tweezers placing a petal on scallops |
| `wine` | 06 | 0.92 | 720×900 at 0,370 | 720 | Red wine poured into a glass. The crop starts below the crest on the bottle |
| `salmon` | 05 | 13.533 | 720×900 at 0,140 | 720 | Salmon with vine tomatoes, asparagus and lime |
| `salt` | 05 | 0.2 | 720×900 at 0,140 | 720 | Salt falling into a hot pan |
| `smoke` (large) | 01 | 55.251 | 864×1080 at 230,0 | 864 | Smoke rolling off an amber cocktail |
| `hearts` | hearts | 4.6 | 576×720 at 72,420 | 576 | Glossy purple cake with two hearts |
| `bao` | 02 | 11.126 | 864×1080 at 150,190 | 864 | Bao in a steamer |
| `flowers` | 06 | 21.02 | 720×900 at 0,300 | 720 | Plate finished with edible flowers |
| `burgers` | 05 | 11.25 | 720×900 at 0,140 | 720 | Two mini burgers set down on a dark board |
| `espresso` | 07 | 45.32 | 576×720 at 400,0 | 576 | Ground coffee falling into an espresso basket |
| `beef` | 01 | 51.892 | 720×900 at 690,180 | 720 | Glazed beef with peppers |
| `shank` (large) | 04 | 13.0 | 1080×1350 at 0,570 | 960 | Lamb shank in smoke |
| `blueberry` (large) | 08 | 9.91 | 1080×1350 at 0,570 | 960 | Beaded blue glaze of a blueberry cheesecake |

All sixteen are lightly sharpened. `beef` is also slightly darker, with a touch more contrast.

### Stock photos

| Where | File | From | Crop | Widths | Subject |
|---|---|---|---|---|---|
| We film | `film` | `shoot` | 2700×1800 at 250,0 | 480, 960, 1600 | A cinema camera filming a chef |
| We edit | `edit` | `editor` | 2427×1618 at 400,0 | 480, 960, 1600 | An editor in silhouette, cutting a film |
| We post | `post` | `handset` | 3200×2133 at 0,0 | 480, 960, 1600 | A phone photographing a tray of bowls from above |
| We run the ads | `ads` | `london` | 3200×2133 at 0,0 | 480, 960, 1600 | London from above at night |
| Behind contact and footer | `table` | `table` | 2700×1700 at 0,130 | 960, 1600, 2560 | A long shared table by low light, under a dark overlay |

### Stock sources

Files are in `_clips/stock/`, which Git ignores. **Never use stock in the portfolio.** Zoom in and read every sign, label and screen before you use one: an earlier phone photo showed a brewery's name on the phone's own screen. Pick pictures where nobody could be taken for the team. The chef in `shoot` is out of focus and looking down; the diners in `table` sit in deep shadow.

| Key | File | Source | Licence |
|---|---|---|---|
| `phone` | `mixkit-4853.mp4` | mixkit.co/free-stock-video, clip 4853 | Mixkit Stock Video Free License |
| `grading` | `mixkit-50610.mp4` | clip 50610 | same |
| `shoot` | `unsplash-0reZtj8eS-c.jpg` | unsplash.com/photos/0reZtj8eS-c | Unsplash License |
| `editor` | `unsplash-VW2oU66mwbc.jpg` | unsplash.com/photos/VW2oU66mwbc | same |
| `handset` | `unsplash-ta-3Jfd4Ti4.jpg` | unsplash.com/photos/ta-3Jfd4Ti4 | same |
| `london` | `unsplash-j0Sl8er69_4.jpg` | unsplash.com/photos/j0Sl8er69_4 | same |
| `table` | `unsplash-lc-RbsnQO8M.jpg` | unsplash.com/photos/lc-RbsnQO8M | same |

Both licences cover commercial use without attribution. Neither promises that people or places in a picture agreed to it. Read the full licence before using one somewhere new, such as a paid ad.

### Sound (`public/sound/<name>.m4a`)

- The films are silent. One `<audio>` element plays one soundtrack at a time (`src/scripts/sound.ts`, D-38).
- `page` (07, 0–80.4 s) plays under the whole page, and with `frosting` in the viewer. The other films use their original's soundtrack there: `steakhouse` (06, stops at 35 s, before a voice), `plates` (02), `dumplings` (03), `cherry`, `chef` (05) and `restaurant` (01).
- Cut to −24 LUFS, quiet enough to play at full volume: iPhones ignore a volume set in script.
- A local transcription found music only: no business names.
- **Rights:** the owner has permission to use this music on the website (D-41).

## Dishes already on the page

Do not add another moment of any of these.
- **Films:** the wok in flames, vegetables tipped onto a plate, pink dumplings on petals, the two raised glasses, steak, skewers, lamb chops, cocktails (smoked red, row, martini), dim sum, cherry cake, chilli prawns, black gold dumplings, cinnamon rolls, torched vine tomatoes on steak.
- **Stills:** the sixteen in the table above.

**Accepted near-repeats.** All are different dishes. The owner may overrule any of them.
- Three bamboo steamers: dim sum (01), the `bao` still (02) and, on portrait screens only, the pink dumplings (04).
- Rolls: the stock phone shot that opens both heroes shows glazed rolls, and `frosting` (07) shows cinnamon rolls.
- Smoke over a cocktail: the `smoke` still is amber (01), and `cocktails` opens on a red one (06).
- Vine tomatoes: with the salmon in `salmon`, and on a steak in `torch`. Both are from 05.
- Salt: into a pan in `salt` (05), and over steaks in `grill` (06).
- Burgers: one blurs behind the glass in `wine` (06); the `burgers` still is another restaurant's (05).
- Beaded glazes: the purple cake in `hearts` and the blue one in `blueberry`.

**Left out on purpose:** more steak and lamb chops, the two-cocktail shot, a gold mousse cake that shows a business name, and the petits gateaux (hearts, 0–2.4 s), which include the cherry cake from `cherry-lift`.

## Free to use

All ten originals are now in use. Anything outside the moments above is free, as long as its **dish** is not already on the page. Check the frames themselves: neighbouring seconds often show the same dish.

Rough free spans (unchecked for content):
- **01:** 0–37.9, 43.55–71.1, except the dome, smoke and beef. Keep the end card out.
- **02:** 0–5.8, 12.9–35.1
- **03:** 2.4–12.4, 16.5–25.6. Mostly more gold dumplings: a repeat.
- **04:** 0–7.5, 9.4–10.8, 13.6–15.9, 17.6–32.9
- **05:** 0.5–5.3, 7.6–10.6, 13.8–22.4. A venue logo is visible near 9.1. Mind the mark at the foot of the frame.
- **06:** 2.8–10.12, 11.08–18.64, 26.4–40.7. Mind the branding listed under Originals.
- **07:** 0–14.44, 15.5–16.0, 17.25–19.5 (the knife's engraving is legible at 18.0–19.0), 20.64–80.8, except the espresso and the latte. **Business signage, a branded cup and branded plate rims** appear at 0–4, 21–23, 27–29 and 30–43: keep them out.
- **08:** the same cheesecake all through: a repeat.
- **cherry:** 0–10.0, 13.25–16.4. Same cake: a repeat.
- **hearts:** anything but the purple cake and the petits gateaux (a repeat of the cherry cake). Mind the text and marks.

## Removed

Gone with D-37, because stills of cafes and dining rooms made the page look like a food business: the films `dining-room` and `bao`, and all eleven photos (cheesecake, heart cake, espresso, latte, scallops, prep line, laid table, bar, salt, flower plate, lamp). Their recipes are in Git at `4998acf`. Some dishes came back with D-42, cut again, as stills in a portfolio section: bao, cheesecake, heart cake, espresso, latte, scallops, salt and the flower plate.

Gone with D-44: the four earlier process photos (a photographer at a tripod, editing software, and two of hands holding a phone). Recipes at `15984f3`.

Gone with `2f43e65`. Do not revive them without checking for overlap:
- Films `salt-grill` and `steak-sauce`: their moments are now inside `grill`.
- Film `lamb-shank`. The dish is back as the `shank` still.
- Photo `smoked-cocktail`: it repeated the smoke cloche in `cocktails`. The `smoke` still (D-42) is an amber cocktail from 01; the one in `cocktails` is red, from 06.
- Photos `wine-pour` and `celebration-cake`: dropped as off-brief or murky. A red wine pour from 06 is back as the `wine` still.

## How to add or change media

1. Claim a task marked `media` in [TASKS.md](TASKS.md). Only one media task runs at a time.
2. Pick the moment. Check it against this ledger, for both the moment and the dish.
3. Look at the frames before you commit to them. A contact sheet helps:
   ```bash
   ffmpeg -ss 20 -t 8 -i "_clips/<original>" -vf "fps=2,scale=-1:240,tile=4x4" -frames:v 1 sheet.jpg
   ```
4. Add or edit the recipe in `scripts/cut.mjs`. Keep `size` at or below the crop. Cut only that item: `node scripts/cut.mjs <name>`. **Look at the first and last frames of the result:** a part that starts a frame too early shows a flash of the shot before it on every loop.
   For a film or a sound, also raise `mediaVersion` in `src/data/site.ts`, or returning visitors keep the old file for a week.
5. Rebuild the WebP posters: `npm run posters`. It rebuilds every poster from `public/clips/*.jpg`, and it never deletes. When you remove a film, delete its `.mp4`, `.jpg` and `posters/<name>-*.webp` yourself, and only those.
6. Update `src/data/site.ts`: the alt text and the film's `title` describe what is on screen, for screen readers. No business names.
7. Update this ledger in the same commit, then verify with [VERIFY.md](VERIFY.md).

**ffmpeg on the owner's machine:** winget installed it, but it is not on PATH. In Git Bash:

```bash
export PATH="$(dirname "$(find "$LOCALAPPDATA/Microsoft/WinGet/Packages" -name ffmpeg.exe | head -1 | tr '\\' '/' | sed 's#^C:#/c#')"):$PATH"
```

**Origin marks:**
- Every film carries `comment=Cut from <original>` in its metadata.
- Every photo carries its origin and time in EXIF `ImageDescription`.
- Every WebP poster names its film in EXIF.
