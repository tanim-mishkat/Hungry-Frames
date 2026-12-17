---
name: Hungry Frames
description: Food video and photos for London restaurants, shown one tall frame at a time.
colors:
  ground: "#f6f7f8"
  ink: "#0e1012"
  ink-soft: "#565c63"
  rule: "#d8dce0"
  cherry: "#9e1018"
  cherry-deep: "#7f0b13"
  white: "#ffffff"
typography:
  display:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "min(25.5vw, 17svh)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.75rem, 7vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2rem, 4.1vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.032em"
  title:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.25rem, 3.4vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.035em"
  large:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.012em"
  body:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: "'Special Gothic', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  none: "0px"
spacing:
  margin-phone: "20px"
  margin: "clamp(28px, 2.8vw, 48px)"
  gap-phone: "12px"
  gap: "clamp(14px, 1.7vw, 24px)"
  section: "clamp(112px, 15vw, 232px)"
components:
  button-primary:
    backgroundColor: "{colors.cherry}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 28px 0 24px"
    height: "60px"
  button-primary-hover:
    backgroundColor: "{colors.cherry-deep}"
  button-primary-active:
    backgroundColor: "{colors.ink}"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cherry}"
    rounded: "{rounded.none}"
    padding: "0 28px 0 24px"
    height: "60px"
  button-light-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 28px 0 24px"
    height: "60px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  text-link:
    textColor: "{colors.cherry}"
    typography: "{typography.large}"
    padding: "10px 0"
  text-link-hover:
    textColor: "{colors.cherry-deep}"
  film-frame:
    backgroundColor: "{colors.rule}"
    rounded: "{rounded.none}"
  film-caption:
    textColor: "{colors.ink-soft}"
    typography: "{typography.small}"
    padding: "14px 0 0"
  placeholder-tag:
    backgroundColor: "{colors.white}"
    textColor: "{colors.cherry}"
    rounded: "{rounded.none}"
    padding: "5px 8px 3px"
---

# Design System: Hungry Frames

## Overview

**Creative North Star: "One Frame Becomes a Month"**

Modern quiet luxury: minimal, precise and restrained. A cool near-white page holds near-black type in one weight, and tall, square-cornered films of real food. The food brings the colour. The interface adds one, a cherry red taken from the footage.

The film frame is the main object. On wide landscape screens it stands at the right margin beside the tagline, holds still as the page scrolls, cuts to the first piece of work, and two more frames slide out from behind it. The second row repeats the move as it rises: its right-hand frame arrives whole, and two more slide out from behind it. On phones the film fills the screen and the work follows as a normal page.

Size and empty space do the work that decoration would do elsewhere.

**Key Characteristics:**

- Cool near-white ground, near-black type, one cherry accent
- One typeface in Regular weight; hierarchy comes from size alone
- Square-cornered films in their own 9:16 or 4:5 shape
- Flat surfaces, with hairlines only between the steps of a list
- One signature move, made twice: frames slide out from behind a frame. Otherwise the page stays still and the films move

## Colors

A cool, quiet neutral set with one saturated red.

### Primary

