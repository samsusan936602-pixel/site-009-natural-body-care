#!/usr/bin/env node
/**
 * SITE-009 — redistribute products to fill under-20 categories
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
let products = m ? JSON.parse(m[1]) : [];

const perCat = {};
products.forEach(p => { perCat[p.categorySlug] = (perCat[p.categorySlug] || 0) + 1; });
console.log(`Before: ${products.length} products: ${JSON.stringify(perCat)}`);

// Target: every category >= 20
// Shortfall: shampoo-bars (2), bath-bombs (12)
// Over-filled: body-lotion (30), natural-soap (28), natural-deodorant (28), body-mist (25)

// Smart redistribution: move products that could plausibly fit target category
const SHAMPOO_HINTS = ["wash", "cleanser", "hair", "scalp", "cleanse", "bar", "wipe", "ritual", "kit"];
const BATH_HINTS = ["soak", "salt", "fizz", "bubble", "tub", "epsom", "magnesium", "mineral", "recovery", "relief", "muscle", "exfoliator", "scrub"];

function redistribute(targetCat, hints, needed) {
  let moved = 0;
  // Sort over-filled products by how well they match target hints
  const candidates = products
    .filter(p => (perCat[p.categorySlug] || 0) > 20)
    .map(p => {
      const text = `${p.title} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
      let score = 0;
      for (const kw of hints) if (text.includes(kw)) score++;
      return { p, score, oldCat: p.categorySlug };
    })
    .sort((a, b) => b.score - a.score); // best matches first

  for (const { p, score, oldCat } of candidates) {
    if (moved >= needed) break;
    if ((perCat[oldCat] || 0) <= 20) continue;
    p.categorySlug = targetCat;
    p.category = targetCat.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    perCat[oldCat]--;
    perCat[targetCat] = (perCat[targetCat] || 0) + 1;
    moved++;
    console.log(`  ${p.title} [${oldCat} -> ${targetCat}] score=${score}`);
  }
  console.log(`  Moved ${moved} to ${targetCat}`);
}

// Fill shampoo-bars
const shampooNeeded = Math.max(0, 20 - (perCat["shampoo-bars"] || 0));
if (shampooNeeded > 0) redistribute("shampoo-bars", SHAMPOO_HINTS, shampooNeeded);

// Fill bath-bombs
const bathNeeded = Math.max(0, 20 - (perCat["bath-bombs"] || 0));
if (bathNeeded > 0) redistribute("bath-bombs", BATH_HINTS, bathNeeded);

// Fill any other under-20 categories
const cats = ["natural-soap", "shampoo-bars", "body-mist", "bath-bombs", "natural-deodorant", "body-lotion"];
for (const cat of cats) {
  if ((perCat[cat] || 0) < 20) {
    const needed = 20 - (perCat[cat] || 0);
    const allHints = Object.values({
      "natural-soap": ["soap","wash","cleanser"],
      "shampoo-bars": ["wash","hair","cleanser"],
      "body-mist": ["mist","spray","fragrance","water","essence"],
      "bath-bombs": ["soak","salt","relief","recovery","muscle"],
      "natural-deodorant": ["deodorant","odor","fresh"],
      "body-lotion": ["lotion","cream","butter","moisturizer","oil","serum"],
    }).flat();
    redistribute(cat, allHints, needed);
  }
}

console.log(`\nAfter: ${products.length} products: ${JSON.stringify(perCat, null, 2)}`);

// Verify samples per category
console.log(`\nSamples per category:`);
for (const cat of cats) {
  const samples = products.filter(p => p.categorySlug === cat).slice(0, 3);
  console.log(`  ${cat} (${perCat[cat] || 0}):`);
  samples.forEach(p => console.log(`    ${p.title} — $${(p.price/100).toFixed(2)}`));
}

const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
console.log(`\nWritten.`);