import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://2027jichangtuijian.cloud';

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      walkHtml(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function relUrlFromHtml(filePath) {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel}`;
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const titles = new Map();
const descriptions = new Map();
const issues = [];
let jsonLdBlocks = 0;
let imgCount = 0;

for (const file of htmlFiles) {
  const url = relUrlFromHtml(file);
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    issues.push(`[MISSING TITLE] ${url}`);
  } else {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(url);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (!desc) {
    issues.push(`[MISSING DESCRIPTION] ${url}`);
  } else {
    if (!descriptions.has(desc)) descriptions.set(desc, []);
    descriptions.get(desc).push(url);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length === 0) {
    issues.push(`[MISSING H1] ${url}`);
  } else if (h1Matches.length > 1) {
    issues.push(`[MULTIPLE H1 (${h1Matches.length})] ${url}`);
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonMatch) {
    issues.push(`[MISSING CANONICAL] ${url}`);
  } else if (!canonMatch[1].startsWith(SITE_ORIGIN)) {
    issues.push(`[INVALID CANONICAL] ${url} -> ${canonMatch[1]}`);
  }

  // Validate JSON-LD blocks
  const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = ldRegex.exec(html)) !== null) {
    jsonLdBlocks++;
    try {
      const parsed = JSON.parse(m[1]);
      if (!parsed['@context'] || !parsed['@type']) {
        issues.push(`[JSON-LD MISSING CONTEXT/TYPE] ${url}`);
      }
    } catch (err) {
      issues.push(`[JSON-LD PARSE ERROR] ${url}: ${err.message}`);
    }
  }

  // Check img alt
  const imgRegex = /<img\b([^>]*)>/gi;
  while ((m = imgRegex.exec(html)) !== null) {
    imgCount++;
    if (!/\balt\s*=\s*"[^"]+"/i.test(m[1])) {
      issues.push(`[IMG MISSING ALT] ${url}: <img ${m[1].slice(0, 60)}>`);
    }
  }

  // Check non-empty body
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const textLen = (mainMatch ? mainMatch[1] : html).replace(/<[^>]+>/g, '').trim().length;
  if (textLen < 80) {
    issues.push(`[EMPTY/THIN PAGE (${textLen} chars)] ${url}`);
  }
}

for (const [t, urls] of titles.entries()) {
  if (urls.length > 1) issues.push(`[DUPLICATE TITLE] "${t}" on: ${urls.join(', ')}`);
}
for (const [d, urls] of descriptions.entries()) {
  if (urls.length > 1) issues.push(`[DUPLICATE DESCRIPTION] "${d.slice(0, 50)}..." on: ${urls.join(', ')}`);
}

// Check robots.txt and sitemap
const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  issues.push('[MISSING] dist/robots.txt');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes('sitemap-index.xml')) {
    issues.push('[ROBOTS] Missing sitemap-index.xml directive');
  }
}

const sitemapIndexPath = path.join(DIST_DIR, 'sitemap-index.xml');
const sitemap0Path = path.join(DIST_DIR, 'sitemap-0.xml');
let sitemapUrls = [];
if (!fs.existsSync(sitemapIndexPath) || !fs.existsSync(sitemap0Path)) {
  issues.push('[MISSING SITEMAP] sitemap-index.xml or sitemap-0.xml not found');
} else {
  const xml = fs.readFileSync(sitemap0Path, 'utf8');
  sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expectedPages = htmlFiles
    .map(relUrlFromHtml)
    .filter((u) => u !== '/404/' && u !== '/404.html');
  for (const pageUrl of expectedPages) {
    const full = `${SITE_ORIGIN}${pageUrl}`;
    if (!sitemapUrls.includes(full)) {
      issues.push(`[SITEMAP MISSING PAGE] ${full}`);
    }
  }
}

console.log(`=== SEO AUDIT SUMMARY ===`);
console.log(`HTML pages scanned : ${htmlFiles.length}`);
console.log(`Unique titles      : ${titles.size}`);
console.log(`Unique descriptions: ${descriptions.size}`);
console.log(`JSON-LD blocks     : ${jsonLdBlocks}`);
console.log(`Images checked     : ${imgCount}`);
console.log(`Sitemap URLs       : ${sitemapUrls.length}`);
console.log(`Issues found       : ${issues.length}`);

if (issues.length > 0) {
  console.error('\n--- SEO ISSUES ---');
  for (const item of issues) console.error(' - ' + item);
  process.exit(1);
}
console.log('SEO audit passed with 0 errors.');
