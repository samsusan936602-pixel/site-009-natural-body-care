const fs = require("fs");
const c = fs.readFileSync("lib/data/products.ts", "utf-8");
const m = c.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
if (!m) { console.log("FAIL: could not extract array"); process.exit(1); }
const arr = JSON.parse(m[1]);

// Move 2 products from over-filled categories to shampoo-bars (currently 18)
const extra = arr.filter(p => ["natural-deodorant", "bath-bombs"].includes(p.categorySlug));
let moved = 0;
for (const p of extra) {
  if (moved >= 2) break;
  const oldCount = arr.filter(x => x.categorySlug === p.categorySlug).length;
  if (oldCount <= 20) continue;
  p.categorySlug = "shampoo-bars";
  p.category = "Shampoo Bars";
  moved++;
}
console.log("Moved", moved, "to shampoo-bars");

const tsContent = 'import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ' + JSON.stringify(arr, null, 2) + ';\n\nexport const allProducts = products;\n';
fs.writeFileSync("lib/data/products.ts", tsContent, "utf-8");

const counts = {};
arr.forEach(p => { counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1; });
console.log("Total:", arr.length);
console.log(JSON.stringify(counts, null, 2));