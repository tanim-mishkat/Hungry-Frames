# Release audit — 22 December 2026

## Release status

The approved minimal website passed local release QA and is published on GitHub `main` and https://hungry-frames.vercel.app. The checked release `d3a7547` deployed successfully, followed by application fix `c96292f`. GitHub reports successful Vercel deployments for both. Production verification is recorded below.

## Bugs fixed in this pass

| Finding | Change | Verification |
|---|---|---|
| Gallery accessible names did not include the visible title and runtime as rendered. | Included both in the link name and added a text separator. | Axe passes on all three engines; every full-film link tested. |
| Keyboard films control had an invalid font shorthand and a target below 44px. | Explicit Inter font and minimum 44px height. | Computed font and target dimensions checked on all three engines. |
| Resizing from phone to desktop retained the smaller hero source. | Select the appropriate rendition on breakpoint changes, retain playback position and reveal the poster while the new source loads. | Phone-to-desktop playback, muted state and looping verified on all three engines. |
| Bright dining-room frames reduced narrow-phone caption contrast to 2.63:1. | Extended the existing lower gradient through the full frame. | 120 composite samples at five widths pass; worst large-text sample is 3.72:1. |
| Several images were larger than their display required. | Added 320px and native-width posters, 240px service thumbnails and automatic lazy-image sizing with fallback hints. | Every referenced asset exists and every displayed image decodes in all three engines. |
| Dependency audit reported direct Astro advisories. | Updated Astro and the lockfile to 7.5.3 within the existing major version. | Clean installation, production build and strict script type check pass. Remaining upstream entries are listed below. |

## Test matrix and results

| Check | Coverage | Result |
|---|---|---|
| Functional browser suites | Installed Chrome, Playwright WebKit 27.2 and Firefox 162.0.1 | 42/42 checks pass |
| Network failure and recovery | Failed video with Retry, stalled loading with poster, close during loading, rapid film changes, Data Saver on all three engines; throttled lower-section playback in Chrome | 13/13 checks pass |
| Responsive layouts | 320, 390, 430, 568 landscape, 768, 850, 1024, 1440 and 1920px in Chrome; phone, landscape, tablet and desktop in the other engines | No horizontal overflow or clipped measured text; correct hero action alignment |
| Visual review | Hero, Work, booking answers, services, process, audience, Contact and footer; representative engine screenshots | Approved minimal presentation retained |
| Accessibility | Axe at phone size in all three engines; menu focus, inert background, skip link, films control, disclosures, viewer controls and focus return | No Axe violations in tested page state; keyboard flows pass |
| Work playback | All ten visible previews and all ten independent full films in each engine | Silent previews advance; requested full films play with sound enabled |
| Viewer | Pause, mute, seek, replay, next/previous, Escape, focus return, short-landscape control fit, background pause, source release | Pass |
| Ambient motion | Hero loop and responsive rendition, lower loops, offscreen pausing, reduced motion, Data Saver, no-script film links | Pass |
| Navigation and conversion routes | All section anchors, hero package shortcut, WhatsApp draft destinations, phone links | Pass; WhatsApp delivery and phone calls were not initiated |
| Media integrity | Complete ffmpeg decode of all 37 MP4s, ffprobe metadata, H.264/yuv420p and fast-start ordering | No decode errors; preview and full-film durations match displayed data |
| Build assets | All 134 referenced static assets, including every srcset candidate | No missing resources; no raw originals or environment files in build |
| Runtime errors | Console and local resource failures through functional journeys | None observed |

Desktop WebKit keyboard checks use macOS link-navigation keys (Alt+Tab). These engine tests do not replace a physical iPhone or Android test.

## Performance

Final Lighthouse runs against the production build on localhost, 22 December 2026 at approximately 22:01 UTC. Browser jobs were run sequentially.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 100 | 100 | 100 | 100 | 1.1s | 0ms | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.3s | 0ms | 0 |

