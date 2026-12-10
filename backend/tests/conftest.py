# backend/tests/conftest.py
import pytest
from fastapi.testclient import TestClient
from sqlalchemy.engine import make_url
from sqlmodel import Session, SQLModel, create_engine

import models  # noqa: F401
from config import TEST_DATABASE_URL
from database import get_session
from main import app

db_name = make_url(TEST_DATABASE_URL).database
assert db_name is not None and db_name.endswith("_test"), (
    f"Seguretat: TEST_DATABASE_URL ha d'apuntar a una base de dades acabada en '_test' (actual: {db_name})"
)

test_engine = create_engine(TEST_DATABASE_URL, pool_pre_ping=True)


@pytest.fixture(name="session")
def session_fixture():
    SQLModel.metadata.drop_all(test_engine)
    SQLModel.metadata.create_all(test_engine)
    with Session(test_engine) as session:
        yield session
    SQLModel.metadata.drop_all(test_engine)


@pytest.fixture(name="client")
def client_fixture(session: Session):
    def get_session_override():
        return session

    app.dependency_overrides[get_session] = get_session_override
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()