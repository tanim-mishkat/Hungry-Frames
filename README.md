# Hungry Frames

The one-page site for **Hungry Frames**, a social media and content agency for London restaurants, cafes and hospitality businesses.

- **Live:** https://hungry-frames.vercel.app
- **Stack:** Astro 7 (static), vanilla TypeScript, plain CSS, GSAP (ScrollTrigger, SplitText) and Lenis for the scroll motion. Hosted on Vercel, and every push to `main` deploys.

## Start here

**People and AI agents alike: read [AGENTS.md](AGENTS.md) first.** It holds the rules, the project map and the workflow, and it links to everything else:

| Doc | What it holds |
|---|---|
| [docs/HANDOFF.md](docs/HANDOFF.md) | Current state, the last session, the next steps |
| [docs/TASKS.md](docs/TASKS.md) | The work queue. Claim a task before you start. |
| [PRODUCT.md](PRODUCT.md) | Product truth: offer, audience, copy rules |
| [DESIGN.md](DESIGN.md) | The design system as built |
| [docs/FOOTAGE.md](docs/FOOTAGE.md) | Every clip and every placement. No repetitions. |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Why things are the way they are |
| [docs/VERIFY.md](docs/VERIFY.md) | How to check work before calling it done |
| [docs/AUDIT.md](docs/AUDIT.md) | The latest audit and its findings |

## Run it

```bash
npm ci            # Node 22+
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
```

The original footage is not in this repo. The web films, posters, photos and sound in `public/` are all the build needs.
