"use client";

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

export function PrivacyPreferences() {
  const choice = useAnalyticsChoice();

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
