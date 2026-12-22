import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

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

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const broken = [];
let totalLinks = 0;

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const hrefRegex = /href="(\/[^"#?]*)/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    totalLinks++;
    if (href.startsWith('/pagefind/')) continue;
    const clean = href.replace(/^\//, '');
    const directPath = path.join(DIST_DIR, clean);
    const dirIndexPath = path.join(DIST_DIR, clean, 'index.html');
    const exists =
      href === '/'
        ? fs.existsSync(path.join(DIST_DIR, 'index.html'))
        : fs.existsSync(directPath) || fs.existsSync(dirIndexPath);
    if (!exists) {
      broken.push(`${rel} -> ${href}`);
    }
  }
}

console.log(`=== INTERNAL LINKS AUDIT SUMMARY ===`);
console.log(`Pages scanned          : ${htmlFiles.length}`);
console.log(`Internal links checked : ${totalLinks}`);
console.log(`Broken links           : ${broken.length}`);

if (broken.length > 0) {
  for (const b of broken.slice(0, 50)) console.error(' - ' + b);
  process.exit(1);
}
console.log('Internal links audit passed with 0 broken links.');
