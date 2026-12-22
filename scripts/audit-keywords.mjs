import fs from 'node:fs';
import path from 'node:path';

const KW_FILE = path.resolve('src/data/keywords.ts');
const DIST_DIR = path.resolve('dist');
const src = fs.readFileSync(KW_FILE, 'utf8');

const rowRegex = /\['([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*'([^']+)',\s*\[/g;
const rows = [];
let m;
while ((m = rowRegex.exec(src)) !== null) {
  rows.push({
    keyword: m[1],
    intent: m[2],
    targetUrl: m[3],
    contentType: m[4],
    priority: m[5],
  });
}

const seen = new Map();
const issues = [];

for (const r of rows) {
  if (seen.has(r.keyword)) {
    issues.push(`[DUPLICATE KEYWORD] "${r.keyword}" mapped to ${seen.get(r.keyword)} and ${r.targetUrl}`);
  } else {
    seen.set(r.keyword, r.targetUrl);
  }

  if (fs.existsSync(DIST_DIR)) {
    const clean = r.targetUrl.replace(/^\/|\/$/g, '');
    const expectedFile = clean === '' ? path.join(DIST_DIR, 'index.html') : path.join(DIST_DIR, clean, 'index.html');
    if (!fs.existsSync(expectedFile)) {
      issues.push(`[MISSING TARGET PAGE] "${r.keyword}" -> ${r.targetUrl}`);
    }
  }
}

console.log(`=== KEYWORD AUDIT SUMMARY ===`);
console.log(`Total keywords indexed : ${rows.length}`);
console.log(`Unique keywords        : ${seen.size}`);
console.log(`Unique target URLs     : ${new Set(rows.map((r) => r.targetUrl)).size}`);
console.log(`Issues found           : ${issues.length}`);

if (issues.length > 0) {
  for (const i of issues) console.error(' - ' + i);
  process.exit(1);
}
console.log('Keyword audit passed with 0 errors.');
