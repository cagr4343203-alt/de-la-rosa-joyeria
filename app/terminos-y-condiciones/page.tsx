import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Información sobre consultas, pedidos, precios, promociones y reservas de Dela Rosa Joyería.",
  alternates: {canonical: "/terminos-y-condiciones"},
  openGraph: {title: "Términos y condiciones · Dela Rosa Joyería",url: "/terminos-y-condiciones",type: "website"},
};

export default function TermsPage() {
  return <LegalPage title="Términos y condiciones">
    <p>Este sitio pertenece a Dela Rosa Joyería y Relojería, en Encarnación, Paraguay, y permite explorar productos, preparar consultas y solicitar reservas.</p>
    <section><h2>Catálogo y pedidos</h2><p>Podés elegir artículos, agregar o quitar cantidades del carrito y revisar tu selección antes de enviarla por WhatsApp. El envío del mensaje constituye una solicitud de consulta, no un cobro automático ni una confirmación definitiva de compra. El equipo te indicará disponibilidad, características, precio y las condiciones correspondientes antes de que confirmes tu pedido.</p></section>
    <section><h2>Precios, promociones y pagos</h2><p>Los precios visibles se expresan en guaraníes. Cuando un artículo indica «Consultar precio», solicitá su cotización. Las promociones aplican según sus condiciones y vigencia. Confirmá con el equipo el importe final, los medios de pago y cualquier cargo adicional antes de pagar. Las ofertas publicadas se sujetan a la normativa de defensa del consumidor.</p></section>
    <section><h2>Reservas</h2><p>La solicitud de perforación enviada por WhatsApp queda pendiente hasta que el personal confirme el servicio y horario. Consultá las condiciones, cuidados y cualquier requisito aplicable antes de reservar.</p></section>
    <section><h2>Entregas, garantías y datos personales</h2><p>Consultá nuestras páginas de <Link href="/envios-y-entregas">envíos y entregas</Link>, <Link href="/garantias-y-devoluciones">garantías y devoluciones</Link> y <Link href="/privacidad">política de privacidad</Link> para conocer información complementaria.</p></section>
    <section><h2>Derechos del consumidor</h2><p>Se aplicará la normativa paraguaya pertinente, incluida la <a href="https://www.bacn.gov.py/leyes-paraguayas/897/ley-n-1334--de-defensa-del-consumidor-y-del-usuario" target="_blank" rel="noreferrer">Ley 1334/98</a> y, cuando corresponda, la <a href="https://www.bacn.gov.py/leyes-paraguayas/961/ley-n-4868-comercio-" target="_blank" rel="noreferrer">Ley 4868/13</a>. Estos términos no restringen los derechos reconocidos por la ley. También podés consultar a la <a href="https://www.sedeco.gov.py/" target="_blank" rel="noreferrer">Secretaría de Defensa del Consumidor y el Usuario (SEDECO)</a>.</p></section>
  </LegalPage>;
}
