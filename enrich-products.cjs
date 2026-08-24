#!/usr/bin/env node
/**
 * SITE-009 enrich products: add SKU, Materials, Specs, fix variant names
 */
const fs = require("fs");
const path = require("path");

const CATEGORY_MATERIALS = {
  "natural-soap": ["Sodium Olivate", "Sodium Cocoate", "Shea Butter", "Essential Oil Blend", "Glycerin"],
  "shampoo-bars": ["Sodium Cocoyl Isethionate", "Cocoa Butter", "Argan Oil", "Panthenol", "Citric Acid"],
  "body-mist": ["Aqua", "Alcohol Denat", "Fragrance", "Glycerin", "Aloe Vera Juice"],
  "bath-bombs": ["Sodium Bicarbonate", "Citric Acid", "Epsom Salt", "Coconut Oil", "Essential Oil Blend"],
  "natural-deodorant": ["Arrowroot Powder", "Coconut Oil", "Baking Soda", "Shea Butter", "Essential Oil Blend"],
  "body-lotion": ["Water", "Shea Butter", "Cocoa Butter", "Sweet Almond Oil", "Vitamin E"],
};

const CATEGORY_SPECS = {
  "natural-soap": { "Weight": "4 oz", "Type": "Cold Process", "Scent": "Botanical", "Skin Type": "All Types", "Packaging": "Recyclable" },
  "shampoo-bars": { "Weight": "2.5 oz", "Hair Type": "All Types", "pH Balanced": "Yes", "Plastic-Free": "Yes", "Servings": "50-60 washes" },
  "body-mist": { "Volume": "4 fl oz", "Scent Family": "Botanical", "Alcohol-Free": "No", "Cruelty-Free": "Yes", "Spray Type": "Fine Mist" },
  "bath-bombs": { "Weight": "6 oz", "Scent": "Various", "Fizzes": "Yes", "Color": "Natural", "Packaging": "Recyclable" },
  "natural-deodorant": { "Net Weight": "2.65 oz", "Aluminum-Free": "Yes", "Scent": "Botanical", "Application": "Stick", "Cruelty-Free": "Yes" },
  "body-lotion": { "Volume": "8 fl oz", "Skin Type": "All Types", "Absorption": "Fast", "Non-Greasy": "Yes", "Cruelty-Free": "Yes" },
};

const VARIANT_REPLACEMENTS = {
  "Default Title": "One Size",
  "1 Count": "Single Pack",
  "2 Count": "2-Pack",
  "3 Count": "3-Pack",
  "6 Count": "6-Pack",
  "12 Count": "12-Pack",
};

const BRAND_PREFIX = "TRB";
const CATEGORY_CODES = {
  "natural-soap": "SOAP",
  "shampoo-bars": "SHMP",
  "body-mist": "MIST",
  "bath-bombs": "BOMB",
  "natural-deodorant": "DEOD",
  "body-lotion": "LOTN",
};

function main() {
  const productsPath = path.join(__dirname, "lib", "data", "products.ts");
  let content = fs.readFileSync(productsPath, "utf-8");

  const startMarker = "export const products: Product[] = [";
  const startIdx = content.indexOf(startMarker);
  if (startIdx === -1) { console.error("Could not find products array start"); process.exit(1); }
  const arrayStart = startIdx + startMarker.length;
  const allProductsIdx = content.indexOf("export const allProducts");
  if (allProductsIdx === -1) { console.error("Could not find allProducts export"); process.exit(1); }
  const arrayEnd = content.lastIndexOf("];", allProductsIdx);
  if (arrayEnd === -1 || arrayEnd < arrayStart) { console.error("Could not find array end"); process.exit(1); }
  
  const arrayContent = "[" + content.slice(arrayStart, arrayEnd) + "]";
  let products;
  try {
    products = JSON.parse(arrayContent);
  } catch (e) {
    console.error("Failed to parse products JSON:", e.message);
    try { products = eval("(" + arrayContent + ")"); }
    catch (e2) { console.error("Eval also failed:", e2.message); process.exit(1); }
  }

  console.log(`Enriching ${products.length} products...`);

  const categoryCounters = {};
  for (const p of products) {
    const code = CATEGORY_CODES[p.categorySlug] || "GEN";
    if (!categoryCounters[code]) categoryCounters[code] = 0;
    categoryCounters[code]++;
    p.sku = `${BRAND_PREFIX}-${code}-${String(categoryCounters[code]).padStart(4, "0")}`;
    p.materials = CATEGORY_MATERIALS[p.categorySlug] || ["Natural Ingredients"];
    p.specs = CATEGORY_SPECS[p.categorySlug] || {};
    for (const v of p.variants) {
      if (VARIANT_REPLACEMENTS[v.title]) v.title = VARIANT_REPLACEMENTS[v.title];
      else if (v.title === "Default Title") v.title = "One Size";
    }
  }

  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
  fs.writeFileSync(productsPath, tsContent, "utf-8");
  console.log(`Enriched ${products.length} products with SKU, Materials, Specs, and variant fixes.`);
}

main();