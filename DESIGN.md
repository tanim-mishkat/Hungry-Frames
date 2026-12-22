---
name: Hungry Frames
description: Restaurant marketing for established London venues, with an editorial food portfolio.
colors:
  ground: "#0b0b0c"
  band: "#151517"
  ink: "#ffffff"
  ink-soft: "rgb(255 255 255 / 0.72)"
  rule: "rgb(255 255 255 / 0.12)"
  rose: "#e11d48"
  paper: "#f1ebdf"
  scrim: "rgb(8 8 10 / 0.52)"
  tag: "rgb(11 11 12 / 0.72)"
  thumb: "#3a3a3e"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.65rem, 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline-work:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 4.1vw, 4.7rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline-work-phone:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 11vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline-contact:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(3rem, 8.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline-why:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  footer-word:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2rem, 10vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  step:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 13vw, 12rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  step-phone:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 12vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  step-scene:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "min(13vw, 22svh, 12rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  menu-link:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 11vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.2vw, 1.875rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  note:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.9vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.55
    letterSpacing: "-0.03em"
  body-large:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  intro:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(1rem, 1.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'cv11', 'ss01'"
  button:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.55
  control:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.55
  step-number:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(0.875rem, 1.2vw, 1.125rem)"
    fontWeight: 600
    lineHeight: 1.55
  small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
  index:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "0"
  tag:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0"
  hairline: "1px"
  focus: "4px"
  control: "8px"
  pill: "999px"
  round: "50%"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(88px, 11vw, 168px)"
  container: "1320px"
  header: "72px"
  header-wide: "88px"
  column-gap: "24px"
  bento-gap: "clamp(10px, 1.2vw, 16px)"
  photo-gap: "clamp(10px, 1.4vw, 18px)"
  split-gap: "clamp(56px, 8vw, 96px)"
  footer-top: "clamp(64px, 9vw, 128px)"
components:
  button-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ground}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "56px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-round:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "44px"
  button-round-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ground}"
    rounded: "{rounded.round}"
    size: "44px"
  keyboard-control:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "12px 18px"
  paused-tag:
    backgroundColor: "{colors.tag}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "7px 11px"
  header-solid:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "{spacing.header}"
  menu-sheet:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.menu-link}"
  film-frame:
    backgroundColor: "{colors.band}"
    rounded: "{rounded.none}"
---

# Design System: Hungry Frames

## Overview

**Creative North Star: "The Screening Room"**

Charcoal surfaces frame warm food and dining footage. Inter gives the short copy a clear hierarchy. The paper-coloured actions use the original WhatsApp mark where they lead to chat.

The page opens with a split hero, followed by three booking disclosures, the film portfolio, services, the four process films, the dining room and contact.


**Key Characteristics:**
- Near-black ground, warm paper actions and a rose recording light.
- One typeface (Inter) at three weights: 400, 600, 800.
- A code-drawn viewfinder mark with a rose recording light.
- A framed hero, square portfolio tiles and softly rounded lower films.
- Native scrolling, a short hero entrance, native disclosures and poster-to-film fades.
- Food footage comes from Hungry Frames. Free stock appears in process imagery.

## Colors

Two near-blacks, white text and paper-coloured primary actions.

