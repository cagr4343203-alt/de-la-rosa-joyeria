"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  initialAnalyticsChoice,
  readAnalyticsChoice,
  setAnalyticsChoice,
  subscribeAnalyticsChoice,
} from "@/lib/privacy-preferences";
import styles from "./privacy-preferences.module.css";

export function useAnalyticsChoice() {
  return useSyncExternalStore(subscribeAnalyticsChoice, readAnalyticsChoice, initialAnalyticsChoice);
}

export function PrivacyPreferences({ banner = false }: { banner?: boolean }) {
  const choice = useAnalyticsChoice();
  if (banner && choice !== "pending") return null;

  return (
    <section className={banner ? styles.banner : styles.preferences} aria-label="Preferencias de privacidad">
      <div>
        <strong>{banner ? "Tu privacidad es importante" : "Preferencias de estadísticas"}</strong>
        <p>Usamos cookies y tecnologías similares para el carrito y, con tu permiso, para medir visitas e interacciones. Podés rechazar las estadísticas y seguir comprando normalmente.</p>
        {banner ? <Link href="/privacidad">Política de privacidad</Link> :
          <p role="status">Estado: {choice === "accepted" ? "Estadísticas aceptadas" : choice === "rejected" ? "Estadísticas rechazadas" : "Todavía no elegiste; las estadísticas están desactivadas."}</p>}
      </div>
      <div className={styles.actions}>
        <button type="button" aria-pressed={choice === "rejected"} onClick={() => setAnalyticsChoice("rejected")}>Rechazar estadísticas</button>
        <button type="button" aria-pressed={choice === "accepted"} onClick={() => setAnalyticsChoice("accepted")}>Aceptar estadísticas</button>
      </div>
    </section>
  );
}
