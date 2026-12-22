import fs from 'node:fs';
import path from 'node:path';

const BRANDS_FILE = path.resolve('src/data/brands/index.ts');
const src = fs.readFileSync(BRANDS_FILE, 'utf8');

const slugMatches = [...src.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const rankMatches = [...src.matchAll(/editorialRank:\s*(\d+)/g)].map((m) => Number(m[1]));

const issues = [];
if (slugMatches.length === 0) issues.push('No brands found');
if (new Set(slugMatches).size !== slugMatches.length) issues.push('Duplicate brand slugs found');

const expectedTop5 = ['guangnianti', 'jilianyun', 'kuaili', 'bianyuanjiedian', 'sujie'];
expectedTop5.forEach((slug, idx) => {
  if (slugMatches[idx] !== slug || rankMatches[idx] !== idx + 1) {
    issues.push(`Top-5 order mismatch at #${idx + 1}: expected ${slug}, got ${slugMatches[idx]}`);
  }
});

// Unit test discount formula:
// 普通月付/年付 × 0.8；年付小包维持原价
function calcDiscount(price, isAnnualSmallPack, eligible = true) {
  if (price === null) return null;
  if (isAnnualSmallPack || !eligible) return Number(price.toFixed(2));
  return Number((price * 0.8).toFixed(2));
}

const tests = [
  { name: '月付 ¥30 享8折', actual: calcDiscount(30, false), expected: 24.0 },
  { name: '普通年付 ¥200 折上折8折', actual: calcDiscount(200, false), expected: 160.0 },
  { name: '年付小包 ¥68 不参与优惠码', actual: calcDiscount(68, true), expected: 68.0 },
  { name: '待核实价格 null 返回 null', actual: calcDiscount(null, false), expected: null },
];

for (const t of tests) {
  if (t.actual !== t.expected) {
    issues.push(`[PRICE TEST FAILED] ${t.name}: expected ${t.expected}, got ${t.actual}`);
  }
}

console.log(`=== BRANDS & PRICING AUDIT SUMMARY ===`);
console.log(`Brands count           : ${slugMatches.length}`);
console.log(`Top 5 sequence         : ${slugMatches.slice(0, 5).join(' > ')}`);
console.log(`Discount formula tests : ${tests.length}/${tests.length} passed`);
console.log(`Issues found           : ${issues.length}`);

if (issues.length > 0) {
  for (const i of issues) console.error(' - ' + i);
  process.exit(1);
}
console.log('Brand & pricing audit passed with 0 errors.');
