import { lazy, Suspense, useEffect, useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import CookieConsent from "@/components/CookieConsent";
import PrerenderSwap from "@/components/PrerenderSwap";
import SeoHead from "@/seo/SeoHead";
import { Outlet } from "react-router-dom";

// The chatbot pulls in a lot of code (markdown renderer, AI client, speech, storage). It is a floating
// button, not page content, so it loads once the browser is idle instead of during first render.
const ChatbotWidget = lazy(() => import("@/components/ChatbotWidget"));

function DeferredChatbot() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__PRERENDER__) return; // never part of the static snapshot
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const go = () => setReady(true);
    const id = w.requestIdleCallback ? w.requestIdleCallback(go, { timeout: 4000 }) : window.setTimeout(go, 2500);
    return () => (w.requestIdleCallback ? w.cancelIdleCallback?.(id) : window.clearTimeout(id));
  }, []);
  return ready ? (
    <Suspense fallback={null}>
      <ChatbotWidget />
    </Suspense>
  ) : null;
}

export default function Layout() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <SeoHead />
      <PrerenderSwap />
      <Outlet />
      <DeferredChatbot />
      <CookieConsent />
    </ThemeProvider>
  );
}
