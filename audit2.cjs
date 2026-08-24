#!/usr/bin/env node
/**
 * SITE-009 full audit v3 — fixed false positives
 */
const fs = require("fs");
const path = require("path");
const ROOT = __dirname;

let issues = [];
let passes = [];

// 1. Products
const productsContent = fs.readFileSync(path.join(ROOT, "lib/data/products.ts"), "utf-8");
const m = productsContent.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
const products = JSON.parse(m[1]);

console.log("=== 1. PRODUCT IMAGES ===");
const imgMap = {};
for (const p of products) {
  for (const img of p.images) { if (!imgMap[img]) imgMap[img] = []; imgMap[img].push(p.id); }
}
const reused = Object.entries(imgMap).filter(([img, ids]) => ids.length > 1);
console.log(`  Products: ${products.length}, Unique images: ${Object.keys(imgMap).length}, Reused: ${reused.length}`);
if (reused.length > 0) { issues.push(`IMAGE REUSE: ${reused.length} images reused`); reused.forEach(([img, ids]) => console.log(`    REUSE: ${img} -> ${ids.join(", ")}`)); }
else passes.push("No image reuse");

const nonCDN = products.filter(p => p.images.some(i => !i.includes("cdn.shopify.com")));
console.log(`  Non-Shopify CDN: ${nonCDN.length}`);
if (nonCDN.length > 0) issues.push(`Non-Shopify CDN: ${nonCDN.length} products`);
else passes.push("All images Shopify CDN");

const placeholders = products.filter(p => p.images.some(i => i.startsWith("data:") || i.endsWith(".svg") || i.includes("placeholder") || i.includes("unsplash")));
console.log(`  Placeholder/SVG/Unsplash: ${placeholders.length}`);
if (placeholders.length > 0) issues.push(`Placeholder images: ${placeholders.length}`);
else passes.push("No placeholder/SVG/Unsplash images");

// 2. Reviews
console.log("\n=== 2. REVIEWS ===");
const reviewMismatches = products.filter(p => p.reviewCount !== p.reviews.length);
console.log(`  reviewCount mismatches: ${reviewMismatches.length}`);
if (reviewMismatches.length > 0) issues.push("reviewCount mismatch");
else passes.push("reviewCount === reviews.length for all products");

const productsWithReviews = products.filter(p => p.reviews.length > 0 || p.reviewCount > 0);
console.log(`  Products with reviews/ratings: ${productsWithReviews.length}`);
if (productsWithReviews.length > 0) issues.push("Some products have fabricated reviews");
else passes.push("No fabricated reviews");

// 3. Homepage
console.log("\n=== 3. HOMEPAGE ===");
const pageContent = fs.readFileSync(path.join(ROOT, "app/page.tsx"), "utf-8");
const hasReviews = pageContent.includes("Portland") || pageContent.includes("Austin") || pageContent.includes("Denver") || pageContent.includes("verified review") || pageContent.includes("happy customer");
console.log(`  Fabricated reviews: ${hasReviews}`);
if (hasReviews) issues.push("Homepage has fabricated reviews");
else passes.push("No fabricated reviews on homepage");

const hasProductImagesInHero = pageContent.includes("product.images[0]") || pageContent.includes("heroProducts");
console.log(`  Hero uses real product images: ${hasProductImagesInHero}`);
if (hasProductImagesInHero) passes.push("Hero uses real product images");
else issues.push("Hero does not use real product images");

const hasGalleryProducts = pageContent.includes("galleryProducts") || pageContent.includes("product.images");
console.log(`  Gallery section uses real product images: ${hasGalleryProducts}`);
if (hasGalleryProducts) passes.push("Gallery uses real product images");
else issues.push("Gallery section missing real product images");

// Check for lucide icons used AS product images (not as decorative trust bar icons)
// This is OK in trust bar and ingredient spotlight — they're decorative
// NOT OK if used where product images should be (hero, category tiles, product cards)
const heroSection = pageContent.slice(pageContent.indexOf("Section 1"), pageContent.indexOf("Section 2"));
const heroHasIconAsImage = heroSection.includes("<Leaf") || heroSection.includes("<Droplets") || heroSection.includes("<Sparkles");
console.log(`  Hero uses icons as product images: ${heroHasIconAsImage}`);
if (heroHasIconAsImage) issues.push("Hero uses lucide icons instead of product images");
else passes.push("Hero does not use icons as product images");

