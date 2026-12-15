import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/product-detail";
import { getProducts } from "@/sanity/lib/products";

import type { Metadata } from "next";
import { BRAND_PREVIEW_URL, SITE_NAME } from "@/lib/seo";

export async function generateMetadata({ params }: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const { slug } = await params;
  const requested = decodeURIComponent(slug).trim().toLocaleLowerCase("es");
  const matches = (await getProducts()).filter((item) => item.growthSlug?.trim().toLocaleLowerCase("es") === requested);
  // A reused slug must not be indexed under the wrong piece.
  if (matches.length !== 1) return {robots: {index: false, follow: true}};
  const product = matches[0];
  const canonical = `/producto/${encodeURIComponent(product.growthSlug!)}`;
  const title = product.name;
  const description = product.description?.trim().replace(/\s+/g, " ").slice(0, 150) || `${product.name}. Consultá disponibilidad y material en Dela Rosa Joyería, Encarnación.`;
  const image = product.image || BRAND_PREVIEW_URL;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {title: `${title} · ${SITE_NAME}`, description, url: canonical, type: "website", siteName: SITE_NAME, locale: "es_PY", images: [{url: image, alt: title}]},
    twitter: {card: "summary_large_image", title: `${title} · ${SITE_NAME}`, description, images:[image]},
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const requestedSlug = decodeURIComponent(slug)
    .trim()
    .toLocaleLowerCase("es");

  const products = await getProducts();

  const product = products.find(
    (item) =>
      item.growthSlug?.trim().toLocaleLowerCase("es") ===
      requestedSlug,
  );

  if (!product) {
    notFound();
  }

  const sameCategory = products.filter(
    (item) =>
      item.id !== product.id &&
      item.category === product.category,
  );

  const sameMaterial = products.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      item.material === product.material,
  );

  const others = products.filter(
    (item) =>
      item.id !== product.id &&
      item.category !== product.category &&
      item.material !== product.material,
  );

  const recommendedProducts = [
    ...sameCategory,
    ...sameMaterial,
    ...others,
  ].slice(0, 3);

  return (
    <ProductDetail
      product={product}
      recommendedProducts={recommendedProducts}
    />
  );
}
