// frontend/src/tests/App.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App', () => {
  test('mostra el Header amb MindVault', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'MindVault' }),
    ).toBeInTheDocument();
  });

  test("mostra les 3 notes d'exemple", () => {
    render(<App />);

    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Aprendre React' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Recordar SQLModel' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Estudiar UX' }),
    ).toBeInTheDocument();
  });

  test('Afegir nota afegeix la Nota 4', async () => {
    render(<App />);

    await userEvent.click(screen.getByRole('button', { name: 'Afegir nota' }));

    expect(screen.getAllByRole('article')).toHaveLength(4);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Nota 4' }),
    ).toBeInTheDocument();
  });

  test('Eliminar esborra només la seva nota', async () => {
    render(<App />);

    const deleteButtons = screen.getAllByRole('button', { name: 'Eliminar' });
    await userEvent.click(deleteButtons[0]);

    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(
      screen.queryByRole('heading', { level: 3, name: 'Aprendre React' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Recordar SQLModel' }),
    ).toBeInTheDocument();
  });

  test("els id són únics després d'eliminar i afegir", async () => {
    render(<App />);

    const deleteButtons = screen.getAllByRole('button', { name: 'Eliminar' });
    await userEvent.click(deleteButtons[0]);

    const addButton = screen.getByRole('button', { name: 'Afegir nota' });
    await userEvent.click(addButton);
    await userEvent.click(addButton);

    const headings = screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual([
      'Recordar SQLModel',
      'Estudiar UX',
      'Nota 4',
      'Nota 5',
    ]);
  });

  test('les tasques estan amagades fins que es prem el botó', async () => {
    render(<App />);

    expect(screen.queryByText('Repassar JSX')).not.toBeInTheDocument();

    await userEvent.click(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    );

    expect(screen.getByText('Repassar JSX')).toBeInTheDocument();
    expect(screen.getByText('Instal·lar Vite')).toBeInTheDocument();
    expect(screen.getByText('Pendent')).toBeInTheDocument();
    expect(screen.getByText('Feta')).toBeInTheDocument();
  });
});