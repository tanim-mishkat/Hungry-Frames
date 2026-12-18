# Decisions

Why things are the way they are. **Do not re-open a decision without the owner.** Add new decisions at the bottom, with the next number, the date and who decided.

- **Owner:** the owner of Hungry Frames.
- **Agent:** a choice an agent made under the owner's delegation. It stands until the owner says otherwise.

| # | Date | Decision | Why | By |
|---|---|---|---|---|
| D-01 | 2026-12 | Astro (static output), vanilla TypeScript, plain CSS, `sharp`. No UI framework, no CSS framework. | It is a one-page marketing site. It stays fast on phones and has few dependencies. | Owner (Astro); agent (the rest) |
| D-02 | 2026-12 | Host on **Vercel**, connected to GitHub. Every push to `main` deploys to production. No custom domain yet. | The owner asked for Vercel, replacing an earlier Cloudflare Pages plan. Free tier. | Owner |
| D-03 | 2026-12 | Enquiries go by **WhatsApp or phone only**, on one number: 07305 769100. No form, no email. | The owner's process. | Owner |
| D-04 | 2026-12 | **No prices on the site.** The only route is "Message us for pricing", a WhatsApp link with a prefilled message (`src/data/site.ts`). | The owner's commercial choice. | Owner |
| D-05 | 2026-12 | **Real footage only**, from the ten originals Hungry Frames filmed. No stock and no AI imagery. **Never upscale.** | The work is the proof. | Owner |
| D-06 | 2026-12 | **Never name** the businesses whose food is filmed, and never show their logos. Captions describe the food. A faint reflection on the cherry cake glaze is accepted. | Not confirmed as clients, and no permission to name them. | Owner |
| D-07 | 2026-12 | CircleMotion Studio clips are allowed. Prefer moments without its mark, and never blur or paint it out. Framing the crop so the mark falls outside is fine. | A separate name with permission given. **Settled: do not ask the owner again.** | Owner |
| D-08 | 2026-12 | Originals stay in `_clips/`, excluded by both `.gitignore` and `.vercelignore`. Web media is cut only by `scripts/cut.mjs` and `scripts/posters.mjs`. | The repo is public. Recipes make every cut reproducible. | Owner (exclusion); agent (scripts) |
| D-09 | 2026-12-18 | **Redesign:** the earlier quiet near-white design was scrapped. The direction is the canon, "The usual": a full-screen dark film behind a centred headline, then a grid of work. Benchmark: London film studios (Somesuch, Pulse Films) and London restaurant sites (Hawksmoor, Dishoom). | The owner asked for more colour, aesthetic, modern, minimal, and video- and image-led. They picked the canon card from the decision page. | Owner |
| D-10 | 2026-12-18 | **No repetitions (binding).** Each moment and each dish appears once. Stills come only from moments not used as video. All ten originals are used. The ledger is [FOOTAGE.md](FOOTAGE.md). | The owner's explicit request. | Owner |
| D-11 | 2026-12-18 | **Copy:** keep every section, with fewer words. No small labels above headings. "How a month works" is four bare steps plus "Then we do it again next month." | The owner chose "All sections, fewer words". The reviewer flagged the labels and the repeated step text. | Owner and agent |
| D-12 | 2026-12-18 | **Colour:** a near-black ground (`#0b0b0c`), with the food as the colour, and one red (`#e11d48`) used only for actions. Self-hosted Inter 400/600/800. The detector's Inter warning is suppressed on purpose. | The canon direction. Colour comes from the footage, not the UI. | Agent, under the canon direction |
| D-13 | 2026-12-18 | **Hero:** a flat 52% near-black scrim, with no gradients or vignettes. Portrait screens get a tall film (`hero-tall`, the lamb shank) instead of a crop of the wide one. | Readable over any frame, and sharp on phones without upscaling. | Agent |
| D-14 | 2026-12-18 | **Phone header** (under 700 px): only the wordmark and the films toggle. A fixed WhatsApp dock carries the main action, and it hides while another WhatsApp button is on screen. | The page is one scroll. The action stays one tap away, and it never shows twice. | Agent |
| D-15 | 2026-12-18 | **Films play only on screen.** `prefers-reduced-motion` and data saver show posters only. A films toggle pauses them all. | Battery, data and motion sensitivity. | Owner (behaviour); agent (build) |
| D-16 | 2026-12-18 | **Accepted near-repeat:** two bamboo steamers, the dim sum tile from 01 and the bao contact film from 02. | Different dishes from different originals. The finish reviewer accepted it. | Agent and reviewer |
| D-17 | 2026-12-18 | DESIGN.md's North Star name, "The Screening Room", and its named rules were written by the documenter agent from the shipped code. | A label for the system as built, not an owner brand decision. Rename it freely if the owner wishes. | Agent |
| D-18 | 2026-12 | **Every push to `main` needs the owner's explicit go-ahead.** One approval covers one push. Never force-push. | Every push deploys to production. | Owner |
| D-19 | 2026-12-18 | **Shared docs set:** AGENTS.md holds the rules, and docs/ holds the state (HANDOFF, TASKS, FOOTAGE, DECISIONS, VERIFY, AUDIT). Claude Code reads it through CLAUDE.md. | Several people and agents will work on the repo across devices. | Owner |
