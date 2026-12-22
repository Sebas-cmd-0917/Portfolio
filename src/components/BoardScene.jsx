import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { LAYOUTS } from "../lib/boardLayout";
import StationModel from "./StationModels";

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
    return { page: "#fbf6ea", ...Object.fromEntries(Object.entries(VARS).map(([k, v]) => [k, cs.getPropertyValue(v).trim()])) };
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

/* Reflejos suaves de estudio, generados aquí mismo: no descarga ningún HDR */
function Studio() {
  const gl = useThree((s) => s.gl);
  const map = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl), room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    room.dispose();
    pmrem.dispose();
    return target;
  }, [gl]);
  useEffect(() => () => map.dispose(), [map]);
  return <primitive object={map.texture} attach="environment" />;
}

/* Perfil de la base, con el borde redondeado */
const PLINTH = [[0, 0.03], [1.06, 0.03], [1.11, 0.06], [1.12, 0.12], [1.1, 0.17], [1.05, 0.2], [0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y));

function Station({ id, pos, c, on, onPick, clockRef, still }) {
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
      <mesh ref={ring} receiveShadow position={[0, 0.02, 0]} scale={0.86}><cylinderGeometry args={[1.32, 1.32, 0.04, 56]} /><meshStandardMaterial color={on ? c.ink : c.shade} /></mesh>
      <group ref={g}>
        <mesh castShadow receiveShadow><latheGeometry args={[PLINTH, 72]} /><meshStandardMaterial color={c.body} roughness={0.6} /></mesh>
        <StationModel id={id} c={c} live={!still} />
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
    <mesh><tubeGeometry args={[curve, 48, 0.07, 12]} /><meshStandardMaterial color={color} roughness={0.32} /></mesh>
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
    <Canvas orthographic flat shadows="percentage" scene={{ environmentIntensity: 0.45 }} dpr={[1, 2]} frameloop={visible ? "always" : "never"} camera={{ position: [20, 20, 20], near: 0.1, far: 100, zoom: 50 }} style={{ touchAction: "pan-y" }}>
      <Fit size={layout.size} />
      <Studio />
      <hemisphereLight args={["#ffffff", c.shade, 0.75]} />
      <directionalLight position={[-5, 12, 8]} intensity={1.75} castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} shadow-radius={5}>
        <orthographicCamera attach="shadow-camera" args={[-11, 11, 11, -11, 0.5, 40]} />
      </directionalLight>
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial color="#0b1a3a" opacity={0.24} /></mesh>
      <Runner clockRef={clockRef} onArrive={onArrive} onEnd={onEnd} run={run} still={still} />
      {LINKS.map((l) => l.cables.map((k, i) => (
        <Cable key={`${l.from}-${l.to}-${k}`} a={pos[l.from]} b={pos[l.to]} offset={(i - (l.cables.length - 1) / 2) * 0.3}
          color={c[k]} start={START[l.to] - TRAVEL} clockRef={clockRef} still={still} />
      )))}
      {stations.map((s) => <Station key={s.id} id={s.id} pos={pos[s.id]} c={c} on={selected === s.id} onPick={onPick} clockRef={clockRef} still={still} />)}
    </Canvas>
  );
}
