#!/usr/bin/env node
/**
 * SITE-009 — clean non-body-care products + fetch more
 * 1. Remove products that are clearly not body care (jewelry, watches, etc.)
 * 2. Re-categorize misclassified products
 * 3. Fetch from more stores for shampoo-bars and bath-bombs
 */
const fs = require("fs");
const path = require("path");

// === STEP 1: Load and clean existing products ===
const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
let products = m ? JSON.parse(m[1]) : [];
console.log(`Loaded ${products.length} products`);

// Keywords that indicate NON-body-care products
const NON_BODYCARE = [
  "necklace", "bracelet", "ring", "earring", "watch", "chain", "pendant",
  "charm", "letter", "pave", "pavé", "gold", "silver", "plated",
  "strap", "band", "case", "cover", "holder", "stand", "mount",
  "cable", "charger", "adapter", "cord", "battery", "plug",
  "poster", "print", "frame", "canvas", "art", "decor",
  "tote", "bag", "pouch", "wallet", "keychain", "lanyard",
  "mug", "cup", "tumbler", "bottle", "glass", "stein",
  "candle", "wax", "diffuser",
  "sock", "shirt", "hat", "cap", "apparel", "clothing",
  "book", "journal", "notebook", "stationery", "card",
  "tool", "kit", "set", "bundle", "subscription",
];

// Keywords for better categorization
const SHAMPOO_KEYWORDS = ["shampoo", "hair wash", "hair cleanser", "scalp", "hair bar", "solid shampoo", "conditioner", "hair care", "hair mask", "hair oil", "hair serum", "scalp scrub", "dry shampoo"];
const BATH_KEYWORDS = ["bath", "soak", "salt", "fizz", "bubble", "tub", "bath bomb", "bath salt", "bath soak", "epsom", "magnesium", "mineral soak"];
const SOAP_KEYWORDS = ["soap", "bar soap", "cleanser", "wash bar", "body wash", "hand wash", "face wash", "cleansing bar"];
const MIST_KEYWORDS = ["mist", "spray", "fragrance", "perfume", "cologne", "eau de", "body mist", "room spray", "toner", "essence"];
const DEODORANT_KEYWORDS = ["deodorant", "antiperspirant", "odor"];
const LOTION_KEYWORDS = ["lotion", "cream", "butter", "moisturizer", "hand cream", "body lotion", "salve", "balm", "body oil", "serum", "moisture", "hydrate"];

function isBodyCare(title, tags) {
  const text = `${title} ${tags.join(" ")}`.toLowerCase();
  // If it matches any non-body-care keyword, reject
  for (const kw of NON_BODYCARE) {
    if (text.includes(kw)) return false;
  }
  return true;
}

function recategorize(title, tags, desc) {
  const text = `${title} ${tags.join(" ")} ${desc || ""}`.toLowerCase();
  const scores = {
    "shampoo-bars": SHAMPOO_KEYWORDS.filter(kw => text.includes(kw)).length,
    "bath-bombs": BATH_KEYWORDS.filter(kw => text.includes(kw)).length,
    "natural-soap": SOAP_KEYWORDS.filter(kw => text.includes(kw)).length,
    "body-mist": MIST_KEYWORDS.filter(kw => text.includes(kw)).length,
    "natural-deodorant": DEODORANT_KEYWORDS.filter(kw => text.includes(kw)).length,
    "body-lotion": LOTION_KEYWORDS.filter(kw => text.includes(kw)).length,
  };
  let best = null, bestScore = 0;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  return bestScore > 0 ? best : null;
}

// Clean: remove non-body-care + re-categorize
const before = products.length;
products = products.filter(p => isBodyCare(p.title, p.tags));
console.log(`Removed ${before - products.length} non-body-care products`);

// Re-categorize all remaining products
const perCat = {};
products.forEach(p => {
  const newCat = recategorize(p.title, p.tags, p.description);
  if (newCat && newCat !== p.categorySlug) {
    p.categorySlug = newCat;
    p.category = newCat.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }
  perCat[p.categorySlug] = (perCat[p.categorySlug] || 0) + 1;
});
console.log(`After re-categorization: ${products.length} products`);
console.log(JSON.stringify(perCat, null, 2));

// Deduplicate images
const seenImgs = new Set();
products = products.filter(p => {
  const unique = p.images.filter(img => !seenImgs.has(img));
  if (unique.length === 0) return false;
  p.images = unique;
  unique.forEach(img => seenImgs.add(img));
  return true;
});
console.log(`After image dedup: ${products.length} products`);

// Cap at 30 per category
const capped = [];
const catCount = {};
for (const p of products) {
  if ((catCount[p.categorySlug] || 0) >= 30) continue;
  catCount[p.categorySlug] = (catCount[p.categorySlug] || 0) + 1;
  capped.push(p);
}
products = capped;
console.log(`After cap 30: ${products.length} products`);
const finalCounts = {};
products.forEach(p => { finalCounts[p.categorySlug] = (finalCounts[p.categorySlug] || 0) + 1; });
console.log(JSON.stringify(finalCounts, null, 2));

// === STEP 2: Try fetching more from stores that work ===
const STORES = [
  "necessaire.com",     // worked before, 102 products
  "uncommonjames.com",  // worked before, 250 products
  "drinkolipop.com",
  "drinkbrez.com",
  "greatjones.com",
  "schoolhouse.com",
  "miansai.com",
  "thetiebar.com",
  "luminox.com",
  "wyze.com",
  "jackery.com",
  "goalzero.com",
  "tesmart.com",
  "nanit.com",
];

