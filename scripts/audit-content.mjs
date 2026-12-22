import fs from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = path.resolve('src/content');

function walkMd(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(full, out);
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

const files = walkMd(CONTENT_DIR);
let totalCjk = 0;
let totalEffective = 0;
const stats = [];
const warnings = [];

for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const rel = path.relative(CONTENT_DIR, file).replace(/\\/g, '/');
  if (!match) {
    warnings.push(`[INVALID FRONTMATTER] ${rel}`);
    continue;
  }
  const fm = match[1];
  const body = match[2];
  const plainBody = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`|_\-\[\]()]/g, ' ')
    .replace(/\s+/g, '');
  const cjkChars = (plainBody.match(/[\u4e00-\u9fff]/g) || []).length;
  const effectiveChars = plainBody.length;
  totalCjk += cjkChars;
  totalEffective += effectiveChars;

  if (!fm.includes('answerFirst:')) warnings.push(`[MISSING answerFirst] ${rel}`);
  if (!fm.includes('faq:')) warnings.push(`[MISSING faq] ${rel}`);
  if (effectiveChars < 1200) warnings.push(`[SHORT ARTICLE (${effectiveChars} chars)] ${rel}`);

  stats.push({ rel, cjkChars, effectiveChars });
}

stats.sort((a, b) => a.rel.localeCompare(b.rel));
console.log(`=== CONTENT AUDIT SUMMARY ===`);
console.log(`Total articles         : ${stats.length}`);
console.log(`Total CJK characters   : ${totalCjk}`);
console.log(`Total effective chars  : ${totalEffective}`);
console.log(`Avg effective chars    : ${stats.length ? Math.round(totalEffective / stats.length) : 0}`);
console.log(`Warnings               : ${warnings.length}`);

for (const s of stats) {
  console.log(`  ${s.rel.padEnd(52)} CJK=${String(s.cjkChars).padStart(5)}  Effective=${String(s.effectiveChars).padStart(5)}`);
}

if (warnings.length > 0) {
  console.warn('\n--- CONTENT WARNINGS ---');
  for (const w of warnings) console.warn(' - ' + w);
}
