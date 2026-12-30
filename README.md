# Buddy Creator Studio

An independent, cloud-first AI creator marketplace and automation platform.

## Product direction

Buddy Creator Studio turns guided AI conversations into reusable projects and approved workflows. The initial catalogue is organised into six departments:

1. **AI Media Studio** — image and creative asset generation.
2. **Web App Factory** — guided workflow and web-app creation.
3. **Communication Studio** — email and message drafting.
4. **Registration Factory** — customer, student, event, membership and applicant onboarding.
5. **Executor Engine** — controlled actions against connected services.
6. **Creator Marketplace** — publish, discover and monetise reusable creator templates.

The first catalogue contains 50 starter templates across workflow apps, image creation, email creation, registration and execution.

## Product principles

- A guided builder: choose a creator → chat with Buddy AI → generate → preview → approve → save or execute.
- Honest capability labels: **Demo**, **Requires connection**, and **Live**.
- Executors are preview-only by default. Sending, publishing, modifying external records or spending money requires explicit approval.
- Provider credentials stay server-side. Never commit API keys or tokens.
- Usage and credits are tracked by a server-authoritative ledger; browser state is never the source of truth.
- Free provider quotas are used only where the account is eligible and configured. No quota evasion and no assumption that open-source code includes inference credits.

## Planned stack

- Frontend: React, TypeScript, Vite.
- Data and identity: Supabase Auth, PostgreSQL, Storage and Row Level Security.
- AI gateway: provider-neutral server-side API with configurable providers and hard usage limits.
- Deployment: Cloudflare Pages for the frontend; server-side functions/API for protected operations.
- CI: GitHub Actions.

## NVIDIA AI integration

The starter includes a FastAPI gateway for NVIDIA NIM chat completions. It keeps NVIDIA credentials on the server, exposes a guarded draft-generation endpoint to the creator builder, and defaults both provider activation and paid usage to off. See [api/README.md](api/README.md) for setup. NVIDIA free endpoint eligibility and limits must be confirmed in the owner's account before enabling the provider.

## Agent-framework research

The project will evaluate reusable agent/skill patterns from [AGI-Super-Team](https://github.com/aAAaqwq/AGI-Super-Team), an MIT-licensed upstream project. It is an agent/skill toolkit, not a hosted model service and not a source of free API credits. Any copied or vendored upstream files must retain the applicable MIT copyright and license notice and be pinned to a reviewed upstream commit.

## Status

**Foundation initialised.** Application runtime, provider integrations, database migrations, deployment and live execution are not yet configured.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/ROADMAP.md](docs/ROADMAP.md).
