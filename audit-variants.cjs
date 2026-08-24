#!/usr/bin/env node
/**
 * SITE-009 — audit variants: find products where scent and size are mixed in one field
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);

console.log(`Total products: ${products.length}\n`);

// Categorize each product's variant situation
let bothAttr = 0;   // has scent + size properly separated
let scentOnly = 0;  // has scent but no size
let sizeOnly = 0;   // has size but no scent
let flatOnly = 0;   // no scent/size, just flat titles
let mixedTitle = 0; // title contains both scent and size but no structured fields

const problems = [];

for (const p of products) {
  const hasScent = p.variants.some(v => v.scent);
  const hasSize = p.variants.some(v => v.size);

  if (hasScent && hasSize) {
    bothAttr++;
  } else if (hasScent && !hasSize) {
    scentOnly++;
    problems.push({ id: p.id, title: p.title, issue: "has scent but no size", variants: p.variants.map(v => v.title) });
  } else if (hasSize && !hasScent) {
    sizeOnly++;
    problems.push({ id: p.id, title: p.title, issue: "has size but no scent", variants: p.variants.map(v => v.title) });
  } else {
    flatOnly++;
    // Check if any variant title looks like it mixes scent + size
    for (const v of p.variants) {
      const hasScentWord = /(eucalyptus|lavender|citrus|unscented|rose|tea tree|rosemary|cedarwood|peppermint|cyprès|fragrance|scent|flavor)/i.test(v.title);
      const hasSizeWord = /\d+\s*(oz|fl oz|ml|pack|count|g|travel|value|standard|single)/i.test(v.title);
      if (hasScentWord && hasSizeWord) {
        mixedTitle++;
        problems.push({ id: p.id, title: p.title, issue: "MIXED in title: " + v.title, variants: p.variants.map(vv => vv.title) });
        break;
      }
    }
  }
}

console.log(`=== VARIANT STATUS ===`);
console.log(`Scent + Size (proper): ${bothAttr}`);
console.log(`Scent only (no size): ${scentOnly}`);
console.log(`Size only (no scent): ${sizeOnly}`);
console.log(`Flat title (no attr): ${flatOnly}`);
console.log(`Mixed in title: ${mixedTitle}`);
console.log(`\nTotal problems: ${problems.length}`);

if (problems.length > 0) {
  console.log(`\n=== PROBLEM PRODUCTS ===`);
  problems.forEach(p => {
    console.log(`\n  ${p.title} (${p.id})`);
    console.log(`    Issue: ${p.issue}`);
    console.log(`    Variants: ${JSON.stringify(p.variants)}`);
  });
}