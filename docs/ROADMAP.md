# Delivery roadmap

## Phase 0 — Repository foundation
- [x] Create independent repository.
- [x] Record product scope and safety boundaries.
- [x] Add environment template and secret-safe ignore rules.
- [x] Add React/TypeScript application shell and CI checks.

## Phase 1 — Usable creator studio
- [x] Responsive dashboard and six department navigation (initial preview UI).
- [x] Searchable 50-template catalogue.
- [x] Chat-style guided builder with project brief input.
- [x] AI draft-generation and preview wiring (provider credentials/deployment still required); persistent save and revision history pending.
- [x] Clear Demo / Requires connection capability states (Live remains unavailable until integrations are verified).

## Phase 2 — Identity and persistence
- [ ] Supabase project and Auth configuration.
- [ ] PostgreSQL schema and migrations.
- [ ] Row Level Security policies and automated tests.
- [ ] User projects, templates, assets and audit events.

## Phase 3 — AI gateway
- [x] NVIDIA NIM chat-completions adapter (starter integration; generic multi-provider abstraction remains pending).
- [ ] OpenRouter, Groq and Gemini adapters, subject to account eligibility.
- [x] Server-side NVIDIA secret configuration and configurable model setting (deployment secret setup pending).
- [ ] Quota enforcement, token metering and cost ceilings.
- [ ] Safe fallback to draft-only mode when providers are unavailable.

## Phase 4 — Credits and marketplace
- [ ] Append-only credit ledger.
- [ ] Grants, promotional rewards, usage, refunds and adjustments.
- [ ] Template submission and moderation workflow.
- [ ] Creator earnings and transparent marketplace accounting.

## Phase 5 — Controlled execution
- [ ] Executor adapter contracts.
- [ ] Preview-only defaults.
- [ ] Explicit, scoped approval records.
- [ ] Idempotency, retries, revocation and audit trail.
- [ ] Integration tests using sandbox accounts.

## Release gates
No live launch until authentication, RLS, secret handling, provider limits, ledger integrity, approval enforcement and recovery tests pass. No paid API usage or consequential external action is enabled by default.