- **Cherry** (#9e1018): primary buttons, text links, most focus rings, text selection, and the full closing contact field. It was sampled from the Cake clip, as the median of its red pixels. White on cherry measures 8.26:1.
- **Deep Cherry** (#7f0b13): hover state for cherry buttons and links only.

### Neutral

- **Ground** (#f6f7f8): the page, the solid header from 700px, and the plates behind the wordmark and film control on phones.
- **Ink** (#0e1012): headings and main text. Also the pressed state of the primary button, and the hover state of both contact buttons.
- **Soft Ink** (#565c63): captions, supporting copy and the desktop film control. It measures 6.30:1 on the ground.
- **Rule** (#d8dce0): hairlines between steps, and the film frame before its poster loads.
- **White** (#ffffff): type over film or cherry, the light button, and focus rings on cherry. Never the page background.

### Named Rules

**The One Cherry Rule.** Cherry marks an action or fills the closing contact field. It is never decoration, and no second accent joins it.

**The Food Brings the Colour Rule.** Cream and gold are banned from the interface palette. They are welcome inside the footage, where they belong to the food.

## Typography

**Display, Body and Label Font:** Special Gothic (with Helvetica Neue, Arial, sans-serif). It has an open licence and is self-hosted as a variable file with a Latin subset. Only Regular (400) is declared and used.

**Character:** a plain, slightly narrow grotesque, set very large and tight for headings and left alone for reading.

### Hierarchy

- **Display** (400, line-height 0.88, -0.04em): the tagline, on three lines. Phones use `min(25.5vw, 17svh)`. From 700px it is `min(25svh, (lead height - 112px) / 2.64, left column / 3.3, 15.5rem)`, so it always fits beside the frame.
- **Headline** (400, line-height 0.96, -0.04em): section headings. Two run larger: the hospitality statement (`clamp(4rem, 9.2vw, 9.25rem)` from 700px) and the contact heading (`clamp(3.75rem, 11vw, 11rem)`, line-height 0.9). "Selected work" runs smaller from 700px (`clamp(2rem, 3.6vw, 3.5rem)`).
- **Statement** (400, line-height 1.06, -0.032em): the package contents in one sentence.
- **Title** (400, line-height 1, -0.035em): the name of each monthly step.
- **Large** (400, line-height 1.3, -0.012em): supporting paragraphs and text links.
- **Body** (400, line-height 1.45): navigation, button labels and supporting copy. Short notes are held to 30 to 34 characters a line where a measure is set.
- **Small** (400, line-height 1.35): captions, film control, placeholder tag and footer.

The offer beside the tagline has its own size: 1.5rem on phones and `clamp(1.375rem, 2.1vw, 2rem)` from 700px, at line-height 1.22 and -0.015em.

### Named Rules

**The One Weight Rule.** Everything is Regular. If something needs more emphasis, change its size or the space around it.

**The Plain Type Rule.** Type is never curved, outlined or chunky.

## Layout

Phone first, with one main breakpoint at 700px and an adjustment for 700px to 959px. Content is capped at 1560px plus the page margins, or 1320px on screens of 1.5x density and up. The package strip alone runs the full width of the window.

- **Margins and gaps:** 20px margins and 12px gaps on phones; `clamp(28px, 2.8vw, 48px)` and `clamp(14px, 1.7vw, 24px)` from 700px.
- **Section space:** `clamp(112px, 15vw, 232px)` above each main section.
- **Header:** 64px on phones, where it sits over the film, on two small plates, and scrolls away. From 700px it is 72px, fixed and solid.
- **Opening, from 700px:** the tagline is on the left, with the offer and button side by side beneath it. They stack between 700px and 959px in portrait. The 9:16 lead frame is on the right; its height is the smallest of `100svh - header - 40px`, 900px (800px on screens of 1.5x density and up), and `38vw * 16 / 9`.
- **Wall, from 700px:** the first row sets cocktails and prawns (34fr to 63fr) beside the lead frame, all standing on one bottom line. The second row is 31fr, 33fr and 29fr, aligned at the top.
- **Wall on phones:** steak and prawns take full rows; the other four sit in pairs.
- **Package strip:** 20 stills with 4px gaps, five across on phones and ten across from 700px.

### Named Rules

**The Sharp Frame Rule.** Never enlarge a clip past the size where it stays sharp. The lead frame stops at 900px tall, or 800px on screens of 1.5x density and up, because its film is 720px wide. The contact film stops at 720px tall and the month film at 420px wide from 700px. On screens of 1.5x density and up, no main film is stretched beyond 1.25x its own pixels.

**The One Line Rule.** On wide landscape screens, the lead frame and the first row of work share one bottom edge, and the second row shares one top edge, during the movement and at rest.

## Elevation & Depth

Flat. There are no drop shadows on surfaces. Depth comes from frames passing in front of one another, and the only layers are the header, the phone button and the sliding films. Within a row, the frame that others slide out from is always on top.

### Shadow Vocabulary

- **Type on film** (`filter: drop-shadow(0 0 3px rgb(20 6 4 / 0.75)) drop-shadow(0 0 12px rgb(20 6 4 / 0.9))`): phones only, on the tagline and the offer. It keeps white type readable over bright flames without dimming the film. It is a filter on each whole block, so one line's shadow never greys the line above.
- **Frame parting:** a solid margin of page colour from 700px, so frames separate cleanly as they pass. The lead frame uses `box-shadow: 0 0 0 var(--gap) var(--ground)`. Sliding frames sit on one sheet of page colour (`.wall .film::before`), so no hairline shows at their edges. It is spacing, not a shadow.

The film itself is never tinted or dimmed. Small controls over it sit on solid ground-coloured plates instead.

## Shapes

Every corner is square: frames, buttons, tags and the contact field. Films keep their own proportions, 9:16 or 4:5; in short windows the cocktail and prawn frames are cropped to stay below the lead frame's height, and the phone opening is cropped to fill the screen. The strip crops every still to 9:16. Lines are 1px. Icons are 22px drawn outlines with a 1.6 stroke, rounded ends and the colour of their text.

### Named Rules

**The Square Corner Rule.** No rounded corners on any surface.

**The No Box Rule.** Content sits directly on the page. No cards, and never a card inside a card. The header plates on phones are the one exception, because they sit over moving film.

## Components

### Buttons

Solid, square and calm.

- **Shape:** square corners, at least 60px tall, padding 0 28px 0 24px, with a 12px gap between icon and label.
- **Primary:** white on cherry. Deep cherry on hover, ink when pressed. Colours change over 0.2s.
- **On cherry:** a white button with cherry text for WhatsApp, and a transparent one with a 1px white inner line for the call. Both turn ink with white text on hover and when pressed.
- **Focus:** the cherry and line buttons carry a 2px white ring inside the control, 7px in from its edge, so it stays clear over film. The light button has a white ring 4px outside it.
- **Width:** full width on phones. From 700px the hero button fits its label, and the contact buttons match the width of the number beneath.

### Text link

Cherry, underlined, in the large size. On hover it turns deep cherry and the underline grows from 1px to 2px. Focus is a 2px cherry ring, 4px outside, as for any control without its own rule.

### Navigation

Plain text links, 32px apart, underlined on hover, with the name at the left as a text wordmark (1.25rem, -0.02em). Phones hide the links and show only the wordmark and a pause or play icon, in ink on solid ground-coloured plates. The wordmark's plate has 10px 12px 9px padding and the icon's is 44px square. On those plates, focus is a 2px cherry ring set 4px inside the edge. From 700px the control reads "Pause films" or "Play films" in soft ink.

### Film frame

The signature component: a still with a silent, looping film above it.

- The still shows first. The film is requested only after the page has loaded and the frame is at least 15% on screen. It pauses when it leaves or is fully covered.
- Reduced motion and data saver keep the still. Visitors can still choose "Play films".
- Captions sit 14px below in small soft ink. They describe the food only.

### Opening sequence

The same move made twice. Runs from 700px wide in landscape, driven directly by the scroll position. The layout is always the finished wall; only transforms, opacity and visibility change.

**First row**, measured as progress through the lead frame's hold:

- At 10% the lead film cuts from the hero to the steak.
- Prawns slide out between 30% and 90%, cocktails between 38% and 95%, along the shared bottom line.
- The offer fades between 46% and 58%. The heading and first-row captions appear between 92% and 99%.

**Second row**, measured by how far its top edge has risen up the screen, from 0% at the foot to 100% at the top:

- The gold dumpling frame arrives whole, at the right.
- Cherry slides out from behind it between 8% and 58%, steamer between 20% and 68%, along the shared top line.
- Each of the two captions appears at the very end of its frame's move.

Every slide uses a cubic ease in and out. A frame starts at no more than 96% of the width and height of the one covering it, then grows to full size. With reduced motion or in portrait, nothing slides; the hard cut remains.

On phones, the opening frame draws in from the screen edges to the page margins over half a screen of scrolling, while the type fades. Reduced motion leaves it still.

### Step list

Four steps, each with a 1px rule above. The name is in the title size, with one sentence in soft ink beside it from 960px and beneath it on smaller screens.

### Phone WhatsApp button

A full-width primary button fixed to the foot of the screen below 700px, at least 64px tall plus the safe area. It slides in over 0.45s (`cubic-bezier(0.16, 1, 0.3, 1)`) when neither the hero button nor the contact section is on screen.

### Placeholder tag

A small white label with cherry text beside each unconfirmed number. Numbers live in `src/data/site.ts`. Replace both, then set `isPlaceholder` to `false` to remove the tags.

## Do's and Don'ts

### Do:

- **Do** use only footage and stills from `public/clips`. Make WebPs with `npm run posters` and `npm run stills`, which write the source clip into each file's EXIF.
- **Do** keep cherry (#9e1018) for actions and the closing contact field.
- **Do** set all type in Special Gothic Regular and build hierarchy with size and space.
- **Do** play films only while they are on screen, and show stills for reduced motion.
- **Do** write captions that describe the food only.
- **Do** keep placeholder numbers visibly labelled until the real ones are in `src/data/site.ts`.

### Don't:

- **Don't** use cream or gold as interface colours, or gradients anywhere.
- **Don't** use retro poster styling, or curved, outlined or chunky text.
- **Don't** nest cards, or put content in boxes to separate it. Phone header plates over film are the only exception.
- **Don't** show fake food. Every image is a frame of real footage.
- **Don't** enlarge a clip past the size where it stays sharp.
- **Don't** name a restaurant in a caption.
- **Don't** round corners or add drop shadows to surfaces.
