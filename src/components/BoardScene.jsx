import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { LAYOUTS } from "../lib/boardLayout";

const toWorld = ([u, v]) => [(u + v) * Math.SQRT1_2, 0, (v - u) * Math.SQRT1_2];

const LINKS = [
  { from: "soporte", to: "campus", cables: ["base"] },
  { from: "campus", to: "fullservice", cables: ["back"] },
  { from: "campus", to: "essa", cables: ["back", "front"] },
  { from: "fullservice", to: "panel", cables: ["auto", "back", "front"] },
];
/* Momento (s) en que el pulso sale de cada tramo durante el recorrido */
const START = { soporte: 0, campus: 0.9, fullservice: 1.9, essa: 1.9, panel: 2.9 };
const TRAVEL = 0.95;

const VARS = { auto: "--auto", back: "--back", front: "--front", base: "--base", body: "--board-body", top: "--board-top", ink: "--board-ink", shade: "--board-shade" };
function useThemeColors() {
  const read = () => {
    const cs = getComputedStyle(document.documentElement);
    return Object.fromEntries(Object.entries(VARS).map(([k, v]) => [k, cs.getPropertyValue(v).trim()]));
  };
  const [colors, setColors] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setColors(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return colors;
}

function Fit({ size }) {
  const { camera, size: view, invalidate } = useThree();
  useEffect(() => {
    // La cámara de three.js es mutable por diseño
    // eslint-disable-next-line react-hooks/immutability
    camera.zoom = Math.min(view.width / size[0], view.height / size[1]);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, view, size, invalidate]);
  return null;
}

const Box = ({ s, p, c, r = 0.05 }) => (
  <RoundedBox args={s} radius={Math.min(r, ...s.map((n) => n / 2.1))} smoothness={3} position={p}><meshStandardMaterial color={c} roughness={0.55} /></RoundedBox>
);

/* Cada estación es un objeto reconocible, hecho con primitivas */
function Model({ id, c }) {
  switch (id) {
    case "soporte": // torre de computador abierta
      return <>
        <Box s={[0.75, 1.15, 1.05]} p={[0, 0.78, 0]} c={c.ink} />
        <Box s={[0.5, 0.09, 0.03]} p={[0, 1.12, 0.54]} c={c.base} />
        <Box s={[0.5, 0.09, 0.03]} p={[0, 0.95, 0.54]} c={c.top} />
        <mesh position={[0.39, 0.72, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.28, 0.28, 0.04, 32]} /><meshStandardMaterial color={c.base} /></mesh>
        <mesh position={[0.42, 0.72, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.09, 0.09, 0.04, 24]} /><meshStandardMaterial color={c.top} /></mesh>
      </>;
    case "campus": // libros apilados
      return <>
        <Box s={[1.25, 0.24, 0.95]} p={[0, 0.33, 0]} c={c.back} />
        <group rotation-y={0.25}><Box s={[1.1, 0.22, 0.85]} p={[0, 0.57, 0]} c={c.front} /></group>
        <group rotation-y={-0.18}><Box s={[0.98, 0.2, 0.78]} p={[0, 0.79, 0]} c={c.top} /></group>
        <group rotation-y={0.1}><Box s={[0.86, 0.18, 0.7]} p={[0, 0.99, 0]} c={c.ink} /></group>
      </>;
    case "fullservice": // nodo central con conectores
      return <>
        <mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.52, 0.6, 1, 6]} /><meshStandardMaterial color={c.auto} roughness={0.5} flatShading /></mesh>
        <mesh position={[0, 1.27, 0]}><cylinderGeometry args={[0.3, 0.36, 0.14, 6]} /><meshStandardMaterial color={c.ink} flatShading /></mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
          return <mesh key={i} position={[Math.cos(a) * 0.72, 0.42, Math.sin(a) * 0.72]}><sphereGeometry args={[0.12, 20, 16]} /><meshStandardMaterial color={i % 2 ? c.ink : c.back} /></mesh>;
        })}
      </>;
    case "essa": // torre eléctrica
      return <>
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => {
          const a = new THREE.Vector3(x * 0.46, 0.2, z * 0.46), b = new THREE.Vector3(x * 0.07, 2.1, z * 0.07);
          const d = b.clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
          return <mesh key={`${x}${z}`} position={a.clone().add(b).multiplyScalar(0.5)} quaternion={q}><cylinderGeometry args={[0.04, 0.05, d.length(), 10]} /><meshStandardMaterial color={c.ink} /></mesh>;
        })}
        {[[0.75, 0.68], [1.25, 0.46]].map(([y, w]) => <Box key={y} s={[w, 0.05, w]} p={[0, y, 0]} c={c.ink} r={0.02} />)}
        <group rotation-y={Math.PI / 4}>
          <Box s={[1.5, 0.08, 0.1]} p={[0, 1.66, 0]} c={c.ink} r={0.03} />
          <Box s={[1.05, 0.08, 0.1]} p={[0, 2.02, 0]} c={c.ink} r={0.03} />
          {[["auto", -0.68], ["back", 0], ["front", 0.68]].map(([k, x]) => <mesh key={k} position={[x, 1.5, 0]}><sphereGeometry args={[0.11, 20, 16]} /><meshStandardMaterial color={c[k]} /></mesh>)}
        </group>
      </>;
    default: // panel: pantalla con barras
      return <group rotation-y={Math.PI / 4}>
        <Box s={[1.75, 1.15, 0.14]} p={[0, 1.05, 0]} c={c.ink} r={0.07} />
        <Box s={[0.3, 0.4, 0.2]} p={[0, 0.36, -0.05]} c={c.ink} />
        {[["auto", 0.42], ["back", 0.72], ["front", 0.3], ["base", 0.58]].map(([k, h], i) => <Box key={k} s={[0.2, h, 0.05]} p={[-0.54 + i * 0.36, 0.64 + h / 2, 0.1]} c={c[k]} r={0.03} />)}
      </group>;
  }
}

