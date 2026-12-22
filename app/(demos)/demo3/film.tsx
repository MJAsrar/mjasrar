"use client";
import { useEffect, useRef } from "react";
import s from "./demo.module.css";
import { film } from "./film-data";
const source = (cut: "wide" | "tall", n: number) =>
  `/demos/lavender/film/${cut}/${String(n).padStart(3, "0")}.webp`;
const upright = "(max-aspect-ratio: 4/5)";
/**
 * The page scrolls normally. Behind the text, a sticky canvas shows the film
 * frame that matches the scroll position. Without scripts, on a slow connection
 * or with reduced motion, each scene shows a still photo instead.
 */
export default function Film({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = root.current!;
    const view = canvas.current!;
    const link = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (link?.saveData || /2g|3g/.test(link?.effectiveType ?? "")) {
      el.dataset.stills = "";
      return;
    }
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tall = window.matchMedia(upright);
    const scenes = [...el.querySelectorAll<HTMLElement>("[data-scene]")];
    const words = scenes.map((scene) => scene.querySelector<HTMLElement>("[data-words]")!);
    let stop = () => {};
    const start = () => {
      stop();
      if (calm.matches) return;
      const cut = tall.matches ? "tall" : "wide";
      const frames: (HTMLImageElement | undefined)[] = [];
      const ink = view.getContext("2d")!;
      let live = true;
      let shown = -1;
      let at = -1;
      let raf = 0;
      let stops: number[] = [];
      // Scene n is on screen when the scroll reaches stops[n].
      const measure = () => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const room = el.offsetHeight - window.innerHeight;
        stops = scenes.map((scene, i) =>
          i === 0
            ? top
            : i === scenes.length - 1
              ? top + room
              : top + scene.offsetTop + (scene.offsetHeight - window.innerHeight) / 2,
        );
      };
      const target = () => {
        const y = window.scrollY;
        let i = stops.findIndex((stop) => y < stop) - 1;
        if (y < stops[0]) return 0;
        if (i < 0) i = stops.length - 2;
        const t = Math.min((y - stops[i]) / (stops[i + 1] - stops[i]), 1);
        // Ease a little around each scene so its text sits on a steady picture.
        const eased = 0.45 * t + 0.55 * t * t * (3 - 2 * t);
        const cues = film[cut].cues;
        return cues[i] + (cues[i + 1] - cues[i]) * eased;
      };
      const draw = () => {
        const want = Math.round(at);
        for (let d = 0; d < film[cut].count; d++) {
          const near = [want - d, want + d].find((n) => frames[n]);
          if (near === undefined) continue;
          if (near === shown) return;
          const frame = frames[near]!;
          if (view.width !== frame.naturalWidth) {
            view.width = frame.naturalWidth;
            view.height = frame.naturalHeight;
          }
          ink.drawImage(frame, 0, 0);
          shown = near;
          view.dataset.frame = String(near);
          return;
        }
      };
      const tick = () => {
        raf = 0;
        const goal = target();
        at = at < 0 ? goal : at + (goal - at) * 0.22;
        if (Math.abs(goal - at) < 0.3) at = goal;
        draw();
        if (at !== goal) raf = requestAnimationFrame(tick);
      };
      // Text is readable only where it is pinned. It fades as it leaves, so it
      // never crosses the bright parts of the picture.
      const fade = () => {
        const pin = parseFloat(getComputedStyle(words[0]).top);
        const range = window.innerHeight * 0.2;
        const off = words.map((w) => Math.abs(w.getBoundingClientRect().top - pin));
        words.forEach((w, i) => {
          const strength = Math.max(1 - Math.max(off[i] - 2, 0) / range, 0);
          w.style.opacity = strength === 1 ? "" : strength.toFixed(2);
        });
      };
      const wake = () => {
        fade();
        raf ||= requestAnimationFrame(tick);
      };
      const resize = () => {
        measure();
        wake();
      };
      // Load every 16th frame first, then fill the gaps, so fast scrolling
      // always has something close to show.
      const { count } = film[cut];
      const queue: number[] = [];
      for (let step = 16; step >= 1; step /= 2)
        for (let n = 0; n < count; n += step) if (!queue.includes(n)) queue.push(n);
      const load = async () => {
        for (let n; live && (n = queue.shift()) !== undefined; ) {
          const image = new Image();
          image.fetchPriority = "low";
          image.src = source(cut, n);
          try {
            await image.decode();
          } catch {
            continue;
          }
          if (!live) return;
          frames[n] = image;
          if (Math.abs(n - at) < 16) wake();
        }
      };
      measure();
      wake();
      const begin = () => {
        for (let i = 0; i < 6; i++) load();
      };
      if (document.readyState === "complete") begin();
      else window.addEventListener("load", begin, { once: true });
      window.addEventListener("scroll", wake, { passive: true });
      const size = new ResizeObserver(resize);
      size.observe(el);
      window.addEventListener("resize", resize);
      stop = () => {
        live = false;
        cancelAnimationFrame(raf);
        size.disconnect();
        window.removeEventListener("load", begin);
        window.removeEventListener("resize", resize);
        window.removeEventListener("scroll", wake);
        words.forEach((w) => (w.style.opacity = ""));
      };
    };
    start();
    calm.addEventListener("change", start);
    tall.addEventListener("change", start);
    return () => {
      stop();
      calm.removeEventListener("change", start);
      tall.removeEventListener("change", start);
    };
  }, []);
  return (
    <div className={s.film} ref={root}>
      <div className={s.stage} aria-hidden="true">
        <picture>
          <source media={upright} srcSet={source("tall", 0)} />
          <img src={source("wide", 0)} alt="" fetchPriority="high" />
        </picture>
        <canvas ref={canvas} width={16} height={9} />
      </div>
      {children}
    </div>
  );
}
export function Scene({ frame, children }: { frame: number; children: React.ReactNode }) {
  return (
    <section className={s.scene} data-scene>
      <picture className={s.still}>
        <source media={upright} srcSet={source("tall", film.tall.cues[frame])} />
        <img src={source("wide", film.wide.cues[frame])} alt="" loading="lazy" />
      </picture>
      <div className={s.wrap}>
        <div className={s.words} data-words>
          {children}
        </div>
      </div>
    </section>
  );
}
