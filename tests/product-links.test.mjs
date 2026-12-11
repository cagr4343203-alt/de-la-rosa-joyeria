import assert from "node:assert/strict";
import test from "node:test";

import {
  productAnchorId,
  productCatalogHash,
  resolveProductCatalogHash,
} from "../lib/product-links.ts";

const ringOne = { id: "f88a-ring-1", name: "Anillo mujer", growthSlug: "anillo-mujer" };
const ringTwo = { id: "f88a-ring-2", name: "Anillo mujer", growthSlug: "anillo-mujer" };
const combo = { id: "combo-1", growthSlug: "combo-regalo" };
const products = [
  ringOne,
  ...Array.from({ length: 24 }, (_, id) => ({ id })),
  ringTwo,
  combo,
];

test("WhatsApp URLs for same-named pieces open their own distinct catalog cards", () => {
  const links = [ringOne, ringTwo, combo].map(productCatalogHash);
  assert.equal(new Set(links).size, 3);
  assert.deepEqual(links.map((link) => resolveProductCatalogHash(link, products)), [0, 25, 26]);
  assert.equal(decodeURIComponent(links[1].slice(1)), productAnchorId(ringTwo));
});

test("continues resolving old unique links, without guessing with duplicate slugs", () => {
  assert.equal(resolveProductCatalogHash("#producto-combo-regalo", products), 26);
  assert.equal(resolveProductCatalogHash("#producto-0", products), 1);
  assert.equal(resolveProductCatalogHash("#producto-anillo-mujer", products), "ambiguous");
});

test("handles removed items, malformed links and other fragments", () => {
  assert.equal(resolveProductCatalogHash("#producto-id%3Agone", products), "missing");
  assert.equal(resolveProductCatalogHash("#producto-%ZZ", products), "missing");
  assert.equal(resolveProductCatalogHash("#contacto", products), null);
});
