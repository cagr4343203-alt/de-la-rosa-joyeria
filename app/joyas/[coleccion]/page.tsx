import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCatalog } from "@/components/product-catalog";
import { SeoCollectionLinks } from "@/components/seo-collection-links";
import { getGrowthMaterials } from "@/lib/growth-api";
import { BRAND_PREVIEW_URL, SITE_NAME } from "@/lib/seo";
import { collectionProducts, getSeoCollection, seoCollectionHref } from "@/lib/seo-collections";
import { getProducts } from "@/sanity/lib/products";
import styles from "./collection.module.css";

type Props = { params: Promise<{ coleccion: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { coleccion } = await params;
  const collection = getSeoCollection(coleccion);
  if (!collection || !collectionProducts(await getProducts(), collection).length) return {robots: {index: false, follow: false}};
  const href = seoCollectionHref(collection.slug);
  const title = `${collection.title} · ${SITE_NAME}`;
  return {
    title: collection.title,
    description: collection.description,
    alternates: { canonical: href },
    openGraph: { title, description: collection.description, url: href, type: "website", locale: "es_PY", siteName: SITE_NAME, images: [BRAND_PREVIEW_URL] },
    twitter: { card: "summary_large_image", title, description: collection.description, images: [BRAND_PREVIEW_URL] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { coleccion } = await params;
  const collection = getSeoCollection(coleccion);
  if (!collection) notFound();
  const [products, materials] = await Promise.all([getProducts(), getGrowthMaterials()]);
  const filtered = collectionProducts(products, collection);
  if (!filtered.length) notFound();
  return <>
    <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
      <Link href="/">Inicio</Link><span aria-hidden="true">/</span>
      <Link href="/productos">Productos</Link><span aria-hidden="true">/</span>
      <span aria-current="page">{collection.label}</span>
    </nav>
    <ProductCatalog products={filtered} managedMaterials={materials} title={collection.heading} introduction={collection.introduction} />
    <div className={styles.visit}>
      <p>Consultá disponibilidad y precio final con Dela Rosa Joyería en Encarnación, Paraguay.</p>
      <Link href="/ubicacion">Visitá nuestro local</Link><Link href="/productos">Ver todo el catálogo</Link>
    </div>
    <SeoCollectionLinks products={products} current={collection.slug} />
  </>;
}
