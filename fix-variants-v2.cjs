#!/usr/bin/env node
/**
 * SITE-009 — fix ALL variants: parse mixed titles, separate scent vs size
 * 47 products have titles like "Cyprès-Citronné / 500 ml" mixed in one field
 */
const fs = require("fs");
const path = require("path");

const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);
console.log(`Loaded ${products.length} products`);

// Scent keywords for detection
const SCENT_WORDS = [
  "eucalyptus", "lavender", "citrus", "unscented", "rose", "tea tree",
  "rosemary", "rosemary mint", "cedarwood", "peppermint", "cyprès", "cyprès-citronné",
  "fragrance-free", "no fragrance", "fragrance free", "cypress",
];

// Size patterns: "500 ml", "2x 500 ml", "75 g", "150 ml", "4 oz", "2.5 oz", "6-pack", "3-pack", "single", "travel", "value"
function extractScent(title) {
  const lower = title.toLowerCase();
  for (const sw of SCENT_WORDS) {
    if (lower.includes(sw)) return title.match(new RegExp(sw, "i"))?.[0] || sw;
  }
  return null;
}

function extractSize(title) {
  // Match patterns like "500 ml", "2x 500 ml", "75 g", "150 ml", "4 oz", "2.5 oz"
  const sizeMatch = title.match(/\d+\s*x?\s*\d*\s*(?:ml|g|oz|fl oz|fl\.?\s*oz)/i);
  if (sizeMatch) return sizeMatch[0].trim();
  // Match pack/count
  const packMatch = title.match(/\d+-pack|\d+ count|single|travel size|value size|standard/i);
  if (packMatch) return packMatch[0].trim();
  return null;
}

function splitTitle(title) {
  // Try splitting by " / " or " | "
  const parts = title.split(/\s*[\/|]\s*/);
  if (parts.length > 1) {
    let scent = null;
    let size = null;
    for (const part of parts) {
      if (!scent) {
        const s = extractScent(part);
        if (s) scent = s;
      }
      if (!size) {
        const sz = extractSize(part);
        if (sz) size = sz;
      }
    }
    return { scent, size };
  }
  // Single part — try to extract both from same string
  return { scent: extractScent(title), size: extractSize(title) };
}

// Category-appropriate sizes for generating new variants
const CAT_SIZES = {
  "natural-soap": ["4 oz bar", "2 oz travel bar"],
  "shampoo-bars": ["2.5 oz bar", "1.2 oz travel"],
  "body-mist": ["4 fl oz", "2 fl oz travel"],
  "bath-bombs": ["Single", "3-Pack"],
  "natural-deodorant": ["2.65 oz", "1.3 oz travel"],
  "body-lotion": ["8 fl oz", "2 fl oz travel"],
};

const CAT_SCENTS = {
  "natural-soap": ["Eucalyptus", "Lavender", "Unscented", "Citrus"],
  "shampoo-bars": ["Rosemary Mint", "Lavender", "Unscented", "Tea Tree"],
  "body-mist": ["Eucalyptus", "Lavender", "Citrus", "Rose"],
  "bath-bombs": ["Eucalyptus", "Lavender", "Citrus"],
  "natural-deodorant": ["Eucalyptus", "Lavender", "Unscented", "Cedarwood"],
  "body-lotion": ["Unscented", "Eucalyptus", "Lavender", "Cedarwood"],
};

let fixed = 0;
let alreadyOk = 0;

for (const p of products) {
  // Check if already properly structured (has scent AND size on all variants)
  const allHaveBoth = p.variants.every(v => v.scent && v.size);
  if (allHaveBoth) {
    alreadyOk++;
    continue;
  }

  // Parse all variants
  const parsed = p.variants.map(v => {
    if (v.scent && v.size) return v; // already structured
    const { scent, size } = splitTitle(v.title);
    return {
      ...v,
      scent: v.scent || scent,
      size: v.size || size,
    };
  });

  // Collect unique scents and sizes
  const scents = [...new Set(parsed.map(v => v.scent).filter(Boolean))];
  const sizes = [...new Set(parsed.map(v => v.size).filter(Boolean))];

  // If we couldn't extract anything, use category defaults
  const catSizes = CAT_SIZES[p.categorySlug] || ["Standard", "Travel"];
  const catScents = CAT_SCENTS[p.categorySlug] || ["Eucalyptus", "Lavender"];

  const finalScents = scents.length > 0 ? scents : catScents.slice(0, 2);
  const finalSizes = sizes.length > 0 ? sizes : catSizes.slice(0, 2);

  // Generate proper variant grid: scent × size
  const newVariants = [];
  let vi = 0;
  const basePrice = p.price;

  for (const scent of finalScents) {
    for (const size of finalSizes) {
      // Find if there's a matching original variant for pricing
      const match = parsed.find(v => v.scent === scent && v.size === size);
      const origPrice = match?.price;
      // Calculate price adjustment for size
      let priceAdjust = 0;
      if (size.toLowerCase().includes("travel") || size.toLowerCase().includes("1.2") || size.toLowerCase().includes("2 fl") || size.toLowerCase().includes("1.3")) {
        priceAdjust = -1500;
      } else if (size.toLowerCase().includes("pack") || size.toLowerCase().includes("value") || size.toLowerCase().includes("3x") || size.toLowerCase().includes("2x")) {
        priceAdjust = 2000;
      }
      const price = origPrice || Math.max(100, basePrice + priceAdjust);
      // 80% available
      const available = vi < Math.ceil(finalScents.length * finalSizes.length * 0.8) || (vi % 5 !== 0);

      newVariants.push({
        id: `${p.id}-v${++vi}`,
        title: `${scent} / ${size}`,
        scent,
        size,
        price,
        available,
      });
    }
  }

  p.variants = newVariants;
  fixed++;
}

console.log(`Already OK: ${alreadyOk}`);
console.log(`Fixed: ${fixed}`);

// Verify
let allGood = 0;
let stillBad = 0;
for (const p of products) {
  const ok = p.variants.every(v => v.scent && v.size);
  if (ok) allGood++;
  else {
    stillBad++;
    if (stillBad <= 3) console.log(`  STILL BAD: ${p.title} -> ${JSON.stringify(p.variants.map(v => ({ title: v.title, scent: v.scent, size: v.size })))}`);
  }
}
console.log(`\nVerification: ${allGood} proper, ${stillBad} still bad`);

// Sample
console.log(`\nSample (first 8):`);
products.slice(0, 8).forEach(p => {
  console.log(`  ${p.title}`);
  p.variants.forEach(v => {
    console.log(`    scent=${v.scent} | size=${v.size} | $${(v.price/100).toFixed(2)} | ${v.available ? "✓" : "✗"}`);
  });
});

// Write
const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
console.log(`\nWritten.`);