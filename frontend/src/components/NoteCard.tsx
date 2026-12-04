// frontend/src/components/NoteCard.tsx
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <article className="note-card">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <span className="note-tag">{note.tag}</span>
    </article>
  );
}