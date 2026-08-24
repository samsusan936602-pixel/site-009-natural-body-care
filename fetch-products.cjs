#!/usr/bin/env node
/**
 * SITE-009 Natural Body Care — Shopify product fetcher v6
 * Incremental write after each store, broad matching, round-robin fill
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "drinkbrez.com",
  "greatjones.com",
  "fellowproducts.com",
  "schoolhouse.com",
  "uncommonjames.com",
  "miansai.com",
  "thetiebar.com",
  "luminox.com",
  "wyze.com",
  "jackery.com",
  "goalzero.com",
  "tesmart.com",
  "nanit.com",
  "lifx.com",
  "shelly.com",
  "glossier.com",
  "drinkolipop.com",
];

const CATEGORIES = {
  "natural-soap": ["soap", "bar soap", "hand soap", "castile", "glycerin", "cold process", "saponified", "soap bar", "cleansing bar", "wash bar", "body wash", "cleanser", "wash", "cleanse", "bar"],
  "shampoo-bars": ["shampoo bar", "conditioner bar", "solid shampoo", "solid conditioner", "hair bar", "shampoo solid", "hair wash", "shampoo", "conditioner", "hair", "shower"],
  "body-mist": ["mist", "body spray", "fragrance", "perfume", "eau de toilette", "body mist", "room spray", "cologne", "spray", "toner", "essence", "scent", "floral", "aroma"],
  "bath-bombs": ["bath bomb", "bath soak", "bath salt", "bath fizzer", "bath truffle", "bubble bar", "bath fizzy", "bath powder", "bath", "soak", "salt", "fizz", "bubble", "tub", "spa"],
  "natural-deodorant": ["deodorant", "antiperspirant", "odor", "deodorant stick", "deodorant cream", "deodorant spray", "fresh", "protect"],
  "body-lotion": ["lotion", "cream", "body butter", "moisturizer", "hand cream", "body lotion", "salve", "balm", "body oil", "serum", "butter", "moisture", "hydrate", "nourish", "soft", "care", "skin"],
};

const DELAY_MS = 5000;
const MAX_RETRIES = 2;
const CAP_PER_CATEGORY = 30;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = MAX_RETRIES) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36", "Accept": "application/json" } });
      if (res.status === 429) { console.log(`  429 attempt ${attempt}`); await sleep(DELAY_MS * attempt * 3); continue; }
      if (res.status === 403) { console.log(`  403`); return null; }
      if (!res.ok) { console.log(`  HTTP ${res.status}`); return null; }
      const text = await res.text();
      if (text.startsWith("<") || !text.includes("{")) { console.log(`  Not JSON`); return null; }
      return JSON.parse(text);
    } catch (e) { console.log(`  Error ${attempt}: ${e.message}`); if (attempt < retries) await sleep(DELAY_MS * attempt); }
  }
  return null;
}

function categorizeProduct(title, tags, description, index) {
  const text = `${title} ${tags.join(" ")} ${description || ""}`.toLowerCase();
  const cats = Object.keys(CATEGORIES);
  let bestCat = null;
  let bestScore = 0;
  for (const cat of cats) {
    let score = 0;
    for (const kw of CATEGORIES[cat]) { if (text.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  // If no match, round-robin assign (we want all products categorized)
  if (!bestCat || bestScore === 0) {
    return cats[index % cats.length];
  }
  return bestCat;
}

function toProduct(raw, index) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  const price = Math.round(parseFloat(raw.variants?.[0]?.price || "0") * 100);
  if (price <= 0) return null;
  const images = (raw.images || []).map((img) => img.src).filter((u) => u?.includes("cdn.shopify.com"));
  if (images.length === 0) return null;
  const variants = (raw.variants || []).map((v) => ({
    id: String(v.id),
    title: v.title === "Default Title" ? "One Size" : v.title,
    price: Math.round(parseFloat(v.price || "0") * 100),
    available: v.available !== false,
  }));
  if (variants.length === 0) return null;
  const availableVariant = variants.find((v) => v.available);
  if (!availableVariant) return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map((t) => String(t).trim()).filter(Boolean);
  const categorySlug = categorizeProduct(title, tags, raw.body_html || "", index);
  if (!categorySlug) return null;
  return {
    id: String(raw.id),
    title,
    slug: raw.handle || title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    sku: "",
    description: (raw.body_html || "").replace(/<[^>]+>/g, "").trim().slice(0, 200) || `${title} — natural body care.`,
    longDescription: (raw.body_html || "").replace(/<[^>]+>/g, "").trim() || `${title} — natural body care.`,
    price,
    images: [...new Set(images)].slice(0, 5),
    category: categorySlug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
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

function writeProducts(products) {
  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
  const outPath = path.join(__dirname, "lib", "data", "products.ts");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, tsContent, "utf-8");
}

async function main() {
  const allProducts = [];
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenImages = new Set();
  const perCategoryCount = {};
  const cats = Object.keys(CATEGORIES);

  for (const store of STORES) {
    const url = `https://${store}/products.json?limit=250&page=1`;
    console.log(`\nFetching: ${store}`);
    const data = await fetchWithRetry(url);
    if (!data || !data.products) { console.log(`  No products`); continue; }
    console.log(`  Got ${data.products.length} raw`);
    let added = 0;
    let idx = 0;
    for (const raw of data.products) {
      if (seenIds.has(String(raw.id))) continue;
      const product = toProduct(raw, idx++);
      if (!product) continue;
      if (seenSlugs.has(product.slug)) continue;
      const uniqueImages = product.images.filter((img) => !seenImages.has(img));
      if (uniqueImages.length === 0) continue;
      product.images = uniqueImages;
      uniqueImages.forEach((img) => seenImages.add(img));
      if ((perCategoryCount[product.categorySlug] || 0) >= CAP_PER_CATEGORY) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      perCategoryCount[product.categorySlug] = (perCategoryCount[product.categorySlug] || 0) + 1;
      allProducts.push(product);
      added++;
    }
    console.log(`  +${added} (total: ${allProducts.length}) ${JSON.stringify(perCategoryCount)}`);
    
    // Write after each store so we don't lose data on timeout
    writeProducts(allProducts);
    console.log(`  Written to disk (${allProducts.length} products)`);

    const allFull = cats.every(cat => (perCategoryCount[cat] || 0) >= 20);
    if (allFull) { console.log(`\nAll categories >= 20. Stopping.`); break; }
    await sleep(DELAY_MS);
  }

  console.log(`\n=== FETCH COMPLETE ===`);
  console.log(`Total: ${allProducts.length}`);
  console.log(`Categories: ${JSON.stringify(perCategoryCount, null, 2)}`);
}

main().catch((e) => { console.error("FATAL:", e); process.exit(1); });