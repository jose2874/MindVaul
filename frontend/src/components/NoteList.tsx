// frontend/src/components/NoteList.tsx
import type { Note } from '../types';
import NoteCard from './NoteCard';

interface NoteListProps {
  notes: Note[];
}

export default function NoteList({ notes }: NoteListProps) {
  return (
    <section className="note-list" aria-label="Llista de notes">
      {notes.length === 0 ? (
        <p>Encara no tens cap nota.</p>
      ) : (
        notes.map((note) => <NoteCard key={note.id} note={note} />)
      )}
    </section>
  );
}