### Primary
- **Rose** (#e11d48): The recording light and text selection.
- **Paper** (#f1ebdf): The primary button fill. The WhatsApp mark uses its green on a dark circular background.

### Neutral
- **Ground** (#0b0b0c): Page background, the solid header, the menu sheet, the favicon tile, behind each package photo, the text on the keyboard controls, and the browser `theme-color`.
- **Band** (#151517): The package section's background and the placeholder behind every film before its poster paints. The only tonal step on the page.
- **Ink** (#ffffff): Headings, focus rings and the hover fill of buttons.
- **Ink Soft** (white at 72%): Supporting lines, secondary navigation and the scroll cue.
- **Rule** (white at 12%): Hairlines between booking answers, services and menu links.
- **Scrim**: The process films use the dark scrim and a bottom gradient. The dining room uses a bottom gradient behind its heading.
- **Control face** (rgb 8 8 10 at 60%): The dark face of the viewer's controls.
- **Tag** (Ground at 72%): The "Paused" tag on a held film.
- **Thumb** (#3a3a3e): The scrollbar thumb, on a Ground track.

### Named Rules
**The Food Brings the Colour Rule.** The interface is ground, band, white and one rose-red. Any other colour on the page must come from the footage or photos.

**The One Red Rule.** Rose is spent on the WhatsApp action and the mark's recording light, and nothing else: no red headings, links, icons or rules.

## Typography

**Display, Body and Label Font:** Inter variable (self-hosted from `src/assets/fonts/inter-latin.woff2`, preloaded, `font-display: swap`), falling back to `system-ui, sans-serif`. Stylistic sets `cv11` and `ss01` are on throughout. One family carries everything; hierarchy comes from weight and size, never from a second face. The detector's overused-font warning for Inter is an intentional, recorded suppression in `.impeccable/config.json`.

### Hierarchy
- **Display**: A left-aligned, tightly tracked hero headline with balanced scale across phone and desktop.
- **Headline Work** (800, 52px to 96px, line-height 0.9): The Work title. On phones it runs 52px to 72px (Headline Work Phone).
- **Headline Contact** (800, 48px to 96px, line-height 0.95, -0.04em): The contact heading, held to 9ch.
- **Headline Why** (800, 40px to 88px, line-height 0.98): The Only restaurants heading over film, held to 13ch.
- **Headline** (800, 36px to 64px, line-height 1.02, -0.035em): The default `h2`: The monthly package and How a month works. All headings use `text-wrap: balance`.
- **Footer Word** (800, 32px to 96px, line-height 1): The footer wordmark.
- **Step** (800, line-height 0.92): The four short process headings.
- **Menu Link** (800, 40px to 52px, line-height 1.05): The phone menu's four links.
- **Title** (600, 22px to 30px, line-height 1.2, -0.02em): The package terms.
- **Note** (600, 20px to 28px, -0.015em): The month note, in Ink Soft.
- **Lede**: A short, 16px to 19px line beside or above the hero film.
- **Wordmark** (800, 20px, -0.03em): The header wordmark.
- **Body Large** (400, 17px to 20px): The Why line, 44ch, at 90% white.
- **Intro** (400, 16px to 18px): The Work intro, 30ch (34ch on tablets), in Ink Soft.
- **Body** (400, 17px, line-height 1.55): Running copy, such as the Work intro. Buttons use 600 at the same size.
- **Control** (600, 16px, line-height 1.2): The skip link and the keyboard-only films control.
- **Label** (600, 15px): Header nav, footer nav and the scroll cue.
- **Small** (400, 14px): The footer line.
- **Index** (600, 13px, tabular figures, no tracking): The menu's 01 to 04, in Ink Soft. The menu line under the buttons uses 400 at 13px.
- **Tag** (600, 12px, line-height 1): The "Paused" tag.

## Layout

A single scroll in one centred container (`min(100% - 2 × gutter, 1320px)`), with a fluid gutter (20px to 56px) and fluid section padding (88px to 168px). The header is fixed, 72px tall (88px from 1024px), and the page scroll-pads by the same height. Package and contact use a 12-column grid with 24px column gaps from 1024px.

- **Hero:** copy and enquiry above the film on smaller screens. At 850px they sit beside the warm, cropped film. The text link below leads to the booking section.
- **Booking journey:** three rule-separated native disclosures show one answer at a time. At 740px the intro sits beside the answers.
- **Work:** ten previews in three bands. The opening band contains Dining room to kitchen, From grill to table and A Valentine’s dinner. Frames in each band share a height. Phones use two columns with Dining room to kitchen and Chilli prawns and bao full width. Each tile has a play button, title and edit duration.
- **Services:** five descriptions on Band with a staggered wall of portrait stills. From 1024px the descriptions and photos sit side by side. From 1080px high the service copy is sticky.
- **How we work:** four film cards in normal page flow, arranged in two columns from 700px.
- **Audience:** a framed dining-room film with a heading at bottom left. The frame caps at 1280px.
- **Contact:** heading, WhatsApp and Call above the bao film on phones. From 1024px the image sits to the right and caps at 480px.
- **Footer:** the mark and wordmark, then a wrapping row (nav left; WhatsApp, Call and Back to top right), then the footer line above a rule. Top padding 64px to 128px; the bottom clears the safe area.

Breakpoints adjust the contact buttons at 480px, the menu, dock and gallery at 700px, the booking section at 740px, the hero at 850px and the services and contact grids at 1024px.

**The Phone Menu Rule.** Under 700px the header holds the mark, the wordmark and a menu button, and the four links live in a full-screen sheet with WhatsApp and Call. The fixed WhatsApp dock still carries the main action while the menu is shut.

## Elevation & Depth

The system is flat; depth comes from film, scrims and one tonal band, not from shadows.

**Shadow Vocabulary:**
- **Dock lift** (`0 8px 28px rgb(0 0 0 / 0.45)`): The phone WhatsApp dock only, so it separates from footage scrolling beneath it.
- **Text over film**: the process and dining-room headings sit on a dark gradient. Hero copy sits on Ground.
- **Mark and menu halo** (`drop-shadow(0 1px 10px rgb(0 0 0 / 0.35))` on the header mark, `0 1px 10px rgb(0 0 0 / 0.35)` on the menu button's lines): The same halo for the non-text header pieces, only while the header is transparent.

Use a dark gradient behind white text placed on moving footage. The gallery play cue opens the portfolio film. The keyboard control pauses on-page motion.

## Shapes

Portfolio images have square corners. The split hero, dining room and contact film use a small radius. Text buttons use an 8px radius and icon-only buttons are 44px circles.

The mark is drawn in a 64-unit square: four filled corner brackets with 4-unit outer corners, the top-right one bitten by three scallops, and a 6.5-unit recording light at top left. The favicon is the mark at 87.5% on a Ground square with a 14-unit radius.

## Components

### Mark and wordmark
A viewfinder, drawn in code (`Mark.astro`): brackets in `currentColor`, the dot in Rose.
- **Header lockup:** the mark at 1.3em beside the wordmark, 10px apart.
- **Footer lockup:** the mark at the wordmark's own size (32px to 96px), 12px to 28px before it.
- **Footer motion:** the brackets close in from 8 units out as they fade up (0.9s), the dot pops in at 0.55s (`back.out`), and the wordmark rises from its mask; the row and line lift after.

### Buttons
Large, plain and certain. 56px tall, 0 28px padding, 8px radius, Inter 600 at 17px, an optional 20px stroke icon with a 10px gap, no wrapping.
- **Primary:** Rose fill, white text; hover Rose Deep. Used for "Message us on WhatsApp" only.
- **Outline:** transparent with a 1px border at 40% white; hover fills white with Ground text. Used for pricing and the call button.
- **Round:** a 44px circle with the same outline and hover, for icon-only footer actions (Call, Back to top). The primary round button is Rose with a Rose border, hovering to Rose Deep.
- **States:** colour transitions at 0.2s; active nudges down 1px; focus shows the global 2px white outline at 3px offset.

### Header and navigation
The fixed header uses Ground with a hairline after the hero. Mark and wordmark sit left. Navigation shows from 700px.

### Phone menu (signature component)
Under 700px a 44px menu button shows two 22px lines, 6px apart, that turn into an X (0.5s). It opens a full-screen Ground sheet under the header.
- **Links:** numbered 01 to 04 in Index type, each Menu Link word on its own Rule hairline (14px top and bottom, a closing rule under the last) with a 24px arrow in Ink Soft that turns white and moves 5px on hover or press.
- **Foot:** WhatsApp and Call as full-width buttons 12px apart, then the footer line in 13px Ink Soft, centred.
- **Open:** a circle grows from the button (0.75s, `expo.inOut`), the words rise from masks (0.9s, 0.06s stagger), the numbers and arrows fade in, the buttons lift 24px. Close plays the same timeline backwards at 1.8× speed. Reduced motion gets a 0.15s fade.
- **Behaviour:** focus moves to the first link; Escape or any same-page link closes it and focus returns to the button; the page behind is inert and does not scroll; it closes at once if the screen grows past 700px.

### Film (signature component)
Posters paint before the films. Visible gallery previews loop silently and pause off screen. The hero and process films play once. The dining room and contact films start loading near the viewport and loop while visible. Motion and Data Saver settings control autoplay.
- **Tap to pause:** tapping or clicking a film outside Work holds or plays it; a held film shows the "Paused" tag 12px from its bottom-right corner.
- **Keyboard control:** a "Pause films" / "Play films" button with `aria-pressed`, shown only on focus at the top-left with the skip link (white fill, Ground text, 12px 18px padding). There is no visible films toggle.

### Film viewer
Pressing a Work preview opens its full-length film full screen in a `<dialog>` on the Ground colour, with sound on, elapsed time and a seek bar. The film stops at its end and the play button becomes Replay. The poster link shows a focus outline. In the viewer the poster holds until the video frame is ready, then the film fades in. Titles, controls and the WhatsApp enquiry sit outside the image.
- **Film:** shown whole, as large as the screen allows but never above its own pixels on larger screens. The page's own films stop while it is open.
- **Controls:** the title, film count and Close sit above the image. The timeline, playback buttons and enquiry link sit below it. In short landscape layouts, the controls sit to the right of the frame. The player reserves space for each area and follows the browser viewport and device safe areas.
- **Also:** a press on the film pauses it, a sideways swipe or the arrow keys change film (in the order shown on screen), and Escape or a press beside the film closes. Muting lasts until the viewer closes. Focus returns to the film that was pressed.
- **Motion:** a 0.3s fade in; none under reduced motion.

### Service descriptions
Five service headings and short descriptions are led by line icons and separated by Rule hairlines. With motion, each rule draws across from the left, its icon draws in and the heading rises.

### Steps
Four step headings and descriptions sit over black-and-white films under a scrim. Each card stays in normal document flow.

### Phone dock
A full-width primary button fixed 12px from the sides and the safe-area bottom, under 700px only. It is inert, faded and moved off-screen whenever the hero, contact or footer WhatsApp buttons are visible or the menu is open, and slides back in (0.45s) otherwise. No transition under reduced motion.

### Motion
Native scrolling keeps every section readable on arrival. The hero copy settles in over 0.42 seconds, the booking answers expand with a short transition in supporting browsers, and playing videos fade in after the first decoded frame. Reduced motion starts with posters and disables those effects.

## Do's and Don'ts

### Do:
- **Do** keep the interface to Ground (#0b0b0c), Band (#151517), white, white at 72% and white-at-12% rules, and let the footage bring every other colour.
- **Do** use Paper for the primary action and Rose for the recording light and text selection.
- **Do** set everything in Inter at 400, 600 or 800, with 800 headlines tracked to -0.035em.
- **Do** keep portfolio tiles square-cornered, text buttons 56px high and icon-only buttons 44px across.
- **Do** show a poster first and play a film only while it is on screen; respect reduced motion, data saver, tap-to-pause and the keyboard "Pause films" control.
- **Do** keep every film on the page muted and free of controls; sound and controls belong to the viewer.
- **Do** make every scroll reveal reverse when scrolling back, and give reduced motion the static layout with no pins.
- **Do** show only our own food footage. Free stock may sit behind the process steps.
- **Do** use each moment of footage and each dish once on the page, and take stills from moments not used as video.
- **Do** frame crops to exclude the CircleMotion mark.

### Don't:
- **Don't** add cards, panels or a second accent colour; keep rounded faces to the small controls that sit on film.
- **Don't** add a second typeface or use weights outside 400, 600 and 800.
- **Don't** use 01 to 04 numbering outside a real ordered sequence (the menu and the steps), and never as a label above a heading.
- **Don't** upscale any film, poster or photo.
- **Don't** repeat a clip, a moment or a dish anywhere on the page.
- **Don't** use stock in Work, the photos, the wide hero or contact.
- **Don't** name the businesses filmed or show their logos.
- **Don't** blur or paint out the CircleMotion mark.
- **Don't** put type over film without a scrim or gradient, and don't darken the hero film more than its type needs.
- **Don't** bring back a visible films toggle; tap-to-pause and the keyboard control replace it.
- **Don't** show the header links under 700px; the menu sheet carries them and the dock carries the action.
