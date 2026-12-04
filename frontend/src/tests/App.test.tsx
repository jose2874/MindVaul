// frontend/src/tests/App.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App', () => {
  test('mostra el Header amb MindVault', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'MindVault' })).toBeInTheDocument();
  });

  test("mostra les 3 notes d'exemple", () => {
    render(<App />);
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('heading', { level: 3, name: 'Aprendre React' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Recordar SQLModel' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Estudiar UX' })).toBeInTheDocument();
  });

  test("mostra la tasca d'exemple pendent", () => {
    render(<App />);
    expect(screen.getByText('Repassar JSX')).toBeInTheDocument();
    expect(screen.getByText('Pendent')).toBeInTheDocument();
  });
});