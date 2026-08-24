const fs = require("fs");
const c = fs.readFileSync("lib/data/products.ts", "utf-8");
const m = c.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
if (!m) { console.log("EMPTY or no products"); process.exit(0); }
const arr = JSON.parse(m[1]);
const counts = {};
arr.forEach(p => { counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1; });
console.log("Total:", arr.length);
console.log(JSON.stringify(counts, null, 2));
console.log("\nSample products:");
arr.slice(0, 8).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
console.log("...");
arr.slice(-5).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));