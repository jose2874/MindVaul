# backend/tests/test_millora12_m07.py
from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from database import get_session
from main import app


def test_health_with_the_db_available(client: TestClient):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}


def test_health_without_db_returns_503(client: TestClient):
    class BrokenSession:
        def execute(self, *args, **kwargs):
            raise OperationalError("SELECT 1", {}, Exception("connection refused"))

    app.dependency_overrides[get_session] = lambda: BrokenSession()
    response = client.get("/health")
    assert response.status_code == 503
    assert response.json() == {"status": "error", "database": "unreachable"}