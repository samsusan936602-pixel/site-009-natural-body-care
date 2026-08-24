#!/usr/bin/env node
/**
 * SITE-009 — fetch REAL body care products
 * Strategy: try many stores, longer delays, only keep body-care products
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "glossier.com",
  "shop.tower28.com",
  "kosas.com",
  "saiehello.com",
  "necessaire.com",
  "ouai.com",
  "soldejaneiro.com",
  "trulybeauty.com",
  "topicals.com",
  "kravebeauty.com",
  "cocokind.com",
  "acure.com",
  "sheamoisture.com",
  "albabotanica.com",
  "100pure.com",
  "youthtothepeople.com",
  "beautycounter.com",
  "livelingro.com",
  "rhrbeauty.com",
  "savorbeauty.com",
  "bdelliumstone.com",
  "fatandthemoon.com",
  "meowmeowtweet.com",
  "byhumankind.com",
  "etee.com",
  "ethique.com",
  "lush.com",
  "nativecos.com",
  "drbronner.com",
  "schmidtsnaturals.com",
  "weleda.com",
  "pacaperfume.com",
  "rawsugarliving.com",
  "anihana.com",
  "routinecream.com",
];

const CATEGORIES = {
  "natural-soap": ["soap", "bar soap", "hand soap", "castile", "glycerin", "cold process", "saponified", "soap bar", "cleansing bar", "wash bar", "body wash", "cleanser", "face wash"],
  "shampoo-bars": ["shampoo bar", "conditioner bar", "solid shampoo", "solid conditioner", "hair bar", "shampoo solid", "hair wash"],
  "body-mist": ["mist", "body spray", "fragrance", "perfume", "eau de toilette", "body mist", "room spray", "cologne"],
  "bath-bombs": ["bath bomb", "bath soak", "bath salt", "bath fizzer", "bath truffle", "bubble bar", "bath fizzy", "bath powder"],
  "natural-deodorant": ["deodorant", "antiperspirant", "odor", "deodorant stick", "deodorant cream", "deodorant spray"],
  "body-lotion": ["lotion", "cream", "body butter", "moisturizer", "hand cream", "body lotion", "salve", "balm", "body oil", "serum"],
};

const DELAY_MS = 6000;
const MAX_RETRIES = 3;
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
        signal: AbortSignal.timeout(15000),
      });
      if (res.status === 429) {
        console.log(`  429 attempt ${attempt}/${retries}, waiting ${DELAY_MS * attempt}s...`);
        await sleep(DELAY_MS * attempt);
        continue;
      }
      if (res.status === 403) { console.log(`  403 Forbidden`); return null; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON`); return null; }
      return JSON.parse(text);
    } catch (e) {
      console.log(`  Error ${attempt}/${retries}: ${e.message}`);
      if (attempt < retries) await sleep(DELAY_MS * attempt);
    }
  }
  return null;
}

function categorizeProduct(title, tags, description) {
  const text = `${title} ${tags.join(" ")} ${description || ""}`.toLowerCase();
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(CATEGORIES)) {
    let score = 0;
    for (const kw of keywords) { if (text.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  // Only return if we have a real match (score >= 1)
  if (bestScore === 0) return null;
  return bestCat;
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  const price = Math.round(parseFloat(raw.variants?.[0]?.price || "0") * 100);
  if (price <= 0) return null;
  const images = (raw.images || []).map(img => img.src).filter(u => u?.includes("cdn.shopify.com"));
  if (images.length === 0) return null;
  const variants = (raw.variants || []).map(v => ({
    id: String(v.id),
    title: v.title === "Default Title" ? "One Size" : v.title,
    price: Math.round(parseFloat(v.price || "0") * 100),
    available: v.available !== false,
  }));
  if (variants.length === 0) return null;
  const avail = variants.find(v => v.available);
  if (!avail) return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map(t => String(t).trim()).filter(Boolean);
  const categorySlug = categorizeProduct(title, tags, raw.body_html || "");
  if (!categorySlug) return null; // skip non-body-care products
  return {
    id: String(raw.id),
    title,
    slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "",
    description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title} — natural body care.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title} — natural body care.`,
    price,
    images: [...new Set(images)].slice(0, 5),
    category: categorySlug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    categorySlug,
    tags,
    rating: 0,
    reviewCount: 0,
    variants,
    materials: [],
    specs: {},
    shippingInfo: "Ships within 1-2 business days. Free shipping on orders over $75.",
    returnsInfo: "7-day return window. See our Returns Policy for details.",
    reviews: [],
  };
}

async function main() {
  const allProducts = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenImages = new Set();
  const perCat = {};
  let storesOk = 0;

  for (const store of STORES) {
    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store}`);
    const data = await fetchWithRetry(url);
    if (!data || !data.products) { console.log(`  No products`); continue; }
    storesOk++;
    console.log(`  Got ${data.products.length} raw products`);
    let added = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const product = toProduct(raw);
      if (!product) continue;
      if (seenSlugs.has(product.slug)) continue;
      const uniqueImgs = product.images.filter(img => !seenImages.has(img));
      if (uniqueImgs.length === 0) continue;
      product.images = uniqueImgs;
      uniqueImgs.forEach(img => seenImages.add(img));
      if ((perCat[product.categorySlug] || 0) >= CAP) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      perCat[product.categorySlug] = (perCat[product.categorySlug] || 0) + 1;
      allProducts.push(product);
      added++;
    }
    console.log(`  +${added} body care products (total: ${allProducts.length})`);
    console.log(`  Categories: ${JSON.stringify(perCat)}`);

    // Write after each store
    const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport const allProducts = products;\n`;
    fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");

    const allFull = Object.keys(CATEGORIES).every(cat => (perCat[cat] || 0) >= 20);
    if (allFull) { console.log(`\nAll categories >= 20! Stopping.`); break; }
    await sleep(DELAY_MS);
  }

  console.log(`\n=== FETCH COMPLETE ===`);
  console.log(`Stores succeeded: ${storesOk}/${STORES.length}`);
  console.log(`Total body care products: ${allProducts.length}`);
  console.log(`Categories: ${JSON.stringify(perCat, null, 2)}`);

  // Report what products we actually got
  if (allProducts.length > 0) {
    console.log(`\nSample products:`);
    allProducts.slice(0, 10).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
  }
}

main().catch(e => { console.error("FATAL:", e); process.exit(1); });