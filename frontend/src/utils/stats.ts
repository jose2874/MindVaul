import type { Note } from '../types';

export function countByTag(notes: Note[]): Record<string, number> {
  const counts: Record<string, number> = {};

  for (const note of notes) {
    counts[note.tag] = (counts[note.tag] ?? 0) + 1;
  }

  return counts;
}