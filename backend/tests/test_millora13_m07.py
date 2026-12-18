# backend/tests/test_millora13_m07.py
from pathlib import Path

from alembic import command
from alembic.config import Config
from alembic.script import ScriptDirectory
import pytest
from sqlalchemy import inspect, text
from sqlmodel import SQLModel, create_engine

from config import TEST_DATABASE_URL
from models import Note

BACKEND = Path(__file__).resolve().parent.parent


def alembic_config() -> Config:
    cfg = Config(str(BACKEND / "alembic.ini"))
    cfg.set_main_option("script_location", str(BACKEND / "migrations"))
    cfg.attributes["url"] = TEST_DATABASE_URL
    return cfg


def revision_id(message: str):
    script = ScriptDirectory.from_config(alembic_config())
    for revision in script.walk_revisions():
        if revision.doc is not None and message in revision.doc:
            return revision
    return None


def tag_index(engine):
    return [
        index
        for index in inspect(engine).get_indexes("note")
        if index["column_names"] == ["tag"]
    ]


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


def test_the_model_marks_tag_as_indexed():
    assert Note.__table__.c.tag.index is True


def test_the_add_index_on_note_tag_migration_comes_after_create_note_table():
    add_index_rev = revision_id("add index on note tag")
    create_table_rev = revision_id("create note table")

    assert add_index_rev is not None
    assert create_table_rev is not None
    assert add_index_rev.down_revision == create_table_rev.revision


def test_upgrade_head_creates_the_ix_note_tag_index(clean_engine):
    command.upgrade(alembic_config(), "head")

    indexes = tag_index(clean_engine)
    assert [index["name"] for index in indexes] == ["ix_note_tag"]
    assert indexes[0]["unique"] is False


def test_downgrade_one_step_drops_the_index_but_not_the_table(clean_engine):
    cfg = alembic_config()
    command.upgrade(cfg, "head")

    add_index_rev = revision_id("add index on note tag")
    assert add_index_rev is not None

    command.downgrade(cfg, add_index_rev.down_revision)

    assert "note" in inspect(clean_engine).get_table_names()
    assert tag_index(clean_engine) == []