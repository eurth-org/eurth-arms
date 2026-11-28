/**
 * Arms as text, to paste elsewhere or to keep as a file: Markdown for the forum, the blazon as
 * plain text, wikitext for IIWiki and JSON for other tools. Each ends with the link that
 * brings the arms back. A name is something a visitor typed, so it is written literally in
 * every format and never becomes markup.
 */
import { markdownTable, markdownText } from '@eurth/style';
import { blazon, fieldBlazon, groupBlazon } from './blazon';
import { checkTincture } from './check';
import { describeArms } from './describe';
import { cleanName } from './link';
import { cleanArms, names, type Arms, type Edge, type Field } from './model';
import { creditsFor } from './render';
import { blazonName, plainName, type Tincture } from './tinctures';

export interface Told {
  /** Whose arms they are, if they have been given a name. */
  name?: string;
  /** The link that brings these arms back. */
  link: string;
}

/** "Or (gold)"; a fur's two names are the same word, so it is said once. */
const paint = (t: Tincture): string => (blazonName(t).toLowerCase() === plainName(t) ? blazonName(t) : `${blazonName(t)} (${plainName(t)})`);

const fieldPaints = (field: Field): string => (field.kind === 'plain' ? [field.tincture] : field.tinctures).map(paint).join(', ');

const edge = (part: Edge): string => (part.line === 'straight' ? paint(part.tincture) : `${paint(part.tincture)}, ${part.line}`);

/** The arms part by part: what each is called and how it is painted. */
export function partsOf(design: Arms): [string, string][] {
  const arms = cleanArms(design);
  const rows: [string, string][] = [
    ['Shield', names.shape[arms.shape]],
    ['Field', arms.field.kind === 'plain' ? paint(arms.field.tincture) : `${fieldBlazon(arms.field)}: ${fieldPaints(arms.field)}`],
  ];
  if (arms.ordinary) rows.push([names.ordinary[arms.ordinary.type], edge(arms.ordinary)]);
  if (arms.chief) rows.push(['Chief', edge(arms.chief)]);
  if (arms.bordure) rows.push(['Bordure', edge(arms.bordure)]);
  if (arms.charges) rows.push([arms.ordinary ? `Around the ${arms.ordinary.type}` : 'On the field', groupBlazon(arms.charges)]);
  if (arms.ordinary && arms.onOrdinary) rows.push([`On the ${arms.ordinary.type}`, groupBlazon(arms.onOrdinary)]);
  if (arms.chief && arms.onChief) rows.push(['On the chief', groupBlazon(arms.onChief)]);
  return rows;
}

const heading = (name: string): string => (name ? `The arms of ${name}` : 'A coat of arms');

/** Whose drawings the picture uses, where their licence asks to be named. */
function owed(design: Arms): { author: string; licence: string; licenceUrl: string }[] {
  const seen = new Map<string, { author: string; licence: string; licenceUrl: string }>();
  for (const credit of creditsFor(design)) if (credit.licenceUrl) seen.set(`${credit.author} ${credit.licence}`, credit);
  return [...seen.values()];
}

/** For a post on the Eurth forum or a wiki that takes Markdown. */
export function armsMarkdown(design: Arms, told: Told): string {
  const name = cleanName(told.name).trim();
  const credits = owed(design).map((c) => `The lion in the picture is by ${markdownText(c.author)}, from Wikimedia Commons, under [${markdownText(c.licence)}](${c.licenceUrl}): credit ${markdownText(c.author)} and share the picture on the same terms.`);
  return [
    `# ${markdownText(heading(name))}`,
    `*${markdownText(blazon(design))}*`,
    markdownText(describeArms(design)),
    markdownTable(['Part', 'What it is'], partsOf(design)),
    markdownText(checkTincture(design).summary),
    ...credits,
    `[Open these arms in Arms](${told.link})`,
  ].join('\n\n');
}

/** The blazon and its plain description, as text with nothing else in it. */
export function armsText(design: Arms, told: Told): string {
  const name = cleanName(told.name).trim();
  return [...(name ? [heading(name)] : []), blazon(design), describeArms(design), told.link].join('\n\n');
}

/** Text as a wiki reads it literally. */
const wikiText = (text: string): string => `<nowiki>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</nowiki>`;

/** For a nation's page on IIWiki: a section with the blazon, the parts as a table, and room for what they stand for. */
export function armsWikitext(design: Arms, told: Told): string {
  const name = cleanName(told.name).trim();
  const credits = owed(design).map((c) => `The lion in the picture is by ${c.author}, from Wikimedia Commons, under [${c.licenceUrl} ${c.licence}].`);
  return [
    '== Coat of arms ==',
    `${name ? `The arms of '''${wikiText(name)}''' are` : 'The arms are'} blazoned ''${blazon(design)}''. ${describeArms(design)}`,
    ['{| class="wikitable"', '! Part !! What it is', ...partsOf(design).map(([part, what]) => `|-\n| ${part} || ${what}`), '|}'].join('\n'),
    '=== Symbolism ===',
    '<!-- What the tinctures and the charges stand for in your nation. -->',
    ...credits,
    `Made with [${told.link} Arms], by Eurth.`,
  ].join('\n\n');
}

/** For other tools and spreadsheets: the arms as data. */
export function armsJson(design: Arms, told: Told): string {
  const arms = cleanArms(design);
  const name = cleanName(told.name).trim();
  return JSON.stringify(
    {
      tool: 'Arms',
      ...(name ? { name } : {}),
      blazon: blazon(arms),
      description: describeArms(arms),
      ruleOfTincture: checkTincture(arms).status,
      arms,
      credits: creditsFor(arms).map(({ title, author, licence, source }) => ({ title, author, licence, source })),
      link: told.link,
    },
    null,
    2,
  );
}
