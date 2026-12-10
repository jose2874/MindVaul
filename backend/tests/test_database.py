# backend/tests/test_database.py
from sqlalchemy import text

from database import engine


def test_database_connection_returns_mindvault():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT current_database()")).scalar_one()
    assert result == "mindvault"


def test_database_dialect_is_postgresql():
    assert engine.dialect.name == "postgresql"