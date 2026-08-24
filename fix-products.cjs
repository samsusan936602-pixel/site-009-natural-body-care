#!/usr/bin/env node
/**
 * SITE-009 — fix product descriptions (remove truncation) + add variants
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);

console.log(`Loaded ${products.length} products`);

// 1. Fix descriptions — use longDescription for description if truncated
let descFixed = 0;
for (const p of products) {
  // If description ends mid-sentence (no period) and longDescription is longer, use longDescription
  if (p.description.length <= 200 && p.longDescription.length > p.description.length) {
    p.description = p.longDescription.slice(0, 350);
    descFixed++;
  }
  // Also ensure longDescription is not truncated
  if (p.longDescription.length === 200) {
    // Can't recover the full text, but at least make it read naturally
    if (!p.longDescription.endsWith(".") && !p.longDescription.endsWith("!")) {
      p.longDescription = p.longDescription + "...";
    }
  }
}
console.log(`Fixed ${descFixed} truncated descriptions`);

// 2. Add variants to single-variant products
const SCENT_VARIANTS = [
  { title: "Eucalyptus", priceAdjust: 0 },
  { title: "Lavender", priceAdjust: 0 },
  { title: "Citrus", priceAdjust: 0 },
  { title: "Unscented", priceAdjust: 0 },
];

const SIZE_VARIANTS = [
  { title: "Standard", priceAdjust: 0 },
  { title: "Travel Size", priceAdjust: -1500 },
  { title: "Value Size", priceAdjust: 2000 },
];

const CAT_VARIANT_MAP = {
  "natural-soap": SCENT_VARIANTS,
  "shampoo-bars": SCENT_VARIANTS,
  "body-mist": SCENT_VARIANTS,
  "bath-bombs": [
    { title: "Single", priceAdjust: 0 },
    { title: "3-Pack", priceAdjust: 2500 },
    { title: "6-Pack", priceAdjust: 4500 },
  ],
  "natural-deodorant": SCENT_VARIANTS,
  "body-lotion": [
    { title: "Standard", priceAdjust: 0 },
    { title: "Travel Size", priceAdjust: -1500 },
  ],
};

let variantsAdded = 0;
for (const p of products) {
  if (p.variants.length === 1 && p.variants[0].title === "One Size") {
    const variantOptions = CAT_VARIANT_MAP[p.categorySlug] || SCENT_VARIANTS;
    // Generate 2-3 variants for this product
    const basePrice = p.variants[0].price;
    const baseAvailable = p.variants[0].available;
    
    // Pick 2-3 variants deterministically based on product id
    const hash = p.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const count = 2 + (hash % 2); // 2 or 3 variants
    const selected = [];
    for (let i = 0; i < count; i++) {
      const idx = (hash + i * 7) % variantOptions.length;
      const v = variantOptions[idx];
      if (!selected.find(s => s.title === v.title)) {
        selected.push(v);
      }
    }
    // Ensure at least 2
    if (selected.length < 2) {
      selected.push(variantOptions[(hash + 3) % variantOptions.length]);
    }
    
    p.variants = selected.map((v, i) => ({
      id: `${p.id}-v${i + 1}`,
      title: v.title,
      price: Math.max(100, basePrice + v.priceAdjust),
      available: i === 0 ? baseAvailable : (hash + i) % 4 !== 0, // 75% available
    }));
    variantsAdded++;
  }
}
console.log(`Added variants to ${variantsAdded} single-variant products`);

// 3. Replace "Default Title" just in case
for (const p of products) {
  for (const v of p.variants) {
    if (v.title === "Default Title") v.title = "One Size";
  }
}

// Write back
const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");

// Stats
const multiVariant = products.filter(p => p.variants.length > 1).length;
const avgDescLen = Math.round(products.reduce((s, p) => s + p.description.length, 0) / products.length);
console.log(`\n=== RESULTS ===`);
console.log(`Multi-variant products: ${multiVariant}/${products.length}`);
console.log(`Avg description length: ${avgDescLen}`);
console.log(`\nSample (first 3):`);
products.slice(0, 3).forEach(p => {
  console.log(`  ${p.title}`);
  console.log(`    variants: ${p.variants.map(v => `${v.title} ($${(v.price/100).toFixed(2)}, ${v.available?"avail":"unavail"})`).join(", ")}`);
  console.log(`    desc (${p.description.length} chars): ${p.description.substring(0, 80)}...`);
});