// Makes the pictures that aren't drawn by hand, with the Chrome on this machine: the favicon,
// the home-screen icons and the sharing image. Run it after changing the logo or the sharing
// image, and commit what it writes to public/:  npm run images
import { makeImages, sharingImage } from '@eurth/style/images';
import { readFileSync } from 'node:fs';
import { createServer } from 'vite';
import { site } from '../eurth.config.mjs';

// The picture on the sharing image comes from the same code as the site (Vite reads TypeScript):
// the arms every visit starts with.
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { armsSvg } = await vite.ssrLoadModule('/src/arms/render.ts');
  const { defaultArms } = await vite.ssrLoadModule('/src/arms/model.ts');
  // The tool's own mark, a heater shield carrying the Eurth yurt, is its favicon, its home-screen
  // icon and the mark on its sharing image.
  const mark = readFileSync(new URL('../src/assets/mark.svg', import.meta.url), 'utf8');
  const made = await makeImages({ logo: mark, sharing: [{ file: 'og.png', html: sharingImage({ site, mark, art: armsSvg(defaultArms(), { bare: true }) }) }] });
  console.log(`Made ${made.map((file) => `public/${file}`).join(', ')}`);
} finally {
  await vite.close();
}
