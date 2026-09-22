import { useEffect } from "react";
import { MotionGlobalConfig } from "framer-motion";
import { whenProgressiveDone } from "@/lib/progressive";

/**
 * Rendered once the live React page has committed. Replaces the static prerendered copy (which the
 * browser painted first, for a fast first paint) with the live page.
 *
 * The swap waits for two things:
 *   1. every <Progressive> section to have mounted (so the live page is complete), and
 *   2. the browser to have painted the static page's largest element (LCP). If the static page is removed
 *      before it was ever painted, the browser's Largest Contentful Paint becomes the live page's paint,
 *      which is later. Waiting keeps LCP at the first paint. (Safety net: swap anyway after 3 s.)
 *
 * Entry animations stay disabled a moment longer so the swap itself is not visible.
 */
export default function PrerenderSwap() {
  useEffect(() => {
    const pre = document.getElementById("prerender");
    if (!pre) {
      MotionGlobalConfig.skipAnimations = false;
      return;
    }

    let progressiveDone = false;
    let painted = false;
    let swapped = false;
    let observer: PerformanceObserver | undefined;

    const swap = () => {
      if (swapped) return;
      swapped = true;
      observer?.disconnect();
      pre.remove();
      document.documentElement.classList.remove("prerendered");
      window.setTimeout(() => {
        MotionGlobalConfig.skipAnimations = false;
      }, 600);
    };
    const maybeSwap = () => {
      if (progressiveDone && painted) swap();
    };

    const canObserveLcp =
      typeof PerformanceObserver !== "undefined" &&
      (PerformanceObserver.supportedEntryTypes ?? []).includes("largest-contentful-paint");

    if (canObserveLcp) {
      try {
        observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as (PerformanceEntry & { element?: Element | null })[]) {
            if (entry.element && pre.contains(entry.element)) {
              painted = true;
              // one more frame so the entry is definitely on screen before the static copy goes away
              requestAnimationFrame(maybeSwap);
              return;
            }
          }
        });
        observer.observe({ type: "largest-contentful-paint", buffered: true });
      } catch {
        painted = true;
      }
    } else {
      painted = true; // browsers without the LCP API (Safari): nothing to protect
    }

    const safety = window.setTimeout(swap, 3000);

    // two frames: let the live tree paint once (invisibly) and register its <Progressive> sections
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        whenProgressiveDone(() => {
          progressiveDone = true;
          maybeSwap();
        })
      )
    );

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      observer?.disconnect();
    };
  }, []);

  return null;
}
