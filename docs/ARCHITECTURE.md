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
