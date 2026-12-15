import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { PrivacyPreferences } from "@/components/privacy-preferences";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Información y preferencias sobre cookies, almacenamiento local y estadísticas de Dela Rosa Joyería.",
  alternates: {canonical: "/cookies"},
  openGraph: {title: "Política de cookies · Dela Rosa Joyería",url: "/cookies",type: "website"},
};

export default function CookiesPage() {
  return <LegalPage title="Política de cookies">
    <p>Las cookies y el almacenamiento del navegador ayudan a mantener ciertas funciones y a medir la experiencia de navegación. Las estadísticas son opcionales y se habilitan por defecto; podés desactivarlas cuando quieras.</p>
    <section><h2>Funciones necesarias</h2><p>El sitio usa almacenamiento local para conservar tu carrito, recordar tu elección de privacidad y asociar un identificador técnico a los enlaces de resumen de pedido. Estas funciones permiten mantener tu selección y funcionan aunque desactives las estadísticas.</p></section>
    <section><h2>Estadísticas opcionales</h2><p>Mientras las estadísticas estén habilitadas, Google Analytics puede usar cookies de medición como _ga y _ga_*, y Growth Agency puede utilizar identificadores del navegador y de la sesión para contabilizar visitas e interacciones. Estos datos permiten analizar el uso de la página. Podés desactivar las estadísticas desde las preferencias que aparecen abajo. Al hacerlo, se detienen las mediciones futuras en este navegador; las funciones necesarias para el carrito y pedidos siguen disponibles.</p></section>
    <section><h2>Elegí tus preferencias</h2><PrivacyPreferences /><p>Podés cambiar esta opción sin costo. También podés eliminar las cookies y datos guardados mediante la configuración de tu navegador; al hacerlo, es posible que pierdas tu selección y se restablezcan las preferencias.</p></section>
    <section><h2>Información adicional</h2><p>Para conocer cómo se tratan los datos en el sitio, consultá nuestra <Link href="/privacidad">política de privacidad</Link>. Más información sobre Google en <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">cómo usa los datos de sitios asociados</a>.</p></section>
  </LegalPage>;
}
