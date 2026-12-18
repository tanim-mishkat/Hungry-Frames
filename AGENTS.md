# AGENTS.md: start here

This is the entry point for every AI agent and every person working on this repo. It holds the rules. The other documents hold the state, the history and the detail, and they link back here.

**Hungry Frames** is a social media and content agency for London restaurants, cafes and hospitality businesses. It makes the videos and photos, posts them, and runs the Meta ads. This repo is its one-page marketing site. **The page must read as an agency, never as a cafe or a food business** (D-37).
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
- British English only. Clear, confident, no hype.
- **Minimal text** (D-40): no captions, no labels, no text that explains how to use the page. Do not assume the visitor needs guiding.
- **Never invent** clients, results, reviews, testimonials, numbers or logos. Use only what PRODUCT.md confirms.
- **Never name** the businesses whose food appears in the films, and never show their logos or signage. Captions describe the food.
- **Never call anyone a client** until the owner confirms it in PRODUCT.md.
- **Pricing is never shown.** The only route to pricing is the "Message us for pricing" WhatsApp link.
- Enquiries go by **WhatsApp or phone only**: one number for both, 07305 769100 (+44 7305 769100). No forms and no email route.
- **The offer, every month** (D-37): 10 videos, 10 photos, social media management, and Meta ads in the restaurant's 20-mile radius to drive traffic, all in one package (D-45). Keep the videos, the photos and the ads prominent.
- **Never mention ad spend on the site** (D-45).

### Footage and images
- **No repetitions (binding).** Each moment of footage and each dish appears **once** on the page. Stills come only from moments that are not used as video. Check the ledger in docs/FOOTAGE.md before adding or moving any media.
- **Never upscale.** Never encode a film, poster or photo larger than its source crop.
- **The portfolio is our own footage only.** Free stock is allowed for process and agency imagery, such as cameras, screens and phones (D-39), and behind the last screen (D-44). Record its source and licence in docs/FOOTAGE.md. No AI-generated imagery.
- **CircleMotion Studio** is a separate name, not part of Hungry Frames, and the owner allows its clips. Prefer moments without its mark. Never blur, clone or paint it out; framing a crop so the mark falls outside is the accepted method.
- The original footage lives in `_clips/`. It is **never** committed or uploaded: `_clips/` is excluded by both `.gitignore` and `.vercelignore`. Never change that.
- Web media is cut **only** by `scripts/cut.mjs`, whose recipes are the source of truth, and by `scripts/posters.mjs`. No hand-made exports.
- **One film plays at a time**, and only while on screen (D-32). Respect `prefers-reduced-motion` and data saver. There is no pause control on the page (D-38); in the viewer, a press or Space pauses.
- **No place names on films.** At least one original was not shot in London.
- **Sound is on by default, and one button mutes it** (D-38). The films are silent files; one `<audio>` plays one soundtrack at a time. Browsers refuse sound until the visitor's first press, so it starts there. **The hero is silent and shows no sound button** (D-43). **A film opened in the viewer always starts with its sound on,** even when the page is muted (D-46).

### Git, deploys and secrets
- **Never push to `main` without the owner's explicit go-ahead for that push.** A push to `main` deploys to production. An approval for one push does not cover the next.
- Never force-push. Never rewrite published history.
- The repo is public. Never commit secrets, the original footage, personal data, or a business's name beside its footage.
- Never read or print `.env.local`. It holds a Vercel token. `.env*` is ignored by Git.
- On Vercel (dashboard, CLI or MCP) you may **read** freely: deployments, logs, status. **Any change** to the project, its domains, environment or settings needs the owner's confirmation first.
- Stop only processes that you started.

## Project map

```
src/layouts/Base.astro       Head, header (with the sound button and phone menu), hero, footer, viewer.
src/pages/index.astro        The sections below the hero: offer, ads, videos, photos, process, contact.
src/styles/global.css        Tokens in :root; base, header, films, hero, menu, viewer, footer.
src/styles/home.css          The sections below the hero.
src/data/site.ts             All content: contact, WhatsApp messages, hero and Work films, steps, offer, copy.
src/components/Film.astro    A film: responsive poster <picture> plus a lazy <video data-src>.
src/components/Photo.astro   A responsive photo from public/photos.
src/components/Radius.astro  The 20-mile radius drawing in the ads section.
src/components/Viewer.astro  The full-screen film viewer (a native dialog).
src/components/Icon.astro    Inline SVG line icons, for controls and links only.
src/components/Mark.astro    The logo: a viewfinder with a bitten corner and a recording light (D-28). public/favicon.svg repeats it.
src/scripts/films.ts         Plays one film at a time; films in the Work wall take turns.
src/scripts/sound.ts         The soundtrack: on by default below the hero, the sound buttons, the remembered choice.
src/scripts/viewer.ts        The viewer: open, keys, swipe, pause, each film's own soundtrack.
src/scripts/motion.ts        GSAP (ScrollTrigger, SplitText) and Lenis smooth scroll, shared.
src/scripts/home.ts          The scroll motion of the sections below the hero.
src/scripts/menu.ts          The phone menu: open and close animation, focus, Escape, scroll lock.
src/scripts/chrome.ts        Header tone and current link.
src/assets/fonts/            Instrument Serif and Manrope (latin), self-hosted.
scripts/cut.mjs              Cuts films, posters, photos and sound from _clips/ originals (needs ffmpeg).
scripts/posters.mjs          Makes responsive WebP posters from public/clips/*.jpg.
public/clips/                Web films (.mp4) and poster frames (.jpg). The WebP posters are in posters/.
public/photos/               The sixteen stills, the four process photos and the one behind contact (WebP, in two or three widths).
public/sound/                Soundtracks (.m4a).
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
npm run cut            # re-cut ALL films, posters, photos and sound (needs _clips/ and ffmpeg)
node scripts/cut.mjs torch film page   # re-cut only the named films, photos or sounds
npm run posters        # rebuild the WebP posters from public/clips/*.jpg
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
6. **Commit** with a plain-English message saying what changed and why. Push or open a PR **only** when the person directing you asks. Merging to `main` is the owner's call.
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
