const fs = require("fs");
const c = fs.readFileSync("lib/data/products.ts", "utf-8");
const s = c.indexOf("[");
const e = c.lastIndexOf("]");
const arr = JSON.parse(c.slice(s, e + 1));
console.log("Total:", arr.length);
const counts = {};
arr.forEach(p => { counts[p.categorySlug] = (counts[p.categorySlug] || 0) + 1; });
console.log(JSON.stringify(counts, null, 2));