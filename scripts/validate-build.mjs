import { readFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const root = new URL('../dist/client/', import.meta.url);
const basePath = root.pathname;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }));
  return nested.flat();
}

const htmlFiles = (await walk(basePath)).filter((path) => path.endsWith('.html'));
const pages = await Promise.all(htmlFiles.map(async (path) => {
  const relativePath = relative(basePath, path).split(sep).join('/');
  const route = relativePath === 'index.html' ? '/' : relativePath === '404.html' ? '/404.html' : `/${relativePath.replace(/index\.html$/, '')}`;
  return { path, route, html: await readFile(path, 'utf8') };
}));

const routes = new Set(pages.map(({ route }) => route));
const errors = [];
const titles = new Map();
const descriptions = new Map();

const collect = (map, value, route) => {
  if (!value) return;
  const list = map.get(value) ?? [];
  list.push(route);
  map.set(value, list);
};

for (const page of pages) {
  const { html, route } = page;
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/s)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/s)?.[1];
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  const h1Count = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];

  if (!title) errors.push(`${route}: missing title`);
  if (!description) errors.push(`${route}: missing meta description`);
  if (!canonical) errors.push(`${route}: missing canonical`);
  if (h1Count !== 1) errors.push(`${route}: expected one H1, found ${h1Count}`);
  if (!jsonLd.length) errors.push(`${route}: missing JSON-LD`);
  for (const match of jsonLd) {
    try { JSON.parse(match[1]); } catch (error) { errors.push(`${route}: invalid JSON-LD (${error.message})`); }
  }
  if (!noindex) {
    collect(titles, title, route);
    collect(descriptions, description, route);
    const expectedCanonical = new URL(route, 'https://h3chealth.com').toString();
    if (canonical !== expectedCanonical) errors.push(`${route}: canonical is ${canonical}, expected ${expectedCanonical}`);
  }

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  for (const match of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = match[1];
    if (/^(?:https?:|mailto:|tel:)/.test(href)) continue;
    if (href.startsWith('#')) {
      if (href.length > 1 && !ids.has(href.slice(1))) errors.push(`${route}: missing same-page target ${href}`);
      continue;
    }
    const resolved = new URL(href, `https://h3chealth.com${route}`);
    const target = resolved.pathname.endsWith('/') || resolved.pathname.endsWith('.html') ? resolved.pathname : `${resolved.pathname}/`;
    if (!routes.has(target)) errors.push(`${route}: broken internal link ${href}`);
  }
}

for (const [title, pageRoutes] of titles) {
  if (pageRoutes.length > 1) errors.push(`Duplicate title "${title}" on ${pageRoutes.join(', ')}`);
}
for (const [description, pageRoutes] of descriptions) {
  if (pageRoutes.length > 1) errors.push(`Duplicate description "${description}" on ${pageRoutes.join(', ')}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Validated ${pages.length} generated pages: 0 broken links, duplicate titles/descriptions, canonical errors, JSON-LD errors, or H1 violations.`);
}
