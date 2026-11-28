import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { shield } from '../src/arms/shapes';

const mark = readFileSync(new URL('../src/assets/mark.svg', import.meta.url), 'utf8');
const yurt = readFileSync(new URL('../node_modules/@eurth/style/src/assets/eurth-yurt.svg', import.meta.url), 'utf8');

describe('the mark', () => {
  it('carries the Eurth yurt as it is: the same two shapes, scaled evenly, never redrawn', () => {
    const shapes = [...yurt.matchAll(/ d="([^"]+)"/g)].map((found) => found[1]!);
    expect(shapes).toHaveLength(2);
    for (const d of shapes) expect(mark).toContain(`d="${d}"`);
    expect(mark).toMatch(/scale\(0\.\d+\)/);
    expect(mark).not.toMatch(/scale\([^)]*[ ,][^)]*\)/);
  });

  it('is a heater shield in eurth-blue with the yurt in white, and nothing else', () => {
    expect([...mark.matchAll(/fill="([^"]+)"/g)].map((found) => found[1])).toEqual(['#2698d4', '#fff']);
    expect(mark).toContain('viewBox="0 0 64 64"');
  });

  it('has the outline of the maker’s own heater shield', () => {
    // The heater in the maker's space (600 by 720), brought to the mark's 64 by 64.
    const [, d = ''] = /<path d="([^"]+)" fill="#2698d4"/.exec(mark) ?? [];
    const numbers = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
    const heater = shield('heater');
    const scale = 60 / (heater.bottom - heater.top);
    const x = (value: number): number => 32 + (value - 300) * scale;
    const y = (value: number): number => 2 + (value - heater.top) * scale;
    expect(numbers.slice(0, 2)).toEqual([expect.closeTo(x(heater.left), 1), expect.closeTo(y(heater.top), 1)]);
    // Every point of it lies inside the square, two units in from the edge.
    for (const n of numbers) expect(n >= 2 && n <= 62, `${n}`).toBe(true);
    expect(d).toContain(`C${x(heater.right).toFixed(2)} `);
    expect(d.endsWith('Z')).toBe(true);
  });
});
