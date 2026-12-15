import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Garantías y devoluciones",
  description: "Cómo consultar garantías, cambios y devoluciones en Dela Rosa Joyería.",
  alternates: {canonical: "/garantias-y-devoluciones"},
  openGraph: {title: "Garantías y devoluciones · Dela Rosa Joyería",url: "/garantias-y-devoluciones",type: "website"},
};

export default function ReturnsPage() {
  return <LegalPage title="Garantías y devoluciones">
    <p>Las condiciones concretas de garantía o cambio comercial dependen del artículo o servicio y deben aclararse antes de la compra. Esta información no limita los derechos legales del consumidor.</p>
    <section><h2>Garantías</h2><p>Consultá la cobertura, duración, requisitos y responsable de la garantía de la pieza o reloj elegido. Conservá el comprobante de compra y la constancia de garantía cuando corresponda. Si recibís un producto con defecto o diferente al acordado, comunicate con el equipo para presentar tu reclamo y obtener orientación sobre la solución aplicable.</p></section>
    <section><h2>Cambios y devoluciones</h2><p>Antes de comprar, consultá las condiciones de cambio comercial de tu producto. Para compras a distancia que se rijan por la Ley 4868/13, el artículo 30 contempla el derecho de retracto en un plazo de cinco días hábiles desde la recepción, si el bien o servicio no se usó ni se deterioró, sujeto a las condiciones y excepciones del artículo 31, entre ellas los productos personalizados. Se respetarán asimismo los demás derechos legales aplicables.</p></section>
    <section><h2>Cómo solicitar atención</h2><p>Informá el número o comprobante de compra, el artículo y el motivo de la solicitud. Si es útil podés adjuntar fotos del producto. El equipo te indicará el procedimiento que corresponda, sin perjuicio de los plazos, reembolsos y derechos previstos por la legislación aplicable. No incluyas datos bancarios ni documentación innecesaria en el mensaje inicial.</p></section>
    <section><h2>Normativa</h2><p>Consultá la <a href="https://www.bacn.gov.py/leyes-paraguayas/961/ley-n-4868-comercio-" target="_blank" rel="noreferrer">Ley de Comercio Electrónico</a> y la <a href="https://www.bacn.gov.py/leyes-paraguayas/897/ley-n-1334--de-defensa-del-consumidor-y-del-usuario" target="_blank" rel="noreferrer">Ley de Defensa del Consumidor</a>.</p></section>
  </LegalPage>;
}
