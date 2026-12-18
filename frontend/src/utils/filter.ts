// frontend/src/utils/filter.ts
import type { Note } from '../types';

export function uniqueTags(notes: Note[]): string[] {
  const tags = new Set(notes.map((note) => note.tag));
  return [...tags].sort((a, b) => a.localeCompare(b));
}

export function filterByTag(notes: Note[], tag: string | null): Note[] {
  if (tag === null) {
    return [...notes];
  }
  return notes.filter((note) => note.tag === tag);
}