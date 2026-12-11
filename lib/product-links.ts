import type { Product } from "./store";

type LinkableProduct = Pick<Product, "id" | "growthSlug">;

const PRODUCT_ANCHOR_PREFIX = "producto-";
const ID_PREFIX = "id:";

export function productAnchorId(product: LinkableProduct): string {
  return PRODUCT_ANCHOR_PREFIX + ID_PREFIX + String(product.id);
}

export function productCatalogHash(product: LinkableProduct): string {
  return "#" + encodeURIComponent(productAnchorId(product));
}

export function resolveProductCatalogHash(
  hash: string,
  products: readonly LinkableProduct[],
): number | "ambiguous" | "missing" | null {
  if (!hash.startsWith("#" + PRODUCT_ANCHOR_PREFIX)) return null;

  let anchor: string;
  try {
    anchor = decodeURIComponent(hash.slice(PRODUCT_ANCHOR_PREFIX.length + 1));
  } catch {
    return "missing";
  }

  if (anchor.startsWith(ID_PREFIX)) {
    const id = anchor.slice(ID_PREFIX.length);
    const index = products.findIndex((product) => String(product.id) === id);
    return index < 0 ? "missing" : index;
  }

  // Old links used the Sanity slug (or ID for products without a slug).
  const matches = products.flatMap((product, index) =>
    (product.growthSlug || String(product.id)) === anchor ? [index] : [],
  );
  if (matches.length > 1) return "ambiguous";
  return matches[0] ?? "missing";
}
