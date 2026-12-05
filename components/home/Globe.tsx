"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "@/components/site/ThemeToggle";

const GlobeScene = dynamic(() => import("./GlobeScene"), { ssr: false });

const reduceQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const m = window.matchMedia(reduceQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

// Mounts the 3D globe once its box nears the viewport and pauses it off screen.
// Without WebGL the drawn paper globe behind it stays as the picture.
export default function Globe() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const theme = useTheme();
  const still = useSyncExternalStore(subscribeReduce, () => window.matchMedia(reduceQuery).matches, () => false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setMounted(true);
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="globe" data-ready={mounted || undefined}>
      {mounted && <GlobeScene active={visible && !paused} still={still || paused} dark={theme === "dark"} />}
      {mounted && !still && (
        <button type="button" className="globe-pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? "Play globe" : "Pause globe"}
        </button>
      )}
    </div>
  );
}
