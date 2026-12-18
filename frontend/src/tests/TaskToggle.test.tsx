// frontend/src/tests/TaskToggle.test.tsx
import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskToggle from '../components/TaskToggle';
import type { Task } from '../types';

const tasks: Task[] = [
  { id: 1, title: 'Repassar JSX', done: false },
  { id: 2, title: 'Instal·lar Vite', done: true },
];

describe('TaskToggle', () => {
  test('comença amb les tasques amagades', () => {
    render(<TaskToggle tasks={tasks} />);

    expect(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'Llista de tasques' }),
    ).not.toBeInTheDocument();
  });

  test('en fer clic mostra les tasques i canvia el botó', async () => {
    render(<TaskToggle tasks={tasks} />);

    await userEvent.click(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    );

    expect(
      screen.getByRole('region', { name: 'Llista de tasques' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Repassar JSX')).toBeInTheDocument();
    expect(screen.getByText('Instal·lar Vite')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Amaga les tasques' }),
    ).toBeInTheDocument();
  });

  test('un segon clic les torna a amagar', async () => {
    render(<TaskToggle tasks={tasks} />);

    await userEvent.click(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Amaga les tasques' }),
    );

    expect(
      screen.queryByRole('region', { name: 'Llista de tasques' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    ).toBeInTheDocument();
  });

  test("sense tasques diu que no n'hi ha", async () => {
    render(<TaskToggle tasks={[]} />);

    await userEvent.click(
      screen.getByRole('button', { name: 'Mostra les tasques' }),
    );

    expect(screen.getByText('Encara no tens cap tasca.')).toBeInTheDocument();
  });
});