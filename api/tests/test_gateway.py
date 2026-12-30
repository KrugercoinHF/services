import os
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def setup_function():
    for key in ("BUDDY_API_ACCESS_TOKEN", "NVIDIA_API_KEY", "NVIDIA_ENABLED", "NVIDIA_FREE_TIER_CONFIRMED", "AI_PAID_USAGE_ENABLED"):
        os.environ.pop(key, None)


def test_health_is_read_only_and_paid_off_by_default(monkeypatch):
    monkeypatch.delenv("AI_PAID_USAGE_ENABLED", raising=False)
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["paid_usage_enabled"] is False
    assert response.json()["generation_enabled"] is False


def test_provider_status_does_not_expose_secret(monkeypatch):
    monkeypatch.setenv("NVIDIA_API_KEY", "never-return-this-secret")
    response = client.get("/v1/providers")
    assert response.status_code == 200
    assert "never-return-this-secret" not in response.text
    assert response.json()["providers"][0]["enabled"] is False


def test_generation_requires_gateway_token():
    response = client.post("/v1/chat/completions", json={"template_id":"BC-1-01","template_name":"Lead capture","brief":"Build a lead form"})
    assert response.status_code == 503


def test_generation_is_locked_until_free_tier_is_confirmed(monkeypatch):
    monkeypatch.setenv("BUDDY_API_ACCESS_TOKEN", "test-token")
    monkeypatch.setenv("NVIDIA_API_KEY", "test-nvidia-key")
    monkeypatch.setenv("NVIDIA_ENABLED", "true")
    monkeypatch.setenv("NVIDIA_FREE_TIER_CONFIRMED", "false")
    response = client.post("/v1/chat/completions", headers={"Authorization":"Bearer test-token"}, json={"template_id":"BC-1-01","template_name":"Lead capture","brief":"Build a lead form"})
    assert response.status_code == 423
