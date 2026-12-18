/// <reference types="node" />
// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

interface Hsl {
  h: number;
  s: number;
  l: number;
}

const VARIABLES = [
  '--color-primary',
  '--color-primary-light',
  '--color-primary-dark',
  '--color-bg',
  '--color-surface',
  '--color-border',
  '--color-text',
  '--color-text-soft',
  '--color-success',
  '--color-error',
  '--color-warning',
] as const;

const SELECTORS = [
  'body',
  '.app-header',
  '.note-card',
  '.note-tag',
  '.task-card',
  'button',
] as const;

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function variables(css: string): Record<string, string> {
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

function rules(css: string): Record<string, string> {
  const result: Record<string, string> = {};
  const ruleMatches = css.matchAll(/([^{}]+)\{([^}]*)\}/g);
  for (const [, selectorList, body] of ruleMatches) {
    const selectors = selectorList.split(',').map((s) => s.trim());
    for (const selector of selectors) {
      result[selector] = (result[selector] ?? '') + body;
    }
  }
  return result;
}

const paletteCss = stripComments(
  readFileSync(
    fileURLToPath(new URL('../styles/palette.css', import.meta.url)),
    'utf-8',
  ),
);
const appCss = stripComments(
  readFileSync(
    fileURLToPath(new URL('../styles/app.css', import.meta.url)),
    'utf-8',
  ),
);
const mainTsx = readFileSync(
  fileURLToPath(new URL('../main.tsx', import.meta.url)),
  'utf-8',
);

const vars = variables(paletteCss);

describe('palette.css', () => {
  test('defineix a :root les 11 variables', () => {
    for (const name of VARIABLES) {
      expect(vars[name]).toBeDefined();
    }
  });

  test('tots els valors tenen la forma hsl(H, S%, L%)', () => {
    for (const name of VARIABLES) {
      expect(hsl(vars[name])).not.toBeNull();
    }
  });

  test('les variants clar i fosc només canvien la lluminositat', () => {
    const primary = hsl(vars['--color-primary'])!;
    const light = hsl(vars['--color-primary-light'])!;
    const dark = hsl(vars['--color-primary-dark'])!;

    expect(light.h).toBe(primary.h);
    expect(light.s).toBe(primary.s);
    expect(dark.h).toBe(primary.h);
    expect(dark.s).toBe(primary.s);
    expect(light.l).toBeGreaterThan(primary.l);
    expect(primary.l).toBeGreaterThan(dark.l);
  });

  test('el contrast és suficient', () => {
    const primary = hsl(vars['--color-primary'])!;
    const bg = hsl(vars['--color-bg'])!;
    const surface = hsl(vars['--color-surface'])!;
    const text = hsl(vars['--color-text'])!;
    const textSoft = hsl(vars['--color-text-soft'])!;

    expect(contrast(text, bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(text, surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(textSoft, bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(textSoft, surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(surface, primary)).toBeGreaterThanOrEqual(4.5);
  });

  test('els colors semàntics tenen el to que toca', () => {
    const success = hsl(vars['--color-success'])!;
    const error = hsl(vars['--color-error'])!;
    const warning = hsl(vars['--color-warning'])!;

    expect(success.h).toBeGreaterThanOrEqual(90);
    expect(success.h).toBeLessThanOrEqual(170);
    expect(error.h <= 15 || error.h >= 345).toBe(true);
    expect(warning.h).toBeGreaterThanOrEqual(30);
    expect(warning.h).toBeLessThanOrEqual(50);
  });
});

describe('app.css i main.tsx', () => {
  test('cada selector requerit usa variables', () => {
    const cssRules = rules(appCss);
    for (const selector of SELECTORS) {
      expect(cssRules[selector]).toBeDefined();
      expect(cssRules[selector]).toMatch(/var\(--color-[\w-]+\)/);
    }
  });

  test('app.css no conté cap color fix', () => {
    expect(appCss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(appCss).not.toMatch(/\b(?:rgba?|hsla?)\(/i);
  });

  test('main.tsx importa la paleta abans que els estils', () => {
    const paletteIndex = mainTsx.indexOf("import './styles/palette.css'");
    const appIndex = mainTsx.indexOf("import './styles/app.css'");

    expect(paletteIndex).toBeGreaterThanOrEqual(0);
    expect(appIndex).toBeGreaterThanOrEqual(0);
    expect(paletteIndex).toBeLessThan(appIndex);
  });
});