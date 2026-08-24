#!/usr/bin/env node
/**
 * SITE-009 full audit — images, reviews, policies, placeholders
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

// 1. Check product images: reuse, CDN, placeholder
const productsContent = fs.readFileSync(path.join(ROOT, "lib/data/products.ts"), "utf-8");
const m = productsContent.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
if (!m) { console.log("FAIL: cannot parse products"); process.exit(1); }
const products = JSON.parse(m[1]);

console.log("=== IMAGE AUDIT ===");
console.log(`Total products: ${products.length}`);

// Check image reuse across products
const imgMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imgMap[img]) imgMap[img] = [];
    imgMap[img].push(p.id);
  }
}
const reused = Object.entries(imgMap).filter(([img, ids]) => ids.length > 1);
console.log(`Unique images: ${Object.keys(imgMap).length}`);
console.log(`Reused images: ${reused.length}`);
if (reused.length > 0) {
  reused.forEach(([img, ids]) => console.log(`  REUSE: ${img} -> ${ids.join(", ")}`));
}

// Check non-Shopify CDN
const nonCDN = products.filter(p => p.images.some(i => !i.includes("cdn.shopify.com")));
console.log(`Non-Shopify CDN products: ${nonCDN.length}`);

// Check for placeholder/SVG data URIs in product images
const placeholders = products.filter(p => p.images.some(i => i.startsWith("data:") || i.endsWith(".svg") || i.includes("placeholder")));
console.log(`Products with placeholder/SVG images: ${placeholders.length}`);

// Check for fake/generated image URLs (non-resolvable patterns)
const suspicious = products.filter(p => p.images.some(i => 
  i.includes("/0909/") || 
  i.includes("_1.png") && !i.includes("cdn.shopify.com/s/files/")
));
console.log(`Products with suspicious image URLs: ${suspicious.length}`);

// 2. Check homepage for fabricated reviews
console.log("\n=== REVIEW AUDIT ===");
const pageContent = fs.readFileSync(path.join(ROOT, "app/page.tsx"), "utf-8");
const hasHardcodedReviews = pageContent.includes("Portland, OR") || pageContent.includes("Austin, TX") || pageContent.includes("Denver, CO");
console.log(`Homepage has hardcoded/fabricated reviews: ${hasHardcodedReviews}`);

// Check reviewCount vs reviews
const reviewMismatches = products.filter(p => p.reviewCount !== p.reviews.length);
console.log(`reviewCount !== reviews.length: ${reviewMismatches.length}`);
const hasAnyReviews = products.filter(p => p.reviews.length > 0);
console.log(`Products with actual reviews: ${hasAnyReviews.length}`);

// 3. Check for SVG/icon placeholders in visual sections
console.log("\n=== PLACEHOLDER AUDIT ===");
const aboutContent = fs.readFileSync(path.join(ROOT, "app/about/page.tsx"), "utf-8");
console.log(`About page has images: ${aboutContent.includes("<img")}`);
console.log(`About page has only text: ${!aboutContent.includes("<img") && !aboutContent.includes("background")}`);

// Check if icon.svg is used as content image
const iconContent = fs.readFileSync(path.join(ROOT, "app/icon.svg"), "utf-8");
console.log(`icon.svg exists (favicon): ${iconContent.length > 0}`);

// 4. Policy section counts
console.log("\n=== POLICY AUDIT ===");
const policyFiles = {
  "terms": "app/terms/page.tsx",
  "privacy": "app/privacy/page.tsx",
  "shipping": "app/shipping/page.tsx",
  "returns": "app/returns/page.tsx",
  "refund": "app/refund/page.tsx",
  "warranty": "app/warranty/page.tsx",
  "cookie-policy": "app/cookie-policy/page.tsx",
  "prop65": "app/prop65/page.tsx",
  "accessibility": "app/accessibility/page.tsx",
};
for (const [name, fpath] of Object.entries(policyFiles)) {
  const content = fs.readFileSync(path.join(ROOT, fpath), "utf-8");
  const h2count = (content.match(/<h2>/g) || []).length;
  const hasAddress = content.includes("500 Madison Ave") || content.includes(siteConfig_address());
  const hasCrossRef = content.includes('href="/') && content.split('href="/').length > 2;
  console.log(`  ${name}: ${h2count} sections, address: ${hasAddress}, cross-refs: ${hasCrossRef}`);
}

// 5. Footer compliance
console.log("\n=== FOOTER AUDIT ===");
const footerContent = fs.readFileSync(path.join(ROOT, "components/layout/Footer.tsx"), "utf-8");
console.log(`  Do Not Sell link: ${footerContent.includes("Do Not Sell")}`);
console.log(`  Prop 65 link: ${footerContent.includes("Prop 65")}`);
console.log(`  Cookie Policy link: ${footerContent.includes("Cookie Policy")}`);
console.log(`  Accessibility link: ${footerContent.includes("Accessibility")}`);
console.log(`  Newsletter form: ${footerContent.includes("type=\"email\"")}`);
console.log(`  Physical address: ${footerContent.includes("Madison Ave")}`);

// 6. Payment icons — text or SVG components?
console.log("\n=== PAYMENT ICONS ===");
console.log(`  Uses text labels (not SVG components): ${footerContent.includes('"Visa"') && footerContent.includes('"Apple Pay"')}`);

function siteConfig_address() {
  return "500 Madison Ave";
}

console.log("\n=== SUMMARY ===");
const issues = [];
if (reused.length > 0) issues.push("IMAGE REUSE detected");
if (nonCDN.length > 0) issues.push("Non-Shopify CDN images");
if (placeholders.length > 0) issues.push("Placeholder/SVG images in products");
if (hasHardcodedReviews) issues.push("FABRICATED REVIEWS on homepage");
if (!aboutContent.includes("<img")) issues.push("About page has no images (text-only)");
issues.push("Payment icons are text labels, not SVG components");
console.log(issues.length > 0 ? "ISSUES FOUND:" : "NO ISSUES");
issues.forEach(i => console.log(`  - ${i}`));