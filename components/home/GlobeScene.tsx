"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// A paper globe with letters flying along arcs from customers' cities to the
// studio in Islamabad. Loaded only on the home page, client side.

const R = 1;
const HUB: [number, number] = [33.7, 73.1]; // Islamabad
const CITIES: [number, number][] = [
  [25.2, 55.3], // Dubai
  [53.5, -2.2], // Manchester
  [24.9, 67.0], // Karachi
  [29.3, 120.1], // Yiwu
  [48.9, 2.4], // Paris
  [-33.9, 18.4], // Cape Town
  [1.35, 103.8], // Singapore
];

type Palette = { sphere: string; grid: string; gridOpacity: number; rim: string; a: string; b: string; city: string; hub: string; dot: string; light: string };
const DARK: Palette = { sphere: "#10131b", grid: "#8b9cff", gridOpacity: 0.14, rim: "#5b6cff", a: "#3ccf7e", b: "#8b9cff", city: "#c9d1ff", hub: "#ffffff", dot: "#ffffff", light: "#b9c3ff" };
const LIGHT: Palette = { sphere: "#ffffff", grid: "#4352e0", gridOpacity: 0.16, rim: "#4352e0", a: "#12804a", b: "#4352e0", city: "#4352e0", hub: "#0b0d10", dot: "#0b0d10", light: "#ffffff" };

function toVec(lat: number, lon: number, r = R) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

// Lines of latitude and longitude, like a printed school globe.
function useGraticule() {
  return useMemo(() => {
    const pts: number[] = [];
    const seg = 96;
    for (let lat = -60; lat <= 60; lat += 20) {
      for (let i = 0; i < seg; i++) {
        const a = toVec(lat, (i / seg) * 360 - 180, R * 1.001);
        const b = toVec(lat, ((i + 1) / seg) * 360 - 180, R * 1.001);
        pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    for (let lon = -180; lon < 180; lon += 20) {
      for (let i = 0; i < seg; i++) {
        const a = toVec((i / seg) * 180 - 90, lon, R * 1.001);
        const b = toVec(((i + 1) / seg) * 180 - 90, lon, R * 1.001);
        pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
}

function arcFor(from: [number, number]) {
  const a = toVec(...from);
  const b = toVec(...HUB);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const lift = 1 + a.distanceTo(b) * 0.42;
  mid.normalize().multiplyScalar(R * lift);
  return new THREE.QuadraticBezierCurve3(a, mid, b);
}

function Letter({ curve, offset, still, color }: { curve: THREE.QuadraticBezierCurve3; offset: number; still: boolean; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  const look = useMemo(() => new THREE.Vector3(), []);
  const place = (t: number) => {
    const m = ref.current;
    if (!m) return;
    curve.getPoint(t, m.position);
    curve.getPoint(Math.min(t + 0.01, 1), look);
    m.lookAt(look);
    const s = Math.sin(Math.PI * t);
    m.scale.setScalar(0.4 + s * 0.8);
  };
  useEffect(() => place(0.5), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }) => {
    if (still) return;
    place(((clock.elapsedTime * 0.12 + offset) % 1 + 1) % 1);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.012, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function Globe({ still, p }: { still: boolean; p: Palette }) {
  const group = useRef<THREE.Group>(null);
  const graticule = useGraticule();
  const arcs = useMemo(() => CITIES.map(arcFor), []);
  // Dashed flight paths, built once as plain three.js lines.
  const paths = useMemo(
    () =>
      arcs.map((c, i) => {
        const line = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(c.getPoints(64)),
          new THREE.LineDashedMaterial({ color: i % 2 ? p.b : p.a, dashSize: 0.03, gapSize: 0.02, transparent: true, opacity: 0.7 }),
        );
        line.computeLineDistances();
        return line;
      }),
    [arcs, p],
  );
  useEffect(
    () => () => {
      graticule.dispose();
      paths.forEach((l) => {
        l.geometry.dispose();
        (l.material as THREE.Material).dispose();
      });
    },
    [graticule, paths],
  );

  // Turn the globe so Islamabad faces the viewer, then sway gently.
  const baseY = useMemo(() => -THREE.MathUtils.degToRad(HUB[1] + 90), []);
  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = baseY + (still ? 0 : Math.sin(clock.elapsedTime * 0.12) * 0.35);
  });

  const hub = toVec(...HUB, R * 1.01);
  return (
    <group rotation={[0.42, 0, -0.12]}>
      <group ref={group} rotation={[0, baseY, 0]}>
        <mesh>
          <sphereGeometry args={[R, 96, 64]} />
          <meshStandardMaterial color={p.sphere} roughness={0.7} metalness={0.1} />
        </mesh>
        <lineSegments geometry={graticule}>
          <lineBasicMaterial color={p.grid} transparent opacity={p.gridOpacity} />
        </lineSegments>
        {/* a faint rim of light round the edge */}
        <mesh scale={1.06}>
          <sphereGeometry args={[R, 64, 48]} />
          <meshBasicMaterial color={p.rim} transparent opacity={0.05} side={THREE.BackSide} />
        </mesh>
        {arcs.map((c, i) => (
          <group key={i}>
            <primitive object={paths[i]} />
            <mesh position={toVec(...CITIES[i], R * 1.006)}>
              <sphereGeometry args={[0.014, 12, 12]} />
              <meshBasicMaterial color={p.city} />
            </mesh>
            <Letter curve={c} offset={i / arcs.length} still={still} color={p.dot} />
          </group>
        ))}
        <mesh position={hub}>
          <sphereGeometry args={[0.028, 16, 16]} />
          <meshBasicMaterial color={p.hub} />
        </mesh>
      </group>
    </group>
  );
}

export default function GlobeScene({ active, still, dark }: { active: boolean; still: boolean; dark: boolean }) {
  const p = dark ? DARK : LIGHT;
  return (
    <Canvas
      className="globe-canvas"
      frameloop={still ? "demand" : active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.1], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={dark ? 0.5 : 2.4} />
      <directionalLight position={[-3, 4, 5]} intensity={dark ? 1.1 : 0.6} color={p.light} />
      <directionalLight position={[4, -2, -3]} intensity={0.35} color="#3a4bd6" />
      <Globe still={still} p={p} />
    </Canvas>
  );
}
