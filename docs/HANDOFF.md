# Handoff

Where the project stands, what changed last and what to do next. Read [AGENTS.md](../AGENTS.md) first for the rules. **Update the "Last session" block before you stop.**

## State

- **Live:** https://hungry-frames.vercel.app now serves the checked December 22 release `d3a7547`. GitHub CLI is authenticated through the macOS keyring as `sakib-ui` with repository write access. Vercel deployed successfully through the existing Git integration. Follow-up `c96292f` fixes a responsive poster-loading race found during production verification and is also deployed. No custom domain yet.
- **Current local page:** playing hero with the audience and headline over the film, explaining nearby diners and table bookings, with an ivory campaign-plan enquiry, a package shortcut and WhatsApp mark inside the hero action, an open gallery of ten films, booking disclosures and services (D-65, D-67, D-69, D-70, D-72).
- **Source:** the December 22 release and follow-up are published on GitHub `main`; the working tree is on `main`.
- **Waiting on the owner:** T-13 (real phones), T-14 (logo), and decisions T-07, T-09 and T-16.

### The page, top to bottom

`src/layouts/Base.astro` holds the head, header, phone menu, hero, footer and dock. `src/pages/index.astro` holds the sections in between.

| Section | Content | Media |
|---|---|---|
| Header | Mark and wordmark, with Work, Services, How it works and Contact. On phones the menu opens from the right-hand button. | — |
| Phone menu (< 700 px) | Full-screen sheet with a short CSS transition. The page behind is inert while it is open. Escape and links close it. | — |
| Hero | “Bring nearby diners to your tables.” and the audience label sit over the playing film. The supporting paragraph, WhatsApp enquiry and package shortcut sit beneath. The film spans the full container. | `hero-mobile` on phones, `hero-wide` on other screens |
| Work (`#work`) | All ten 6–8 second previews are visible in three bands. Each starts when in view and opens a film with sound when pressed. | dim-sum, grill, valentine-table, chilli-prawns, gold-dumplings, torch, frosting, cherry-lift, seasonal-cakes, heart-cakes |
| Booking journey (`#booking`) | Three native disclosures pair familiar booking problems with ways to fix them. | — |
| Services (`#package`) | Five service descriptions cover photography and film, social management, local Meta campaigns, website and Google Business Profile work. | Six portfolio stills |
| How we work (`#month`) | Plan, Shoot, Launch and Review sit in a grid with the process films. | `step-visit`, `step-film`, `step-deliver`, `step-post` |
| Audience | “For established London restaurants.” The film loops while in view. | `dining-room` |
| Contact (`#contact`) | “Let’s plan your next campaign.” with a WhatsApp enquiry and a phone link. | `bao` |
| Footer | Mark, wordmark, four section links, WhatsApp, Call and Back to top. | — |
| Phone dock | A fixed WhatsApp button under 700 px, shown when no main enquiry is on screen, reading areas clear the bottom strip and the menu and viewer are closed | — |

Every film, photo and source moment is listed in [FOOTAGE.md](FOOTAGE.md). Its "Sound" section covers the audio.

## Last session

**2026-12-22 · Codex · `codex/hero-poster-resize`, publishing and production verification (T-51/T-52)**

- Connected GitHub CLI through the browser after the owner approved its permissions. Confirmed `sakib-ui` has WRITE access. Fast-forwarded main and published `d3a7547`. GitHub reports Vercel deployment success through the existing project integration.
- Verified the live site at 390 and 1440px: mobile menu, previews, full-film playback, mute/next/close, background pause, Contact playback, enquiry destinations and hero action alignment.
- Production resizing exposed a poster-loading race. The hero could defer source switching while a new srcset poster loaded; its one-shot load listener had already been consumed. Keep those listeners active for every poster load. Build and strict script checks pass. The follow-up is deployed successfully. Local resizing switches from the phone to the wide film; all 134 deployed assets match the checked build and video range requests return HTTP 206. T-51/T-52 are complete.
- Detailed QA evidence and remaining upstream dependency entries are in [AUDIT.md](AUDIT.md). Physical-phone verification remains T-13. No secrets or `.env.local` were read.

## Headline over the hero video

**2026-12-22 · Codex · `codex/portfolio-playback`, headline over the hero video**

- The audience label and headline now sit over the lower part of the playing hero. Supporting copy and the WhatsApp enquiry sit below the stage.
- Added a lower gradient for contrast. It fades towards the right on desktop to leave more footage clear. Phones use a taller square stage to fit the caption.
- Build passed. Browser checks cover overlay placement at six viewports, muted autoplay and navigation. Contrast sampled at four source moments per viewport passed the large and small text requirements.
- Production still requires GitHub authentication.