// 4. About page
console.log("\n=== 4. ABOUT PAGE ===");
const aboutContent = fs.readFileSync(path.join(ROOT, "app/about/page.tsx"), "utf-8");
// Fixed: check for <img tag and images[0] (not literal "product.images")
const aboutHasImages = aboutContent.includes("<img") && (aboutContent.includes("images[0]") || aboutContent.includes("images["));
console.log(`  Has real product images: ${aboutHasImages}`);
if (aboutHasImages) passes.push("About page has real product images");
else issues.push("About page lacks real product images");

// Fixed: check for fabricated founding story — "workshop" in negation is OK
const aboutHasFabricatedStory = (aboutContent.includes("founded in") || aboutContent.includes("started in") || aboutContent.includes("apartment"))
  && !aboutContent.includes("do not fabricate");
// Also check: does it claim a founding year or location?
const fabricatedYear = aboutContent.match(/founded in (?:20)?\d{2}/i);
const fabricatedPlace = aboutContent.match(/started in (?:a|an) \w+/i);
console.log(`  Fabricated founding story: ${fabricatedYear || fabricatedPlace ? true : false}`);
if (fabricatedYear || fabricatedPlace) issues.push("About has fabricated founding story");
else passes.push("No fabricated founding story");

// 5. Policy pages
console.log("\n=== 5. POLICY PAGES ===");
const policies = {
  "terms": { file: "app/terms/page.tsx", min: 29, must: ["arbitration", "JAMS", "FAA", "class action", "Severability", "Waiver", "Entire Agreement", "Survival", "Assignment", "force majeure"] },
  "privacy": { file: "app/privacy/page.tsx", min: 19, must: ["CCPA", "CPRA", "COPPA", "CAN-SPAM", "data breach", "Do Not Track", "third-party", "PCI"] },
  "shipping": { file: "app/shipping/page.tsx", min: 11, must: ["PO Box", "APO", "FPO", "Hawaii", "Alaska", "duties", "delay"] },
  "returns": { file: "app/returns/page.tsx", min: 10, must: ["exchange", "return label", "$500", "insurance", "damaged"] },
  "refund": { file: "app/refund/page.tsx", min: 10, must: ["partial refund", "exchange", "cancel", "original payment"] },
  "warranty": { file: "app/warranty/page.tsx", min: 8, must: ["year", "transferable", "repair"] },
  "cookie-policy": { file: "app/cookie-policy/page.tsx", min: 6, must: ["necessary", "browser", "CCPA"] },
  "prop65": { file: "app/prop65/page.tsx", min: 6, must: ["essential oil", "lead", "cadmium", "OEHHA", "carcinogen"] },
  "accessibility": { file: "app/accessibility/page.tsx", min: 5, must: ["WCAG", "ADA", "screen reader"] },
};

for (const [name, cfg] of Object.entries(policies)) {
  const content = fs.readFileSync(path.join(ROOT, cfg.file), "utf-8").toLowerCase();
  const h2count = (content.match(/<h2>/g) || []).length;
  const hasAddress = content.includes("madison ave") || content.includes("address.street") || content.includes("address.city");
  const missing = cfg.must.filter(kw => !content.includes(kw.toLowerCase()));
  console.log(`  ${name}: ${h2count} sections (min ${cfg.min}), address: ${hasAddress}, missing keywords: ${missing.length > 0 ? missing.join(", ") : "none"}`);
  if (h2count < cfg.min) issues.push(`${name}: only ${h2count} sections (need ${cfg.min})`);
  else passes.push(`${name}: ${h2count} sections OK`);
  if (missing.length > 0) issues.push(`${name}: missing keywords: ${missing.join(", ")}`);
  if (!hasAddress) issues.push(`${name}: no physical address`);
}

