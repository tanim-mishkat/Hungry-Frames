---
name: Hungry Frames
description: A social media agency's page, led by film. Very few words, set large, on film, ivory, one field of oxblood and black.
colors:
  ink: "#10100e"
  charcoal: "#1b1a17"
  ivory: "#f5f1e8"
  cream: "#fcf9f2"
  oxblood: "#74251f"
  chilli: "#b83226"
  chilli-deep: "#9c281d"
  soft-on-dark: "#a6a198"
  soft-on-paper: "#5f5a50"
typography:
  display:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(6rem, 10.6vw, 9.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  display-phone:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(4.75rem, 23vw, 7.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  offer-line:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "min(13.2vw, 13.5rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  offer-line-phone:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(5.25rem, 25vw, 9rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline-contact:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(4.25rem, 13.4vw, 13.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.03em"
  headline-ads:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(3.25rem, 7vw, 6.75rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(2.875rem, 6.1vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  menu-link:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(3.5rem, 18vw, 5rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  step-title:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 4.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Instrument Serif, Times New Roman, serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  intro:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.35vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.6
  link:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.6
  count:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  small:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "24px"
rounded:
  none: "0"
  control: "2px"
  round: "50%"
spacing:
  pad: "clamp(20px, 6vw, 96px)"
  max: "1400px"
  gap: "clamp(12px, 1.8vw, 28px)"
  wall-gap: "4px"
  header: "64px"
  header-wide: "72px"
  space: "clamp(76px, 9.5vw, 152px)"
components:
  button-primary:
    backgroundColor: "{colors.chilli}"
    textColor: "{colors.cream}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 18px 0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.chilli-deep}"
  button-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 18px 0 22px"
    height: "48px"
  button-cream-hover:
    backgroundColor: "{colors.ivory}"
  link:
    backgroundColor: "transparent"
    typography: "{typography.link}"
    height: "44px"
    padding: "0"
  icon-button:
    backgroundColor: "transparent"
    rounded: "{rounded.control}"
    size: "44px"
    padding: "0"
  header-film:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    height: "{spacing.header}"
  header-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  header-oxblood:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.cream}"
  header-paper:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ink}"
  film:
    backgroundColor: "{colors.charcoal}"
    rounded: "{rounded.none}"
  viewer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  phone-menu:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.menu-link}"
  skip-link:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 18px"
---

# Design System: Hungry Frames

## Overview

**Creative North Star: "The Showreel"**

The name is a working label for this file, not an owner decision. What it stands for is the owner's: Hungry Frames is a social media and content agency that also runs Meta ads, and the page must read that way, not as a cafe or a food business.

The page works like a reel. Each section makes one point in a few very large words, then moves on: film, the offer, the ads, the videos, the photos, the process, the way to get in touch. The offer is 10 videos, 10 photos and Meta ads in a 20-mile radius.

Film and scale do the explaining, so the interface stays quiet. There are no captions, film labels or guiding lines. Colour from the interface is rare: chilli marks what to press and what is recording.

**Key Characteristics:**
- A fixed rhythm of grounds: film hero, ivory offer, oxblood ads, ink videos, ivory photos, ink process, and a dimmed photograph behind contact and footer.
- One short paragraph on the whole page, in the hero.
- Instrument Serif at one weight, up to 13.5rem; the turn in a heading is in italic.
- An edge-to-edge wall of eight portfolio films, with nothing written on or under them, then sixteen stills on ivory.
- The logo's viewfinder comes back as film corners and a recording light.
- One authored motion moment: the ads headline and its radius.

## Colors

Warm black and warm ivory carry the page, with oxblood used once and chilli used sparingly.

### Primary
- **Chilli** (#b83226): the solid button, the recording light in the logo, navigation and film corners, and the ground of selected text.
- **Deep Chilli** (#9c281d): the solid button on hover.

### Secondary
- **Oxblood** (#74251f): the ground of the ads section, and of the header while it passes over it.

### Neutral
- **Ink** (#10100e): the page's base ground, the videos and process grounds, the menu and viewer, the gradients over the hero and contact, and text on ivory and on the cream button.
- **Charcoal** (#1b1a17): what shows behind a film or a process photo before it loads.
- **Ivory** (#f5f1e8): the ground of the offer and photos sections, and the cream button on hover.
- **Cream** (#fcf9f2): text on ink, oxblood, chilli and film; the film corners; and on oxblood the button, the recording lights and the radius drawing.
- **Soft on Dark** (#a6a198): the footer line, and the steps not being read, from 1024px.
- **Soft on Paper** (#5f5a50): the page scrollbar thumb.

Text contrast on flat grounds: cream on ink 18.11:1, cream on oxblood 9.85:1, cream on chilli 5.67:1, ink on ivory 16.90:1, soft on ink 7.41:1, soft on ivory 6.08:1.

### Named Rules

**The Roles Rule.** Components ask for a role, not a colour: `--fg` for text and `--soft` for secondary text. The values on `:root` are for dark ground, and `.paper` swaps them and sets ivory.

**The Chilli Rule.** Chilli is for actions, the recording light and selection. It is never a section ground or a text colour, and it is not used on oxblood, where it has too little contrast. Cream takes its place there.

**The One Field Rule.** Oxblood is the ground of one section only: the ads.

## Typography

**Display Font:** Instrument Serif (with Times New Roman, serif)
**Body Font:** Manrope (with system-ui, sans-serif)

Both are self-hosted Latin files. Instrument Serif is a deliberate choice, with one weight (400) and an italic. Manrope is a variable font, used at 400, 500 and 600. The serif is set large, tight and light; Manrope stays small and plain beside it.

### Hierarchy
- **Display** (400, clamp(6rem, 10.6vw, 9.5rem), line height 0.86): the hero tagline, on two lines and also held to 24svh. Under 700px it is Display Phone (clamp(4.75rem, 23vw, 7.5rem)), on three lines and held to 15svh.
- **Offer Line** (400, min(13.2vw, 13.5rem), 0.92): "10 videos" and "10 photos", side by side. Under 700px it is Offer Line Phone (clamp(5.25rem, 25vw, 9rem)), one above the other. The number is upright and the word italic.
- **Headline Contact** (400, clamp(4.25rem, 13.4vw, 13.5rem), 0.86): the last heading.
- **Headline Ads** (400, clamp(3.25rem, 7vw, 6.75rem), 0.96): the ads heading.
- **Headline** (400, clamp(2.875rem, 6.1vw, 5.5rem), 0.98): the offer, videos, photos and process headings. All headings have balanced line breaks.
- **Menu Link** (400, clamp(3.5rem, 18vw, 5rem), 1): the phone menu.
- **Step Title** (400, clamp(1.5rem, 4.6vw, 4rem), 1.1): the four process steps.
- **Wordmark** (400, 1.625rem, 1): the name in the header.
- **Intro** (400, clamp(1.0625rem, 1.35vw, 1.1875rem), 1.5): the hero paragraph, 27rem wide at most.
- **Body** (400, 1.0625rem, 1.6): the base text size.
- **Button** (600) and **Link** (500), both 0.9375rem: actions and navigation.
- **Count** (400, 0.9375rem, tabular figures): the film's place in the viewer, "1 / 8".
- **Small** (400, 0.875rem, 24px): the footer line.

### Named Rules

**The One Turn Rule.** Italic marks the turn in a heading, on its own line: "to drive traffic.", "them hungry." In the hero it is "Action." Away from headings, italic is used for the words in the offer lines, the step being read and a pressed menu link. Size and italic give emphasis; the serif has no bold.

**The Few Words Rule.** A section is a heading and what it points at. No small label above a heading, no caption or label on a film, no line telling the visitor what to do, and no tracked capitals. Descriptions for screen readers go in alt text and `aria-label`.

## Layout

Content sits in one column (`.wrap`) up to 1400px wide, inside side padding of clamp(20px, 6vw, 96px). Most sections take clamp(76px, 9.5vw, 152px) above and below. The breakpoints are 700px and 1024px.

- **Hero:** one screen tall (100svh, at least 600px), with the type in the lower left.
- **Offer:** a heading, then two lines that spread to both edges of the column from 700px.
- **Ads:** the heading and button, with the radius under them. From 1024px they sit side by side in a 7 to 5 split.
- **Videos:** the wall runs edge to edge, up to 1920px, with 4px between films. Two columns, four from 700px, every film cropped to 4:5. It has no space below it, so it meets the next section.
- **Photos:** sixteen stills, 4:5, inside the column, with gaps of clamp(8px, 1.2vw, 18px). Two columns, four from 700px, where four large ones take 2 by 2 cells: the first at top left, the second on the right of the next band, and the last two side by side to close the grid. Order matters, and no cell is left empty.
- **Process:** a two-column grid of photo and title. From 1024px the photos share one frame on the left, seven of twelve columns wide, and the four titles share its height on the right.
- **Contact:** fills the last screen over a photograph, with its content centred in height. The footer is one copyright line, 64px tall, over the foot of the same picture.

Jump links land on the section's edge, because each section brings its own top space and the header takes its ground.

### Named Rules

**The Own Pixels Rule.** Below the hero, films and photos are never shown wider than their own pixels: the wall stops at 1920px, a large still at 691px, a small one at 337px, the process frame at about 805px, and a film in the viewer at its own size. Two pictures are exceptions, because they always fill the screen: the hero film, which a window wider than 1920px or taller than 1080px stretches, and the photo behind contact, which is 2560px wide.

## Elevation & Depth

The page is flat and has no shadows. Depth comes from the change of ground and from the gradients over the hero film and the contact photograph.

### Film Gradients
- **Hero, 700px and wider:** up from the bottom in ink at 0.86, 0.7 (20%), 0.26 (46%) and clear at 66%, plus a radial from the lower left at 0.62, 0.56 (70%) and clear.
- **Hero, under 700px:** up from the bottom at 0.88, 0.74 (30%), 0.62 (52%), 0.46 (68%) and clear at 92%.
- **Behind the header, over the hero:** down from the top at 0.7, 0.58 (56px) and clear at 168px.
- **Contact and footer:** from left to right in ink at 0.84, 0.62 (60%) and 0.3, with solid ink at the top that clears at 24%, and 0.8 at the foot, rising from 70%. The worst pixel behind a letter leaves 5.0:1 for the headline, 5.46:1 for the phone number and 6.16:1 for the copyright line.

### Named Rules

**The Dark Only Behind Type Rule.** The hero gradient is strongest behind the type and the header, and clears towards the rest of the picture. Judge it on the worst frame of the whole film: 3:1 for display type and 4.5:1 for small text. The headline's worst case is 3.37:1, at 1440px, and small text is 5.0:1 or better. Measure with docs/VERIFY.md, section 4.

## Shapes

Films, photos and sections have square corners (0). Buttons and the focus outline are barely softened (2px). Full circles (50%) are for the recording light, and circles draw the ad radius.

Nothing is boxed or ruled. Icons are drawn as outlines on a 24-unit grid with a 1.5 stroke and round ends, and only appear on controls and actions.

**The viewfinder.** The logo is four corner brackets with a bite out of the top-right one and a recording light inside. It repeats in two places: 26px by 2px cream corners, with a 9px light in the top left, that close around a portfolio film on hover or keyboard focus; and a 6px light beside the navigation link for the section being read.

## Components

### Buttons
One solid button, small and plain, for WhatsApp and pricing.
- **Shape:** 48px tall, corners barely softened (2px), padding 0 18px 0 22px, with a 10px gap before its 18px arrow.
- **Primary:** cream on chilli, Manrope 600. It turns deep chilli on hover.
- **Cream:** ink on cream, for oxblood ground only. It turns ivory on hover.
- **Hover / Active / Focus:** the ground changes over 0.22s and the arrow moves 2px up and out. Pressed, the button drops 1px. Focus is a 2px outline in `--fg`, 4px away.

### Links
Text with a 1px underline, in a target at least 44px tall. It carries the phone number in the contact section and the phone menu.
- **Hover:** the underline leaves to the right and redraws from the left over 0.6s.

### Icon Buttons
A 44px target with a 22px icon and no ground, for sound, close, previous and next. The icon grows to 1.12 on hover. The sound button swaps its icon: waves when sound is on, a cross when it is off.

### Navigation
- **Header:** fixed, 64px tall, 72px from 1024px. It is clear over the hero until the hero's own type reaches it, then takes ink, and after that the ground of the section under it (ink, oxblood or ivory), over 0.35s. On oxblood its recording lights turn cream.
- **Links:** Manrope 500 at 0.9375rem. From 700px, "Services" and "Work" sit 40px apart in the centre, with the wordmark on the left, and the sound button and "Let's talk" on the right. Hover draws a 1px underline from the left.
- **Phone menu (under 700px):** two 1.5px lines meet in an X and an ink sheet opens as a circle from the button. Three serif links rise from masks, then the WhatsApp button and phone number follow. Escape, the button or any link to a section closes it.

### Films
- **Picture:** square corners on charcoal. The poster shows until the video is playing, then the video fades in over 0.5s.
- **Portfolio films:** the whole film is the button that opens the viewer, and the viewfinder closes in on hover or focus. Its name is for screen readers only.
- **Playback:** one film plays at a time: the one under the pointer, or the one nearest the middle of the screen. The wall counts as one, and its films on screen take turns. A film counts as on screen at 35% visible. Reduced motion and data saver stay on posters. Page films carry no pause control, by the owner's decision.
- **Sources:** the portfolio shows our own footage only, as films and as stills. Copyright-free stock is allowed for process and agency imagery, and is used in the hero, in the steps and behind contact.

### Sound
One soundtrack for the page, separate from the films, which are silent. The hero has none, and no sound button: both come in once the hero has left the lower half of the screen, the button over 0.3s. Below it, sound is on by default, except with reduced motion or data saver. Browsers refuse sound before the first press, so it starts with that press and fades up over 1.2s. The files themselves are cut quiet (-24 LUFS), because iPhones ignore a volume set in script. The button in the header turns it off, and the choice is remembered. The button shows sound as off until it has really started.

### Viewer
A full-screen dialog on ink: sound and close on top, one film in the middle, then previous, the count and next.
- **Behaviour:** the film loops with its own soundtrack, always on when a film is opened, even if the page is muted, and at full volume in 0.25s. Its sound button mutes the film and the page. Arrow keys or a sideways swipe change film. Pressing the film or Space pauses picture and sound. Escape, close or a press beside the film closes it, and the page's soundtrack returns.

### Radius
The signature drawing: a restaurant at the centre of three faint rings, with 64 people around it, all in cream. Every 5s a ring spreads from the centre, and each person lights up as it passes. It runs only while on screen, is hidden from screen readers, and stays a still drawing with reduced motion.

### Steps
Four short sentences, each with a 3:2 photo. Under 1024px each step shows its own photo above its title. From 1024px all four share one frame, and the step being read, or pointed at, shows its photo over 0.6s and turns its title from soft to full colour and italic.

### Stills
Sixteen photographs, each a frame of our own footage from a moment no film uses. Square corners, no caption, no hover and nothing to press: they are there to be looked at.

### Motion
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for interface changes; expo out for type that rises from a mask.
- **The authored moment:** the ads headline rises line by line from masks, once (0.9s, 0.08s apart), with the radius ripple.
- **Hero:** the headline rises 24px on load (0.9s), and the copy follows 0.12s later.
- **Everything else** is playback or a response to the visitor: hover, focus, the menu, the viewer and the step being read. There are no scroll scenes and no other reveals. Scrolling is smoothed.

**The Finished Page Rule.** The CSS layout is the finished page, and scripts only add start states. With reduced motion, everything is in place, smooth scrolling is off, CSS animations are removed and transitions are near instant.

## Do's and Don'ts

### Do:
- **Do** read as a social media agency: show the making, the phone, the screen and the ads, as well as the food.
- **Do** use `--fg` and `--soft` for text, and add `.paper` for an ivory section.
- **Do** give each new section a `data-tone` (film, ink, oxblood or paper), so the header can take its ground.
- **Do** use the cream button and cream lights on oxblood.
- **Do** keep every press target at least 44px tall.
- **Do** put film and photo descriptions in alt text and `aria-label`.
- **Do** re-run the whole-film contrast check after any change to the hero film, its gradient or its type.
- **Do** set hidden start states in scripts, so content still shows without them.

### Don't:
- **Don't** add captions, film labels, guiding text or explanatory paragraphs.
- **Don't** put a label above a heading, and don't set text in tracked capitals.
- **Don't** lighten the hero gradient without measuring. The headline's worst case is 3.37:1 and it needs 3:1.
- **Don't** set Instrument Serif in bold. It has one weight.
- **Don't** round the corners of films or photos.
- **Don't** use chilli as a section ground, for text or on oxblood, or oxblood for a second section.
- **Don't** put stock in the portfolio, in the videos or the photos.
- **Don't** play two films or two soundtracks at once.
- **Don't** add a pause control to the page films.
- **Don't** show a film or photo wider than its own pixels, except the two that fill a screen.
- **Don't** add shadows.
- **Don't** add a second authored motion moment or a scroll scene.
