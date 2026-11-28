/**
 * Things only the built site can show, beyond the handbook's own suites (shell.test.js).
 * Skipped until there is a build: run "npm run build" first, as CI does.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const dist = new URL('../dist/', import.meta.url).pathname;
const built = existsSync(join(dist, 'index.html'));

function pages(dir = dist): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? pages(path) : name.endsWith('.html') ? [path] : [];
  });
}

describe.skipIf(!built)('the built site', () => {
  it('credits the lions in the footer of every page, with their author and their licence', () => {
    const all = pages();
    expect(all.length).toBeGreaterThanOrEqual(13);
    for (const page of all) {
      const footer = readFileSync(page, 'utf8').split('<footer')[1] ?? '';
      expect(footer, `${page}: Sodacan`).toContain('Sodacan');
      expect(footer, `${page}: the licence`).toContain('https://creativecommons.org/licenses/by-sa/3.0/');
      expect(footer, `${page}: the eagles`).toContain('Madboy74');
    }
  });

  it('shows a picture for every figure, and has the file for it', () => {
    for (const page of pages()) {
      for (const [, src] of readFileSync(page, 'utf8').matchAll(/<img[^>]+src="(\/figures\/[^"]+)"/g)) {
        expect(existsSync(join(dist, src!)), `${page}: ${src}`).toBe(true);
      }
    }
  });

  it('offers the arms as Markdown, in the share row and in the Export card', () => {
    const start = readFileSync(join(dist, 'index.html'), 'utf8');
    expect(start).toContain('Copy Markdown');
    expect(start).toContain('Download as');
    for (const format of ['Markdown', 'Blazon', 'Wikitext', 'JSON']) expect(start, format).toContain(format);
  });
});
