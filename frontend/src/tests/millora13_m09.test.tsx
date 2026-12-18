/// <reference types="node" />
// frontend/src/tests/millora13_m09.test.tsx
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import NoteCard from '../components/NoteCard';

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const TAGS = ['frontend', 'backend', 'disseny', 'general'] as const;

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function root(css: string): Record<string, string> {
  const result: Record<string, string> = {};
  const rootMatch = css.match(/:root\s*\{([^}]*)\}/);
  if (!rootMatch) return result;

  const declarations = rootMatch[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g);
  for (const [, name, value] of declarations) {
    result[name.trim()] = value.trim();
  }
  return result;
}

function hsl(value: string | undefined): Hsl | null {
  if (!value) return null;
  const match = value.trim().match(/^hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)$/);
  if (!match) return null;
  return {
    h: Number(match[1]),
    s: Number(match[2]),
    l: Number(match[3]),
  };
}

function luminance({ h, s, l }: Hsl): number {
  const S = s / 100;
  const L = l / 100;
  const a = S * Math.min(L, 1 - L);

  const channel = (n: number): number => {
    const k = (n + h / 30) % 12;
    const c = L - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };

  const r = channel(0);
  const g = channel(8);
  const b = channel(4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Hsl, b: Hsl): number {
  const lumA = luminance(a);
  const lumB = luminance(b);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

const paletteCss = stripComments(
  readFileSync(resolve(process.cwd(), 'src/styles/palette.css'), 'utf-8'),
);
const appCss = stripComments(
  readFileSync(resolve(process.cwd(), 'src/styles/app.css'), 'utf-8'),
);

const vars = root(paletteCss);

describe('Un color per etiqueta (palette.css)', () => {
  test('cada etiqueta defineix --color-tag-<etiqueta> en format hsl(H, S%, L%)', () => {
    for (const tag of TAGS) {
      expect(hsl(vars[`--color-tag-${tag}`])).not.toBeNull();
    }
  });

  test('els quatre colors tenen la mateixa s i l, i una diferència mínima de to de 40', () => {
    const colors = TAGS.map((tag) => hsl(vars[`--color-tag-${tag}`])!);

    for (let i = 0; i < colors.length; i++) {
      expect(colors[i].s).toBe(colors[0].s);
      expect(colors[i].l).toBe(colors[0].l);

      for (let j = i + 1; j < colors.length; j++) {
        const diff = Math.abs(colors[i].h - colors[j].h) % 360;
        const circularDiff = Math.min(diff, 360 - diff);
        expect(circularDiff).toBeGreaterThanOrEqual(40);
      }
    }
  });

  test('el contrast de cada color sobre --color-surface és com a mínim 3', () => {
    const surface = hsl(vars['--color-surface'])!;

    for (const tag of TAGS) {
      const tagColor = hsl(vars[`--color-tag-${tag}`])!;
      expect(contrast(tagColor, surface)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('Un color per etiqueta (app.css i NoteCard)', () => {
  test('app.css defineix border-left amb var(--color-tag-<etiqueta>) per a cada etiqueta', () => {
    for (const tag of TAGS) {
      const pattern = new RegExp(
        `\\.note-card\\[data-tag="${tag}"\\]\\s*\\{[^}]*border-left\\s*:[^;]*var\\(--color-tag-${tag}\\)[^;]*;`,
      );
      expect(appCss).toMatch(pattern);
    }
  });

  test("NoteCard posa l'etiqueta de la nota a l'atribut data-tag de l'article", () => {
    render(
      <NoteCard
        note={{
          id: 1,
          title: 'Nota A',
          content: 'Contingut A',
          tag: 'backend',
        }}
      />,
    );

    expect(screen.getByRole('article')).toHaveAttribute('data-tag', 'backend');
  });
});