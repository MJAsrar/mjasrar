"use client";

import { useEffect, useRef } from "react";
import styles from "./home.module.css";

const RX = 316;
const RY = 118;
const RADIUS = 146;
const SAMPLES = 240;
const REST = `M${RX} 0a${RX} ${RY} 0 1 0 ${-2 * RX} 0a${RX} ${RY} 0 1 0 ${2 * RX} 0Z`;
const rings = Array.from({ length: 52 }, (_, i) => {
  const angle = -28 + (91.02 * i) / 51;
  const radians = (angle * Math.PI) / 180;
  return { angle, cos: Math.cos(radians), sin: Math.sin(radians) };
});

// Each loop is the same ellipse in its own rotated coordinate system.
function sampleEllipse() {
  return Array.from({ length: SAMPLES }, (_, i) => {
    const a = (2 * Math.PI * i) / SAMPLES;
    const x = RX * Math.cos(a);
    const y = RY * Math.sin(a);
    return { x, y, rest: `${x.toFixed(2)} ${y.toFixed(2)} ` };
  });
}

function bendLoops(group: SVGGElement) {
  const samples = sampleEllipse();
  const paths = Array.from(group.querySelectorAll("path"));
  const bent = new Set<SVGPathElement>();
  const previous = { x: 0, y: 0, strength: 0 };

  return (x: number, y: number, strength: number) => {
    // Avoid rewriting paths for imperceptible motion when the cursor is still.
    if (!strength && !bent.size) return;
    if (strength && Math.abs(strength - previous.strength) < 0.004 && Math.hypot(x - previous.x, y - previous.y) < 0.35)
      return;
    previous.x = x;
    previous.y = y;
    previous.strength = strength;
    paths.forEach((path, i) => {
      const { cos, sin } = rings[i];
      const px = x * cos + y * sin;
      const py = y * cos - x * sin;
      let d = "M";
      let changed = false;
      if (strength && Math.abs(py) < RY + RADIUS && Math.abs(px) < RX + RADIUS) {
        for (const point of samples) {
          const dx = point.x - px;
          const dy = point.y - py;
          const t = 1 - (dx * dx + dy * dy) / (RADIUS * RADIUS);
          if (t <= 0) {
            d += point.rest;
            continue;
          }
          // A smooth falloff keeps the strands continuous through the pointer.
          const push = 1.04 * strength * t * t * t;
          d += `${(point.x + dx * push).toFixed(2)} ${(point.y + dy * push).toFixed(2)} `;
          changed = true;
        }
      }
      if (changed) {
        path.setAttribute("d", d + "Z");
        bent.add(path);
      } else if (bent.delete(path)) {
        path.setAttribute("d", REST);
      }
    });
  };
}

export default function Orbit() {
  const field = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = field.current;
    const svg = group?.ownerSVGElement;
    if (!group || !svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bend = bendLoops(group);
    let visible = true;
    let active = false;
    let frame = 0;
    let last = 0;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let tiltX = 0,
      tiltY = 0,
      strength = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = last = tiltX = tiltY = strength = 0;
      active = false;
      group.removeAttribute("transform");
      bend(0, 0, 0);
    };

    const animate = (time: number) => {
      frame = 0;
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 1 / 60;
      last = time;
      const ease = 1 - Math.exp(-dt * 20);
      const tilt = 1 - Math.exp(-dt * 5);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      strength += (Number(active) - strength) * (1 - Math.exp(-dt * 9));
      const tx = active ? (2 * x) / window.innerWidth - 1 : 0;
      const ty = active ? (2 * y) / window.innerHeight - 1 : 0;
      tiltX += (tx - tiltX) * tilt;
      tiltY += (ty - tiltY) * tilt;

      const settling = Math.abs(tx - tiltX) + Math.abs(ty - tiltY) > 0.001;
      if (!active && !settling && strength < 0.001) return reset();

      // Undo both the idle rotation and the tilt so the push stays under the mouse.
      const matrix = group.getScreenCTM();
      if (!matrix) return reset();
      const point = new DOMPoint(x, y).matrixTransform(matrix.inverse());
      const distance = Math.hypot(point.x, point.y);
      const near = distance < RX + RADIUS;
      // Ease the push at the rim to keep the outer loops inside the hero.
      const rim = Math.min(1, Math.max(0, (distance - 190) / (RX - 190)));
      group.setAttribute(
        "transform",
        `translate(${tiltX * 10} ${tiltY * 8}) rotate(${tiltX * 5 + tiltY * 3}) skewX(${-tiltY * 5})`,
      );
      bend(point.x, point.y, near ? strength * (1 - 0.5 * rim) : 0);
      if (near || settling || Math.abs(x - targetX) + Math.abs(y - targetY) > 0.2) {
        frame = requestAnimationFrame(animate);
      } else {
        last = 0;
      }
    };

    function move(event: PointerEvent) {
      if (!visible || reduce.matches || event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active) {
        x = targetX;
        y = targetY;
      }
      active = true;
      if (!frame) frame = requestAnimationFrame(animate);
    }

    function leave() {
      if (!active) return;
      active = false;
      if (!frame) frame = requestAnimationFrame(animate);
    }

    const motionChanged = () => {
      if (reduce.matches) reset();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      svg.style.setProperty("--motion", visible ? "running" : "paused");
      if (!visible) reset();
    });
    observer.observe(svg);
    reduce.addEventListener("change", motionChanged);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", motionChanged);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
      reset();
    };
  }, []);

  return (
    <svg viewBox="-340 -340 680 680" className={styles.orbit} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.25">
        <g ref={field}>
          {rings.map(({ angle }) => (
            <path key={angle} d={REST} transform={`rotate(${angle.toFixed(3)})`} />
          ))}
        </g>
      </g>
    </svg>
  );
}
