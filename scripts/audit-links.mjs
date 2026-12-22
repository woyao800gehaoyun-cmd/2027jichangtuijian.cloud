import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const CONTENT_DIR = path.resolve('src/content');

function walkFiles(dir, extFilter, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      walkFiles(full, extFilter, out);
    } else if (extFilter(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkFiles(DIST_DIR, (n) => n.endsWith('.html'));
const pageIds = new Map();

for (const file of htmlFiles) {
  const rel = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  pageIds.set(rel, ids);
}

let totalInternal = 0;
let totalHash = 0;
let totalExternal = 0;
const brokenPages = [];
const brokenHashes = [];
const missingSlash = [];
const externalLinks = new Map();

for (const file of htmlFiles) {
  const from = '/' + path.relative(DIST_DIR, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const html = fs.readFileSync(file, 'utf8');

  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const href = m[1];
    if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) continue;

    if (href.startsWith('http://') || href.startsWith('https://')) {
      totalExternal++;
      externalLinks.set(href, (externalLinks.get(href) || 0) + 1);
      continue;
    }

    if (href.startsWith('#')) {
      totalHash++;
      const id = decodeURIComponent(href.slice(1));
      if (!pageIds.get(from)?.has(id)) {
        brokenHashes.push(`${from} -> ${href}`);
      }
      continue;
    }

    if (href.startsWith('/')) {
      totalInternal++;
      if (href.startsWith('/pagefind/')) continue;
      const [rawPath, rawHash] = href.split('#');
      const cleanPath = rawPath.split('?')[0];
      const isAsset = /\.(xml|txt|svg|png|jpg|jpeg|webp|css|js|ico|json)$/i.test(cleanPath);

      if (!isAsset && cleanPath !== '/' && !cleanPath.endsWith('/')) {
        missingSlash.push(`${from} -> ${href}`);
      }

      const norm = isAsset ? cleanPath : (cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`);
      const exists = isAsset
        ? fs.existsSync(path.join(DIST_DIR, cleanPath.slice(1)))
        : pageIds.has(norm);

      if (!exists) {
        brokenPages.push(`${from} -> ${href}`);
      } else if (rawHash) {
        totalHash++;
        const id = decodeURIComponent(rawHash);
        if (!pageIds.get(norm)?.has(id)) {
          brokenHashes.push(`${from} -> ${href}`);
        }
      }
    }
  }
}

// Check per-article Markdown body internal link density
const mdFiles = walkFiles(CONTENT_DIR, (n) => n.endsWith('.md') || n.endsWith('.mdx'));
let articleBodyLinksTotal = 0;
const lowLinkArticles = [];
for (const file of mdFiles) {
  const rel = path.relative(CONTENT_DIR, file).replace(/\\/g, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
  const bodyInternalLinks = [...body.matchAll(/\]\(\/[^)]+\)/g)].length;
  articleBodyLinksTotal += bodyInternalLinks;
  if (bodyInternalLinks < 2) {
    lowLinkArticles.push(`${rel} (body internal links: ${bodyInternalLinks})`);
  }
}

console.log('=== DEEP INTERNAL & REDIRECT LINKS AUDIT ===');
console.log(`HTML pages scanned       : ${htmlFiles.length}`);
console.log(`Internal <a> links       : ${totalInternal}`);
console.log(`Hash anchor links        : ${totalHash}`);
console.log(`External <a> links       : ${totalExternal}`);
console.log(`Article body links (42)  : ${articleBodyLinksTotal} (avg ${(articleBodyLinksTotal / Math.max(1, mdFiles.length)).toFixed(1)}/article)`);
console.log(`Broken internal paths    : ${brokenPages.length}`);
console.log(`Broken hash anchors      : ${brokenHashes.length}`);
console.log(`Missing trailing slashes : ${missingSlash.length}`);
console.log(`Low-link articles (<2)   : ${lowLinkArticles.length}`);

if (externalLinks.size > 0) {
  console.log('\nExternal URLs found:');
  for (const [u, count] of externalLinks.entries()) {
    console.log(`  [${count}x] ${u}`);
  }
}

if (lowLinkArticles.length > 0) {
  console.warn('\nArticles with <2 body internal links:');
  for (const a of lowLinkArticles) console.warn('  - ' + a);
}

const hasError = brokenPages.length > 0 || brokenHashes.length > 0 || missingSlash.length > 0;
if (brokenPages.length > 0) {
  console.error('\nBroken internal paths:');
  for (const b of brokenPages.slice(0, 50)) console.error('  - ' + b);
}
if (brokenHashes.length > 0) {
  console.error('\nBroken hash anchors:');
  for (const b of brokenHashes.slice(0, 50)) console.error('  - ' + b);
}
if (missingSlash.length > 0) {
  console.error('\nInternal links missing trailing slash:');
  for (const b of missingSlash.slice(0, 50)) console.error('  - ' + b);
}

if (hasError) process.exit(1);
console.log('\nDeep link audit passed with 0 broken links, 0 broken anchors, and 0 trailing-slash issues.');
