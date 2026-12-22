"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

// One animated group keeps the card's fine lines aligned without a WebGL scene.
export default function Orbit() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const element = svg.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const watch = new IntersectionObserver(([entry]) => {
      element.style.setProperty("--motion", entry.isIntersecting ? "running" : "paused");
    });
    watch.observe(element);
    return () => watch.disconnect();
  }, []);

  return (
    <svg ref={svg} viewBox="-340 -340 680 680" className={styles.orbit} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        {Array.from({ length: 52 }, (_, i) => (
          <ellipse key={i} rx="316" ry="118" transform={`rotate(${(-28 + (91.02 * i) / 51).toFixed(3)})`} />
        ))}
      </g>
    </svg>
  );
}
