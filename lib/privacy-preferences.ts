"use client";

export const COOKIE_PREFERENCE_KEY = "delaRosaAnalyticsConsentV1";
const CHANGE = "dela:privacy-change";
export type AnalyticsChoice = "accepted" | "rejected" | "pending";
let temporaryChoice: AnalyticsChoice = "pending";

export function readAnalyticsChoice(): AnalyticsChoice {
  if (typeof window === "undefined") return "pending";
  if (temporaryChoice !== "pending") return temporaryChoice;
  try {
    const value = window.localStorage.getItem(COOKIE_PREFERENCE_KEY);
    return value === "accepted" || value === "rejected" ? value : "pending";
  } catch {
    return "rejected";
  }
}

export function analyticsAllowed() {
  return typeof window !== "undefined" && readAnalyticsChoice() !== "rejected";
}

function syncGoogleFlag() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;
  if (id && typeof window !== "undefined") {
    (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = !analyticsAllowed();
  }
}

function clearAnalyticsStorage() {
  try { window.sessionStorage.removeItem("delaRosaGrowthSessionId"); } catch {}
  // The visitor ID can be necessary for an existing short order link. Leave
  // functional cart and order storage untouched.
  try {
    const host = window.location.hostname;
    const domains = ["", host, `.${host}`];
    for (const raw of document.cookie.split(";")) {
      const name = raw.trim().split("=")[0];
      if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name.startsWith("_gat")) {
        for (const domain of domains) {
          document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
        }
      }
    }
  } catch {}
}

export function setAnalyticsChoice(choice: Exclude<AnalyticsChoice, "pending">) {
  if (typeof window === "undefined") return;
  temporaryChoice = choice;
  try {
    window.localStorage.setItem(COOKIE_PREFERENCE_KEY, choice);
    temporaryChoice = "pending";
  } catch { /* Choice still applies during this page visit. */ }
  syncGoogleFlag();
  if (choice === "rejected") clearAnalyticsStorage();
  window.dispatchEvent(new Event(CHANGE));
}

export function subscribeAnalyticsChoice(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_PREFERENCE_KEY || event.key === null) {
      temporaryChoice = "pending";
      syncGoogleFlag();
      if (!analyticsAllowed()) clearAnalyticsStorage();
      listener();
    }
  };
  window.addEventListener(CHANGE, listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE, listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function initialAnalyticsChoice(): AnalyticsChoice {
  return "pending";
}
