# Project status: start here

> The "where did we leave off" file. Updated at the end of every working session.
> **Last updated:** 2026-12-03 (evening)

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
| DA-003 | Test setup: Vitest + Playwright | ✅ Merged (PR #2) |
| DA-008 | Upgrade Next.js (security fixes) | 🔨 In progress (Claude Code, phase 1) |
| DA-004 | CI on GitHub Actions | ⬜ after DA-008 |
| DA-009 | Export the v1 lessons for review | 🔨 In progress (phase 1) |
| DA-005 | Supabase schema + security rules (needs Docker Desktop) | ⬜ |
| DA-006 | Design tokens + fonts | ⬜ |
| DA-007 | UI components | ⬜ |

After M0 comes **M1: content**, starting with theme 1 *Wie ben je?* and the i18n foundation (DA-013).

## How to resume
1. `git switch v2; git pull`
2. Open Claude Code in this folder and paste:
   ```
   Read CLAUDE.md, then docs/tickets/DA-008.md and the docs it links.
   Implement only that ticket, following the workflow in CLAUDE.md.
   If anything in the ticket is unclear or conflicts with the repo, stop and ask me before guessing.
   When done, give me the PR description using the PR template.
   ```
3. Tell the planning chat "review". Claude reads the PRs straight from GitHub and runs an **eng review** and a **code review** on every one.
4. Merge on GitHub with **Squash and merge**.

## Decisions log
- 2026-10-22: Clean rewrite, not a refactor. Content is original, following the Link+ themes (no copied material). Guest-first accounts. Next.js + Supabase.
- 2026-10-22: Nav and settings in English; lesson buttons and praise in Dutch. Phone-first design.
- 2026-10-23: Next theme unlocks at **Practiced** (`UNLOCK_NEXT_THEME_AT`; can switch to `started`).
- 2026-10-23: `CLAUDE.md` and `AGENTS.md` are local only (gitignored). Claude Code self-reviews before every PR; Enes merges after the planning review.
- 2026-10-23: Node 24. LF line endings via `.gitattributes`.
- 2026-11-29: Repo moved out of the Antigravity scratch folder. Claude Code is the only coding tool. v1 kept on its own branch.
- 2026-12-03: Everything stays on free tiers (GitHub, Vercel Hobby, Supabase Free, Azure TTS F0, Turnstile, Sentry and Vercel Analytics free).
- 2026-12-03: Supabase in an EU region (Frankfurt). Privacy page plus "delete my data" before launch. No cookie banner (functional cookies only, cookie-free analytics).
- 2026-12-03: i18n from the start. UI languages: nl, en, ru, tr, zh-Hans (Simplified Chinese), hi (Hindi), ar (right to left), uk, pl. Translated once with AI and stored in files, with a native-speaker spot-check before each language goes live. No in-browser auto-translate, because it would translate the Dutch lesson text.
- 2026-12-03: Turnstile on guest sign-in. Guest accounts inactive for 90 days are removed.
- 2026-12-03: Licences: MIT for the code, CC BY-NC-SA for the lesson content. Repo stays public; private material goes in a gitignored `private/` folder, with a backup in the claude.ai Project.
- 2026-12-03: Content is original but aligned with Link+ themes, word lists and grammar order. No copied course text (not Link+, not the Delftse Methode). v1 lessons get reused where they are original writing (DA-009 export, then review).
- 2026-12-03: Audio via Azure TTS (a female and a male voice for Anna and Tom). Claude drafts lessons, Enes reviews, a native speaker spot-checks.
- 2026-12-03: Every PR gets two reviews in the planning chat before merge: an **eng review** (fits the ticket and architecture, risk, security, tests, dependencies) and a **code review** (line-by-line bugs, edge cases, standards). Verdict: approve or changes requested.
- 2026-12-03: No AI attribution in commits or PRs (no Co-Authored-By, no "Generated with Claude Code").
- 2026-12-03: Claude Code (preferably in the Claude desktop app) does all coding. The planning chat writes tickets, reviews PRs and keeps the docs and STATUS.md current.

## Open items / reminders
- ESLint 9 is deprecated, and there are dev-only `npm audit` warnings. Plan an ESLint upgrade ticket after M0.
- **Enes:** confirm the copyright name in `LICENSE` and `content/LICENSE.md` ("Enes Veli Yigit").
- Check "Delft Dutch" for trademark conflicts (it's close to *Delftse Methode*) before buying a domain.
- Find beta testers (VU NT2 classmates) for around theme 5.
- Once DA-005 and DA-030 land, the Vercel preview needs Supabase environment variables.
- At launch: one empty commit on `v1` so it gets its own permanent Vercel URL, then merge `v2` into `main`.
- `.env.v1-backup` holds v1's MongoDB secrets. Delete it after deciding whether to export the old lessons.
