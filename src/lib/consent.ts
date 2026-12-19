/**
 * Cookie consent state, shared by the banner, the ad loader and the
 * "Cookie-Einstellungen" link. Stored in localStorage under the same key the
 * banner has always used, so earlier choices stay valid.
 */
export const CONSENT_KEY = "dach-cookie-consent";
export const CONSENT_CHANGE_EVENT = "bruttos:consent-change";
export const CONSENT_OPEN_EVENT = "bruttos:consent-open";

export type ConsentValue = "all" | "essential";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "all" || value === "essential" ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_CHANGE_EVENT, { detail: value }));
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
