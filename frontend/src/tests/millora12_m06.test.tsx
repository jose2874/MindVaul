import { describe, expect, test } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import type { Note } from '../types';
import App from '../App';
import NoteStats from '../components/NoteStats';
import { countByTag } from '../utils/stats';

const notes: Note[] = [
  { id: 1, title: 'Nota A', content: 'Contingut A', tag: 'frontend' },
  { id: 2, title: 'Nota B', content: 'Contingut B', tag: 'backend' },
  { id: 3, title: 'Nota C', content: 'Contingut C', tag: 'frontend' },
];

describe('countByTag', () => {
  test('compta quantes notes hi ha de cada etiqueta', () => {
    expect(countByTag(notes)).toEqual({ frontend: 2, backend: 1 });
  });

  test('sense notes retorna un objecte buit', () => {
    expect(countByTag([])).toEqual({});
  });

  test("no modifica l'array que rep", () => {
    const own: Note[] = [
      { id: 7, title: 'Zeta', content: 'Z', tag: 'zeta' },
      { id: 8, title: 'Alfa', content: 'A', tag: 'alfa' },
    ];
    const before = JSON.stringify(own);
    countByTag(own);
    expect(JSON.stringify(own)).toBe(before);
  });
});

describe('NoteStats', () => {
  test("és una regió complementària amb l'etiqueta Notes per etiqueta", () => {
    render(<NoteStats notes={notes} />);
    expect(screen.getByRole('complementary', { name: 'Notes per etiqueta' })).toBeInTheDocument();
  });

  test('mostra una línia per etiqueta, en ordre alfabètic', () => {
    render(<NoteStats notes={notes} />);
    const items = screen.getAllByRole('listitem').map((item) => item.textContent);
    expect(items).toEqual(['backend: 1', 'frontend: 2']);
  });

  test('sense notes mostra el missatge buit', () => {
    render(<NoteStats notes={[]} />);
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
    expect(screen.getByText('Encara no hi ha etiquetes.')).toBeInTheDocument();
  });
});

describe('App amb NoteStats', () => {
  test("mostra el resum de les tres notes d'exemple", () => {
    render(<App />);
    const region = screen.getByRole('complementary', { name: 'Notes per etiqueta' });
    const items = within(region)
      .getAllByRole('listitem')
      .map((item) => item.textContent);
    expect(items).toEqual(['backend: 1', 'disseny: 1', 'frontend: 1']);
  });
});