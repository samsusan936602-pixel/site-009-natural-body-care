#!/usr/bin/env node
/**
 * SITE-009 quality gate — 12 checks
 */
const fs = require("fs");
const path = require("path");

function main() {
  const productsPath = path.join(__dirname, "lib", "data", "products.ts");
  if (!fs.existsSync(productsPath)) { console.log("FAIL: products.ts not found"); process.exit(1); }
  const content = fs.readFileSync(productsPath, "utf-8");

  const startMarker = "export const products: Product[] = [";
  const startIdx = content.indexOf(startMarker);
  if (startIdx === -1) { console.log("FAIL: could not find products array start"); process.exit(1); }
  const arrayStart = startIdx + startMarker.length;
  const allProductsIdx = content.indexOf("export const allProducts");
  if (allProductsIdx === -1) { console.log("FAIL: could not find allProducts export"); process.exit(1); }
  const arrayEnd = content.lastIndexOf("];", allProductsIdx);
  if (arrayEnd === -1 || arrayEnd < arrayStart) { console.log("FAIL: could not find array end"); process.exit(1); }
  const arrayContent = "[" + content.slice(arrayStart, arrayEnd) + "]";
  
  let products;
  try { products = JSON.parse(arrayContent); }
  catch (e) { console.log("FAIL: JSON parse error:", e.message); process.exit(1); }

  const checks = {};
  const errors = [];

  const catCounts = {};
  for (const p of products) { catCounts[p.categorySlug] = (catCounts[p.categorySlug] || 0) + 1; }
  checks["1_perCategoryMin20"] = Object.values(catCounts).every((c) => c >= 20);
  if (!checks["1_perCategoryMin20"]) errors.push(`Category counts: ${JSON.stringify(catCounts)}`);

  checks["2_totalMin80"] = products.length >= 80;
  if (!checks["2_totalMin80"]) errors.push(`Total: ${products.length}`);

  const slugs = products.map((p) => p.slug);
  checks["3_noDuplicateSlugs"] = new Set(slugs).size === slugs.length;
  if (!checks["3_noDuplicateSlugs"]) errors.push(`Duplicate slugs: ${slugs.length - new Set(slugs).size}`);

  const imgSet = new Set();
  let imgDup = 0;
  for (const p of products) { for (const img of p.images) { if (imgSet.has(img)) imgDup++; else imgSet.add(img); } }
  checks["4_noImageReuse"] = imgDup === 0;
  if (!checks["4_noImageReuse"]) errors.push(`${imgDup} duplicate images`);

  checks["5_noUnsplash"] = !products.some((p) => p.images.some((i) => i.includes("unsplash")));
  if (!checks["5_noUnsplash"]) errors.push("Unsplash images found");

  checks["6_allShopifyCDN"] = products.every((p) => p.images.every((i) => i.includes("cdn.shopify.com")));
  if (!checks["6_allShopifyCDN"]) errors.push("Non-Shopify CDN images found");

  checks["7_noDefaultTitle"] = !products.some((p) => p.variants.some((v) => v.title === "Default Title"));
  if (!checks["7_noDefaultTitle"]) errors.push("Default Title variants found");

  checks["8_pricePositive"] = products.every((p) => p.price > 0);
  if (!checks["8_pricePositive"]) errors.push("Zero/negative prices found");

  checks["9_hasImages"] = products.every((p) => p.images.length > 0);
  if (!checks["9_hasImages"]) errors.push("Products without images");

  checks["10_reviewCountMatches"] = products.every((p) => p.reviewCount === p.reviews.length);
  if (!checks["10_reviewCountMatches"]) errors.push("reviewCount mismatch");

  checks["11_hasSKU"] = products.every((p) => p.sku && p.sku.length > 0);
  if (!checks["11_hasSKU"]) errors.push("Products without SKU");

  checks["12_hasMaterials"] = products.every((p) => p.materials && p.materials.length > 0);
  if (!checks["12_hasMaterials"]) errors.push("Products without materials");

  console.log("\n=== QUALITY GATE RESULTS ===");
  console.log(`Total products: ${products.length}`);
  console.log(`Category distribution: ${JSON.stringify(catCounts, null, 2)}`);
  for (const [check, pass] of Object.entries(checks)) {
    console.log(`  ${pass ? "PASS" : "FAIL"}: ${check}`);
  }
  if (errors.length > 0) {
    console.log("\nERRORS:");
    errors.forEach((e) => console.log(`  - ${e}`));
    process.exit(1);
  }
  console.log("\nAll 12 checks PASSED!");
}

main();