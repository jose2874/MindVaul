// frontend/src/tests/NoteCard.test.tsx
import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NoteCard from '../components/NoteCard';
import type { Note } from '../types';

const note: Note = {
  id: 1,
  title: 'Aprendre React',
  content: 'JSX, components i props',
  tag: 'frontend',
};

describe('NoteCard', () => {
  test('és un article amb el títol com a heading de nivell 3', () => {
    render(<NoteCard note={note} />);

    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Aprendre React' }),
    ).toBeInTheDocument();
  });

  test("mostra el contingut i l'etiqueta", () => {
    render(<NoteCard note={note} />);

    expect(screen.getByText('JSX, components i props')).toBeInTheDocument();
    expect(screen.getByText('frontend')).toBeInTheDocument();
  });

  test('canvia el que mostra quan canvien les props', () => {
    const updatedNote: Note = {
      ...note,
      title: 'Una altra nota',
      tag: 'backend',
    };
    render(<NoteCard note={updatedNote} />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'Una altra nota' }),
    ).toBeInTheDocument();
    expect(screen.getByText('backend')).toBeInTheDocument();
  });

  test('sense onDelete no mostra cap botó', () => {
    render(<NoteCard note={note} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test("amb onDelete mostra Eliminar i el crida amb l'id", async () => {
    const onDelete = vi.fn();
    render(<NoteCard note={note} onDelete={onDelete} />);

    await userEvent.click(screen.getByRole('button', { name: 'Eliminar' }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(1);
  });
});