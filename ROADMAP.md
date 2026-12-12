# BookMonacoGP — Implementation roadmap

Three actual working days are an aggressive target for a prototype, not a promise. Extend the schedule rather than skip gates. This roadmap changes only the PRD schedule. IDs below are planning IDs, not actual GitHub issue or PR numbers. Create issues as authorized; do not invent activity. Each row is one independently reviewed feature branch and PR. Start each from merged main; dependent work waits for its prerequisites.

## Day 1 — Alpha: core spatial engine

| ID / branch | Scope and PRD references | Dependencies | Acceptance / verification |
|---|---|---|---|
| CP-01 `feature/foundation` | Next.js App Router, strict TS, Tailwind, free fonts, lockfile, env example, CI; §5, §8 | Planning bootstrap | Clean install, lint, typecheck, tests and build pass; no secrets; CI configured |
| CP-02 `feature/monaco-world` | Persistent R3F canvas, terrain, landmarks, harbor/water baseline; S-1–S-3, S-5 | CP-01 | One canvas survives state changes; procedural scene, correct axes and units, no paid assets; visual smoke test |
| CP-03 `feature/circuit-simulation` | Closed track, kerbs/barriers/tunnel, 8–12 cars, curvature speed and Midday Riviera / Sunset-Dusk lighting; S-4, S-8–S-9 | CP-02 | Cars loop continuously; corner speed changes; 1.5 s lighting transition without pitch-black night; visual test |
| CP-04 `feature/spatial-camera` | Zustand FSM, camera rig, history, forward/reverse flight and interruption; §2.2, §2.5, §4.1 | CP-03 | Legal transition tests; 3.2 s forward and 2.8 s reverse; restore pose ±0.01; queue selection; no canvas remount |

Alpha gate: merged CP-01–04, functional 3D scene and camera demonstration, CI passing and owner visual approval. Target tag `v0.1.0-alpha` only after approval.

## Day 2 — Beta: interactive experience and inventory

| ID / branch | Scope and PRD references | Dependencies | Acceptance / verification |
|---|---|---|---|
| CP-05 `feature/interactive-venues` | All 10 grandstand entries and 5 yacht meshes, labels, raycasting, deck pan, sightlines; S-6–S-7, §2.3–2.4 | CP-04 | All 15 selectable; verify camera anchors, hover/touch and reverse path; no overlapping close-range labels |
| CP-06 `feature/luxury-interface` | HUD, design tokens, venue cards, tier and quantity controls, availability indicators; §1.2, §4.2 | CP-05 | Visual review in Midday Riviera and Sunset/Dusk; keyboard/focus support; overlays do not obscure core sightline; state synchronized |
| CP-07 `feature/supabase-catalogue` | Migration, 15 venues, 34 tiers, RLS, hardened RPC, typed data, realtime and explicit local fallback; §6, §7 | CP-06 | Migration/seed on isolated DB; validate JSON coordinates and row counts; public read catalogue only; unauthorized writes/booking reads denied; realtime test |
| CP-08 `feature/reservation-engine` | Server-side validated atomic booking, idempotency, reference generation, sold-out handling; §6, §7 | CP-07 | Concurrent final-seat requests cannot oversell; duplicate requests do not decrement twice; invalid inputs rejected; price server-derived; integration tests |

Beta gate: merged CP-05–08; all venues navigable, catalogue/realtime and booking service tested; CI and owner approval. Target tag `v0.2.0-beta`. Checkout UI may still be incomplete; label beta accordingly.

## Day 3 — Release candidate and deployment

| ID / branch | Scope and PRD references | Dependencies | Acceptance / verification |
|---|---|---|---|
| CP-09 `feature/checkout-vip-pass` | Guest form, 1.2 s simulation, checkout drawer, printable/copyable demo pass and QR; §4.2 | CP-08 | Both journeys complete; sold-out/error states recover; no real payment or PII in QR; pass clearly demo-only |
| CP-10 `feature/mobile-performance` | Responsive bottom sheet, touch controls, adaptive GPU quality, water/dusk polish; §7 | CP-09 | 44 px touch targets; mobile sheet ≤46vh; measure fps and draw calls against PRD budgets; report device and limitations |
| CP-11 `test/release-readiness` | Playwright journeys, accessibility, security and regression audit; §2.5, §7 | CP-10 | Test both journeys, Back/Esc, interruption, inventory races, missing credentials, keyboard and mobile; no unresolved launch blockers |
| CP-12 `chore/deployment` | Deployment docs, free-tier eligibility, Vercel configuration, smoke tests and release notes; §5, §8 | CP-11 | Authorized deployment; actual URL and smoke results; no secrets; owner approval before release tag |

Release gate: all P0/P1 requirements satisfied or explicitly accepted as deviations by owner; CI green, database security and booking tests verified, performance evidence recorded, deployment smoke test passed. Optional audio is P2 polish and may be deferred with documentation. Target tag `v1.0.0` only if gate passes; otherwise use a release candidate or extend work.

## Issue and PR conventions

Issue body: objective, PRD references, in/out of scope, dependencies, acceptance checklist, verification commands, risks. PR body: linked issue, implementation summary, decisions, test evidence, manual review instructions, limitations. Keep a project board if authorized. Update status only to reflect actual work.

## Session boundary

Execute one issue at a time. Stop at PR creation and wait for review. A day may contain multiple separately approved issues. No artificial waiting, timestamp manipulation, fake reviews or commit-count targets. Actual dates and results determine the release history.
