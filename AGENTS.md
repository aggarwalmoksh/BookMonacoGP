# BookMonacoGP — Agent operating instructions

## Authority and scope
- Read PRD.md, ROADMAP.md and README.md before modifying anything. PRD.md controls product requirements; this file controls execution; ROADMAP.md controls sequencing. Its three-day target supersedes the PRD's seven-day scheduling estimate only, not scope or quality.
- Implement only the explicitly authorized issue. Stop after opening its PR (or preparing a local handoff if remote access is unavailable). Never automatically merge, deploy, begin another issue or release without approval.
- Preserve existing user changes. Inspect git status, current branch, remotes and existing files first. Never reset, force-push, rewrite history, overwrite unrelated files or create a nested repository. Ask before resolving conflicting requirements or changing architecture materially.
- Maintain the $0 prototype mandate. Verify compatible dependency versions and licenses; do not enable paid services, use paid assets, or assume free-tier eligibility. Record any deviations. Use procedural assets and free licensed fonts. No real payments or official affiliation claims.

## GitHub workflow
1. Inspect existing issues/PRs and repository permissions. Use GitHub CLI or an authorized integration if available; never assume authentication. If no repository exists, ask for owner/name/visibility before creating one. Do not publish a private project without authorization.
2. Create or reuse a single issue for the authorized roadmap task, with scope, dependencies, acceptance criteria and verification steps. Do not duplicate issues. If authorized, maintain a project board with Backlog, In progress, Review, Done; use milestones for alpha, beta and release.
3. Start from current main after checking for local changes and syncing safely. Create the roadmap feature branch. The initial repository bootstrap is the only exception to the no-direct-main rule: commit the four planning files on main if the repository is empty and the user authorizes initialization.
4. Implement coherent, reviewable increments. Stage explicit files, inspect staged diffs and commit using Conventional Commits (`feat`, `fix`, `test`, `docs`, `ci`, `perf`, `refactor`, `chore`). Each commit must represent real work; do not create artificial quotas, empty commits, fabricated defects, timestamps or reviews.
5. Run applicable quality gates. Push only the authorized feature branch. Open a PR against main with issue link (`Closes #N`), scope, design decisions, test commands/results, screenshots or recordings if actually captured, risks, and manual verification steps. Use draft status if incomplete or checks are blocked.
6. Stop and report. The owner reviews and explicitly authorizes merging. Prefer merge commits to preserve meaningful history; do not bypass failed checks. Delete merged feature branches only when safe and authorized. Keep main buildable.
7. If remote operations are unavailable, keep local commits and report exact commands or missing permissions. Never claim an issue, PR, CI run or deployment exists without verification.

## Engineering standards
- Strict TypeScript; clear component boundaries; typed domain models and finite state transitions; no broad `any` or suppressed errors without documented rationale.
- Keep a persistent canvas and camera ownership centralized. Dispose resources, cancel animation timelines, clean up listeners and subscriptions. Avoid React state updates every frame; use instancing and adaptive quality. Handle reduced motion, keyboard access, touch, focus and WebGL failure without falsely claiming support.
- Keep business rules server-side. Validate all inputs including quantity, venue/tier relationship and guest fields. Calculate prices from the database, not client values. Use atomic transactions and test concurrent allocation. Prevent duplicate submissions with an idempotency strategy. Use bounded collision-resistant references and handle collisions.
- Treat the PRD SQL as a starting specification, not audited production SQL. Harden SECURITY DEFINER functions with fixed search_path, qualified identifiers, explicit EXECUTE grants/revokes and least privilege; keep privileged keys server-only. Prevent public booking reads and direct writes; test RLS using actual roles. Add inventory bounds and input constraints. Consider abuse controls for public booking endpoints; document free-tier limitations. Never expose personal information through QR payloads or logs. Mark passes as demo-only; do not claim verification unless implemented.
- Commit `.env.example` with placeholders only; ignore actual secrets and generated artifacts. Never print credentials or commit real guest data. Use synthetic fixtures.
- Verify all 15 venue anchors and all 34 tier rows against the PRD; use consistent typed seed/fallback data. Mock mode must be visibly labeled and must not silently replace failed production transactions.
- Keep README accurate. Add ADRs only for material decisions and changelog entries at actual releases. Do not fabricate metrics, screenshots, benchmark results or coverage.

## Quality gates
- Install with a lockfile and reproducible package-manager commands. Configure scripts for lint, typecheck, unit tests and build; CI runs on PRs and main. Add browser tests when the experience exists. Test the affected feature and regressions before PR creation.
- Test FSM legality, cancellation/reversal, inventory boundaries, concurrent bookings, duplicate requests, RLS and responsive behavior as relevant. Use local Supabase or an authorized isolated test project; never mutate production inventory for tests.
- Report exact commands, exit status, failures and skipped checks. If environment limitations prevent a test, label it unverified and keep the PR draft where the missing check is essential. Do not weaken tests to pass CI.
- Record actual frame rate/draw calls on named devices or mark unmeasured; do not equate a successful build with visual quality or production readiness.

## Release and handoff
- Alpha, beta and v1.0.0 are targets, not automatic tags. Tag only reviewed commits after milestone acceptance and owner approval. Deploy only to an authorized free-tier target after confirming eligibility, configuration and smoke tests.
- End each session with issue/branch, commit SHAs, PR URL/status, test evidence, visual review instructions, unresolved risks, and next recommended issue. Explicitly state whether remote actions happened. Wait for the owner before continuing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
