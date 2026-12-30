# AGI-Super-Team upstream integration

## Upstream

- Repository: https://github.com/aAAaqwq/AGI-Super-Team
- License: MIT
- Reviewed upstream branch: `main`
- Reviewed upstream commit: `0de0ffb7385e5723e85121a4c2c1e60d4d9627da`

## Intended use in Buddy Creator Studio

Use this project as a reviewed source of agent-role, specialist-skill, team composition and independent-review patterns. Buddy Creator Studio remains its own product, runtime, user experience, data plane and security boundary.

The upstream repository describes an installable agent/skill collection for multiple coding clients. It does not provide hosted model inference, user-specific credentials, unlimited tokens or transferable free API credits. Model access must be configured separately through a provider account.

## Adoption policy

1. Review upstream changes before updating the pinned commit.
2. Prefer importing only the agent roles and skills that the product actually needs; do not copy the full upstream tree blindly.
3. Preserve the upstream MIT copyright and license notice for any substantial copied portions.
4. Treat imported prompts, skills, tool descriptions and model output as untrusted input.
5. Keep Buddy's own authorization, approval, audit, quota, billing and data-isolation controls authoritative.
6. Never grant an imported agent permission to spend money, publish, merge, deploy, change access or modify external records without an explicit scoped approval.

## Current status

The upstream repository has been inspected and its MIT license and top-level structure verified. This repository currently records the reviewed source and commit pin; it does **not** yet contain a full clone or vendored copy of the upstream source.
