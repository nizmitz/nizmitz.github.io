// Renders the app to static HTML and writes it into dist/index.html, so crawlers, link
// previews and applicant-tracking systems see the résumé content without running JS.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle in dist-ssr/).
import {readFile, rm, writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const outlet = '<div id="root"></div>';

const {render} = await import(`${root}dist-ssr/entry-server.js`);
const indexPath = `${root}dist/index.html`;
const html = await readFile(indexPath, 'utf8');

if (!html.includes(outlet)) {
  throw new Error(`prerender: ${outlet} not found in dist/index.html`);
}

const appHtml = render();
await writeFile(indexPath, html.replace(outlet, () => `<div id="root">${appHtml}</div>`));
await rm(`${root}dist-ssr`, {recursive: true, force: true});
console.log(`prerender: wrote ${appHtml.length} bytes of HTML into dist/index.html`);
