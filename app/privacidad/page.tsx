import type { Metadata } from "next";
import Link from "next/link";
import { PrivacyPreferences } from "@/components/privacy-preferences";
import { whatsappHref } from "@/lib/store";
import { getSiteSettings } from "@/sanity/lib/site-content";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo Dela Rosa Joyería trata los datos personales y las cookies de su sitio web.",
  alternates: { canonical: "/privacidad" },
  openGraph: { title: "Política de privacidad · Dela Rosa Joyería", description: "Información y preferencias sobre el tratamiento de tus datos.", url: "/privacidad", type: "website" },
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();
  return (
    <article className={styles.page}>
      <span className="kicker">Dela Rosa Joyería</span>
      <h1>Política de privacidad</h1>
      <p className={styles.date}>Última actualización: 15 de diciembre de 2026</p>
      <p>Esta política explica cómo se utiliza la información al visitar <strong>delarosajoyeria.com</strong>, consultar productos o solicitar una reserva. Dela Rosa Joyería y Relojería atiende en {settings.address}.</p>

      <section>
        <h2>1. Datos que podés compartir</h2>
        <p>Podés explorar el catálogo sin crear una cuenta. Si iniciás una consulta o pedido por WhatsApp, compartís voluntariamente tu número, los productos elegidos y los datos que incluyas en tu mensaje. El formulario de reserva prepara un mensaje con tu nombre, servicio, fecha, horario y observaciones; se envía mediante WhatsApp cuando decidís continuar. Evitá incluir contraseñas, datos bancarios o información sensible en el buscador o mensajes.</p>
      </section>
      <section>
        <h2>2. Para qué se utilizan</h2>
        <p>Para responder consultas, confirmar disponibilidad y precios, coordinar pedidos y reservas y brindar atención al cliente. Las herramientas estadísticas opcionales permiten entender el uso de la web y mejorar la experiencia. Si recibís comunicaciones promocionales, podés solicitar dejar de recibirlas por el mismo canal.</p>
      </section>
      <section>
        <h2>3. Cookies y almacenamiento local</h2>
        <p>El carrito conserva tu selección en el navegador. Al preparar un enlace de pedido, el sistema Growth puede asociar un identificador técnico del navegador con los productos y cantidades seleccionados; quien tenga ese enlace podrá consultar su resumen. No lo compartas públicamente si querés mantener tu selección privada. Estas funciones y el registro de tus preferencias de privacidad son independientes de las estadísticas.</p>
        <p>Mientras las estadísticas estén habilitadas, Google Analytics y Growth Agency pueden registrar páginas visitadas, dispositivo o navegador, ubicación aproximada, origen de la visita, búsquedas e interacciones con productos, carrito y botones de contacto. Utilizan cookies o identificadores del navegador y de sesión para producir informes. Las estadísticas están habilitadas de forma predeterminada. Podés desactivarlas en cualquier momento, sin perder el acceso al catálogo, carrito o reservas.</p>
        <PrivacyPreferences />
        <p>Más detalles en nuestra <Link href="/cookies">política de cookies</Link>. También podés eliminar cookies y datos del sitio desde los ajustes del navegador. Esto puede borrar tu carrito o tus preferencias. Consultá <a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noreferrer">cómo Google utiliza los datos de sitios que usan sus servicios</a> y, si querés, el <a href="https://tools.google.com/dlpage/gaoptout?hl=es" target="_blank" rel="noreferrer">complemento de inhabilitación de Google Analytics</a>.</p>
      </section>
      <section>
        <h2>4. Servicios de terceros</h2>
        <p>La web utiliza proveedores de alojamiento y gestión técnica, incluidos Vercel, Sanity y Growth (con infraestructura de Supabase). Estos servicios pueden tratar datos técnicos necesarios para el funcionamiento y la seguridad del sitio, incluso en servidores fuera de Paraguay. Los enlaces a WhatsApp, Instagram, Facebook, TikTok y Google Maps abren servicios independientes, sujetos a sus propias políticas de privacidad. Una consulta por WhatsApp se procesa conforme a las condiciones de esa plataforma.</p>
        <p>Más información: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noreferrer">Privacidad de WhatsApp</a> y <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">Privacidad de Google</a>.</p>
      </section>
      <section>
        <h2>5. Conservación y seguridad</h2>
        <p>Los datos necesarios para atender consultas y pedidos pueden conservarse durante el tiempo necesario para gestionar la relación comercial y atender obligaciones legales. Los datos técnicos y las estadísticas se sujetan a la configuración y los plazos de los proveedores. La web utiliza HTTPS para proteger la comunicación; ningún servicio en Internet puede garantizar seguridad absoluta.</p>
      </section>
      <section>
        <h2>6. Tus derechos y contacto</h2>
        <p>Podés solicitar acceso, rectificación o eliminación de tus datos personales cuando corresponda, así como oponerte a usos promocionales y desactivar las estadísticas. Para solicitudes sobre privacidad, contactá a Dela Rosa por su <a href={whatsappHref("Hola Dela Rosa, quisiera consultar sobre la privacidad de mis datos.", settings.whatsappNumber)} target="_blank" rel="noreferrer">WhatsApp oficial</a> o visitá la <Link href="/ubicacion">página de ubicación y contacto</Link>.</p>
      </section>
      <section>
        <h2>7. Cambios de esta política</h2>
        <p>La política podrá actualizarse cuando cambien los servicios o las prácticas del sitio. La versión vigente estará disponible desde el pie de página.</p>
      </section>
    </article>
  );
}
