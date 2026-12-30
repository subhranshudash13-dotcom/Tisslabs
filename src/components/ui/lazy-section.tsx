"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface LazyMountProps {
  children: ReactNode;
  /** Distance before viewport to trigger mounting (default 280px). */
  rootMargin?: string;
  className?: string;
  /** Optional fallback rendered before the element approaches the viewport. */
  fallback?: ReactNode;
}

/**
 * Defers mounting heavy visual elements (e.g. HTML5 canvases) until
 * the container approaches the viewport via IntersectionObserver.
 */
export function LazyMount({
  children,
  rootMargin = "280px 0px",
  className,
  fallback = null,
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  return (
    <div ref={ref} className={className}>
      {visible ? children : fallback}
    </div>
  );
}
