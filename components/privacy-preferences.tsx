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
        <p>Usamos tecnologías necesarias para el carrito y estadísticas opcionales para medir visitas e interacciones. Las estadísticas están habilitadas por defecto; podés desactivarlas sin afectar tus compras.</p>
        <p role="status">Estado: {choice === "loading" ? "Cargando preferencia…" : choice === "rejected" ? "Estadísticas desactivadas" : "Estadísticas activadas"}</p>
      </div>
      <div className={styles.actions}>
        <button type="button" aria-pressed={choice === "rejected"} onClick={() => setAnalyticsChoice("rejected")}>Desactivar estadísticas</button>
        <button type="button" aria-pressed={choice !== "loading" && choice !== "rejected"} onClick={() => setAnalyticsChoice("accepted")}>Activar estadísticas</button>
      </div>
    </section>
  );
}