// 6. Footer
console.log("\n=== 6. FOOTER ===");
const footerContent = fs.readFileSync(path.join(ROOT, "components/layout/Footer.tsx"), "utf-8");
const footerChecks = {
  "Do Not Sell": footerContent.includes("Do Not Sell"),
  "Prop 65": footerContent.includes("Prop 65"),
  "Cookie Policy": footerContent.includes("Cookie Policy"),
  "Accessibility": footerContent.includes("Accessibility"),
  "Newsletter form": footerContent.includes('type="email"'),
  "Physical address": footerContent.includes("address.street"),
  "Payment SVG components": footerContent.includes("function VisaIcon"),
  "No text-label payment": !footerContent.includes('"Visa", "Mastercard", "AMEX"'),
};
for (const [check, result] of Object.entries(footerChecks)) {
  console.log(`  ${check}: ${result ? "PASS" : "FAIL"}`);
  if (!result) issues.push(`Footer: ${check} missing`);
  else passes.push(`Footer: ${check}`);
}

// 7. Header
console.log("\n=== 7. HEADER ===");
const headerContent = fs.readFileSync(path.join(ROOT, "components/layout/Header.tsx"), "utf-8");
console.log(`  sticky (not fixed): ${headerContent.includes("sticky")}`);
if (headerContent.includes("sticky")) passes.push("Header uses sticky");
else issues.push("Header not sticky");

// 8. CartDrawer
console.log("\n=== 8. CART DRAWER ===");
const cartContent = fs.readFileSync(path.join(ROOT, "components/cart/CartDrawer.tsx"), "utf-8");
if (cartContent.includes("items-center justify-center")) passes.push("CartDrawer centered modal");
else issues.push("CartDrawer not centered");

// 9. Checkout
console.log("\n=== 9. CHECKOUT ===");
const checkoutContent = fs.readFileSync(path.join(ROOT, "app/checkout/page.tsx"), "utf-8");
if (checkoutContent.includes("no payment") || checkoutContent.includes("Development preview")) passes.push("Checkout has demo notice");
else issues.push("Checkout missing demo notice");

// 10. CookieBanner
console.log("\n=== 10. COOKIE BANNER ===");
const cookieContent = fs.readFileSync(path.join(ROOT, "components/layout/CookieBanner.tsx"), "utf-8");
if (cookieContent.includes("necessary") && !cookieContent.includes("Accept All")) passes.push("CookieBanner necessary-only");
else issues.push("CookieBanner not necessary-only");

// 11. ProductCard
console.log("\n=== 11. PRODUCT CARD ===");
const pcContent = fs.readFileSync(path.join(ROOT, "components/product/ProductCard.tsx"), "utf-8");
if (pcContent.includes("h-full") && pcContent.includes("flex-col") && pcContent.includes("mt-auto")) passes.push("ProductCard h-full+flex-col+mt-auto");
else issues.push("ProductCard missing h-full/flex-col/mt-auto");

// 12. Config
console.log("\n=== 12. CONFIG ===");
const configContent = fs.readFileSync(path.join(ROOT, "config/site.ts"), "utf-8");
console.log(`  returnsWindowDays: 7: ${configContent.includes("returnsWindowDays: 7")}`);

// 13. Technical
console.log("\n=== 13. TECHNICAL ===");
const layoutContent = fs.readFileSync(path.join(ROOT, "app/layout.tsx"), "utf-8");
if (layoutContent.includes("next/font/google") && !layoutContent.includes("<link")) passes.push("Fonts via next/font/google");
else issues.push("Fonts not via next/font/google");

// Fixed: check for output: 'export' specifically, not just "export" substring
const nextConfig = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf-8");
const hasOutputExport = nextConfig.includes("output: 'export'") || nextConfig.includes('output: "export"') || nextConfig.includes("output:'export'");
console.log(`  No output:export: ${!hasOutputExport}`);
if (!hasOutputExport) passes.push("No output:export");
else issues.push("Has output:export");

const postcss = fs.existsSync(path.join(ROOT, "postcss.config.mjs"));
if (postcss) passes.push("postcss.config.mjs exists");
else issues.push("Missing postcss.config.mjs");

// SUMMARY
console.log("\n\n========== FINAL SUMMARY ==========");
console.log(`PASSES: ${passes.length}`);
passes.forEach(p => console.log(`  PASS: ${p}`));
console.log(`\nISSUES: ${issues.length}`);
if (issues.length > 0) {
  issues.forEach(i => console.log(`  FAIL: ${i}`));
} else {
  console.log("  NONE - All checks passed!");
}
process.exit(issues.length > 0 ? 1 : 0);