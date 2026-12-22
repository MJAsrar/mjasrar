"use client";
import { useEffect, useRef } from "react";
import s from "./demo.module.css";
import { film } from "./film-data";
const source = (cut: "wide" | "tall", n: number) =>
  `/demos/lavender/film/${film[cut].folder}/${String(n).padStart(3, "0")}.webp`;
const upright = "(max-aspect-ratio: 4/5)";

// How firmly the film follows the scroll. At 10 it eases to rest in about half
// a second, whatever the screen's refresh rate.
const pull = 10;
// Every 16th picture stays decoded, plus this many around the reader.
const landmark = 16;
const nearby = 36;
/**
 * The page scrolls normally. Behind the text, a sticky canvas glides to the film
 * frame that matches the scroll position, fading each frame into the next. Without scripts, on a slow connection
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
    // Not 3g: browsers often guess it for good connections on a first visit, and
    // the film starts with a few pictures and fills in anyway.
    if (link?.saveData || /2g/.test(link?.effectiveType ?? "")) {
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
      const { count, cues } = film[cut];
      const files: (Blob | undefined)[] = [];
      const ready = new Map<number, ImageBitmap>();
      const decoding = new Set<number>();
      const quit = new AbortController();
      const ink = view.getContext("2d")!;
      let shown = "";
      let at = -1;
      let speed = 0;
      let then = 0;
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
        return cues[i] + (cues[i + 1] - cues[i]) * eased;
      };
      const draw = () => {
        let low = Math.floor(at);
        let high = Math.ceil(at);
        while (low >= 0 && !ready.has(low)) low--;
        while (high < count && !ready.has(high)) high++;
        if (low < 0 && high >= count) return;
        // Too far apart to blend cleanly, so show whichever is nearer.
        if (low < 0 || high >= count || high - low > 4) {
          low = high = low < 0 || (high < count && high - at < at - low) ? high : low;
        }
        const mix = high > low ? (at - low) / (high - low) : 0;
        const next = `${low} ${high} ${mix.toFixed(2)}`;
        if (next === shown) return;
        shown = next;
        const frame = ready.get(low)!;
        if (view.width !== frame.width) {
          view.width = frame.width;
          view.height = frame.height;
        }
        ink.globalAlpha = 1;
        ink.drawImage(frame, 0, 0);
        if (mix) {
          ink.globalAlpha = mix;
          ink.drawImage(ready.get(high)!, 0, 0);
        }
        view.dataset.frame = String(+(low + (high - low) * mix).toFixed(2));
      };
      // Decode the pictures the film is about to need and drop the ones it has
      // left behind. In a fast scroll, skip some so the rest are ready in time.
      const prepare = () => {
        const pace = Math.abs(speed);
        const step = pace > 360 ? 8 : pace > 180 ? 4 : pace > 90 ? 2 : 1;
        const way = speed < 0 ? -step : step;
        const from = Math.round(at / step) * step;
        const wanted = new Set<number>();
        for (let i = 0; i <= 18; i++) {
          wanted.add(from + way * i);
          if (i <= 10) wanted.add(from - way * i);
        }
        for (let n = 0; n < count; n += landmark) wanted.add(n);
        for (const n of wanted) {
          if (decoding.size >= 4) break;
          if (!files[n] || ready.has(n) || decoding.has(n)) continue;
          decoding.add(n);
          createImageBitmap(files[n])
            .then(
              (picture) => {
                if (quit.signal.aborted) picture.close();
                else ready.set(n, picture);
              },
              () => (files[n] = undefined),
            )
            .finally(() => {
              decoding.delete(n);
              if (!quit.signal.aborted) wake();
            });
        }
        const spare = [...ready.keys()].filter((n) => !wanted.has(n));
        const extra = ready.size - Math.ceil(count / landmark) - nearby;
        if (extra <= 0) return;
        spare.sort((a, b) => Math.abs(b - at) - Math.abs(a - at));
        for (const n of spare.slice(0, extra)) {
          ready.get(n)!.close();
          ready.delete(n);
        }
      };
      const tick = (now: number) => {
        raf = 0;
        // Aim for a whole frame, so the picture is always sharp at rest.
        const goal = Math.round(target());
        if (at < 0) at = goal;
        const dt = then ? (now - then) / 1000 : 1 / 60;
        const gap = at - goal;
        const push = speed + pull * gap;
        const decay = Math.exp(-pull * dt);
        at = goal + (gap + push * dt) * decay;
        speed = (speed - pull * push * dt) * decay;
        then = now;
        if (Math.abs(at - goal) < 0.02 && Math.abs(speed) < 0.2) {
          at = goal;
          speed = then = 0;
        }
        draw();
        prepare();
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
        raf ||= requestAnimationFrame(tick);
      };
      const scroll = () => {
        fade();
        wake();
      };
      const resize = () => {
        measure();
        scroll();
      };
      // Fetch every 16th frame, then every 8th and 4th, so fast scrolling always
      // has something close to show. Then fill the gaps nearest the reader first.
      const first: number[] = [];
      for (let step = 16; step >= 4; step /= 2)
        for (let n = 0; n < count; n += step) if (!first.includes(n)) first.push(n);
      const rest = new Set(Array.from({ length: count }, (_, n) => n));
      const pick = () => {
        let n = first.shift();
        if (n === undefined)
          for (const m of rest)
            if (n === undefined || Math.abs(m - at) < Math.abs(n - at)) n = m;
        if (n !== undefined) rest.delete(n);
        return n;
      };
      const load = async () => {
        for (let n; (n = pick()) !== undefined; ) {
          try {
            const reply = await fetch(source(cut, n), {
              cache: "force-cache",
              priority: "low",
              signal: quit.signal,
            });
            if (reply.ok) files[n] = await reply.blob();
          } catch {
            if (quit.signal.aborted) return;
            continue;
          }
          wake();
        }
      };
      measure();
      scroll();
      const begin = () => {
        for (let i = 0; i < 8; i++) load();
      };
      if (document.readyState === "complete") begin();
      else window.addEventListener("load", begin, { once: true });
      window.addEventListener("scroll", scroll, { passive: true });
      const size = new ResizeObserver(resize);
      size.observe(el);
      window.addEventListener("resize", resize);
      stop = () => {
        quit.abort();
        cancelAnimationFrame(raf);
        ready.forEach((picture) => picture.close());
        ready.clear();
        size.disconnect();
        window.removeEventListener("load", begin);
        window.removeEventListener("resize", resize);
        window.removeEventListener("scroll", scroll);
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
