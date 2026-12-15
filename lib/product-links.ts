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

type DetailProduct = Pick<Product, "id" | "growthSlug" | "name">;
const DETAIL_ID_MARKER = "--id--";
function safeSlug(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 110) || "joya";
}

export function productDetailSlug(product: DetailProduct) {
  return `${safeSlug(product.growthSlug?.trim() || product.name)}${DETAIL_ID_MARKER}${encodeURIComponent(String(product.id))}`;
}

export function productDetailPath(product: DetailProduct) {
  return `/producto/${productDetailSlug(product)}`;
}

export function indexableProduct(product: DetailProduct) {
  // Sanity public products carry their persistent document ID and CMS slug.
  // Local emergency fallback records must not take up permanent index entries.
  return typeof product.id === "string" && Boolean(product.id.trim() && product.growthSlug?.trim());
}

export function resolveProductDetail<T extends DetailProduct>(rawSlug: string, products: readonly T[]) {
  let slug: string;
  try { slug = decodeURIComponent(rawSlug).trim(); } catch { return { kind: "missing" } as const; }
  if (!slug) return { kind: "missing" } as const;
  const marker = slug.indexOf(DETAIL_ID_MARKER);
  if (marker >= 0) {
    const id = slug.slice(marker + DETAIL_ID_MARKER.length);
    if (!id) return { kind: "missing" } as const;
    const matches = products.filter((product) => String(product.id) === id);
    return matches.length === 1 ? { kind: "found", product: matches[0], legacy: false } as const : { kind: "missing" } as const;
  }
  const normalized = slug.toLocaleLowerCase("es");
  const matches = products.filter((product) => product.growthSlug?.trim().toLocaleLowerCase("es") === normalized);
  if (matches.length === 1) return { kind: "found", product: matches[0], legacy: true } as const;
  if (matches.length > 1) return { kind: "ambiguous", products: matches } as const;
  return { kind: "missing" } as const;
}
