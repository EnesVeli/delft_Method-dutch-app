# Project status: start here

> The "where did we leave off" file. Updated at the end of every working session.
> **Last updated:** 2026-12-02

## In one sentence
We're rebuilding the Dutch app from scratch as **v2**: a gamified A0–A2 learning app (Next.js + Supabase, original lessons on the 20 Link+ themes, Delft-tile design). v1 stays live until v2 is ready.

## What is where

| Thing | Where |
|---|---|
| **v1** (old app, live) | `main` branch → https://delft-method-dutch-app.vercel.app. Also kept on branch `v1` and tag `v1-legacy`. |
| **v2** (new app, in progress) | `v2` branch. Every push gets a Vercel preview URL. Becomes `main` at launch. |
| Repo on disk | `C:\Users\LEGION\Desktop\Personal projects\delft-dutch-app` |
| The plan | `docs/roadmap.md`: all milestones M0–M8 and their tickets |
| Ticket specs | `docs/tickets/DA-###.md`, plus how to run them in `docs/tickets/README.md` |
| Why v2, scope, principles | `docs/product-vision.md`, `docs/gamification.md`, `docs/curriculum.md`, `docs/architecture.md` |
| Design system | `docs/design-system/`, and the *Delft Dutch* Design System artifact on claude.ai |
| Screen designs | *Delft Dutch Screens* canvas artifact on claude.ai (6 phone screens) |
| Planning chat | claude.ai Project **"Personal projects"**: the chat where Claude reviews PRs and writes tickets |
| Rules for Claude Code | `CLAUDE.md` (local only, not in git; a copy is in the claude.ai Project) |

## Roles
- **Enes:** Product Owner. Approves scope, merges PRs.
- **Claude (planning chat):** senior dev and UX. Writes tickets, reviews PRs.
- **Claude Code:** dev team. One ticket = one branch = one PR into `v2`, in a fresh session each time.

## Progress: M0 Foundation

| Ticket | What | Status |
|---|---|---|
| DA-001 | v1 tagged, `v2` branch with docs only | ✅ Done |
| DA-002 | Next.js 16 scaffold (Node 24) | ✅ Merged (PR #1) |
| DA-003 | Test setup: Vitest + Playwright | ⏭ **Next** |
| DA-004 | CI on GitHub Actions | ⬜ |
| DA-005 | Supabase schema + security rules (needs Docker Desktop) | ⬜ |
| DA-006 | Design tokens + fonts | ⬜ |
| DA-007 | UI components | ⬜ |

After M0 comes **M1: content**, starting with theme 1 *Wie ben je?*.

## How to resume
1. `git switch v2; git pull`
2. Open Claude Code in this folder and paste:
   ```
   Read CLAUDE.md, then docs/tickets/DA-003.md and the docs it links.
   Implement only that ticket, following the workflow in CLAUDE.md.
   If anything in the ticket is unclear or conflicts with the repo, stop and ask me before guessing.
   When done, give me the PR description using the PR template.
   ```
3. Paste the PR description into the planning chat for review.
4. Merge on GitHub with **Squash and merge**.

## Decisions log
- 2026-10-22: Clean rewrite, not a refactor. Content is original, following the Link+ themes (no copied material). Guest-first accounts. Next.js + Supabase.
- 2026-10-22: Nav and settings in English; lesson buttons and praise in Dutch. Phone-first design.
- 2026-10-23: Next theme unlocks at **Practiced** (`UNLOCK_NEXT_THEME_AT`; can switch to `started`).
- 2026-10-23: `CLAUDE.md` and `AGENTS.md` are local only (gitignored). Claude Code self-reviews before every PR; Enes merges after the planning review.
- 2026-10-23: Node 24. LF line endings via `.gitattributes`.
- 2026-11-29: Repo moved out of the Antigravity scratch folder. Claude Code is the only coding tool. v1 kept on its own branch.

## Open items / reminders
- `npm audit`: 8 moderate warnings plus an ESLint 9 deprecation, all dev tooling only. Plan an upgrade ticket after M0.
- Once DA-005 and DA-030 land, the Vercel preview needs Supabase environment variables.
- At launch: one empty commit on `v1` so it gets its own permanent Vercel URL, then merge `v2` into `main`.
- `.env.v1-backup` holds v1's MongoDB secrets. Delete it after deciding whether to export the old lessons.
