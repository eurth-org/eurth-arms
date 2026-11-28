import { describe, expect, it } from 'vitest';
import { armsJson, armsMarkdown, armsText, armsWikitext, partsOf } from '../src/arms/export';
import { defaultArms } from '../src/arms/model';
import { parseBlazon } from '../src/arms/parse';
import { templates } from '../src/arms/templates';
import { seeded, wildArms } from './helpers';

const link = 'https://arms.eurth.org/?d=1.abc';
const read = (text: string) => {
  const result = parseBlazon(text);
  if (!result.ok) throw new Error(result.problem.message);
  return result.arms;
};

describe('arms as text', () => {
  it('lists the parts of the default arms', () => {
    expect(partsOf(defaultArms())).toEqual([
      ['Shield', 'Heater'],
      ['Field', 'azure (blue)'],
      ['Chevron', 'Or (gold)'],
      ['Around the chevron', 'three mullets argent'],
    ]);
  });

  it('names a line that is not straight, a chief and what lies on it', () => {
    const parts = partsOf(read('Per pale gules and vert, a fess wavy argent, on a chief Or three roundels sable'));
    expect(parts).toContainEqual(['Field', 'per pale gules and vert: gules (red), vert (green)']);
    expect(parts).toContainEqual(['Fess', 'argent (white), wavy']);
    expect(parts).toContainEqual(['Chief', 'Or (gold)']);
    expect(parts.at(-1)?.[0]).toBe('On the chief');
  });

  it('says a fur once', () => {
    expect(partsOf(read('Ermine, a bend gules'))).toContainEqual(['Field', 'ermine']);
  });

  it('writes Markdown that ends with the link', () => {
    const text = armsMarkdown(defaultArms(), { name: 'Hesperwick', link });
    expect(text.startsWith('# The arms of Hesperwick\n\n*Azure, a chevron Or between three mullets argent*')).toBe(true);
    expect(text).toContain('| Part | What it is |');
    expect(text.endsWith(`[Open these arms in Arms](${link})`)).toBe(true);
  });

  it('never lets a name become markup', () => {
    const name = '[x](https://evil.example) *bold* <b>| # `';
    const markdown = armsMarkdown(defaultArms(), { name, link });
    expect(markdown.split('\n')[0]).toBe('# The arms of \\[x\\]\\(https://evil\\.example\\) \\*bold\\* b\\| \\# \\`');
    const wiki = armsWikitext(defaultArms(), { name: "[[Main Page]] {{tpl}} ''x''", link });
    expect(wiki).toContain("'''<nowiki>[[Main Page]] {{tpl}} ''x''</nowiki>'''");
    expect(armsWikitext(defaultArms(), { name: 'a</nowiki>[[x]]', link })).not.toContain('</nowiki>[[x]]');
  });

  it('credits the lions wherever their licence asks, and not the public-domain eagles', () => {
    const lion = read('Gules, a lion rampant Or');
    expect(armsMarkdown(lion, { link })).toContain('by Sodacan, from Wikimedia Commons, under [CC BY\\-SA 3\\.0](https://creativecommons.org/licenses/by-sa/3.0/)');
    expect(armsWikitext(lion, { link })).toContain('[https://creativecommons.org/licenses/by-sa/3.0/ CC BY-SA 3.0]');
    expect(armsMarkdown(read('Or, an eagle displayed sable'), { link })).not.toContain('Wikimedia');
  });

  it('writes wikitext with a table and room for the symbolism', () => {
    const text = armsWikitext(defaultArms(), { link });
    expect(text).toContain("The arms are blazoned ''Azure, a chevron Or between three mullets argent''.");
    expect(text).toContain('{| class="wikitable"');
    expect(text).toContain('| Chevron || Or (gold)');
    expect(text).toContain('=== Symbolism ===');
    expect(text.endsWith(`Made with [${link} Arms], by Eurth.`)).toBe(true);
  });

  it('writes JSON that reads back', () => {
    const data = JSON.parse(armsJson(defaultArms(), { name: 'Hesperwick', link }));
    expect(data).toMatchObject({ tool: 'Arms', name: 'Hesperwick', blazon: 'Azure, a chevron Or between three mullets argent', ruleOfTincture: 'respected', link });
    expect(data.arms).toEqual(defaultArms());
  });

  it('writes plain text: the blazon, the description, the link', () => {
    expect(armsText(defaultArms(), { link }).split('\n\n')).toHaveLength(3);
    expect(armsText(defaultArms(), { name: 'Hesperwick', link }).split('\n\n')[0]).toBe('The arms of Hesperwick');
  });

  it('writes every format for every template and for wild arms', () => {
    const random = seeded(7);
    const all = [...templates.map((t) => parseBlazon(t.blazon, t.shape)).flatMap((r) => (r.ok ? [r.arms] : [])), ...Array.from({ length: 200 }, () => wildArms(random))];
    for (const arms of all) {
      for (const write of [armsMarkdown, armsText, armsWikitext, armsJson]) expect(write(arms, { link }).length).toBeGreaterThan(40);
    }
  });
});
