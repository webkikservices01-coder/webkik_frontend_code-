import { useEffect, useState, type ReactNode } from "react";

/**
 * Progressive first render.
 *
 * On a first page load the static (prerendered) copy of the page is already on screen. Rendering the
 * whole live React tree in one go creates a 300-800 ms main-thread block (bad for Total Blocking Time and
 * responsiveness on phones). Instead, sections wrapped in <Progressive> mount one per idle slice; when the
 * last one is in, PrerenderSwap replaces the static copy with the live page.
 *
 * On client-side navigation (no static copy), or in the prerender snapshot itself, children render at once,
 * so nothing ever pops in visibly.
 */

const queue: Array<() => void> = [];
let pumping = false;
let pending = 0;
const waiters: Array<() => void> = [];

type IdleWindow = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };

function idle(cb: () => void) {
  const w = window as IdleWindow;
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 150 });
  else window.setTimeout(cb, 16);
}

function pump() {
  if (pumping) return;
  pumping = true;
  const step = () => {
    const job = queue.shift();
    if (!job) {
      pumping = false;
      return;
    }
    job();
    idle(step);
  };
  idle(step);
}

function finished() {
  if (pending > 0) return;
  waiters.splice(0).forEach((w) => w());
}

/** Calls `cb` once every <Progressive> section has mounted (or after `timeoutMs` as a safety net). */
export function whenProgressiveDone(cb: () => void, timeoutMs = 8000) {
  let called = false;
  const once = () => {
    if (called) return;
    called = true;
    cb();
  };
  window.setTimeout(once, timeoutMs);
  if (pending === 0) once();
  else waiters.push(once);
}

export default function Progressive({ children, minHeight = 400 }: { children: ReactNode; minHeight?: number }) {
  const staged = () => typeof document !== "undefined" && !window.__PRERENDER__ && !!document.getElementById("prerender");
  const [show, setShow] = useState(() => !staged());

  useEffect(() => {
    if (show) return;
    pending++;
    queue.push(() => {
      // A plain state update (no flushSync): forcing a synchronous commit here was flagged by
      // Lighthouse as forced-reflow, since each of these commits triggers other mounted components
      // (framer-motion's whileInView etc.) to synchronously read layout right after a DOM write.
      setShow(true);
      pending--;
      finished();
    });
    pump();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return show ? <>{children}</> : <div style={{ minHeight }} />;
}
