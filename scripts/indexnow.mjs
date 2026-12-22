import fs from 'node:fs';
import path from 'node:path';

const HOST = process.env.INDEXNOW_HOST || '2027jichangtuijian.cloud';
const PUBLIC_DIR = path.resolve('public');
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

function resolveIndexNowKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim();
  if (fs.existsSync(PUBLIC_DIR)) {
    const match = fs
      .readdirSync(PUBLIC_DIR)
      .find((f) => /^[a-f0-9]{32}\.txt$/i.test(f));
    if (match) {
      return fs.readFileSync(path.join(PUBLIC_DIR, match), 'utf8').trim();
    }
  }
  return '';
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('dist/sitemap-0.xml not found. Run npm run build first.');
  process.exit(1);
}

const KEY = resolveIndexNowKey();
const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (!KEY) {
  console.log(`[IndexNow] Found ${urlList.length} URLs, but no 32-char key file in public/ or INDEXNOW_KEY env.`);
  process.exit(0);
}

const dryRun = process.argv.includes('--dry-run');
const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList,
};

if (dryRun) {
  console.log(`[IndexNow Dry-Run] Host=${HOST}, KeyLocation=${payload.keyLocation}, URLs=${urlList.length}`);
  process.exit(0);
}

const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 15000);

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: controller.signal,
  });
  const body = await res.text();
  console.log(`[IndexNow] HTTP ${res.status} (${urlList.length} URLs submitted) ${body ? '- ' + body.slice(0, 120) : ''}`);
  if (!res.ok && res.status !== 202) {
    process.exitCode = 1;
  }
} catch (err) {
  console.error(`[IndexNow] Submission skipped/failed (non-blocking): ${err.message}`);
  process.exitCode = 1;
} finally {
  clearTimeout(timer);
}
