import type { MetadataRoute } from "next";
import { availableSeoCollections, seoCollectionHref } from "@/lib/seo-collections";
import { indexableProduct, productDetailPath } from "@/lib/product-links";
import { getProducts } from "@/sanity/lib/products";
import { INDEXABLE_ROUTES, SITE_URL } from "@/lib/seo";

const priorities: Record<(typeof INDEXABLE_ROUTES)[number], number> = {
  "": 1,
  "/productos": 0.9,
  "/combos": 0.8,
  "/nosotros": 0.7,
  "/reservas": 0.8,
  "/ubicacion": 0.8,
  "/terminos-y-condiciones": 0.3,
  "/privacidad": 0.3,
  "/garantias-y-devoluciones": 0.3,
  "/envios-y-entregas": 0.3,
  "/cookies": 0.3,
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const ordinary: MetadataRoute.Sitemap = INDEXABLE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/productos" ? "daily" : "weekly",
    priority: priorities[route],
  }));
  const products = await getProducts();
  const collections = availableSeoCollections(products);
  const productRoutes = [...new Set(products.filter(indexableProduct).map(productDetailPath))].map((route) => ({url: `${SITE_URL}${route}`, changeFrequency: "weekly" as const, priority: 0.6}));
  return [...ordinary, ...collections.map((collection) => ({ url: `${SITE_URL}${seoCollectionHref(collection.slug)}`, changeFrequency: "weekly" as const, priority: 0.8 })), ...productRoutes];
}
