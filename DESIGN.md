---
name: Hungry Frames
description: Food video and photos for London restaurants, with the footage filling a dark screen.
colors:
  ground: "#0b0b0c"
  band: "#151517"
  ink: "#ffffff"
  ink-soft: "rgb(255 255 255 / 0.72)"
  rule: "rgb(255 255 255 / 0.12)"
  rose: "#e11d48"
  rose-deep: "#be123c"
  scrim: "rgb(8 8 10 / 0.52)"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  headline-large:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  step:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.9vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'cv11', 'ss01'"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.35
  small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: "0"
  focus: "4px"
  control: "8px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(88px, 11vw, 168px)"
  container: "1320px"
  header: "72px"
  header-wide: "88px"
  tile-gap: "10px"
  tile-gap-wide: "14px"
  photo-gap: "12px"
components:
  button-primary:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.rose-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  films-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "40px"
  header-solid:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "{spacing.header}"
  film-tile:
    backgroundColor: "{colors.band}"
    rounded: "{rounded.none}"
---

# Design System: Hungry Frames

## Overview

**Creative North Star: "The Screening Room"**

The lights are down and the food is on the screen. Every surface is near-black so that colour comes only from the footage: steak fire, cocktail amber, cherry glaze, teal bowls. The type is one family, Inter, used loud and short: 800-weight headlines with tight tracking, 600-weight supporting lines, nothing longer than it needs to be. The page plays the category standard straight (full-screen film, centred headline, a grid of work) and earns its place through finish, not novelty: posters that are already beautiful before the video plays, films that only run while on screen, one rose-red button that is always the next step.

Structure is a single scroll: a full-bleed hero film under a scrim, an eight-film grid, the monthly package with its photos on a lifted band, four verbs for how a month works, a full-bleed dining-room film, contact, and a footer. Bands alternate between the ground and a barely lighter band colour; hairline white rules do the rest. There are no cards, no panels and no decoration.

The build rejects the half-finished version of this genre: murky stock reels, long copy, and grids of the same clip repeated.

**Key Characteristics:**
- Near-black ground; all colour comes from the food.
- One typeface (Inter) at three weights: 400, 600, 800.
- Full-bleed films and square-cornered 4:5 tiles; no cards.
- One rose-red accent, reserved for the primary action.
- Real footage only, each moment once, never upscaled.

## Colors

A screening-room palette: two near-blacks, white type at full and reduced strength, and one rose-red reserved for action.

