// frontend/src/components/NoteCard.tsx
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete?: (id: number) => void;
}

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <article className="note-card" data-tag={note.tag}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <span className="note-tag">{note.tag}</span>
      {onDelete && (
        <button type="button" onClick={() => onDelete(note.id)}>
          Eliminar
        </button>
      )}
    </article>
  );
}