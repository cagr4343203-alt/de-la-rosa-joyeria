import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/sanity/lib/products";
import { BRAND_PREVIEW_URL, SITE_NAME, SITE_URL } from "@/lib/seo";
import { indexableProduct, productDetailPath, productDetailSlug, resolveProductDetail } from "@/lib/product-links";
import styles from "./product-choice.module.css";

type Props = { params: Promise<{ slug: string }> };

function textDescription(product: { name: string; description?: string; material?: string }) {
  const text = product.description?.replace(/\s+/g, " ").trim();
  return text || `${product.name}${product.material ? ` · ${product.material}` : ""}. Consultá disponibilidad con Dela Rosa Joyería, Encarnación.`;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resolution = resolveProductDetail(slug, await getProducts());
  if (resolution.kind !== "found") return {
    title: resolution.kind === "ambiguous" ? "Elegí el producto correcto" : "Producto no disponible",
    robots: {index: false, follow: true},
  };
  const product = resolution.product;
  const canonical = productDetailPath(product);
  const material = product.material && product.material !== "Material a confirmar" && !product.name.toLowerCase().includes(product.material.toLowerCase()) ? ` · ${product.material}` : "";
  const pageTitle = `${product.name}${material} en Encarnación`;
  const title = `${pageTitle} · ${SITE_NAME}`;
  const description = `${textDescription(product).slice(0, 125)} · Dela Rosa, Encarnación.`;
  const image = product.image || BRAND_PREVIEW_URL;
  return {
    title: pageTitle,
    description,
    alternates: { canonical },
    robots: { index: indexableProduct(product), follow: true },
    openGraph: {title, description, url: canonical, type: "website", siteName: SITE_NAME, locale: "es_PY", images: [{url: image, alt: product.name}]},
    twitter: {card: "summary_large_image", title, description, images:[image]},
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const products = await getProducts();
  const resolution = resolveProductDetail(slug, products);
  if (resolution.kind === "missing") notFound();

  if (resolution.kind === "ambiguous") {
    return <section className={styles.choice}>
      <span className="kicker">Catálogo Dela Rosa</span>
      <h1>Elegí la pieza que buscás</h1>
      <p>Hay varios productos con este nombre. Revisá sus fotos y detalles para elegir el correcto.</p>
      <div className="featured-grid">
        {resolution.products.map((product) => <ProductCard key={String(product.id)} product={product} />)}
      </div>
      <Link className="text-link" href="/productos">Volver al catálogo completo</Link>
    </section>;
  }
  const product = resolution.product;
  const canonical = productDetailPath(product);
  let incoming = slug;
  try { incoming = decodeURIComponent(slug); } catch {}
  if (resolution.legacy || incoming !== decodeURIComponent(productDetailSlug(product))) redirect(canonical);

  const sameCategory = products.filter((item) => item.id !== product.id && item.category === product.category);
  const sameMaterial = products.filter((item) => item.id !== product.id && item.category !== product.category && item.material === product.material);
  const others = products.filter((item) => item.id !== product.id && item.category !== product.category && item.material !== product.material);
  const recommendedProducts = [...sameCategory, ...sameMaterial, ...others].slice(0, 3);

  const url = `${SITE_URL}${canonical}`;
  const imageUrls = Array.from(new Set([product.image, ...(product.images ?? []).map((image) => image.src)].filter(Boolean))).map((image) => new URL(image, SITE_URL).toString());
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: textDescription(product),
    url,
    image: imageUrls,
    category: product.category,
    material: product.material === "Material a confirmar" ? undefined : product.material,
    ...(Number.isFinite(product.price) && product.price > 0
      ? {offers: {"@type": "Offer", priceCurrency: "PYG", price: product.price, url, seller: {"@type": "Organization", name: SITE_NAME}, ...(product.status === "outOfStock" ? {availability: "https://schema.org/OutOfStock"} : {})}}
      : {}),
  };

  return <>
    {indexableProduct(product) && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, "\\u003c")}} />}
    <ProductDetail key={String(product.id)} product={product} recommendedProducts={recommendedProducts} />
  </>;
}
