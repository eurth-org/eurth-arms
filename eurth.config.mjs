// What this tool is called and where it lives. Read at build time only: astro.config.mjs, the
// frontmatter of .astro pages, tests and tools/. Never import this from a Svelte component or a
// <script>: it pulls in the list of every Eurth tool, and browser code must not carry that
// (HANDBOOK.md, Launch). Hand the component what it needs as props instead.
import { defineSite } from '@eurth/style/build';

export const site = defineSite({
  // The subdomain, and the tool's id in @eurth/style's tools.json.
  id: 'arms',
  name: 'Arms',
  url: 'https://arms.eurth.org',
  // "<Name>: free online <thing> maker for worldbuilders"
  title: 'Arms: free online coat-of-arms maker for worldbuilders',
  description: 'A free online coat-of-arms maker that follows the rules of heraldry: build a shield, get its blazon, or type a blazon and watch it drawn. No account needed.',
  tagline: 'Coats of arms that follow the rules',
  // For the About window that comes with every page (the About pill, the "?" button, the ? key):
  // what Arms does, in its own words. Arms has no keyboard shortcuts of its own, so no `keys`.
  about: [
    'Pick a shield, a field, an ordinary and charges, give each its tincture, and Arms draws the coat of arms and writes its blazon in the herald’s own words. Type a blazon instead and it draws that, or tells you what it couldn’t read.',
    'Arms checks the rule of tincture as you work: put a colour on a colour, or a metal on a metal, and it says where and offers a one-click fix. The rule is advice, not a lock. Start from a template or press Random, and switch to Advanced when four choices stop being enough.',
  ],
  pages: [
    { href: '/', label: 'Maker' },
    { href: '/templates/', label: 'Templates' },
    { href: '/guide/', label: 'Guide' },
    { href: '/glossary/', label: 'Glossary' },
  ],
  repo: 'https://github.com/eurth-org/eurth-arms',
  // A charge lands on the shield with a soft knock, once sound is switched on.
  sound: true,
  ogAlt: 'Arms, the coat-of-arms maker at arms.eurth.org: its mark, a small shield carrying the Eurth yurt, beside a blue shield with a gold chevron between three white stars.',
});
