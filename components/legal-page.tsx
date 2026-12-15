import Link from "next/link";
import { getSiteSettings } from "@/sanity/lib/site-content";
import { whatsappHref } from "@/lib/store";
import styles from "@/app/privacidad/privacy.module.css";

export async function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <article className={styles.page}>
      <span className="kicker">Dela Rosa Joyería · Información legal</span>
      <h1>{title}</h1>
      <p className={styles.date}>Última actualización: 15 de diciembre de 2026</p>
      {children}
      <section>
        <h2>Contacto</h2>
        <p>Para consultas y reclamos, comunicate por <a href={whatsappHref("Hola Dela Rosa, quisiera hacer una consulta sobre las condiciones de compra.", settings.whatsappNumber)} target="_blank" rel="noreferrer">WhatsApp oficial</a> o visitá nuestro <Link href="/ubicacion">local en Encarnación</Link>.</p>
      </section>
    </article>
  );
}
