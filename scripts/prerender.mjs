import { readFile, writeFile } from 'node:fs/promises';
import { renderPortfolio } from '../.cache/prerender/entry-server.js';

const index = new URL('../dist/index.html', import.meta.url);
const html = await readFile(index, 'utf8');
const root = '<div id="root"></div>';
const year = new Date().getFullYear();

if (!html.includes(root)) throw new Error('Portfolio root element is missing from the build.');

await writeFile(index, html.replace(root, () => (
    `<div id="root" data-rendered-year="${year}">${renderPortfolio(year)}</div>`
)));
