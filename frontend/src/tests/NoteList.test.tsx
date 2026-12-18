// frontend/src/tests/NoteList.test.tsx
import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NoteList from '../components/NoteList';
import type { Note } from '../types';

const notes: Note[] = [
  { id: 1, title: 'Nota A', content: 'Contingut A', tag: 'a' },
  { id: 2, title: 'Nota B', content: 'Contingut B', tag: 'b' },
  { id: 3, title: 'Nota C', content: 'Contingut C', tag: 'c' },
];

describe('NoteList', () => {
  test("és una regió amb l'etiqueta Llista de notes", () => {
    render(<NoteList notes={notes} />);

    expect(
      screen.getByRole('region', { name: 'Llista de notes' }),
    ).toBeInTheDocument();
  });

  test('renderitza una targeta per cada nota', () => {
    render(<NoteList notes={notes} />);

    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Nota B' }),
    ).toBeInTheDocument();
  });

  test('si no hi ha notes mostra el missatge buit', () => {
    render(<NoteList notes={[]} />);

    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText('Encara no tens cap nota')).toBeInTheDocument();
  });

  test('passa onDelete a cada targeta', async () => {
    const onDelete = vi.fn();
    render(<NoteList notes={notes} onDelete={onDelete} />);

    const deleteButtons = screen.getAllByRole('button', { name: 'Eliminar' });
    expect(deleteButtons).toHaveLength(3);

    await userEvent.click(deleteButtons[1]);

    expect(onDelete).toHaveBeenCalledWith(2);
  });
});