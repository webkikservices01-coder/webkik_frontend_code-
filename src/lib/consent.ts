// Cookie-consent plumbing shared by the banner and the tags in index.html.
// index.html sets Google Consent Mode defaults to "denied" and tells the Meta Pixel
// to "revoke" before either loads; the functions below flip them once the visitor chooses.

export const CONSENT_KEY = "webkik-cookie-consent";
export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
    __PRERENDER__?: boolean;
  }
}

export function getStoredConsent(): ConsentChoice | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    /* storage blocked: the choice simply applies to this page view */
  }

  const state = choice === "granted" ? "granted" : "denied";
  // GTM/Consent Mode reads commands from dataLayer in "arguments" form.
  window.dataLayer = window.dataLayer || [];
  (function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  })("consent", "update", {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  });

  window.fbq?.("consent", choice === "granted" ? "grant" : "revoke");
}
