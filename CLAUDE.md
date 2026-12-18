@AGENTS.md

# Claude Code notes

Everything in AGENTS.md applies. This file adds only what is specific to Claude Code.

- **Start of session:** read docs/HANDOFF.md and docs/TASKS.md, then claim your task.
- **UI work:** use the committed `impeccable` skill (`.claude/skills/impeccable/SKILL.md`).
  - Run `.claude/skills/impeccable/scripts/impeccable context` once per session from the repo root, and do not run it again.
  - On Windows without `sh`, use `impeccable.cmd`.
  - The direction brief for the page is `.impeccable/surfaces/src-pages-index-astro.md`. The owner's audit pins it, so it has no seed.
  - The build path is code-led (`.impeccable/config.json`), with no image generation. All imagery is real footage.
- **Subagents** in `.claude/agents/`:
  - `impeccable-finish-reviewer`: an independent review before shipping visual work.
  - `impeccable-documenter`: rewrites DESIGN.md and `.impeccable/design.json` from the shipped code.
  - Brief each one completely: request, constraints, file paths, capture paths.
- **Design hook:** the detector's `overused-font` warning for Instrument Serif is suppressed on purpose, recorded in `.impeccable/config.json`. Other findings need fixing or a stated reason.
- **Captures** go in `.impeccable/review/`, which Git ignores. Clear old captures before taking new ones, so every capture is newer than the last edit.
- **Vercel MCP:** use the read tools (`list_deployments`, `get_deployment`) to confirm a deploy. Every write action needs the owner's confirmation.
- **End of session:** update docs/HANDOFF.md ("Last session") and docs/TASKS.md before you stop.
