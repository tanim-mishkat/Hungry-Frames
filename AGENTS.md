# AGENTS.md: start here

This is the entry point for every AI agent and every person working on this repo. It holds the rules. The other documents hold the state, the history and the detail, and they link back here.

**Hungry Frames** is a social media and content agency for London restaurants, cafes and hospitality businesses. It makes the videos and photos, posts them, and runs the Meta ads. This repo is its one-page marketing site. The page has its 2026-12-18 design from before the ChatGPT audit (D-47), with the current offer (D-48).
- Live: https://hungry-frames.vercel.app (no custom domain yet)
- Source: https://github.com/tanim-mishkat/Hungry-Frames (**public**)
- Stack: Astro 7 (static output), vanilla TypeScript, plain CSS, `sharp`.
- Hosting: Vercel, connected to GitHub. **Every push to `main` deploys to production.**

## Read in this order

1. **AGENTS.md** (this file): rules, map, commands, workflow.
2. [docs/HANDOFF.md](docs/HANDOFF.md): current state, what changed last, what to do next.
3. [docs/TASKS.md](docs/TASKS.md): the work queue. Claim a task before you start.
4. [PRODUCT.md](PRODUCT.md): product truth: offer, audience, copy constraints, open decisions. The owner's word.
5. [DESIGN.md](DESIGN.md): the design system as built: tokens, type, components, do's and don'ts.
6. [docs/FOOTAGE.md](docs/FOOTAGE.md): every original clip, every placement on the page, what is free to use. **Read it before touching any film, poster or photo.**
7. [docs/DECISIONS.md](docs/DECISIONS.md): why things are the way they are. Do not re-open a decision without the owner.
8. [docs/VERIFY.md](docs/VERIFY.md): how to check work before calling it done.
9. [docs/AUDIT.md](docs/AUDIT.md): the latest audit. Its findings are tasks in TASKS.md.

## Non-negotiable rules

The owner set these. They hold even when a task seems to need otherwise. If one blocks you, stop and ask the owner.

### Content and brand
- British English only. Clear, confident, no hype. Few words.
- **Never invent** clients, results, reviews, testimonials, numbers or logos. Use only what PRODUCT.md confirms.
- **Never name** the businesses whose food appears in the films, and never show their logos or signage. Captions describe the food.
- **Never call anyone a client** until the owner confirms it in PRODUCT.md.
- **Pricing is never shown.** The only route to pricing is the "Message us for pricing" WhatsApp link.
- Enquiries go by **WhatsApp or phone only**: one number for both, 07305 769100 (+44 7305 769100). No forms and no email route.
- **The offer, every month** (D-45): 10 videos, 10 photos, social media management, and Meta ads in the restaurant's 20-mile radius to drive traffic, all in one package.
- **Never mention ad spend on the site** (D-45).

### Footage and images
- **No repetitions (binding).** Each dish appears once in the browsing experience wherever practical. D-58 pairs a short preview with its full, separately opened film. The full timelines may contain dishes seen elsewhere. Check the ledger in docs/FOOTAGE.md before adding or moving any media.
- **Never upscale.** Never encode a film, poster or photo larger than its source crop.
- The food on the page is our own footage, with one exception: the phone hero film is free food stock, at the owner's ask (D-53). Other free stock shows only the process (cameras, screens, phones; D-49). Never use stock in Work or the photos, and never present it as our work. No AI-generated imagery.
- **CircleMotion Studio** is a separate name, not part of Hungry Frames, and the owner allows its clips. Prefer moments without its mark. Never blur, clone or paint it out; framing a crop so the mark falls outside is the accepted method.
- The original footage lives in `_clips/`. It is **never** committed or uploaded: `_clips/` is excluded by both `.gitignore` and `.vercelignore`. Never change that.
- Web media is cut **only** by `scripts/cut.mjs`, whose recipes are the source of truth, and by `scripts/posters.mjs`. No hand-made exports.
- Ambient films play once while on screen and hold on their last frame. Work plays every visible muted preview on a six-to-eight-second loop. Selecting a preview opens a separate full-length film. Respect `prefers-reduced-motion` and data saver. Keep tap-to-pause (except on the Work films, which open in the viewer, D-51), and the keyboard-only "Pause films" control working.
- **Sound:** films on the page are always muted. The Work play cue opens the full-screen viewer, and the gallery has a pause control for previews (D-58). A Work film is heard only in the viewer, which opens with its sound on.

### Git, deploys and secrets
- **Push finished work the owner asked for to `main` without asking again** (D-54, a standing go-ahead). A push to `main` deploys to production, so first meet the definition of done below, and check the live site afterwards. Ask first only about work the owner did not ask for, or when a rule here would be broken.
- Never force-push. Never rewrite published history.
- The repo is public. Never commit secrets, the original footage, personal data, or a business's name beside its footage.
- Never read or print `.env.local`. It holds a Vercel token. `.env*` is ignored by Git.
- On Vercel (dashboard, CLI or MCP) you may **read** freely: deployments, logs, status. **Any change** to the project, its domains, environment or settings needs the owner's confirmation first.
- Stop only processes that you started.

## Project map

