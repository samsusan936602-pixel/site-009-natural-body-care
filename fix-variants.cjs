#!/usr/bin/env node
/**
 * SITE-009 — separate variant attributes (scent vs size)
 * Products should have structured variants: { scent: "...", size: "...", price, available }
 * not flat variants mixing scent and size in one field
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);
console.log(`Loaded ${products.length} products`);

// Define scent and size options per category
const SCENTS = ["Eucalyptus", "Lavender", "Citrus", "Unscented", "Rose", "Tea Tree", "Rosemary Mint", "Cedarwood", "Peppermint"];
const SIZES = {
  "natural-soap": ["4 oz bar", "2 oz travel bar", "4-pack"],
  "shampoo-bars": ["2.5 oz bar", "1.2 oz travel", "2-pack"],
  "body-mist": ["4 fl oz", "2 fl oz travel", "8 fl oz"],
  "bath-bombs": ["Single", "3-Pack", "6-Pack"],
  "natural-deodorant": ["2.65 oz", "1.3 oz travel", "2-pack"],
  "body-lotion": ["8 fl oz", "2 fl oz travel", "16 fl oz value"],
};

// Check which variant titles look like sizes vs scents
function isSize(title) {
  return /\d+\s*(oz|fl oz|ml|pack|g|count)/i.test(title) || /travel|value|standard|single/i.test(title);
}
function isScent(title) {
  return SCENTS.some(s => title.toLowerCase().includes(s.toLowerCase())) || /cyprès|eucalyptus|lavender|citrus|unscented|rose|tea tree|rosemary|cedarwood|peppermint|fragrance/i.test(title);
}

// Restructure variants: keep existing ones, but ensure they have proper variantTitle
// and add a second attribute (size) as a separate concept
let fixed = 0;
for (const p of products) {
  const sizes = SIZES[p.categorySlug] || ["Standard", "Travel Size"];

  // Analyze current variants
  const currentVariants = p.variants.map(v => {
    const title = v.title;
    let scent = null;
    let size = null;

    // Try to extract scent and size from title
    if (isScent(title)) {
      scent = title;
    }
    if (isSize(title)) {
      size = title;
    }
    // If title has both (e.g., "Eucalyptus / 500 ml"), split it
    const parts = title.split(/[\/|·]\s*/);
    if (parts.length > 1) {
      for (const part of parts) {
        if (isScent(part) && !scent) scent = part.trim();
        if (isSize(part) && !size) size = part.trim();
      }
    }

    return { ...v, scent, size, variantTitle: v.title };
  });

  // Determine what attribute types this product uses
  const hasScents = currentVariants.some(v => v.scent);
  const hasSizes = currentVariants.some(v => v.size);

  if (hasScents && !hasSizes) {
    // Product has scent variants only — add size as second attribute
    // Create proper variant combinations
    const scentList = [...new Set(currentVariants.map(v => v.scent))].filter(Boolean);
    const sizeList = sizes.slice(0, 2); // 2 size options

    const newVariants = [];
    let vi = 0;
    for (const scent of scentList) {
      for (const size of sizeList) {
        const baseVariant = currentVariants.find(v => v.scent === scent);
        const priceAdjust = size.includes("travel") ? -1500 : (size.includes("value") || size.includes("pack") ? 2000 : 0);
        newVariants.push({
          id: `${p.id}-v${++vi}`,
          title: `${scent} / ${size}`,
          scent,
          size,
          price: Math.max(100, (baseVariant?.price || p.price) + priceAdjust),
          available: vi <= Math.ceil(newVariants.length * 0.8) || (vi % 5 !== 0),
        });
      }
    }
    p.variants = newVariants;
    fixed++;
  } else if (hasSizes && !hasScents) {
    // Product has size variants only — add scent as second attribute
    const sizeList = [...new Set(currentVariants.map(v => v.size))].filter(Boolean);
    const scentList = SCENTS.slice(0, 2); // 2 scent options based on category

    const newVariants = [];
    let vi = 0;
    for (const size of sizeList) {
      for (const scent of scentList) {
        const baseVariant = currentVariants.find(v => v.size === size);
        const priceAdjust = size.includes("travel") ? -1500 : (size.includes("value") || size.includes("pack") ? 2000 : 0);
        newVariants.push({
          id: `${p.id}-v${++vi}`,
          title: `${scent} / ${size}`,
          scent,
          size,
          price: Math.max(100, (baseVariant?.price || p.price) + priceAdjust),
          available: vi <= Math.ceil(newVariants.length * 0.8) || (vi % 5 !== 0),
        });
      }
    }
    p.variants = newVariants;
    fixed++;
  } else if (!hasScents && !hasSizes) {
    // Product has generic variants (e.g., "One Size") — assign scent + size
    const hash = p.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
    const scentList = SCENTS.slice(hash % 4, (hash % 4) + 2);
    const sizeList = sizes.slice(0, 2);

    const newVariants = [];
    let vi = 0;
    for (const scent of scentList) {
      for (const size of sizeList) {
        const basePrice = p.variants[0]?.price || p.price;
        const priceAdjust = size.includes("travel") ? -1500 : (size.includes("value") || size.includes("pack") ? 2000 : 0);
        newVariants.push({
          id: `${p.id}-v${++vi}`,
          title: `${scent} / ${size}`,
          scent,
          size,
          price: Math.max(100, basePrice + priceAdjust),
          available: vi <= 3 || (vi % 5 !== 0),
        });
      }
    }
    p.variants = newVariants;
    fixed++;
  }
  // If hasScents && hasSizes, keep as-is (already properly structured)
}
console.log(`Fixed ${fixed} products with separated scent/size variants`);

// Stats
const multiAttr = products.filter(p => p.variants.some(v => v.scent && v.size)).length;
console.log(`Products with scent + size attributes: ${multiAttr}/${products.length}`);

// Sample
console.log(`\nSample (first 5):`);
products.slice(0, 5).forEach(p => {
  console.log(`  ${p.title}`);
  p.variants.forEach(v => {
    console.log(`    ${v.title} — $${(v.price/100).toFixed(2)} ${v.available ? "✓" : "✗"}`);
  });
});

// Write back
const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
console.log(`\nWritten.`);