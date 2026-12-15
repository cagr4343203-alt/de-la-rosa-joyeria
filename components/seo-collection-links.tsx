import Link from "next/link";
import type { Product } from "@/lib/store";
import { availableSeoCollections, seoCollectionHref } from "@/lib/seo-collections";
import styles from "./seo-collection-links.module.css";

export function SeoCollectionLinks({ products, current }: { products: Product[]; current?: string }) {
  const collections = availableSeoCollections(products).filter((collection) => collection.slug !== current);
  if (!collections.length) return null;
  return (
    <nav className={styles.links} aria-label="Explorar joyas por colección">
      <h2>{current ? "Explorá otras colecciones" : "Joyas y relojes en Encarnación"}</h2>
      <div>
        {collections.map((collection) => <Link key={collection.slug} href={seoCollectionHref(collection.slug)}>{collection.label}</Link>)}
        <Link href="/reservas">Perforación de oreja</Link>
        <Link href="/productos">Todo el catálogo</Link>
      </div>
    </nav>
  );
}
