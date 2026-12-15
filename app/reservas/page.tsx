import { ReservationPageContent } from "@/components/reservation-page-content";
import {
  getReservationContent,
  getSiteSettings,
} from "@/sanity/lib/site-content";

export const metadata = {
  title: "Perforación de oreja en Encarnación",
  description: "Solicitá una reserva para perforación de oreja en Dela Rosa Joyería, Encarnación. Elegí fecha y horario y confirmá tu cita con el equipo por WhatsApp.",
  alternates: { canonical: "/reservas" },
  openGraph: {
    title: "Perforación de oreja en Encarnación · Dela Rosa Joyería",
    description: "Reservá tu perforación de oreja en Dela Rosa Joyería, Encarnación.",
    url: "/reservas",
    type: "website" as const,
    images: ["/dela-rosa-google-preview.png"],
  },
};

export default async function ReservationsPage() {
  const [content, settings] = await Promise.all([
    getReservationContent(),
    getSiteSettings(),
  ]);

  return (
    <ReservationPageContent
      content={content}
      whatsappNumber={settings.whatsappNumber}
    />
  );
}