These are local lab measurements. Production network, cache, device and browser settings can change the results. They do not prove search rankings or conversion rates.

A separate throttled Chrome check used about 195KB/s and 140ms latency. Direct Contact playback started in approximately 1.53s with a visible poster first. The offscreen hero film was not requested. The dining-room loop also started successfully.

## Moving-background contrast

Text was hidden without removing its gradients, then background pixels were measured within its rendered text rectangles. Large text requires 3:1 and smaller text 4.5:1. This conservative sampled check includes the spaces between letters.

- Hero: 24 moments at six widths, 144 composites. All pass, with the lowest sampled ratio 6.77:1.
- Dining room after correction: 24 moments at 320, 390, 768, 1024 and 1440px, 120 composites. All pass; lowest 3.72:1 for the large heading.
- Process captions: eight moments per card at 320 and 1440px, 64 composites. All pass; large headings at least 6.37:1 and smaller captions at least 9.87:1.

## Dependency and detector disposition

`npm audit` still reports five transitive entries through SVG build tooling: `css-what`, `css-select`, `domutils`, `svgo` and the inherited `astro` entry. Stable upstream package ranges do not yet accept all patched major versions. The proposed forced remediation downgrades Astro to 5.15.9. No unsupported overrides or breaking framework downgrade were applied. Recheck upstream releases before the next dependency update. This is a static Astro site; that fact does not remove dependency advisories.

The design detector reports one empty-source image warning for the initially closed viewer poster. It is deliberately populated synchronously when a film is selected, before display. All ten loading paths, stalled loads and retries display a valid poster. The warning was manually reviewed; it was not hidden by moving the markup into JavaScript.

## Production verification and remaining checks

- Connected the official GitHub CLI through the browser after the owner approved the requested permissions. Credentials are held in the macOS keyring. Confirmed `sakib-ui` has WRITE access to `tanim-mishkat/Hungry-Frames`. No secrets or `.env.local` were read.
- Fast-forwarded `main` and pushed the release. The existing Vercel Git integration deployed successfully. No new Vercel account or project was created and no hosting settings were changed.
- Browser checks on the public site covered 390px and 1440px layouts, hero action alignment, mobile menu, silent previews, full-film playback, mute/next/close, background pausing, Contact video and WhatsApp/phone destinations. Requests to WhatsApp and phone calls were not initiated.
- Production resizing exposed an additional race: the breakpoint callback deferred hero source selection while a new poster loaded, but its load listener had already been consumed. Fix `c96292f` keeps the load/error listeners active for subsequent responsive image loads. Build and strict TypeScript checks pass; a local browser resize from 390px to 1440px switches to the wide film and continues muted playback. The deployed script is byte-identical to that checked fix.
- Downloaded all 134 referenced static assets from the public Vercel hostname and compared SHA-256 digests with the checked build. All match, with zero missing or altered assets (35,069,661 bytes checked). A 1,024-byte full-film range request returns HTTP 206 and the correct Content-Range, confirming seeking support.
- Application deployment: [Vercel deployment for c96292f](https://vercel.com/mishkatworkmail-4852s-projects/hungry-frames/8z7Xk3Qxgt8vCPPcGEQMEQU52m3H). The earlier release deployment is [d3a7547](https://vercel.com/mishkatworkmail-4852s-projects/hungry-frames/8YSt2rmjMYv2a3TWHsSyFN8j3D3K).
- Physical iPhone Safari and Android Chrome checks remain T-13. In particular, check low-power autoplay, device audio, safe areas, native WhatsApp handoff and phone handoff.
- A custom domain and its social-sharing metadata remain the existing owner decision T-07. No testimonials, case studies or results were fabricated.

Evidence from this local session is stored outside the repository in `/tmp/hungry-frames-release-qa/`, including browser reports, screenshots, Lighthouse JSON, contrast samples and media validation. Temporary evidence may not survive machine cleanup; this report records the durable findings.