### Primary
- **Rose** (#e11d48): The primary action only: "Message us on WhatsApp" in the hero, contact and phone dock. Also the text selection colour. White text on it passes AA (about 4.7:1).
- **Rose Deep** (#be123c): Hover state of the primary button. Never used on its own.

### Neutral
- **Ground** (#0b0b0c): Page background, the solid header, and the browser `theme-color`.
- **Band** (#151517): The package section's background and the placeholder behind every film before its poster paints. The only tonal step on the page.
- **Ink** (#ffffff): Headlines, body, captions, focus rings, and the outline button's hover fill.
- **Ink Soft** (white at 72%): Secondary lines: section intros, the add-on note, contact copy, the month note, the footer.
- **Rule** (white at 12%): 1px hairlines between package terms, above each step, under the solid header and above the footer.
- **Scrim** (rgb 8 8 10 at 52%): Laid over the hero and dining-room films so white type reads on any frame.

### Named Rules
**The Food Brings the Colour Rule.** The interface is ground, band, white and one rose-red. Any other colour on the page must come from the footage or photos.

**The One Red Rule.** Rose is spent on the primary WhatsApp action and nothing else: no red headings, links, icons or rules.

## Typography

**Display, Body and Label Font:** Inter variable (self-hosted from `src/assets/fonts/inter-latin.woff2`, preloaded, `font-display: swap`), falling back to `system-ui, sans-serif`. Stylistic sets `cv11` and `ss01` are on throughout. One family carries everything; hierarchy comes from weight and size, never from a second face. The detector's overused-font warning for Inter is an intentional, recorded suppression in `.impeccable/config.json`.

### Hierarchy
- **Display** (800, 52px to 96px, line-height 0.96, -0.035em): The hero tagline only.
- **Headline Large** (800, 40px to 84px, line-height 0.98, -0.035em): Statements over or beside film: the Why section (max 14ch) and the contact headline (from 44px).
- **Headline** (800, 36px to 64px, line-height 1.02, -0.035em): Section titles: Work, The monthly package, How a month works. All headings use `text-wrap: balance`.
- **Step** (800, 32px to 48px, line-height 1.05, -0.035em): The four verbs of How a month works.
- **Title** (600, 22px to 32px, line-height 1.2, -0.02em): The package terms list.
- **Lede** (600, 19px to 24px, -0.01em): The hero offer line, at 90% white; each sentence is kept whole on narrow screens. The month note uses the same voice at 20px to 28px in Ink Soft.
- **Body** (400, 17px, line-height 1.55): Running copy, held to 34ch to 44ch measures.
- **Label** (600, 15px): Navigation links, film captions (line-height 1.35), the scroll cue. Buttons use 600 at 17px.
- **Small** (400, 14px): The footer; the films toggle at 600.

## Layout

A single scroll in one centred container (`min(100% - 2 × gutter, 1320px)`), with a fluid gutter (20px to 56px) and fluid section padding (88px to 168px). The header is fixed, 72px tall (88px from 1024px), and the page scroll-pads by the same height.

- **Hero:** 100svh (min 560px), content centred in a grid; the scroll cue sits 28px from the foot.
- **Work:** a section head (title left, 34ch intro right, wrapping) over a 2-column grid of 4:5 film tiles (gaps 32px by 10px), 4 columns from 1024px (40px by 14px). Captions sit 14px under each tile.
- **Package:** on the band. Copy stacks above a 2-column photo grid (12px gaps), 3 columns from 700px to 1023px. From 1024px it is a 5fr / 6fr two-column layout; at 1024px wide and 800px tall or more the copy is sticky (header + 40px) while the photos scroll past.
- **How a month works:** steps stack on phones, 2 columns from 700px, 4 from 1024px.
- **Why:** full-bleed film, min height 480px to 860px (82svh), copy anchored to the bottom-left of the container.
- **Contact:** copy and a 4:5 film stack; from 1024px they sit side by side (1fr / 0.72fr, 72px gap) with the film right-aligned, max 520px.
- **Footer:** one wrapping row of three lines above a rule.

Breakpoints are 480px (contact buttons go full width below), 600px (films toggle becomes icon-only below), 700px (header nav appears; dock disappears; steps go to 2 columns), 1024px (wide header, 4-column grids, two-column package and contact) and a height query of 800px for the sticky package copy.

**The Phone Header Rule.** Under 700px wide the header keeps only the wordmark and the films toggle. The page is one scroll, and the fixed WhatsApp dock carries the main action on phones, so the links are dropped rather than hidden behind a menu.

## Elevation & Depth

The system is flat; depth comes from film, scrims and one tonal band, not from shadows.

**Shadow Vocabulary:**
- **Dock lift** (`0 8px 28px rgb(0 0 0 / 0.45)`): The phone WhatsApp dock only, so it separates from footage scrolling beneath it.
- **Text over film** (`0 2px 28px rgb(0 0 0 / 0.35)` on hero copy, `0 2px 24px rgb(0 0 0 / 0.4)` on Why copy, `0 1px 12px rgb(0 0 0 / 0.35)` on the transparent header, `0 1px 12px rgb(0 0 0 / 0.5)` on the scroll cue): Soft legibility halos for white type over moving footage. Removed once the header turns solid, and from buttons.

**The Scrim Not Shadow Rule.** Type over film reads because of the 52% scrim and a soft halo, never because of a panel, card or blur behind it.

## Shapes

Films and photos are square-cornered rectangles: full-bleed 16:9 or portrait in the hero and Why section, 4:5 in the grid, package photos and contact. Controls (buttons, the films toggle, the skip link) use an 8px radius; the focus ring uses 4px. Borders are 1px only: Rule-coloured hairlines between content, white at 40% on the outline button and 32% on the films toggle. There are no cards and no pill shapes.

## Components

### Buttons
Large, plain and certain. 56px tall, 0 28px padding, 8px radius, Inter 600 at 17px, an optional 20px stroke icon with a 10px gap, no wrapping.
- **Primary:** Rose fill, white text; hover Rose Deep. Used for "Message us on WhatsApp" only.
- **Outline:** transparent with a 1px border at 40% white; hover fills white with Ground text. Used for pricing and the call button.
- **States:** colour transitions at 0.2s; active nudges down 1px; focus shows the global 2px white outline at 3px offset.

### Header and navigation
Fixed, transparent over the hero with a soft text halo; takes the solid Ground with a Rule hairline once the hero has scrolled past (0.35s). Wordmark left (800, 20px, -0.03em); four links at Label size, 24px apart (32px from 1024px), hovering to 70% opacity.

### Films toggle
A 40px outline control (1px border at 32% white, 8px radius, 600 at 14px) with pause and play icons that swap with `aria-pressed`. Hover adds a 10% white fill. Below 600px it is a 40px square with the label kept for screen readers. Hidden until the script runs.

### Film (signature component)
A poster first, video second. Each film is a Band-coloured frame holding a `<picture>` poster (WebP srcset at 480, 720, 1080 and 1920, never above the source width) with a muted, looping, inline `<video>` above it at zero opacity. The video source is only attached when the film is at least 15% on screen, and it fades in over 0.6s once it is actually playing. Off-screen films pause. Reduced motion and data saver start paused; the films toggle pauses and resumes everything. The hero swaps to its tall film on portrait screens. Posters are lazy except the hero's, which is eager and high priority.

### Work tile
A 4:5 Film with a Label-size caption describing the food only. On hover-capable devices with motion allowed, the media scales to 1.04 over 0.9s.

### Package terms
A list of Title-size lines, each 18px top and bottom, separated by Rule hairlines with a closing rule.

### Steps
Four 800-weight verbs, each under a Rule hairline (20px above, 28px below), followed by the month note.

### Phone dock
A full-width primary button fixed 12px from the sides and the safe-area bottom, under 700px only. It is inert, faded and moved off-screen whenever the hero or contact WhatsApp buttons are visible, and slides back in (0.45s) when neither is. No transition under reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep the interface to Ground (#0b0b0c), Band (#151517), white, white at 72% and white-at-12% rules, and let the footage bring every other colour.
- **Do** reserve Rose (#e11d48) for the primary WhatsApp action, with Rose Deep (#be123c) on hover.
- **Do** set everything in Inter at 400, 600 or 800, with 800 headlines tracked to -0.035em.
- **Do** use square-cornered 4:5 tiles for films and photos, and 56px buttons with an 8px radius.
- **Do** show a poster first and play a film only while it is on screen; respect reduced motion, data saver and the films toggle.
- **Do** use real footage only, cut from the cleared originals by `scripts/cut.mjs`, and encode no size above the source.
- **Do** use each moment of footage and each dish once on the page, and take stills from moments not used as video.
- **Do** frame crops to exclude the CircleMotion mark.

### Don't:
- **Don't** add cards, panels, pills or a second accent colour.
- **Don't** add a second typeface or use weights outside 400, 600 and 800.
- **Don't** upscale any film, poster or photo.
- **Don't** repeat a clip, a moment or a dish anywhere on the page.
- **Don't** name the businesses filmed or show their logos.
- **Don't** blur or paint out the CircleMotion mark.
- **Don't** put type over film without the scrim.
- **Don't** add links back to the phone header; the dock carries the action under 700px.
