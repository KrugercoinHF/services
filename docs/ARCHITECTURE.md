# Architecture

## System shape

```text
React + TypeScript client
        |
        | authenticated requests
        v
Buddy API / orchestration layer
        |             |
        v             v
Supabase Auth     AI Provider Gateway
        |             |
        v             +--> configured provider adapters
PostgreSQL        +--> quota and budget enforcement
        |
        +--> project and template records
        +--> append-only credit ledger
        +--> audit events
        +--> approval records

External executor adapters are isolated behind explicit approval checks.
```

## Core modules

- **Creator catalogue:** versioned template definitions, categories, inputs, validation and capability status.
- **Conversation builder:** gathers requirements and produces structured project drafts.
- **Project workspace:** saves drafts, revisions, assets and generated outputs.
- **AI gateway:** routes only to configured providers, applies per-provider limits, records usage and fails closed when budget or quota is exhausted.
- **Credit ledger:** server-authoritative transactions for grants, usage, refunds and adjustments. Every transaction has an immutable event record.
- **Executor engine:** preview by default; requires a scoped approval before external side effects.
- **Marketplace:** submission, review, publication, versioning and creator revenue accounting.
- **Audit and governance:** records actor, action, target, approval, timestamp and outcome.

## Provider gateway rules

1. Never ship provider API keys to the browser.
2. A provider is unavailable until its key and account eligibility are configured.
3. Respect provider RPM, TPM, RPD and model-specific limits.
4. Do not rotate identities, create accounts or otherwise evade quotas.
5. Record provider, model, request ID when available, token usage, estimated cost and result.
6. Free-tier use is best-effort and may be changed or withdrawn by the provider.
7. Paid usage is disabled unless the owner explicitly enables a budget and ceiling.

## Approval boundaries

Human approval is required before sending email, publishing content, changing external records, initiating payments, purchasing services, changing permissions or performing destructive operations. Preview and draft creation do not imply execution.

## Data security

- Supabase Row Level Security is required for all user-owned records.
- Service-role credentials remain server-side.
- Secrets are stored in deployment secret management, never in Git.
- Validate all input at the API boundary.
- Treat model output and imported agent instructions as untrusted data.
- Log security-relevant events without logging secrets or unnecessary personal data.


## NVIDIA NIM provider (starter integration)

The first live-provider adapter is NVIDIA NIM using the OpenAI-compatible chat completions endpoint at `https://integrate.api.nvidia.com/v1/chat/completions`. The React client calls the Buddy FastAPI gateway; the gateway holds `NVIDIA_API_KEY` server-side and forwards only creator draft prompts. The provider model is configurable with `NVIDIA_MODEL`.

Fail-closed switches:

- `NVIDIA_ENABLED=false` by default.
- `NVIDIA_FREE_TIER_CONFIRMED=false` by default; set true only after the NVIDIA account shows the selected endpoint is free/eligible for that account.
- `AI_PAID_USAGE_ENABLED=false` by default. The starter API rejects generation if paid mode is enabled; no paid fallback or provider rotation exists.
- `BUDDY_API_ACCESS_TOKEN` protects the starter gateway. The frontend asks for this token at runtime and keeps it in component memory only. It is not the NVIDIA key.

This is a single-workspace starter gate, not production multi-tenant authentication. Replace the shared gateway token with Supabase Auth/JWT and per-user quotas before public launch. Add durable ledger writes and shared rate limiting before scaling. The NVIDIA API Catalog describes free serverless development endpoints, but availability, limits and model access must be checked against the account and model selected; do not assume a universal or unlimited free allowance.
