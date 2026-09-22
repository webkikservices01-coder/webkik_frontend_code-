import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStoredConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.__PRERENDER__) return; // never bake the banner into static HTML
    setVisible(getStoredConsent() === null);
  }, []);

  if (!visible) return null;

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[200] mx-auto max-w-3xl rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xl dark:border-neutral-800 dark:bg-neutral-900 md:bottom-5 md:p-5"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          We use cookies from Google Analytics, Google Tag Manager and the Meta Pixel to understand how visitors use
          this site and to measure our ads. You can accept or decline; the site works either way. See our{" "}
          <Link to="/privacy-policy/" className="font-semibold text-[#E30A5C] underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="rounded-lg bg-[#E30A5C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#c9094f]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
