"use client";

// Desktop-only extras whose JS should not even be fetched on phones:
// the canvas starfield (mouse-repulsion, useless on touch) and the left
// preview rail (hidden below 1360px). Each chunk loads only after a
// matchMedia check passes, so mobile never downloads or hydrates them.
// Desktop behaviour/visuals are unchanged once mounted.

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const InteractiveBackground = dynamic(() => import("./InteractiveBackground"), {
  ssr: false,
});
const PreviewRail = dynamic(() => import("./PreviewRail"), { ssr: false });

function useMedia(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const sync = () => setMatches(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [query]);
  return matches;
}

export function DesktopBackground() {
  const show = useMedia(
    "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  return show ? <InteractiveBackground /> : null;
}

export function DesktopPreviewRail() {
  const show = useMedia("(min-width: 1360px) and (pointer: fine)");
  return show ? <PreviewRail /> : null;
}
