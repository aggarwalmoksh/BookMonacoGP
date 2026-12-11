# Circuit Privé

A WebGL-first concept for exploring Monaco Grand Prix grandstand and yacht hospitality through a continuous cinematic 3D experience.

**Status:** Planning / pre-implementation. No working application, live deployment, performance measurements or completed features are claimed yet.

## Product vision

Explore a stylized Monte Carlo, select a grandstand or yacht, fly to its trackside viewpoint and complete a simulated reservation without leaving the persistent 3D scene. The planned experience includes day/night lighting, animated racing cars, live inventory and a digital demo VIP pass.

This is an independent portfolio prototype, not an official Formula 1, Monaco Grand Prix or yacht operator service. Venue details, prices, availability and passes are demonstration data; no real payments or valid tickets are issued.

## Planned stack

Next.js App Router, React, TypeScript, Three.js, React Three Fiber, Drei, GSAP, Zustand, Tailwind CSS, Supabase PostgreSQL/Realtime and Vercel (subject to free-tier eligibility). Dependency versions and licenses will be verified during foundation work. The project targets zero paid infrastructure and assets.

## Project documents

| File | Purpose |
|---|---|
| [PRD.md](PRD.md) | Authoritative product requirements and seed specification |
| [AGENTS.md](AGENTS.md) | Engineering workflow, agent boundaries, security and quality gates |
| [ROADMAP.md](ROADMAP.md) | Ordered issues, dependencies and milestone acceptance |

## Local development

Application scaffolding is pending CP-01. The following commands are intended once the foundation PR establishes the package scripts and lockfile; they are not yet verified:

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

The foundation and backend tasks will document supported Node.js versions, environment variables, Supabase migration/seed commands and mock mode. Never commit actual `.env` files. No paid services are required by design.

## Engineering workflow

GitHub Flow: issue → feature branch → atomic commits → CI → pull request → owner review → merge. Main should remain buildable. Releases are tagged only after milestone acceptance. The project uses AI-assisted implementation with human review; commit dates and test results reflect actual activity.

## Roadmap

- [ ] Alpha: persistent scene, track, cars, lighting and camera system.
- [ ] Beta: interactive venues, luxury HUD, database and booking engine.
- [ ] Release: checkout, demo VIP pass, mobile optimization, testing and deployment.

See ROADMAP.md for detailed acceptance criteria. Update this README with actual setup, screenshots, deployment links, benchmarks and limitations as implementation progresses.

## Licensing

Project license is pending owner selection. Third-party dependencies and assets retain their respective licenses. Do not assume rights to official marks, commercial fonts or external models.