function Station({ id, pos, c, on, onPick, clockRef }) {
  const g = useRef();
  const ring = useRef();
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 9);
    // salto breve cuando el pulso llega
    const since = clockRef.current.t - START[id];
    const hop = clockRef.current.running && since > 0 && since < 0.5 ? Math.sin((since / 0.5) * Math.PI) * 0.28 : 0;
    g.current.position.y = THREE.MathUtils.lerp(g.current.position.y, (on ? 0.22 : 0) + hop, k);
    ring.current.scale.setScalar(THREE.MathUtils.lerp(ring.current.scale.x, on ? 1 : 0.86, k));
  });
  return (
    <group position={pos} onClick={(e) => { e.stopPropagation(); onPick(id); }}
      onPointerOver={() => { document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = ""; }}>
      <mesh ref={ring} position={[0, 0.02, 0]} scale={0.86}><cylinderGeometry args={[1.32, 1.32, 0.04, 56]} /><meshStandardMaterial color={on ? c.ink : c.shade} /></mesh>
      <group ref={g}>
        <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[1.08, 1.08, 0.16, 56]} /><meshStandardMaterial color={c.body} roughness={0.7} /></mesh>
        <Model id={id} c={c} />
      </group>
    </group>
  );
}

function Cable({ a, b, offset, color, start, clockRef, still }) {
  const curve = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const dir = B.clone().sub(A).normalize(), side = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(offset);
    const at = (t, w = 1) => A.clone().lerp(B, t).add(side.clone().multiplyScalar(w)).setY(0.07);
    const bow = side.clone().normalize().multiplyScalar(offset === 0 ? 0 : Math.sign(offset) * Math.abs(offset) * 0.6);
    return new THREE.CatmullRomCurve3([at(0, 0.6), at(0.25), at(0.5).add(bow), at(0.75), at(1, 0.6)]);
  }, [a, b, offset]);
  const dot = useRef();
  useFrame(() => {
    const p = (clockRef.current.t - start) / TRAVEL;
    const show = !still && clockRef.current.running && p > 0 && p < 1;
    dot.current.visible = show;
    if (show) dot.current.position.copy(curve.getPointAt(p)).setY(0.16);
  });
  return <>
    <mesh><tubeGeometry args={[curve, 48, 0.065, 10]} /><meshStandardMaterial color={color} roughness={0.45} /></mesh>
    <mesh ref={dot} visible={false}><sphereGeometry args={[0.19, 20, 16]} /><meshBasicMaterial color={color} /></mesh>
  </>;
}

function Runner({ clockRef, onArrive, onEnd, run, still }) {
  const invalidate = useThree((s) => s.invalidate);
  const seen = useRef(new Set());
  useEffect(() => {
    clockRef.current = { t: 0, running: !still };
    seen.current = new Set();
    if (still) onEnd();
    invalidate();
  }, [run, still, clockRef, invalidate, onEnd]);
  useFrame((_, dt) => {
    const c = clockRef.current;
    if (!c.running) return;
    c.t += Math.min(dt, 0.05);
    for (const [id, at] of Object.entries(START)) if (c.t >= at && !seen.current.has(id)) { seen.current.add(id); onArrive(id); }
    if (c.t > START.panel + 0.7) { c.running = false; onEnd(); }
  });
  return null;
}

export default function BoardScene({ stations, selected, onPick, onArrive, onEnd, run, still, tall, visible }) {
  const c = useThemeColors();
  const clockRef = useRef({ t: 0, running: false });
  const layout = LAYOUTS[tall ? "tall" : "wide"];
  const pos = useMemo(() => Object.fromEntries(Object.entries(layout.at).map(([k, v]) => [k, toWorld(v)])), [layout]);
  return (
    <Canvas orthographic flat dpr={[1, 2]} frameloop={visible ? "always" : "never"} camera={{ position: [20, 20, 20], near: 0.1, far: 100, zoom: 50 }} style={{ touchAction: "pan-y" }}>
      <Fit size={layout.size} />
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 9, 7]} intensity={2.1} />
      <Runner clockRef={clockRef} onArrive={onArrive} onEnd={onEnd} run={run} still={still} />
      {LINKS.map((l) => l.cables.map((k, i) => (
        <Cable key={`${l.from}-${l.to}-${k}`} a={pos[l.from]} b={pos[l.to]} offset={(i - (l.cables.length - 1) / 2) * 0.3}
          color={c[k]} start={START[l.to] - TRAVEL} clockRef={clockRef} still={still} />
      )))}
      {stations.map((s) => <Station key={s.id} id={s.id} pos={pos[s.id]} c={c} on={selected === s.id} onPick={onPick} clockRef={clockRef} />)}
    </Canvas>
  );
}
