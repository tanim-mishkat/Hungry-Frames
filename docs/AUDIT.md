# Latest audit

**Visual and technical audit of the live site**, 2026-12-18. Commit `2f43e65`, https://hungry-frames.vercel.app.
- **How:** done in Chrome (Claude in Chrome) at 1440, 1087 and 502 px wide. Contrast was measured across the whole film loop with the `sweep()` snippet in [VERIFY.md](VERIFY.md#4-contrast-over-film), and the Impeccable detector was run on `src/`.
- **Method:** the impeccable `audit` playbook. It documents findings and fixes nothing. Each finding is a task in [TASKS.md](TASKS.md).
- **Replacing it:** when you audit again, overwrite this file. Git keeps the history.
- **Status since then (2026-12-18):** the page below the hero was rebuilt and shipped as `7d71b6c`, and this audit has not been re-run.
  - T-02 (header after a jump) is fixed.
  - T-04 (the films toggle) is superseded; the toggle is gone.
  - T-05 (DESIGN.md drift) is done.
  - T-01 and T-03 (hero contrast) are still open: the hero did not change.
  - Re-audit the shipped page before the next large change.
- **Overtaken:** the page was then redesigned whole (D-30), so everything below describes a site that no longer exists. Kept until the next audit replaces it.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | The hero offer line drops to 3.7:1 over bright frames at about 1000–1260 px wide |
| 2 | Performance | 3 | Films load only on screen. The desktop hero film (1.5 MB) is the main first-view cost. |
| 3 | Theming | 3 | Tokens throughout. A few literal shadow colours. |
| 4 | Responsive Design | 3 | No sideways scroll found. The phone films toggle is 40 px (passes AA, under 44 px). |
| 5 | Implementation Integrity | 3 | Coherent system. The header stays clear after a jump to a section. |
| **Total** | | **15/20** | **Good** |

## Implementation Integrity Verdict

**Pass.** The page expresses one product-specific system:
- a dark ground, with real food footage as the only colour
- one red for actions
- Inter 800 headlines
- the ledger-enforced rule that no moment or dish repeats

The detector found nothing beyond 7 advisories, all of them DESIGN.md not listing type sizes and shadow colours that the CSS uses. That is documentation drift, not visual drift. There is one verified behaviour bug (the header, P2).

## Executive Summary

- Audit Health Score: **15/20 (Good)**
- Issues: **P0 0 · P1 1 · P2 1 · P3 3**
- Top issues:
  1. The hero offer line falls below AA contrast on bright frames at mid widths (P1).
  2. The header stays transparent after a jump to a section, so a strip of hero film and the "See the work" cue show inside it (P2).
- Next: fix T-01 and T-02, then a final polish pass.

## Detailed Findings by Severity

### [P1] Hero offer line contrast at mid widths
- **Location:** `src/styles/global.css` `.hero p` (around line 247): `clamp(1.1875rem, 1.9vw, 1.5rem)`, weight 600, 90% white, over `hero-wide`.
- **Category:** Accessibility
- **Impact:** at 1087 px the line renders at 20.7 px. That is normal text under WCAG: below 24 px, and 600 does not count as bold. Over the brightest frames, the white plates and the chocolate-dome pour, it reaches only **3.71:1**, and **5 of 24 sampled frames** are below 4.5:1.
  - At 1440 px it renders at 24 px, so it is large text, and its 3.71:1 worst case passes 3:1.
  - Phones in portrait get `hero-tall`, which is dark. They measured about 16:1 earlier the same day.
- **Measurement caveat:** the sweep models the 52% scrim but ignores `.hero-copy`'s text-shadow, so real contrast is slightly higher. 700–999 px landscape (19 px text) was not measured and is likely similar.
- **WCAG/Standard:** 1.4.3 Contrast (Minimum), AA.
- **Recommendation:** pick one. Make the line full white; or let it reach 24 px from about 1000 px wide; or deepen the scrim only behind the copy block, which needs owner sign-off because DESIGN.md says "Scrim Not Shadow". Re-run the sweep afterwards.
- **Suggested command:** `/impeccable typeset`

### [P2] Header stays transparent after jumping to a section
- **Location:** `src/scripts/chrome.ts` lines 1–11. The observer's `rootMargin` is `-${header.offsetHeight}px`, and `global.css` line 36 sets `scroll-padding-top: var(--header)`.
- **Category:** Implementation Integrity
- **Impact:** clicking "Work" or "See the work", the most likely first clicks, scrolls so that the hero's bottom edge lands exactly on the header's bottom edge. An edge-touching intersection still reports `isIntersecting: true`, so `.is-solid` is never added. The header bar then shows the last 88 px of the hero film, with the "See the work" cue inside it, above the Work heading. It corrects itself after the first scroll. Measured: `solid: false`, `heroBottom: 88`, `headerH: 88`, `scrollY: 610`.
- **Recommendation:** make the boundary inclusive. Either use a `rootMargin` one pixel larger (`-${offsetHeight + 1}px`), or watch a 1 px sentinel at the foot of the hero.
- **Suggested command:** `/impeccable harden`

### [P3] Nav link contrast over the hero is marginal
- **Location:** `.header nav a` over `hero-wide` at 1440 px.
- **Category:** Accessibility
- **Impact:** "How it works" measured 4.44:1 in 1 of 24 frames. The header's text-shadow is not counted, so in practice it is at or just over 4.5:1. Watch it after any scrim or film change.
- **Suggested command:** `/impeccable polish`

### [P3] Phone films toggle is 40 × 40 px
- **Location:** `src/styles/global.css` `.films-toggle` (lines 137–158).
- **Category:** Responsive
- **Impact:** it passes WCAG 2.5.8 AA (24 px), but it is under the 44 px touch guidance. It is the only control in the phone header.
- **Suggested command:** `/impeccable adapt`

### [P3] DESIGN.md does not list some sizes and colours the CSS uses
- **Location:** `global.css` lines 116, 271, 420, 437, 449, 466 and 471.
  - Sizes: 1.25rem, 1.125rem, and fluid endpoints 1.0625rem, 1.75rem and 2.75rem.
  - Colours: `rgb(0 0 0 / 0.4)` and `rgb(0 0 0 / 0.5)` text-shadows.
- **Category:** Implementation Integrity (detector advisories)
- **Impact:** none for visitors. Agents reading DESIGN.md get an incomplete type ramp.
- **Suggested command:** `/impeccable document`

## Patterns & Systemic Issues

- **Contrast over film:** every contrast risk sits over film, and each one depends on which frame is showing. Single screenshots miss it. Sweep the whole loop after any film, scrim or type change.
- **Text-shadows:** they use literal black values outside the token set. They are deliberate and subtle, but undocumented.

## Positive Findings

- **Hero headline:** at least 4.18:1 on every sampled frame, against 3:1 needed for large text. The wordmark measured at least 12.7:1, and the scroll cue at least 8.7:1 (same-day measurement).
- **Films:**
  - They play only on screen, and pause with reduced motion or data saver.
  - The films toggle works.
  - Posters are responsive WebP, 740 KB in all.
  - The phone hero film is 468 KB, against 1.5 MB on desktop.
- **Keyboard:** the skip link appears on first Tab at the top left. Every control shows a 2 px white focus ring with an offset.
- **Responsive:**
  - No sideways scroll: measured at 502 px here, and at 768 and 1024 px earlier the same day. None visible at 1087 or 1440 px.
  - The phone header reduces to the wordmark and the toggle.
  - The WhatsApp dock appears only when no other WhatsApp button is on screen, and the footer leaves room for it.
- **Errors:** no console errors in this pass. The earlier same-day sweep (desktop, phone, reduced motion, no JavaScript) also found none.
- **Content:**
  - Real footage throughout.
  - No business names.
  - No repeated moment or dish.
  - British English.
  - Enquiries go only by WhatsApp and phone.

## Limits of this pass

- Chrome will not size a window below about 500 px, so phone layout was checked at 502 px. 390 px was checked earlier the same day with a headless browser.
- Network loading was judged from code and the earlier sweep. It was not re-measured here.
- Touch gestures: the page has no custom gestures, so there were none to exercise.

## Recommended Actions

1. **[P1] `/impeccable typeset`:** lift the hero offer line to AA at 1000–1260 px (T-01).
2. **[P2] `/impeccable harden`:** make the header turn solid when a jump lands exactly at the hero's foot (T-02).
3. **[P3] `/impeccable adapt`:** make the phone films toggle 44 px (T-04).
4. **[P3] `/impeccable document`:** add the missing type steps and shadow colours to DESIGN.md (T-05).
5. **`/impeccable polish`:** a final pass after the fixes, then re-run this audit.
