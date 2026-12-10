# backend/tests/test_main.py
from fastapi.testclient import TestClient


def test_root_returns_app_status(client: TestClient):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"app": "MindVault", "status": "ok"}


def test_cors_allows_localhost_5173(client: TestClient):
    response = client.get("/", headers={"Origin": "http://localhost:5173"})
    assert response.headers.get("access-control-allow-origin") == "http://localhost:5173"


def test_cors_blocks_untrusted_origin(client: TestClient):
    response = client.get("/", headers={"Origin": "http://web-malvada.example"})
    assert "access-control-allow-origin" not in response.headers