## Video-first hero

**2026-12-22 · Codex · `codex/portfolio-playback`, video-first hero**

- Moved the hero film before the heading in the document and visual order. The audience label, headline, paragraph and WhatsApp CTA now sit below the video on every screen size.
- Short phone landscape now uses the same stacked order with a wide film. Desktop retains the two-column copy band beneath the video.
- Build passed. Chrome verified video-before-copy order at six viewports, silent autoplay on mobile and desktop, the WhatsApp destination and package navigation. Production still requires GitHub authentication.

## Wider desktop hero and WhatsApp CTA

**2026-12-22 · Codex · `codex/portfolio-playback`, wider desktop hero and WhatsApp CTA**

- The hero button uses the existing WhatsApp mark inside the action. The separate hero channel line is removed.
- From 850px the headline and enquiry copy form a row above a full-width 21:9 film. The existing encoded footage stays within its output dimensions.
- Build passed. Chrome checked six layouts, the CTA destination, the package shortcut and silent autoplay on desktop and phones. Reviewed the widescreen framing at all four hero shots.
- Production still requires GitHub authentication.

## Mobile clarity and smaller play cues

**2026-12-22 · Codex · `codex/portfolio-playback`, mobile clarity and smaller play cues**

- Added the audience above the hero heading, “What’s included” linking directly to Services and the existing WhatsApp cue under the first CTA.
- Contact now uses Tuesday dinner as a concrete goal. The WhatsApp draft prompts for weekday lunch or a seasonal menu.
- Gallery play circles are 40px with 18px glyphs. The whole film tile remains the link.
- The dock watches a bottom reading strip and hides before it can cover protected text, gallery captions or the footer. It also responds to viewport resizing.
- Build and strict TypeScript checks passed. Chrome checked all additions at six viewports, followed the package shortcut, swept the mobile page for dock overlap and verified viewer and menu behaviour. Production still requires GitHub authentication.

## TikTok hero line

**2026-12-22 · Codex · `codex/portfolio-playback`, TikTok hero line**

- Added the owner’s TikTok positioning to the hero paragraph, connecting the chase for views with the goal of table bookings.
- Build passed. Checked the hero paragraph and action sizing at six viewports, including 320px and short landscape. Production still requires GitHub authentication.

## Concise booking copy

**2026-12-22 · Codex · `codex/portfolio-playback`, concise booking copy**

- The hero now names the booking goal and explains content, local ads, the website and Google in one short paragraph. Booking answers address quieter services, finding the menu and reserving on mobile.
- Services and the monthly process describe the actual work. Contact asks for the venue and service and explains that the team will suggest a campaign and how to run it.
- The owner confirmed the site supports face-to-face outreach, with no case studies or testimonials available and BTS and a VSL planned later. Recorded these facts in PRODUCT.md.
- Build passed. Chrome checked text and action sizing at 320, 390, 568 landscape, 768, 1024 and 1440px, with visual review of the main sections. Production still requires GitHub authentication.

## Silent hero loop

**2026-12-22 · Codex · `codex/portfolio-playback`, silent hero loop**

- Both hero renditions now use the existing ambient loop behaviour. They autoplay silently while visible and respect reduced motion, Data Saver and pause controls.
- Build passed. Chrome verified automatic silent playback and a natural loop at 390px and 1440px, plus reduced motion and off-screen loading. Production still requires GitHub authentication.

## Minimal hero direction

**2026-12-22 · Codex · `codex/portfolio-playback`, minimal hero direction**

- The owner rejected the decorated hero. Simplified the layout to Inter, one ivory action and a separate film, with copy first on phones.
- Kept the open ten-film gallery as the second section. Rechecked six viewport sizes, all ten previews, the tenth full film, JavaScript-disabled links and Contact playback on a throttled connection.
- Local build and strict TypeScript checks passed. GitHub authentication still blocks publishing. Real-phone checks remain open.

## Campaign-plan enquiry and open gallery

**2026-12-22 · Codex · `codex/portfolio-playback`, campaign-plan CTA and open gallery**

- Rebuilt the hero around the dessert pour and added a champagne enquiry action. The CTA asks for the venue and the service the owner wants to fill so the team can suggest a first campaign.
- Removed the extra gallery step. Rechecked all ten previews in Chrome, the tenth full film, the direct links with JavaScript disabled and the direct Contact route on a throttled mobile connection.
- Local checks covered six viewports. Production still requires GitHub authentication.

## Enquiry actions and initial loading

