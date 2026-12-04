// frontend/src/tests/TaskCard.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import TaskCard from '../components/TaskCard';

describe('TaskCard', () => {
  test('una tasca pendent mostra el títol i Pendent', () => {
    render(<TaskCard task={{ id: 1, title: 'Repassar JSX', done: false }} />);
    expect(screen.getByText('Repassar JSX')).toBeInTheDocument();
    expect(screen.getByText('Pendent')).toBeInTheDocument();
    expect(screen.queryByText('Feta')).not.toBeInTheDocument();
  });

  test('una tasca feta mostra Feta', () => {
    render(<TaskCard task={{ id: 2, title: 'Instal·lar Vite', done: true }} />);
    expect(screen.getByText('Instal·lar Vite')).toBeInTheDocument();
    expect(screen.getByText('Feta')).toBeInTheDocument();
    expect(screen.queryByText('Pendent')).not.toBeInTheDocument();
  });
});