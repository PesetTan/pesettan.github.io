import { cp, mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const media = JSON.parse(await readFile('media-hosting.json', 'utf8'));
const localIcons = new Set(media.localIcons);
const mediaExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.ico', '.mp4', '.webm']);
await mkdir('docs', { recursive: true });
await cp('family', 'docs', {
  recursive: true,
  filter: source => !mediaExtensions.has(path.extname(source).toLowerCase()) || localIcons.has(path.relative('family', source).split(path.sep).join('/')),
});
await copyFile('public/CNAME', 'docs/CNAME');

const header = (await readFile(new URL('components/family-header.html', import.meta.url), 'utf8')).trimEnd();
const placeholder = '<template id="family-header"></template>';
const familyPages = [
  'index.html',
  'alyna/index.html',
  'daisy/index.html',
  'memorial/index.html',
  'memorial/kimkoeut/index.html',
  'sam/resume/index.html',
  'recipes/index.html',
  'recipes/tenderloin/index.html',
  'recipes/chicken/index.html',
  'recipes/fish/index.html',
  'recipes/turkey/index.html',
  'recipes/salmon/index.html',
  'recipes/shawarma/index.html',
  'recipes/pasta/index.html',
  'recipes/miso/index.html',
  'recipes/tamago/index.html',
  'recipes/italian/index.html',
  'recipes/pancakes/index.html',
  'recipes/skillet/index.html',
  'recipes/burritos/index.html',
  'recipes/pitas/index.html',
  'recipes/cheddar/index.html',
  'recipes/biscuits/index.html',
  'recipes/brownies/index.html',
  'recipes/cookies/index.html',
];

for (const page of familyPages) {
  const output = path.join('docs', page);
  // A standalone copy can run against an already built résumé.
  const html = (await readFile(output, 'utf8'))
    .replace(/<header class="family-header">[\s\S]*?<\/header>/g, placeholder);
  if (html.split(placeholder).length !== 2) {
    throw new Error(`Expected one family header in ${output}`);
  }
  const route = '/' + page.replace(/index\.html$/, '');
  const nav = header.replace(/<a href="([^"]+)">/g, (link, href) => {
    if (!route.startsWith(href)) return link;
    return `<a href="${href}" aria-current="${route === href ? 'page' : 'location'}">`;
  });
  await writeFile(output, html.replace(placeholder, nav));
}
