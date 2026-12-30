"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";

export type IndicatorBox = {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
};

// Measures the active/hovered item inside a relative container so an
// absolutely-positioned pill can slide from the previous item to the
// new one (transform/width/height transition, no layout shift).
export function useSlidingIndicator<T extends HTMLElement>(activeKey: string | null) {
  const containerRef = useRef<T | null>(null);
  const [box, setBox] = useState<IndicatorBox>({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const item = activeKey
      ? container.querySelector<HTMLElement>(`[data-indicator-key="${CSS.escape(activeKey)}"]`)
      : null;
    if (!item) {
      setBox((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setBox({
      left: item.offsetLeft,
      top: item.offsetTop,
      width: item.offsetWidth,
      height: item.offsetHeight,
      opacity: 1,
    });
  }, [activeKey]);

  useLayoutEffect(() => {
    measure();
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);


  const style = useMemo(
    () => ({
      transform: `translate(${box.left}px, ${box.top}px)`,
      width: box.width,
      height: box.height,
      opacity: box.opacity,
    }),
    [box]
  );

  return { containerRef, style };
}
