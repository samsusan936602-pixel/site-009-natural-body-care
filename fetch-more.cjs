#!/usr/bin/env node
/**
 * SITE-009 — fetch more body care products from additional stores
 * Target: shampoo-bars and bath-bombs (currently 0)
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "lush.com",
  "ethique.com",
  "byhumankind.com",
  "etee.com",
  "fatandthemoon.com",
  "meowmeowtweet.com",
  "routinecream.com",
  "savorbeauty.com",
  "bdelliumstone.com",
  "rhrbeauty.com",
  "livelingro.com",
  "shop.mountainroseherbs.com",
  "botanics.com",
  "saardé.com",
  "milish.com",
  "saltbythestrand.com",
  "pluralskincare.com",
  "anihana.com",
  "rawsugarliving.com",
  "drbronner.com",
  "nativecos.com",
  "schmidtsnaturals.com",
  "weleda.com",
  "pacaperfume.com",
  "schoolhouse.com",
  "greatjones.com",
  "fellowproducts.com",
  "uncommonjames.com",
  "miansai.com",
  "thetiebar.com",
];

const CATEGORIES = {
  "natural-soap": ["soap", "bar soap", "hand soap", "castile", "glycerin", "cold process", "saponified", "soap bar", "cleansing bar", "wash bar", "body wash", "cleanser", "face wash"],
  "shampoo-bars": ["shampoo bar", "conditioner bar", "solid shampoo", "solid conditioner", "hair bar", "shampoo solid", "hair wash", "shampoo", "conditioner"],
  "body-mist": ["mist", "body spray", "fragrance", "perfume", "eau de toilette", "body mist", "room spray", "cologne", "spray"],
  "bath-bombs": ["bath bomb", "bath soak", "bath salt", "bath fizzer", "bath truffle", "bubble bar", "bath fizzy", "bath powder", "bath", "soak", "salt", "fizz", "bubble"],
  "natural-deodorant": ["deodorant", "antiperspirant", "odor", "deodorant stick", "deodorant cream", "deodorant spray"],
  "body-lotion": ["lotion", "cream", "body butter", "moisturizer", "hand cream", "body lotion", "salve", "balm", "body oil", "serum", "butter"],
};

const DELAY_MS = 5000;
const MAX_RETRIES = 2;
const CAP = 30;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          "Accept": "application/json, text/plain, */*",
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

function categorize(title, tags, desc) {
  const text = `${title} ${tags.join(" ")} ${desc || ""}`.toLowerCase();
  let best = null, bestScore = 0;
  for (const [cat, kws] of Object.entries(CATEGORIES)) {
    let s = 0;
    for (const kw of kws) if (text.includes(kw)) s++;
    if (s > bestScore) { bestScore = s; best = cat; }
  }
  return bestScore > 0 ? best : null;
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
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
  const cat = categorize(title, tags, raw.body_html || "");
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
  // Load existing products
  const existingContent = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
  const m = existingContent.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
  const allProducts = m ? JSON.parse(m[1]) : [];
  const seenIds = new Set(allProducts.map(p => p.id));
  const seenSlugs = new Set(allProducts.map(p => p.slug));
  const seenImgs = new Set();
  allProducts.forEach(p => p.images.forEach(i => seenImgs.add(i)));
  const perCat = {};
  allProducts.forEach(p => { perCat[p.categorySlug] = (perCat[p.categorySlug] || 0) + 1; });
  console.log(`Starting with ${allProducts.length} existing products: ${JSON.stringify(perCat)}`);

  for (const store of STORES) {
    // Skip if all categories full
    const needMore = Object.keys(CATEGORIES).filter(cat => (perCat[cat] || 0) < 20);
    if (needMore.length === 0) { console.log("All categories >= 20!"); break; }

    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store} (need: ${needMore.join(", ")})`);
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
      if ((perCat[product.categorySlug] || 0) >= CAP) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      perCat[product.categorySlug] = (perCat[product.categorySlug] || 0) + 1;
      allProducts.push(product);
      added++;
    }
    console.log(`  +${added} (total: ${allProducts.length}) ${JSON.stringify(perCat)}`);

    // Write after each store
    const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport const allProducts = products;\n`;
    fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");

    await sleep(DELAY_MS);
  }

  console.log(`\n=== DONE ===`);
  console.log(`Total: ${allProducts.length}`);
  console.log(`Categories: ${JSON.stringify(perCat, null, 2)}`);
  console.log(`\nSample products:`);
  allProducts.slice(0, 10).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
  console.log("...");
  allProducts.slice(-5).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
}

main().catch(e => { console.error("FATAL:", e); process.exit(1); });