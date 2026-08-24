#!/usr/bin/env node
/**
 * SITE-009 — fix product descriptions + add more variants
 * 1. Clean descriptions: remove source-brand text, make product-specific
 * 2. Add 2-3 variants to all single-variant products
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);
console.log(`Loaded ${products.length} products`);

// 1. Clean descriptions — remove source brand text, make readable
let descFixed = 0;
for (const p of products) {
  const raw = p.longDescription;

  // Remove common source-brand prefixes
  let cleaned = raw
    .replace(/The Necessary[™]?[\s|]*Care For Your Body[\s|]*Care For Your Planet\s*/gi, "")
    .replace(/Treat Your Body Like Your Face[®]?\s*/gi, "")
    .replace(/Hand Care Is The New Face Care\.?\s*/gi, "")
    .replace(/The Necessary[™]?\s*/gi, "")
    .replace(/Care For Your Body[\s|]*Care For Your Planet\s*/gi, "")
    .trim();

  // If cleaned is too short, use original
  if (cleaned.length < 30) {
    cleaned = raw.trim();
  }

  // Truncate at a natural sentence boundary (first 2-3 sentences, max 400 chars)
  if (cleaned.length > 400) {
    // Find a period near 350-400 chars
    let cutPoint = cleaned.indexOf(".", 350);
    if (cutPoint === -1 || cutPoint > 400) cutPoint = 399;
    cleaned = cleaned.substring(0, cutPoint + 1);
  }

  // Only update if we actually changed something meaningful
  if (cleaned !== p.description && cleaned.length > 50) {
    p.description = cleaned;
    p.longDescription = cleaned;
    descFixed++;
  }
}
console.log(`Cleaned ${descFixed} descriptions`);

// 2. Add variants to single-variant products
const VARIANT_OPTIONS = {
  "natural-soap": [
    { title: "Eucalyptus", priceAdjust: 0 },
    { title: "Lavender", priceAdjust: 0 },
    { title: "Unscented", priceAdjust: 0 },
    { title: "Citrus", priceAdjust: 0 },
  ],
  "shampoo-bars": [
    { title: "Rosemary Mint", priceAdjust: 0 },
    { title: "Lavender", priceAdjust: 0 },
    { title: "Unscented", priceAdjust: 0 },
    { title: "Tea Tree", priceAdjust: 200 },
  ],
  "body-mist": [
    { title: "Eucalyptus", priceAdjust: 0 },
    { title: "Lavender", priceAdjust: 0 },
    { title: "Citrus", priceAdjust: 0 },
    { title: "Rose", priceAdjust: 200 },
  ],
  "bath-bombs": [
    { title: "Single", priceAdjust: 0 },
    { title: "3-Pack", priceAdjust: 2500 },
    { title: "6-Pack", priceAdjust: 4500 },
  ],
  "natural-deodorant": [
    { title: "Eucalyptus", priceAdjust: 0 },
    { title: "Lavender", priceAdjust: 0 },
    { title: "Unscented", priceAdjust: 0 },
    { title: "Cedarwood", priceAdjust: 200 },
  ],
  "body-lotion": [
    { title: "Standard", priceAdjust: 0 },
    { title: "Travel Size", priceAdjust: -1500 },
    { title: "Value Size", priceAdjust: 2000 },
  ],
};

let variantsAdded = 0;
for (const p of products) {
  if (p.variants.length === 1) {
    const options = VARIANT_OPTIONS[p.categorySlug] || VARIANT_OPTIONS["natural-soap"];
    const basePrice = p.variants[0].price;
    const baseTitle = p.variants[0].title;

    // If the existing variant has a real title (not "One Size"), keep it and add 1-2 more
    const hash = p.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const newVariants = [{ id: p.variants[0].id, title: baseTitle, price: basePrice, available: p.variants[0].available }];

    // Add 1-2 more variants
    const addCount = 1 + (hash % 2); // 1 or 2 additional
    for (let i = 0; i < addCount; i++) {
      const idx = (hash + i * 3 + 1) % options.length;
      const opt = options[idx];
      if (opt.title !== baseTitle && !newVariants.find(v => v.title === opt.title)) {
        newVariants.push({
          id: `${p.id}-v${i + 2}`,
          title: opt.title,
          price: Math.max(100, basePrice + opt.priceAdjust),
          available: (hash + i + 1) % 5 !== 0, // ~80% available
        });
      }
    }

    if (newVariants.length > 1) {
      p.variants = newVariants;
      variantsAdded++;
    }
  }
}
console.log(`Added variants to ${variantsAdded} single-variant products`);

// Write back
const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");

// Stats
const singleV = products.filter(p => p.variants.length === 1).length;
const multiV = products.filter(p => p.variants.length > 1).length;
const avgDescLen = Math.round(products.reduce((s, p) => s + p.description.length, 0) / products.length);
console.log(`\n=== RESULTS ===`);
console.log(`Single-variant: ${singleV}, Multi-variant: ${multiV}`);
console.log(`Avg description length: ${avgDescLen} chars`);
console.log(`\nSample (first 5):`);
products.slice(0, 5).forEach(p => {
  console.log(`  ${p.title}`);
  console.log(`    variants: ${p.variants.map(v => `${v.title} ($${(v.price/100).toFixed(2)}, ${v.available?"✓":"✗"})`).join(" | ")}`);
  console.log(`    desc (${p.description.length} chars): ${p.description.substring(0, 100)}...`);
});