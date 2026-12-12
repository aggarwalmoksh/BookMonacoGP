# BookMonacoGP

A WebGL-first concept for exploring Monaco Grand Prix grandstand and yacht hospitality through a continuous cinematic 3D experience.

**Status:** CP-01 foundation scaffold. The 3D scene, ticket catalogue, reservations and deployment are not implemented.

This is an independent prototype, not an official Formula 1, Monaco Grand Prix or yacht operator service. Venue details, prices, availability and passes are demonstration data; no real payments or valid tickets are issued.

## Product vision

Explore a stylized Monte Carlo, select a grandstand or yacht, fly to its trackside viewpoint and complete a simulated reservation without leaving the persistent 3D scene. Planned features include a Midday Riviera / Sunset-Dusk lighting toggle, animated racing cars, live inventory and a clearly marked demo VIP pass.

## Technology

The foundation uses Next.js App Router, React 19, strict TypeScript, Tailwind CSS 4, and locally bundled Cormorant Garamond and Inter Tight fonts. npm lockfile versions are the reproducible source of dependency versions. Three.js, React Three Fiber, Zustand, GSAP, Supabase and hosting are later roadmap work; free-tier eligibility will be checked before use. No paid assets or infrastructure are enabled.

## Project documents

| File | Purpose |
|---|---|
| [PRD.md](PRD.md) | Product requirements and initial seed specification |
| [AGENTS.md](AGENTS.md) | Engineering workflow, security and quality gates |
| [ROADMAP.md](ROADMAP.md) | Ordered tasks, dependencies and acceptance criteria |

## Local development

Use Node.js 22 and npm 10. From a clean checkout:

```sh
npm ci
npm run dev
```

Quality commands:

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run check
```

`npm run check` runs lint, type checking, unit tests and a production build. `.env.example` contains placeholders for the planned Supabase integration; CP-01 does not require environment variables. Put local values in `.env.local`, which is ignored by Git. Never commit credentials or real guest data.

The production build uses Next.js's supported Webpack option because Turbopack worker startup is restricted in this execution environment. Development retains Next.js's default bundler.

## Engineering workflow

GitHub Flow: issue → feature branch → atomic Conventional Commits → CI → pull request → owner review → merge. `main` should remain buildable. The GitHub Actions workflow runs on pull requests and pushes to `main`. Releases are tagged only after milestone acceptance. Commit dates and test results reflect actual activity.

## Roadmap

- [ ] Alpha: persistent scene, track, cars, lighting and camera system.
- [ ] Beta: interactive venues, luxury HUD, database and booking engine.
- [ ] Release: checkout, demo VIP pass, mobile optimization, testing and deployment.

See ROADMAP.md for acceptance criteria. Add screenshots, deployment links and measured benchmarks only after they have actually been produced.

## Licensing

Project license is pending owner selection. Third-party dependencies and assets retain their respective licenses. No rights to official marks, commercial fonts or external models are assumed.
