# backend/tests/test_models.py
from sqlmodel import Session, select

from models import Note


def test_note_tablename_and_columns():
    assert Note.__tablename__ == "note"
    assert set(Note.__table__.columns.keys()) == {"id", "title", "content", "tag"}


def test_note_default_tag():
    note = Note(title="Hola", content="Món")
    assert note.tag == "general"


def test_note_persistence(session: Session):
    note = Note(title="Hola", content="Món", tag="test")
    session.add(note)
    session.commit()
    session.refresh(note)

    assert note.id is not None
    notes = session.exec(select(Note)).all()
    assert len(notes) == 1
    assert notes[0].title == "Hola"