"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  type AnalyticsChoice,
  readAnalyticsChoice,
  setAnalyticsChoice,
  subscribeAnalyticsChoice,
} from "@/lib/privacy-preferences";
import styles from "./privacy-preferences.module.css";

export function useAnalyticsChoice() {
  return useSyncExternalStore<AnalyticsChoice | "loading">(subscribeAnalyticsChoice, readAnalyticsChoice, () => "loading");
}

export function PrivacyPreferences({ banner = false }: { banner?: boolean }) {
  const choice = useAnalyticsChoice();
  if (banner && choice !== "pending") return null;
  if (banner) return (
    <aside className={styles.banner} aria-label="Preferencias de privacidad">
      <div className={styles.bannerHeading}>
        <strong>Cookies y estadísticas</strong>
        <Link href="/cookies">Más información</Link>
      </div>
      <p>Las estadísticas son opcionales. Elegí si querés permitirlas.</p>
      <div className={styles.actions}>
        <button type="button" onClick={() => setAnalyticsChoice("rejected")}>Rechazar</button>
        <button type="button" onClick={() => setAnalyticsChoice("accepted")}>Aceptar</button>
      </div>
    </aside>
  );

  return (
    <section className={styles.preferences} aria-label="Preferencias de privacidad">
      <div>
        <strong>Preferencias de estadísticas</strong>
        <p>Usamos cookies y tecnologías similares para el carrito y, con tu permiso, para medir visitas e interacciones. Podés rechazar las estadísticas y seguir comprando normalmente.</p>
        <p role="status">Estado: {choice === "accepted" ? "Estadísticas aceptadas" : choice === "rejected" ? "Estadísticas rechazadas" : "Todavía no elegiste; las estadísticas están desactivadas."}</p>
      </div>
      <div className={styles.actions}>
        <button type="button" aria-pressed={choice === "rejected"} onClick={() => setAnalyticsChoice("rejected")}>Rechazar estadísticas</button>
        <button type="button" aria-pressed={choice === "accepted"} onClick={() => setAnalyticsChoice("accepted")}>Aceptar estadísticas</button>
      </div>
    </section>
  );
}
