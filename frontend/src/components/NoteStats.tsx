import type { Note } from '../types';
import { countByTag } from '../utils/stats';

interface NoteStatsProps {
  notes: Note[];
}

export default function NoteStats({ notes }: NoteStatsProps) {
  const entries = Object.entries(countByTag(notes)).sort(([tagA], [tagB]) =>
    tagA.localeCompare(tagB)
  );

  return (
    <aside className="note-stats" aria-label="Notes per etiqueta">
      {entries.length === 0 ? (
        <p>Encara no hi ha etiquetes.</p>
      ) : (
        <ul>
          {entries.map(([tag, total]) => (
            <li key={tag}>{`${tag}: ${total}`}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}