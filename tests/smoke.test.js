const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

test("storefront scripts are present and parsed by the check script", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.match(pkg.scripts.check, /node --check script\.js/);
  for (const file of ["script.js", "store-experience.js", "store-enhancements.js", "image-effects.js"]) {
    assert.ok(fs.statSync(path.join(root, file)).size > 0, file + " must not be empty");
  }
});

test("catalog preserves unique product IDs and safe numeric prices", () => {
  const source = read("script.js");
  const catalog = source.slice(source.indexOf("const products = ["), source.indexOf("];") + 2);
  const ids = [...catalog.matchAll(/\bid:(\d+)/g)].map(match => Number(match[1]));
  assert.equal(ids.length, 20, "expected all 20 existing catalog entries");
  assert.equal(new Set(ids).size, ids.length, "product IDs must be unique");
  for (const match of catalog.matchAll(/price:([^,}]+)/g)) {
    const price = match[1].trim();
    assert.ok(price === "null" || (Number.isFinite(Number(price)) && Number(price) >= 0), "invalid catalog price: " + price);
  }
});

test("cart persistence is rebuilt from catalog and quantity is capped", () => {
  const source = read("script.js");
  assert.match(source, /MAX_QUANTITY = 99/);
  assert.match(source, /products\.find\(entry => entry\.id === Number\(item && item\.id\)\)/);
  assert.match(source, /persist\("aziz-asool-cart", cart\)/);
});

test("checkout asks for customer details and does not claim payment processing", () => {
  const source = read("store-experience.js");
  assert.match(source, /customerName/);
  assert.match(source, /customerPhone/);
  assert.match(source, /customerAddress/);
  assert.match(source, /wa\.me\/249111040532/);
  assert.doesNotMatch(source, /payment gateway|card number/i);
});

test("legal pages are linked from the storefront and included in the sitemap", () => {
  const html = read("index.html");
  const sitemap = read("sitemap.xml");
  for (const page of ["privacy.html", "shipping.html", "returns.html", "terms.html"]) {
    assert.ok(fs.existsSync(path.join(root, page)), page + " must exist");
    assert.ok(html.includes('href="' + page + '"'), page + " must be linked");
    assert.ok(sitemap.includes("/" + page), page + " must be in sitemap");
    assert.match(read(page), /<html lang="ar" dir="rtl">/);
  }
});

test("product and order schemas are valid JSON with explicit lifecycle fields", () => {
  const product = JSON.parse(read("schemas/product.schema.json"));
  const order = JSON.parse(read("schemas/order.schema.json"));
  assert.ok(product.properties.stockQuantity);
  assert.deepEqual(order.properties.status.enum, [
    "pending_review", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"
  ]);
  assert.equal(order.properties.items.items.properties.quantity.maximum, 99);
});

test("PWA manifest is valid JSON and service worker cache version is updated", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert.equal(manifest.lang, "ar");
  assert.equal(manifest.dir, "rtl");
  assert.match(read("sw.js"), /aziz-asool-shell-v8/);
});

test("dynamic catalog and cart values are escaped before HTML rendering", () => {
  const source = read("script.js");
  assert.match(source, /function escapeHTML\(value\)/);
  assert.match(source, /escapeHTML\(p\.name\)/);
  assert.match(source, /escapeHTML\(p\.image\)/);
  assert.match(source, /escapeHTML\(item\.name\)/);
  assert.match(read("store-experience.js"), /escapeHTML\(product\.name\)/);
  assert.match(read("store-experience.js"), /escapeHTML\(product\.supplierUrl\)/);
});

test("CI workflow runs syntax checks and the test suite on supported Node", () => {
  const workflow = read(".github/workflows/quality.yml");
  assert.match(workflow, /node-version: 20/);
  assert.match(workflow, /npm run check/);
  assert.match(workflow, /npm test/);
});
