---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Landing page

- **Scope:** one-page site, `src/pages/index.astro`; replaces the scrapped near-white "one tall frame" design
- **Mode:** persuade
- **Audience:** owners of London restaurants and cafes, mostly on a phone between services
- **Job:** understand one shoot a month for a full month of content, then message on WhatsApp or call
- **Proof:** films and photos cut from the cleared originals by `scripts/cut.mjs`; each moment and each dish appears once; captions describe the food only
- **Constraints:** owner asked for more colour, modern, minimal, video- and image-led, no repetitions; benchmark London film studios (Somesuch, Pulse Films) and restaurant sites (Hawksmoor, Dishoom); no clients, results or reviews; never encode past source size; play only on-screen films; reduced motion and data saver respected
- **Open:** domain (no share image until then); final video and photo counts

## Direction contract

**THESIS:** A London food film studio's front door where the footage fills the screen and the words stay short. The owner chose the category standard on purpose, so it refuses only the half-finished version of it: murky stock reels, long copy, and grids of the same clip.

**OWN-WORLD:** Near-black ground #0b0b0c with #151517 bands, white type with 72% white for secondary lines, one rose-red #e11d48 for the primary action only. Inter in 400, 600 and 800. Full-bleed films and square-cornered 4:5 tiles; 8px-radius buttons; 1px white-at-12% rules; no cards. All other colour comes from the food.

**STORY:** The owner lands on fire and plating, reads the tagline and the offer, sees eight films of real food, reads what one month holds and its four steps, learns the studio only serves hospitality, then messages on WhatsApp or calls.

**FIRST VIEWPORT:** Full-screen film under light near-black gradients: the wide restaurant montage on landscape screens, four bright shots of food on portrait ones (D-52, D-53). 72px header (88px from 1024px): the viewfinder mark and wordmark left, four links right. Under 700px wide the links move into a full-screen menu sheet behind a menu button (D-26), and the fixed WhatsApp dock carries the main action on phones. Headline centred, up to 96px on desktop and 52px on phone, offer line below, rose-red "Message us on WhatsApp" 40px under it, a quiet scroll cue at the foot. Motion grammar: films fade up from their posters; the header takes a solid ground as the scroll cue reaches it. Below the hero, motion is GSAP and Lenis, and every scroll scene rests on whole states (D-29).

**FORM:** The category standard ("The usual", canon card), chosen by the owner over the roll's line diagram. seed:9c26c3ebd0d399e1

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
