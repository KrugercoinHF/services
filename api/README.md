# Buddy AI Gateway — NVIDIA NIM starter

This FastAPI service proxies creator drafts to NVIDIA's OpenAI-compatible NIM chat-completions endpoint. Provider keys stay on the server. The starter is deliberately fail-closed.

## Run locally

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r api/requirements.txt
uvicorn app.main:app --app-dir api --reload --port 8000
```

## Required server environment

- `BUDDY_API_ACCESS_TOKEN`: random secret used by the frontend to authenticate to this starter gateway. Keep it in deployment secrets; do not commit it.
- `NVIDIA_API_KEY`: NVIDIA Developer API key. Server-side only.
- `NVIDIA_ENABLED=true`: explicit owner enable switch.
- `NVIDIA_FREE_TIER_CONFIRMED=true`: set only after checking the NVIDIA API Catalog account and selected model endpoint are marked free for this account.
- `AI_PAID_USAGE_ENABLED=false`: keep false. The API rejects requests if this is true in this starter release.
- `NVIDIA_MODEL`: optional model override; default is `nvidia/nemotron-3.5-super-vl-120b-a12b`. Confirm current availability and entitlement in the NVIDIA API Catalog before use.
- `BUDDY_CORS_ORIGINS`: comma-separated exact frontend origins.

The frontend may use `VITE_AI_GATEWAY_URL` and an in-memory gateway access token entered by the workspace owner. Never add `NVIDIA_API_KEY` to any `VITE_*` variable.

## API

- `GET /health`: safe service status; does not reveal secrets.
- `GET /v1/providers`: reports provider configuration state without returning credentials.
- `POST /v1/chat/completions`: authenticated draft generation. It does not execute tools or external actions.

## Safety notes

This initial service uses a lightweight in-process throttle and a shared gateway bearer secret. Before multi-user production deployment, replace that access mechanism with Supabase Auth/JWT and per-user quotas, use a shared rate limiter, add durable usage/credit ledger writes, configure HTTPS, and validate deployment secrets. No automatic paid-provider fallback is implemented.
