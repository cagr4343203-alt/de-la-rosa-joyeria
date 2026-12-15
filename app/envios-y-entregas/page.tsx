import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Envíos y entregas",
  description: "Información para coordinar la entrega o retiro de tu pedido de Dela Rosa Joyería.",
  alternates: {canonical: "/envios-y-entregas"},
  openGraph: {title: "Envíos y entregas · Dela Rosa Joyería",url: "/envios-y-entregas",type: "website"},
};

export default function DeliveryPage() {
  return <LegalPage title="Envíos y entregas">
    <p>Los pedidos se coordinan personalmente con Dela Rosa. El carrito permite preparar la consulta y el equipo confirma disponibilidad, precio final y opciones de entrega antes de cerrar la compra.</p>
    <section><h2>Retiro en el local</h2><p>Consultá si tu pedido está disponible para retirar y acordá el horario con el equipo. Encontrá nuestra dirección y horarios de atención en la <Link href="/ubicacion">página de ubicación</Link>.</p></section>
    <section><h2>Envíos</h2><p>Si necesitás envío, indicá tu localidad o destino al consultar. La cobertura, modalidad, transportista, costo y plazo de entrega se confirmarán antes de que aceptes el pedido. No hay una tarifa ni un plazo único publicado en este sitio.</p></section>
    <section><h2>Recepción del pedido</h2><p>Verificá los productos al recibirlos. Si falta un artículo, hay daños o la entrega no coincide con lo acordado, contactá al equipo con tu comprobante de compra y los detalles. Para cambios y reclamos, consultá <Link href="/garantias-y-devoluciones">garantías y devoluciones</Link>.</p></section>
  </LegalPage>;
}
