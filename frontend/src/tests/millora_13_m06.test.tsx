// frontend/src/tests/millora13_m06.test.tsx
import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TagFilter from '../components/TagFilter';
import { filterByTag, uniqueTags } from '../utils/filter';
import type { Note } from '../types';

const notes: Note[] = [
  { id: 1, title: 'Nota A', content: 'Contingut A', tag: 'frontend' },
  { id: 2, title: 'Nota B', content: 'Contingut B', tag: 'backend' },
  { id: 3, title: 'Nota C', content: 'Contingut C', tag: 'frontend' },
];

describe('filterByTag', () => {
  test("retorna només les notes d'aquella etiqueta, en el mateix ordre", () => {
    expect(filterByTag(notes, 'frontend').map((note) => note.id)).toEqual([
      1, 3,
    ]);
    expect(filterByTag(notes, 'disseny')).toEqual([]);
  });

  test('amb null retorna totes les notes en un array nou', () => {
    const result = filterByTag(notes, null);
    expect(result).toEqual(notes);
    expect(result).not.toBe(notes);
  });
});

describe('uniqueTags', () => {
  test('retorna cada etiqueta una sola vegada, en ordre alfabètic', () => {
    expect(uniqueTags(notes)).toEqual(['backend', 'frontend']);
    expect(uniqueTags([])).toEqual([]);
  });
});

describe('TagFilter', () => {
  test('és un desplegable Filtra per etiqueta amb Totes i les etiquetes en ordre', () => {
    render(
      <TagFilter
        tags={['backend', 'frontend']}
        value={null}
        onChange={() => {}}
      />,
    );

    const select = screen.getByRole('combobox', {
      name: 'Filtra per etiqueta',
    });
    const options = screen
      .getAllByRole('option')
      .map((option) => option.textContent);

    expect(options).toEqual(['Totes', 'backend', 'frontend']);
    expect(select).toHaveValue('');
  });

  test("mostra seleccionada l'etiqueta que rep a value", () => {
    render(
      <TagFilter
        tags={['backend', 'frontend']}
        value="frontend"
        onChange={() => {}}
      />,
    );

    expect(
      screen.getByRole('combobox', { name: 'Filtra per etiqueta' }),
    ).toHaveValue('frontend');
  });

  test("avisa amb l'etiqueta triada, i amb null quan es tria Totes", async () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <TagFilter
        tags={['backend', 'frontend']}
        value={null}
        onChange={onChange}
      />,
    );

    const select = screen.getByRole('combobox', {
      name: 'Filtra per etiqueta',
    });
    await userEvent.selectOptions(select, 'backend');
    expect(onChange).toHaveBeenLastCalledWith('backend');

    rerender(
      <TagFilter
        tags={['backend', 'frontend']}
        value="backend"
        onChange={onChange}
      />,
    );
    await userEvent.selectOptions(select, 'Totes');
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});