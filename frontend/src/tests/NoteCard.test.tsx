// frontend/src/tests/NoteCard.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { Note } from '../types';
import NoteCard from '../components/NoteCard';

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
    expect(screen.getByRole('heading', { level: 3, name: 'Aprendre React' })).toBeInTheDocument();
  });

  test("mostra el contingut i l'etiqueta", () => {
    render(<NoteCard note={note} />);
    expect(screen.getByText('JSX, components i props')).toBeInTheDocument();
    expect(screen.getByText('frontend')).toBeInTheDocument();
  });

  test('canvia el que mostra quan canvien les props', () => {
    render(<NoteCard note={{ ...note, title: 'Una altra nota', tag: 'backend' }} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Una altra nota' })).toBeInTheDocument();
    expect(screen.getByText('backend')).toBeInTheDocument();
  });
});