```
src/layouts/Base.astro       Head, header (with the phone menu), hero, footer, dock. The hero is the owner's favourite: leave it.
src/pages/index.astro        The sections below the hero: Work, Package, How a month works, Only restaurants, Contact.
src/styles/global.css        Tokens in :root; base, header, menu, hero, footer, dock.
src/styles/home.css          The sections below the hero.
src/data/site.ts             Content data: contact, WhatsApp messages, hero, work grid, photos.
src/components/Film.astro    A film: responsive poster <picture> plus a lazy <video data-src>.
src/components/Viewer.astro  The full-screen film viewer's markup.
src/components/Icon.astro    Inline SVG line icons; the `draw` prop lets them draw in.
src/components/Mark.astro    The logo: a viewfinder with a bitten corner and a recording light (D-28). public/favicon.svg repeats it.
src/scripts/films.ts         Plays films only on screen; tap-to-pause; the keyboard pause control.
src/scripts/viewer.ts        The viewer: opens a pressed Work film full screen; play, next, previous, mute, swipe, keys.
src/scripts/motion.ts        GSAP (ScrollTrigger, SplitText) and Lenis smooth scroll, shared.
src/scripts/home.ts          The scroll motion of the sections below the hero.
src/scripts/menu.ts          The phone menu: open and close animation, focus, Escape, scroll lock.
src/scripts/chrome.ts        Header turns solid after the hero; the phone WhatsApp dock hides while another WhatsApp button is visible.
src/assets/fonts/            Inter variable (latin), self-hosted.
scripts/cut.mjs              Cuts films, posters and photos from _clips/ originals (needs ffmpeg).
scripts/posters.mjs          Makes responsive WebP posters from public/clips/*.jpg.
public/clips/                Web films (.mp4) and poster frames (.jpg). The WebP posters are in posters/.
public/photos/               Stills (WebP, 480 px and full width).
PRODUCT.md / DESIGN.md       Product truth and the design system.
.impeccable/                 Impeccable design-skill state. Its mocks/ and review/ subfolders are ignored by Git.
.claude/                     Claude Code skill (impeccable) and subagents, shared with the repo.
docs/                        HANDOFF, TASKS, FOOTAGE (ledger), DECISIONS, VERIFY, AUDIT.
README.md                    Short public front page; points here.
CLAUDE.md                    Claude Code notes; imports this file.
vercel.json                  Build settings and cache headers.
```

## Commands

```bash
npm ci                 # install (Node 22; Astro 7 needs >= 22)
npm run dev            # dev server at http://localhost:4321
npm run build          # static build to dist/; must finish with no errors
npm run preview        # serve dist/ at http://localhost:4321
npm run cut            # re-cut ALL films, posters and photos (needs _clips/ and ffmpeg)
node scripts/cut.mjs torch scallops   # re-cut only the named films or photos
npm run posters        # rebuild the WebP posters from public/clips/*.jpg
npm run cut -- --previews   # build the ten silent portfolio previews
npm run cut -- --full       # build the ten full timelines with the reviewed reframes and moving inserts
```

## How to work here

1. **Read** HANDOFF.md and TASKS.md. **Claim** a task in TASKS.md: your name or agent, the date, and your branch. Do not take a task someone else has claimed.
2. **Branch** from `main`: `git switch -c <type>/<short-name>`, for example `fix/header-solid`. Keep changes small and on topic.
3. **Change** the code. Keep to the existing style: concise, no new dependencies unless clearly justified, short comments only where they help.
4. **Verify** with [docs/VERIFY.md](docs/VERIFY.md). A green build is not enough for visual work: look at the rendered page at phone, tablet and desktop sizes.
5. **Update the docs** in the same commit or PR:
   - TASKS.md: status
   - HANDOFF.md: the "Last session" block, plus the state if it changed
   - DECISIONS.md: any new decision
   - FOOTAGE.md: any media change
   - DESIGN.md: any design-system change
6. **Commit** with a plain-English message saying what changed and why. Then fast-forward `main`, push, and check the live site (D-54). If the work is unfinished or a check fails, leave it on the branch and say so.
7. **Before you stop**, even mid-task, update the HANDOFF.md "Last session" block and your TASKS.md row:
   - what you did
   - the branch
   - what is left
   - anything the next person must not miss

   The next session may be a different agent on a different device, with none of your context.

### Definition of done
- `npm run build` is clean, and the browser console shows no errors.
- The change is checked visually at about 390, 768, 1024 and 1440 px wide.
- Text over film still meets contrast: 4.5:1, or 3:1 for large text. See VERIFY.md.
- No rule above is broken. In particular, the repetition ledger still holds.
- The docs are updated as in step 5.

## Working with several agents and people

- **One task, one owner.** A claim in TASKS.md is the lock. If a claim is older than 7 days with no linked branch activity, ask before taking it over.
- **Shared hot files:** `src/pages/index.astro`, `src/styles/global.css`, `src/data/site.ts`. Pull or rebase before you start and again before you push. Keep each edit inside its section's block to avoid conflicts.
- **Media changes are serialised.** Only one task at a time may change `scripts/cut.mjs` or `public/clips` and `public/photos`, because the no-repetition ledger is global. Mark such a task `media` in TASKS.md.
- Never revert someone else's change to make yours work. Raise it in TASKS.md, or ask the owner.
- When unsure, follow PRODUCT.md, then DECISIONS.md, then DESIGN.md, in that order. If they disagree with each other, ask the owner.

## Tool-specific notes

- **Claude Code:** `CLAUDE.md` imports this file.
  - The **Impeccable** design skill and its subagents are committed in `.claude/`. Use them for any UI work; see CLAUDE.md.
  - The Impeccable `context` step runs once per session. The direction brief is `.impeccable/surfaces/src-pages-index-astro.md`.
- **Other agents** (Codex, Cursor and others): this file is your contract. If your tool does not load AGENTS.md on its own, open every session by telling it to read AGENTS.md, then docs/HANDOFF.md and docs/TASKS.md. The Impeccable skill's guidance is plain Markdown under `.claude/skills/impeccable/`, and you may read it. Its CLI is `.claude/skills/impeccable/scripts/impeccable`.
- **Windows:** the owner's machine is Windows 11 with Git Bash and PowerShell, and it is low on RAM. Run one ffmpeg or headless-browser job at a time there.
