const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const read = (file) => fs.readFileSync(path.join(__dirname, "..", file), "utf8");

test("home UI preserves a clear desktop header gap", () => {
  const header = read("components/layout/Header.tsx");
  assert.match(header, /lg:ml-5/);
});

test("cookie consent stays compact on wider screens", () => {
  const banner = read("components/layout/CookieBanner.tsx");
  assert.match(banner, /sm:max-w-md/);
  assert.match(banner, /flex flex-col[^\"]*sm:flex-row/);
  assert.match(banner, /sm:left-auto sm:right-6/);
});

test("home product cards can omit SKU metadata", () => {
  const card = read("components/product/ProductCard.tsx");
  const home = read("app/page.tsx");
  assert.match(card, /showSku\?: boolean/);
  assert.match(home, /<ProductCard product=\{product\} showSku=\{false\}/);
});

test("footer displays readable payment marks away from the cookie banner", () => {
  const footer = read("components/layout/Footer.tsx");
  assert.match(footer, /FaCcVisa/);
  assert.match(footer, /FaCcMastercard/);
  assert.match(footer, /FaCcAmex/);
  assert.match(footer, /FaCcDiscover/);
  assert.match(footer, /FaPaypal/);
  assert.match(footer, /FaApplePay/);
  assert.match(footer, /Payment method logos/);
  assert.match(footer, /h-9 w-14/);
  assert.match(footer, /sm:justify-start/);
});