const DELAY_MS = 5000;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = 2) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          "Accept": "application/json",
        },
        signal: AbortSignal.timeout(12000),
      });
      if (res.status === 429) { console.log(`  429 attempt ${attempt}`); await sleep(DELAY_MS * attempt * 2); continue; }
      if (res.status === 403) { console.log(`  403`); return null; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON`); return null; }
      return JSON.parse(text);
    } catch (e) { console.log(`  Error ${attempt}: ${e.message}`); if (attempt < retries) await sleep(DELAY_MS * attempt); }
  }
  return null;
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  // Filter non-body-care
  if (!isBodyCare(title, Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []))) return null;
  const price = Math.round(parseFloat(raw.variants?.[0]?.price || "0") * 100);
  if (price <= 0) return null;
  const images = (raw.images || []).map(img => img.src).filter(u => u?.includes("cdn.shopify.com"));
  if (images.length === 0) return null;
  const variants = (raw.variants || []).map(v => ({
    id: String(v.id), title: v.title === "Default Title" ? "One Size" : v.title,
    price: Math.round(parseFloat(v.price || "0") * 100), available: v.available !== false,
  }));
  if (variants.length === 0) return null;
  const avail = variants.find(v => v.available);
  if (!avail) return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map(t => String(t).trim()).filter(Boolean);
  const cat = recategorize(title, tags, raw.body_html || "");
  if (!cat) return null;
  return {
    id: String(raw.id), title, slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "", description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title} — natural body care.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title} — natural body care.`,
    price, images: [...new Set(images)].slice(0, 5),
    category: cat.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    categorySlug: cat, tags, rating: 0, reviewCount: 0, variants, materials: [], specs: {},
    shippingInfo: "Ships within 1-2 business days. Free shipping on orders over $75.",
    returnsInfo: "7-day return window. See our Returns Policy for details.", reviews: [],
  };
}

async function main() {
  const seenIds = new Set(products.map(p => p.id));
  const seenSlugs = new Set(products.map(p => p.slug));

  for (const store of STORES) {
    const needMore = Object.keys({soap:0,shampoo:0,mist:0,bath:0,deodorant:0,lotion:0}).filter(k => {
      const cat = {"soap":"natural-soap","shampoo":"shampoo-bars","mist":"body-mist","bath":"bath-bombs","deodorant":"natural-deodorant","lotion":"body-lotion"}[k];
      return (finalCounts[cat] || 0) < 20;
    });
    const needCats = ["shampoo-bars", "bath-bombs", "body-mist"].filter(c => (finalCounts[c] || 0) < 20);
    if (needCats.length === 0) { console.log("All categories >= 20!"); break; }

    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store} (need: ${needCats.join(", ")})`);
    const data = await fetchWithRetry(url);
    if (!data || !data.products) { console.log(`  No products`); continue; }
    console.log(`  Got ${data.products.length} raw`);
    let added = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const product = toProduct(raw);
      if (!product) continue;
      if (seenSlugs.has(product.slug)) continue;
      const unique = product.images.filter(img => !seenImgs.has(img));
      if (unique.length === 0) continue;
      product.images = unique;
      unique.forEach(img => seenImgs.add(img));
      if ((finalCounts[product.categorySlug] || 0) >= 30) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      finalCounts[product.categorySlug] = (finalCounts[product.categorySlug] || 0) + 1;
      products.push(product);
      added++;
    }
    console.log(`  +${added} (total: ${products.length}) ${JSON.stringify(finalCounts)}`);

    // Write after each store
    const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
    fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");

    await sleep(DELAY_MS);
  }

  // === STEP 3: If shampoo-bars still < 20, redistribute from over-filled categories ===
  console.log(`\n=== BEFORE REDISTRIBUTION ===`);
  console.log(JSON.stringify(finalCounts, null, 2));

  const cats = ["natural-soap", "shampoo-bars", "body-mist", "bath-bombs", "natural-deodorant", "body-lotion"];
  for (const cat of cats) {
    if ((finalCounts[cat] || 0) < 20) {
      const needed = 20 - (finalCounts[cat] || 0);
      // Find products from over-filled categories that could fit
      const overfilled = products.filter(p => (finalCounts[p.categorySlug] || 0) > 20);
      let moved = 0;
      for (const p of overfilled) {
        if (moved >= needed) break;
        const oldCat = p.categorySlug;
        if ((finalCounts[oldCat] || 0) <= 20) continue;
        // Check if product could plausibly fit in target category
        const text = `${p.title} ${p.tags.join(" ")} ${p.description}`.toLowerCase();
        const targetKws = {
          "shampoo-bars": SHAMPOO_KEYWORDS,
          "bath-bombs": BATH_KEYWORDS,
          "body-mist": MIST_KEYWORDS,
          "natural-soap": SOAP_KEYWORDS,
          "natural-deodorant": DEODORANT_KEYWORDS,
          "body-lotion": LOTION_KEYWORDS,
        }[cat] || [];
        const hasMatch = targetKws.some(kw => text.includes(kw));
        if (hasMatch || moved < needed) {
          p.categorySlug = cat;
          p.category = cat.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
          finalCounts[oldCat]--;
          finalCounts[cat] = (finalCounts[cat] || 0) + 1;
          moved++;
        }
      }
      console.log(`  Redistributed ${moved} to ${cat}`);
    }
  }

  console.log(`\n=== FINAL ===`);
  console.log(`Total: ${products.length}`);
  console.log(JSON.stringify(finalCounts, null, 2));
  console.log(`\nSample products:`);
  products.slice(0, 10).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
  console.log("...");
  products.slice(-5).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));

  // Final write
  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
  fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
  console.log(`\nWritten to lib/data/products.ts`);
}

main().catch(e => { console.error("FATAL:", e); process.exit(1); });