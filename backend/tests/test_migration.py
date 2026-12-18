# backend/tests/test_migration.py
from pathlib import Path

from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory
import pytest
from sqlalchemy import inspect, text
from sqlmodel import SQLModel, create_engine

from config import TEST_DATABASE_URL
import models  # noqa: F401

BACKEND = Path(__file__).resolve().parent.parent


def alembic_config() -> Config:
    cfg = Config(str(BACKEND / "alembic.ini"))
    cfg.set_main_option("script_location", str(BACKEND / "migrations"))
    cfg.attributes["url"] = TEST_DATABASE_URL
    return cfg


@pytest.fixture
def clean_engine():
    engine = create_engine(TEST_DATABASE_URL)

    def empty() -> None:
        SQLModel.metadata.drop_all(engine)
        with engine.begin() as connection:
            connection.execute(text("DROP TABLE IF EXISTS alembic_version"))

    empty()
    try:
        yield engine
    finally:
        empty()
        engine.dispose()


def test_migration_script_has_single_head_and_create_note_table():
    script = ScriptDirectory.from_config(alembic_config())
    assert len(script.get_heads()) == 1
    assert any(
        revision.doc is not None and "create note table" in revision.doc
        for revision in script.walk_revisions()
    )


def test_upgrade_head_creates_note_table_with_expected_columns(clean_engine):
    command.upgrade(alembic_config(), "head")

    inspector = inspect(clean_engine)
    table_names = set(inspector.get_table_names())
    assert "note" in table_names
    assert "alembic_version" in table_names

    columns = {column["name"] for column in inspector.get_columns("note")}
    assert columns == {"id", "title", "content", "tag"}


def test_downgrade_base_drops_note_table(clean_engine):
    cfg = alembic_config()
    command.upgrade(cfg, "head")
    assert "note" in inspect(clean_engine).get_table_names()

    command.downgrade(cfg, "base")
    assert "note" not in inspect(clean_engine).get_table_names()