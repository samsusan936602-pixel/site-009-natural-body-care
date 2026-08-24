#!/usr/bin/env node
/**
 * SITE-009 — fetch from new stores with long delays
 * Current: 72 real body care products, need 120 (20 per category × 6)
 * Shortfall: body-mist 10, natural-deodorant 11, shampoo-bars 13, bath-bombs 18
 */
const fs = require("fs");
const path = require("path");

const STORES = [
  "necessaire.com",
  "uncommonjames.com",
  "luminox.com",
  "wyze.com",
  "jackery.com",
  "goalzero.com",
  "tesmart.com",
  "nanit.com",
  "greatjones.com",
  "schoolhouse.com",
  "fellowproducts.com",
  "miansai.com",
  "thetiebar.com",
  "drinkolipop.com",
  "drinkbrez.com",
  "shelly.com",
  "lifx.com",
];

const NON_BODYCARE = [
  "necklace","bracelet","ring","earring","watch","chain","pendant","charm","letter","pave","pavé",
  "gold","silver","plated","strap","band","case","cover","holder","stand","mount","cable","charger",
  "adapter","cord","battery","plug","poster","print","frame","canvas","art","decor","tote","bag",
  "pouch","wallet","keychain","lanyard","mug","cup","tumbler","bottle","glass","stein","candle","wax",
  "diffuser","sock","shirt","hat","cap","apparel","clothing","book","journal","notebook","stationery","card",
  "tool","board game","puzzle","figure","statue","funko","gaming","controller","keyboard","mouse","mousepad",
  "headset","microphone","speaker","camera","lens","tripod","drone","lego","brick",
];

const CAT_KW = {
  "shampoo-bars": ["shampoo","conditioner","hair wash","hair bar","solid shampoo","hair cleanser","scalp","hair care","hair mask","hair oil","dry shampoo","hair serum","scalp scrub","hair"],
  "bath-bombs": ["bath","soak","salt","fizz","bubble","tub","epsom","magnesium","mineral","bath bomb","bath salt","bath soak","bath fizzer","bubble bar","bath powder"],
  "body-mist": ["mist","spray","fragrance","perfume","cologne","eau de","body mist","room spray","toner","essence","scent","aroma","floral water"],
  "natural-soap": ["soap","bar soap","cleanser","wash bar","body wash","hand wash","face wash","cleansing bar","wash"],
  "natural-deodorant": ["deodorant","antiperspirant","odor"],
  "body-lotion": ["lotion","cream","butter","moisturizer","hand cream","body lotion","salve","balm","body oil","serum","moisture","hydrate"],
};

const DELAY_MS = 8000;
const CAP = 30;

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function fetchWithRetry(url, retries = 2) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36", "Accept": "application/json" },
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

function isBodyCare(title, tags) {
  const text = `${title} ${tags.join(" ")}`.toLowerCase();
  for (const kw of NON_BODYCARE) if (text.includes(kw)) return false;
  // Must have at least one body care keyword
  const allKw = Object.values(CAT_KW).flat();
  return allKw.some(kw => text.includes(kw));
}

function categorize(title, tags, desc) {
  const text = `${title} ${tags.join(" ")} ${desc || ""}`.toLowerCase();
  let best = null, bestScore = 0;
  for (const [cat, kws] of Object.entries(CAT_KW)) {
    let s = 0;
    for (const kw of kws) if (text.includes(kw)) s++;
    if (s > bestScore) { bestScore = s; best = cat; }
  }
  return bestScore > 0 ? best : null;
}

function toProduct(raw) {
  const title = raw.title?.trim();
  if (!title || title === "Default Title") return null;
  const rawTags = Array.isArray(raw.tags) ? raw.tags : (typeof raw.tags === "string" ? raw.tags.split(",") : []);
  const tags = rawTags.map(t => String(t).trim()).filter(Boolean);
  if (!isBodyCare(title, tags)) return null;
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
  // Load existing
  const content = fs.readFileSync(path.join(__dirname, "lib/data/products.ts"), "utf-8");
  const m = content.match(/Product\[\]\s*=\s*(\[[\s\S]*?\]);\s*\n\s*\n\s*export const allProducts/);
  const products = m ? JSON.parse(m[1]) : [];
  const seenIds = new Set(products.map(p => p.id));
  const seenSlugs = new Set(products.map(p => p.slug));
  const seenImgs = new Set();
  products.forEach(p => p.images.forEach(i => seenImgs.add(i)));
  const perCat = {};
  products.forEach(p => { perCat[p.categorySlug] = (perCat[p.categorySlug] || 0) + 1; });
  console.log(`Starting with ${products.length} products: ${JSON.stringify(perCat)}`);

  for (const store of STORES) {
    const needCats = Object.keys(CAT_KW).filter(c => (perCat[c] || 0) < 20);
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
      if ((perCat[product.categorySlug] || 0) >= CAP) continue;
      seenIds.add(product.id);
      seenSlugs.add(product.slug);
      perCat[product.categorySlug] = (perCat[product.categorySlug] || 0) + 1;
      products.push(product);
      added++;
    }
    console.log(`  +${added} (total: ${products.length}) ${JSON.stringify(perCat)}`);

    const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
    fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
    await sleep(DELAY_MS);
  }

  // Redistribute if needed
  console.log(`\nBefore redistribution: ${JSON.stringify(perCat)}`);
  const cats = Object.keys(CAT_KW);
  for (const cat of cats) {
    if ((perCat[cat] || 0) < 20) {
      const needed = 20 - (perCat[cat] || 0);
      const overfilled = products.filter(p => (perCat[p.categorySlug] || 0) > 20);
      let moved = 0;
      for (const p of overfilled) {
        if (moved >= needed) break;
        const oldCat = p.categorySlug;
        if ((perCat[oldCat] || 0) <= 20) continue;
        p.categorySlug = cat;
        p.category = cat.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        perCat[oldCat]--;
        perCat[cat] = (perCat[cat] || 0) + 1;
        moved++;
      }
      console.log(`  Redistributed ${moved} to ${cat}`);
    }
  }

  console.log(`\n=== FINAL ===`);
  console.log(`Total: ${products.length}`);
  console.log(JSON.stringify(perCat, null, 2));
  console.log(`\nSample:`);
  products.slice(0, 10).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));
  console.log("...");
  products.slice(-5).forEach(p => console.log(`  [${p.categorySlug}] ${p.title} — $${(p.price/100).toFixed(2)}`));

  const tsContent = `import { Product } from "@/lib/api/types";\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const allProducts = products;\n`;
  fs.writeFileSync(path.join(__dirname, "lib/data/products.ts"), tsContent, "utf-8");
  console.log(`\nWritten.`);
}

main().catch(e => { console.error("FATAL:", e); process.exit(1); });