**2026-12-22 · Codex · `codex/portfolio-playback`, enquiry actions and initial loading**

- Work is the second section. Three featured clips autoplay in view and seven more sit behind a native disclosure. The viewer still includes all ten. The new enquiry links lead to the existing WhatsApp number.
- The phone hero video dropped from 911 KB to 328 KB. The menu now uses CSS and the shipped JavaScript dropped from about 79 KB to 8 KB. No gallery video is requested from a closed disclosure.
- Chrome checks covered six viewports, pricing and enquiry destinations, expanded previews and full films, mobile navigation, direct Contact on a throttled connection, reduced motion and script-disabled links. Production requires GitHub authentication.

## Homepage and playback refinement

**2026-12-22 · Codex · `codex/portfolio-playback`, homepage and playback refinement**

- Rewrote and shortened the copy, rebuilt the hero around a quieter service and replaced the booking steps with native disclosures. Added the WhatsApp mark from [Meta’s brand resource centre](https://www.meta.com/en-gb/brand/resources/whatsapp/whatsapp-brand/).
- Removed the visible preview toggle and kept the keyboard films control. The lower films load nearby, dissolve as they loop and keep posters in place before playback. Together they are 54% smaller. Removed scroll pinning and the scroll animation bundle.
- Chrome verified the layout at 320, 390, 568 landscape, 768, 1024 and 1440 pixels. Tested keyboard disclosures, menu, gallery pause and resume, viewer entry and exit, reduced motion and playback on a throttled mobile connection. The direct Contact link leaves the off-screen hero unloaded.
- Production still requires GitHub authentication. Real iPhone and Android checks remain open.

## Restaurant positioning and portfolio edits

**2026-12-22 · Codex · `codex/portfolio-playback`, restaurant positioning and portfolio edits**

- The homepage now targets established London restaurant operators. `PRODUCT.md` records the booking journey, the service scope and the distinction between booking clicks and completed reservations.
- Reviewed all ten films. Valentine now goes from the steamer reveal through dinner to a single pullback. Cinnamon rolls now move from preparation to baking and coffee before closing on service. The ten exports run 14–31 seconds with sound and a gentle close.
- Production still requires GitHub authentication. Test the funnel and playback on real phones after deploying.

## Continuous footage and mobile player fit

**2026-12-22 · Codex · `codex/portfolio-playback`, continuous footage and mobile player fit**

- All ten full films were re-exported. Crops and moving inserts from each original cover the previous title cards while retaining the full runtime and original soundtrack. The seasonal cakes preview and poster use a tighter crop.
- The picture, timeline, playback buttons and enquiry link fit independently. The controls move to the side in short landscape windows. Chrome checked phone portrait and landscape, tablet and desktop sizes and sought both reported moments.
- GitHub authentication blocked deployment. Real iPhone and Android playback remains to be checked.

## Simultaneous previews

**2026-12-22 · Codex · `codex/portfolio-playback`, simultaneous previews**

- Each visible Work tile now loops independently. Off-screen previews and previews behind the viewer or menu pause. The full-film viewer and reduced-motion and Data Saver defaults still apply. Chrome verified six previews playing together at 1440 px and both tiles in a phone row at 390 px.

## Full-film gallery update

**2026-12-22 · Codex · `codex/portfolio-playback`, full-film gallery**

- The portfolio now has all ten films at the original running times, with silent 6–8 second previews and full playback on selection. The full MP4s use the reframes and moving inserts in D-60. The original files remain local.
- On phones, content is readable without scroll-timed reveals. The gallery gives each film a visible play cue and full duration. The picker, package pricing and end-of-page contact link to the existing WhatsApp number. The viewer also has a direct enquiry action.
- Chrome checks covered 320, 390, 768, 1024 and 1440 px, the playback switch, preview pause, reduced motion, Data Saver, contact destinations, and full source durations. Production requires an authenticated GitHub push. Real iPhone and Android playback remains to be checked.

## Earlier playback work

**2026-12-22 · Codex · `codex/portfolio-playback`, longer edits**

- All eight portfolio films now run 8.1–14.4 seconds. Recipes and source ranges are recorded in FOOTAGE.md. The home page shows film titles, runtimes and play icons below the posters. The full-screen player holds a poster while loading, previews a scrub before seeking, and exposes a retry if playback fails.
- Verified on local Astro output in Chrome at 390, 768, 1024 and 1440 px and in 844 × 390 landscape. Checked all eight durations, focus, reduced motion, slow network, retry and all encoded frames for isolated flashes. Production and real-device testing still require GitHub access and the relevant devices.


**2026-12-22 · Codex · `codex/portfolio-playback`**

- Recut all eight Work films from their cleared originals, with deliberate endings and runtimes of 4.2–9.9 seconds. Work loads stills first and opens films on request. The ambient films hold their final frame and replay only when requested. The portrait and landscape hero edits are the existing cuts.
- The static Astro build and strict script type check passed. Chrome at 390, 768, 1024 and 1440 px verified the direct Work link, visible posters, selection, sound, seeking, replay and focus return. Also checked the 320 px viewer, menu, Data Saver, reduced motion, no-JavaScript fallback and pinned workflow. No script or HTTP errors in those checks.
- GitHub authentication blocked the push dry run. The branch is local. Check the deployed site and real iPhone and Android devices after an authenticated push. The originals in `_clips/` are local links to the downloaded files and are ignored.

## Previous sessions

**2026-12-19 · Claude Code (Opus 5.5) · `feat/clean-work-films`, merged and pushed to `main`**

**No controls on the page's films (D-55).** The sound and expand buttons are gone, with all the code that played sound on the page. An invisible button still covers each Work film, for taps, the keyboard and screen readers. The full-screen player is unchanged: sound on, with Pause, Next, Previous, Mute and Close.


**Before it, the same day: `feat/bright-phone-hero`, live as `5a0776f`**

The owner gave a standing go-ahead to push finished work (D-54).

1. **Phone hero (D-53):** `hero-tall` is now pasta, egg, salad and pancakes, 1.65 s each, instead of one dark shot of the lamb shank. Free Mixkit stock, at the owner's ask. Licences are in FOOTAGE.md.
2. **`cut.mjs`:** a part can name its own original and crop, and a film can set `fps`.
3. **Overlay on portrait screens:** stronger behind the header, the words and the cue, because the film is twice as bright. The result is about 60% brighter than before. The cue is full white with the offer line's shadow, on every screen.
4. **Checked:** contrast at eight upright sizes from 320 to 820 px and six landscape ones; every frame of the film; tap-to-pause; blocked autoplay; the page at four widths and with reduced motion. No console errors. **Not checked:** real phones (T-13).
5. The phone film is 1.4 MB, up from 0.5 MB. The poster still shows first.

**Earlier the same day (`feat/film-viewer`, live as `914d485`):**

1. **Film viewer (D-51):** pressing a Work film opens it full screen with its sound on. Pause, Next, Previous, Mute and Close, plus a swipe, the arrow keys, Space and Escape. The films outside Work keep tap-to-pause.
2. **Lighter hero (D-52):** gradients only where text sits, instead of one flat 52% scrim. Contrast was measured around each letter, at 24 moments of the loop. This also settles T-01 and T-03.
3. **Reviewed** by `reviewer`; every fix applied. The main ones: a tap beside the film could press the page underneath, Mute was cut off at 320 px, and with reduced motion a film started by its sound button could not be stopped.
4. **Checked:** every viewer control at 360, 390, 768, 844×390, 1024 and 1440 px; the sound buttons; tap-to-pause; the month scene; the page at four widths and with reduced motion. No console errors. **Not checked:** real phones (T-13).

**Just before, the same day (`feat/stills-and-step-films`, live as `b6b64a1`):** sixteen better stills (D-50), a film behind each month step (D-49), clean loops for `bao` and `frosting` (T-25), media URLs with a version, and 1080p films re-encoded for phone decoders because the hero froze on the owner's phone (T-28, not confirmed on the phone yet).

PRODUCT.md's "Look" section still describes the undone page; only the owner may change it.

## Next steps (in order)

1. **T-28, owner:** does the hero film now play on your phone?
2. **T-13:** check on a real iPhone (Safari) and an Android phone. Watch that only the visible month step plays.
3. **T-18, owner:** footage of the team at work would replace the stock.
4. **T-14, owner:** approve the logo, or ask for another round.
5. T-15, then decisions T-07, T-09 and T-16.

## Environment

**Owner's machine**
- Windows 11, with Git Bash and PowerShell. Low on RAM: run one ffmpeg or headless-browser job at a time.
- Node 22.23 (Astro 7 needs 22 or newer).
- ffmpeg was installed by winget and is **not on PATH**. The export line is in [FOOTAGE.md](FOOTAGE.md#how-to-add-or-change-media).

**Originals**
- They exist only in `_clips/` on the owner's machine. A fresh clone has no `_clips/`.
- `npm run cut` then fails, but building and editing the page still work, because the web media is committed.

**Vercel**
- Project `hungry-frames`, on the owner's account, connected to `tanim-mishkat/Hungry-Frames`.
- `.env.local` holds a Vercel token: never read or print it.
- Reads are fine. Any change needs the owner.

**Impeccable**
- The skill and subagents are committed in `.claude/`.
- Its local state (`.impeccable/review/`, `mocks/`, `questions/`, `hook.cache.json`) is ignored by Git and exists only on the machine that made it.
- Tracked: `.impeccable/config.json`, `design.json`, and the page brief `surfaces/src-pages-index-astro.md`.

**Tests**
- The repo has no test suite and no committed browser scripts. That keeps it free of dependencies.
- The checks are described step by step in [VERIFY.md](VERIFY.md), including the headless "scroll-step" capture method and the month-state check, so anyone can repeat them.
- The Playwright scripts used on 2026-12-18 lived in a session scratch folder and are gone. Rebuild them from VERIFY.md §8 if needed, with `playwright-core` driving the installed Chrome (`channel: 'chrome'`).

**Codex CLI**
- It is installed on the owner's machine at `%LOCALAPPDATA%\Programs\OpenAI\Codex\bin\codex`. It was used for the logo.
- Run it with `codex exec --skip-git-repo-check -s workspace-write -C <scratch dir> -`, with the prompt on stdin.

## Gotchas learned the hard way

- **Contrast over film changes frame to frame.** Judge it with the `sweep()` in VERIFY.md, not with a screenshot.
- **Smooth scrolling:** with motion on, Lenis drives scrolling, and a script's `scrollTo` lands at once. CSS `scroll-behavior: smooth` applies only when Lenis is off (`html:not(.lenis)`, so under reduced motion). If a scripted capture lands mid-scroll there, set it to `auto` first.
- **Chrome window width:** Chrome will not size a window below about 500 px. Use device emulation for 390 px.
- **Lazy films in full-page captures:** a full-page capture that never scrolls leaves the films blank, because they load only on screen. Scroll through the page, or capture section by section.
- **Edge-touching intersections:** an IntersectionObserver counts them as intersecting. That is the cause of T-02.
- **Removing posters:** `npm run posters` never deletes. When you remove a film, delete only its own files. One session deleted posters that were still in use, and `npm run posters` regenerated them.
- **ffmpeg exit codes:** ffmpeg sometimes exits with 1 even though its output is fine. Check the files.
- **Detector suppressions:** the impeccable command is `impeccable ignores ignore-value <rule> <value> --reason '…'`, not `impeccable ignore-value`.
- **Auto-deploys:** a push to `main` deploys, even for docs only.
- **Lenis anchors:** Lenis 1.3 already subtracts the page's `scroll-padding-top`. Never pass a header offset as well, or every jump lands one header-height too high.
- **Unmuting needs a real click:** browsers allow sound only inside a real user gesture. A script `.click()` is not one, so test sound with real clicks or taps.
- **390 px in a desktop Chrome:** write an iframe of exact size into a same-origin page, such as the 404 page at `/robots-none`, and drive it from there. Inside an iframe the header's solid state can look wrong, because IntersectionObserver roots are offset there; that is not a page bug.
- **The logo's source** is `src/components/Mark.astro`. The favicon repeats the same paths on a dark square; change both together.
- **Pinned scenes and extra triggers:** a ScrollTrigger whose trigger is a pinned section, created separately and especially later (for example in a SplitText `onSplit`), can fire at the wrong scroll position. It made the dining-room heading never show at 1440. Put such steps inside the pin's own timeline, or drive them from the pin's `onUpdate` progress, as the month scene does.
- **Scrubbed wipes rest half-done:** anything scrubbed by scroll can stop mid-change. Use scrub only for continuous effects (zoom, parallax, clip opening). Step changes must play in full (D-29).
- **Tweens started in scroll callbacks** sit outside the `gsap.matchMedia` context and are not reverted with it. Clean them up yourself in the scene's cleanup, as `monthScene` does.
- **Same element in two timelines:** reversing one timeline while another changes the same property leaves mixed states (two month steps showing at once). Tween each element straight to its target with `overwrite: true` instead.
- **Clip 07 (bakery) carries branding:** the business's signage, a branded cup and branded plate rims, plus a maker's name engraved on a palette knife. FOOTAGE.md lists the spans to avoid.
- **Films and posters are cached for a week** (`vercel.json`). Re-cut one under the same name and returning visitors keep the old file, unless you raise `mediaVersion` in `site.ts`.
- **Stray frames at cuts:** a part that starts or ends on the edge of a shot picks up a frame of its neighbour. The middle of a shot can carry a bad frame too, so step through every frame.
