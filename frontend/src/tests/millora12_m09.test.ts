/// <reference types="node" />
// @vitest-environment node
// frontend/src/tests/millora12_m09.test.ts
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

const docPath = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../../../docs/UX_ANALISI.md',
);
const content = readFileSync(docPath, 'utf-8');
const lines = content.split(/\r?\n/);

const section6Index = lines.findIndex((line) => line.startsWith('## 6.'));
const section6Body = section6Index === -1 ? [] : lines.slice(section6Index + 1);

function tableRows(body: string[]): string[][] {
  return body
    .filter((line) => line.trim().startsWith('|'))
    .map((line) =>
      line
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim()),
    );
}

describe('UX_ANALISI.md: comparació amb una competidora', () => {
  test('té sis seccions de segon nivell i la sisena és la comparació', () => {
    const h2Lines = lines.filter((line) => line.startsWith('## '));
    expect(h2Lines).toHaveLength(6);
    expect(h2Lines[5]).toMatch(/^## 6\. Comparació amb /);
  });

  test('la secció 6 té una taula Criteri de tres columnes amb quatre files plenes com a mínim', () => {
    const rows = tableRows(section6Body);
    expect(rows.length).toBeGreaterThanOrEqual(6);

    const [header, separator, ...dataRows] = rows;
    expect(header).toHaveLength(3);
    expect(header[0]).toBe('Criteri');

    expect(separator).toHaveLength(3);
    for (const cell of separator) {
      expect(cell).toMatch(/^:?-{3,}:?$/);
    }

    expect(dataRows.length).toBeGreaterThanOrEqual(4);
    for (const row of dataRows) {
      expect(row).toHaveLength(3);
      for (const cell of row) {
        expect(cell.length).toBeGreaterThan(0);
      }
    }
  });

  test('la secció 6 acaba amb una conclusió argumentada', () => {
    const conclusionLine = section6Body.find((line) =>
      line.trim().startsWith('**Conclusió:**'),
    );
    expect(conclusionLine).toBeDefined();

    const textWithoutPrefix = conclusionLine!
      .trim()
      .replace(/^\*\*Conclusió:\*\*/, '')
      .trim();
    expect(textWithoutPrefix.length).toBeGreaterThanOrEqual(40);
  });
});