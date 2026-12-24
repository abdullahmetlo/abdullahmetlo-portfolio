// Phone/coarse-pointer only animation deferral. Desktop (fine pointer,
// >=768px) behaviour is unchanged: callers check isCoarseOrSmall() and
// keep their existing immediate timers there.
export function isCoarseOrSmall(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(max-width: 767px)").matches
  );
}

// Run cb when the browser is idle (after first paint / hydration work),
// with a timeout fallback so it still starts promptly.
export function whenIdle(cb: () => void): () => void {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    const id = window.requestIdleCallback(cb, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(cb, 300);
  return () => clearTimeout(id);
}

// On coarse/small screens, only run `tick` on an interval while the
// element with `id` is on screen and the tab is visible. Returns cleanup.
export function visibleInterval(
  id: string,
  ms: number,
  tick: () => void
): () => void {
  let timer: ReturnType<typeof setInterval> | null = null;
  let onScreen = false;
  const sync = () => {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && timer === null) timer = setInterval(tick, ms);
    if (!shouldRun && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };
  const el = document.getElementById(id);
  const observer = el
    ? new IntersectionObserver(
        (entries) => {
          onScreen = entries.some((e) => e.isIntersecting);
          sync();
        },
        { rootMargin: "80px" }
      )
    : null;
  if (el && observer) observer.observe(el);
  else onScreen = true;
  document.addEventListener("visibilitychange", sync);
  sync();
  return () => {
    if (timer !== null) clearInterval(timer);
    observer?.disconnect();
    document.removeEventListener("visibilitychange", sync);
  };
}
