import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { LAYOUTS, LINKS, route } from "../lib/boardLayout";
import { C } from "../lib/boardColors";
import StationModel from "./StationModels";

const SCALE = 1.22;

export function Studio() {
  const gl = useThree((s) => s.gl);
  // Reflejos de estudio generados aquí mismo: no descarga ningún HDR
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

/* Halo de luz: un degradado radial en modo aditivo, sin posprocesado */
const haloTexture = (() => {
  let t;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const g = cv.getContext("2d"), grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    [[0, 0.95], [0.25, 0.42], [0.6, 0.1], [1, 0]].forEach(([p, a]) => grad.addColorStop(p, `rgba(255,255,255,${a})`));
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return (t = new THREE.CanvasTexture(cv));
  };
})();
export const Glow = ({ color, size, opacity = 1, matRef, ...rest }) => (
  <mesh rotation-x={-Math.PI / 2} {...rest}><planeGeometry args={[size, size]} /><meshBasicMaterial ref={matRef} map={haloTexture()} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
);

/* Generador con semilla: la placa se dibuja siempre igual */
function seeded(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/* Cara de la placa: pistas finas, vías doradas y los años de cada etapa como serigrafía */
function useSlabTexture(slab, at, years, spots) {
  const gl = useThree((s) => s.gl);
  const texture = useMemo(() => {
    const [w, h] = slab, px = 2600 / Math.max(w, h);
    const cv = document.createElement("canvas");
    cv.width = Math.round(w * px); cv.height = Math.round(h * px);
    const g = cv.getContext("2d");
    g.fillStyle = C.slab; g.fillRect(0, 0, cv.width, cv.height);
    g.scale(px, px); g.translate(w / 2, h / 2);
    const rnd = seeded(917);
    const via = (x, y, r = 0.055) => {
      g.fillStyle = C.gold; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = C.edge; g.beginPath(); g.arc(x, y, r * 0.45, 0, 7); g.fill();
    };
    g.lineWidth = 0.035; g.lineJoin = "round"; g.strokeStyle = C.trace;
    // grupos de pistas paralelas con un quiebre a 45°
    for (let i = 0; i < Math.round(w * h * 0.16); i++) {
      const x = (rnd() - 0.5) * (w - 2), y = (rnd() - 0.5) * (h - 1.4), n = 2 + Math.floor(rnd() * 4);
      const a = 0.6 + rnd() * 1.6, k = (0.25 + rnd() * 0.7) * (rnd() > 0.5 ? 1 : -1), b = 0.5 + rnd() * 1.3, vert = rnd() > 0.6;
      for (let j = 0; j < n; j++) {
        const o = j * 0.13, shift = -Math.sign(k) * o * 0.414;
        const p = [[0, o], [a + shift, o], [a + shift + Math.abs(k), o + k], [a + Math.abs(k) + b, o + k]].map(([u, v]) => (vert ? [x + v, y + u] : [x + u, y + v]));
        if (p.some(([u, v]) => Math.abs(u) > w / 2 - 0.35 || Math.abs(v) > h / 2 - 0.35)) continue;
        g.beginPath(); p.forEach(([u, v], q) => (q ? g.lineTo(u, v) : g.moveTo(u, v))); g.stroke();
        via(...p[0], 0.045); via(...p[3], 0.045);
      }
    }
    g.lineWidth = 0.03; g.strokeStyle = C.trace;
    g.beginPath(); g.roundRect(-w / 2 + 0.22, -h / 2 + 0.22, w - 0.44, h - 0.44, 0.25); g.stroke();
    // despeja el entorno de cada estación
    for (const [id, [x, y]] of Object.entries(at)) {
      g.fillStyle = C.slab; g.beginPath(); g.arc(x, y, 1.75, 0, 7); g.fill();
      if (!years[id] || !spots?.[id]) continue;
      const [dx, dy, align] = spots[id];
      g.fillStyle = "#9db4ea"; g.font = "800 0.42px 'Archivo Variable', sans-serif"; g.textAlign = align; g.textBaseline = "alphabetic";
      g.fillText(years[id], x + dx, y + dy);
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return t;
  }, [slab, at, years, spots, gl]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function Slab({ slab, at, years, spots }) {
  const map = useSlabTexture(slab, at, years, spots);
  const [w, h] = slab;
  const pins = Math.floor((w - 2) / 0.42);
  return (
    <>
      <RoundedBox args={[w, 0.42, h]} radius={0.12} smoothness={4} position={[0, -0.21, 0]} castShadow receiveShadow><meshStandardMaterial color={C.edge} roughness={0.5} /></RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0]} receiveShadow><planeGeometry args={[w - 0.2, h - 0.2]} /><meshStandardMaterial map={map} roughness={0.85} /></mesh>
      {/* conector dorado del borde frontal */}
      {Array.from({ length: pins }, (_, i) => (
        <mesh key={i} position={[(i - (pins - 1) / 2) * 0.42, -0.2, h / 2 + 0.005]}><boxGeometry args={[0.22, 0.3, 0.02]} /><meshStandardMaterial color={C.gold} metalness={0.7} roughness={0.3} /></mesh>
      ))}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x * (w / 2 - 0.62), 0.03, z * (h / 2 - 0.62)]}><cylinderGeometry args={[0.2, 0.2, 0.06, 6]} /><meshStandardMaterial color={C.gold} metalness={0.7} roughness={0.3} /></mesh>
      ))}
    </>
  );
}

/* Componentes pequeños que pueblan la placa */
function Chip({ p, s = [1, 0.7], turn = 0 }) {
  const n = Math.round(s[0] / 0.19);
  return (
    <group position={[p[0], 0, p[1]]} rotation-y={turn}>
      <RoundedBox args={[s[0], 0.18, s[1]]} radius={0.03} position={[0, 0.14, 0]} castShadow receiveShadow><meshStandardMaterial color="#0b1530" roughness={0.45} /></RoundedBox>
      <mesh position={[-s[0] / 2 + 0.12, 0.235, -s[1] / 2 + 0.12]}><cylinderGeometry args={[0.035, 0.035, 0.01, 16]} /><meshStandardMaterial color={C.shade} /></mesh>
      {[-1, 1].flatMap((z) => Array.from({ length: n }, (_, i) => (
        <mesh key={`${z}${i}`} position={[(i - (n - 1) / 2) * 0.17, 0.05, z * (s[1] / 2 + 0.05)]}><boxGeometry args={[0.07, 0.07, 0.14]} /><meshStandardMaterial color={C.ink} metalness={0.6} roughness={0.3} /></mesh>
      )))}
    </group>
  );
}
const Cap = ({ p, h = 0.55, c = C.back }) => (
  <group position={[p[0], 0, p[1]]}>
    <mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[0.17, 0.17, h, 28]} /><meshStandardMaterial color={c} roughness={0.35} /></mesh>
    <mesh position={[0, h + 0.005, 0]}><cylinderGeometry args={[0.145, 0.16, 0.02, 28]} /><meshStandardMaterial color={C.top} metalness={0.6} roughness={0.3} /></mesh>
  </group>
);
const Resistor = ({ p, turn = 0 }) => (
  <group position={[p[0], 0.1, p[1]]} rotation-y={turn}>
    <mesh rotation-z={Math.PI / 2}><cylinderGeometry args={[0.014, 0.014, 0.72, 8]} /><meshStandardMaterial color={C.ink} metalness={0.6} roughness={0.3} /></mesh>
    <mesh rotation-z={Math.PI / 2} castShadow><capsuleGeometry args={[0.075, 0.28, 6, 16]} /><meshStandardMaterial color="#d8c39a" roughness={0.5} /></mesh>
    {[["auto", -0.1], ["back", 0], ["front", 0.1]].map(([k, x]) => <mesh key={k} position={[x, 0, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.079, 0.079, 0.045, 20]} /><meshStandardMaterial color={C[k]} /></mesh>)}
  </group>
);
function Led({ p, c, phase, live }) {
  const m = useRef(), t = useRef(phase);
  useFrame((_, dt) => { if (live) { t.current += Math.min(dt, 0.05); m.current.opacity = 0.35 + 0.4 * (0.5 + 0.5 * Math.sin(t.current * 1.6)); } });
  return (
    <group position={[p[0], 0, p[1]]}>
      <mesh position={[0, 0.07, 0]}><boxGeometry args={[0.14, 0.12, 0.2]} /><meshStandardMaterial color={C[c]} emissive={C[c]} emissiveIntensity={0.6} /></mesh>
      <Glow color={C[c]} size={1.1} opacity={0.6} matRef={m} position={[0, 0.02, 0]} />
    </group>
  );
}
const PARTS = {
  wide: {
    chips: [[[-6.9, -2.9], [1.5, 0.9]], [[-2.2, 2.6], [1.2, 0.8]], [[5.4, 3.5], [1.2, 0.75]], [[3.4, -3.6], [1, 0.6]], [[7.7, -2.6], [0.9, 0.7], Math.PI / 2]],
    caps: [[-5.6, -3.3], [-5.15, -3.3, 0.4], [-0.9, 3.5, 0.5, C.base], [-0.45, 3.5, 0.5, C.base], [7.2, -3.8, 0.45, C.front], [7.7, -3.8, 0.6]],
    resistors: [[-4.6, 3.6], [-4.6, 3.25], [-1.7, -3.9], [3.7, 1], [3.7, 1.35], [-8.4, -0.6, Math.PI / 2], [-8.05, -0.6, Math.PI / 2]],
    leds: [[-3.5, 2.2, "base"], [-3.2, 2.2, "auto"], [2.4, -3.6, "front"], [5.3, 1.7, "back"], [-8.3, -2.6, "front"], [5.9, -3.7, "base"]],
  },
  tall: {
    chips: [[[1.9, -7.2], [1.3, 0.8]], [[-2.1, 6.9], [1.3, 0.8]], [[0, 7.6], [0.9, 0.55]]],
    caps: [[-3.1, -3.6], [-3.1, -3.1, 0.4], [3.1, 3.3, 0.5, C.base], [3.1, 3.8, 0.4, C.front]],
    resistors: [[2.4, -1.6], [2.4, -1.25], [-2.5, 1.1], [-2.5, 1.45]],
    leds: [[0.4, -7.4, "auto"], [3.1, -2.4, "front"], [-3.1, 5.9, "base"], [1.3, 3.4, "back"]],
  },
};

const PLINTH = [[0, 0], [1.1, 0], [1.16, 0.04], [1.17, 0.12], [1.14, 0.18], [1.08, 0.2], [0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y));
export const Plinth = () => (
  <>
    <mesh castShadow receiveShadow><latheGeometry args={[PLINTH, 72]} /><meshStandardMaterial color={C.pad} roughness={0.5} /></mesh>
    <mesh rotation-x={Math.PI / 2} position={[0, 0.2, 0]}><torusGeometry args={[1.07, 0.022, 10, 80]} /><meshStandardMaterial color={C.gold} metalness={0.7} roughness={0.25} /></mesh>
  </>
);
function Station({ id, order, pos, on, onPick, hue, live }) {
  const g = useRef(), halo = useRef(), t = useRef(0);
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), k = 1 - Math.exp(-d * 7);
    // entrada única: cada estación se enchufa en orden
    t.current = live ? t.current + d : 9;
    const p = THREE.MathUtils.clamp((t.current - 0.25 - order * 0.16) / 0.5, 0, 1);
    const pop = p === 1 ? 1 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2; // sobrepaso leve
    g.current.scale.setScalar(Math.max(0.001, pop) * SCALE);
    halo.current.opacity = THREE.MathUtils.lerp(halo.current.opacity, on ? 0.95 : 0.3, k);
  });
  return (
    <group position={[pos[0], 0, pos[1]]} onClick={(e) => { e.stopPropagation(); onPick(id); }}
      onPointerOver={() => { document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = ""; }}>
      <Glow color={hue} size={6} opacity={0} matRef={halo} position={[0, 0.03, 0]} />
      <group ref={g}>
        <Plinth />
        <group rotation-y={-Math.PI / 4}><StationModel id={id} c={C} live={live} /></group>
      </group>
    </group>
  );
}

/* Zócalo libre: la siguiente conexión */
function Socket({ pos, live }) {
  const m = useRef(), t = useRef(0);
  useFrame((_, dt) => { if (live) { t.current += Math.min(dt, 0.05); m.current.opacity = 0.35 + 0.35 * Math.sin(t.current * 2.2) ** 2; } });
  return (
    <group position={[pos[0], 0, pos[1]]}>
      <Glow color={C.auto} size={4.6} opacity={0.55} matRef={m} position={[0, 0.03, 0]} />
      <mesh castShadow receiveShadow scale={[1, 0.6, 1]}><latheGeometry args={[PLINTH, 72]} /><meshStandardMaterial color={C.edge} roughness={0.5} /></mesh>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return <mesh key={i} position={[Math.cos(a) * 0.86, 0.13, Math.sin(a) * 0.86]} rotation-y={-a}><boxGeometry args={[0.09, 0.05, 0.22]} /><meshStandardMaterial color={C.gold} metalness={0.6} roughness={0.3} emissive={C.gold} emissiveIntensity={0.25} /></mesh>;
      })}
      {[[-0.22, 0], [0.22, 0], [0, 0.3]].map(([x, z]) => <mesh key={`${x}${z}`} position={[x, 0.125, z]}><cylinderGeometry args={[0.09, 0.09, 0.02, 24]} /><meshStandardMaterial color="#050b1c" /></mesh>)}
    </group>
  );
}

/* Convierte la ruta en curva y redondea apenas cada quiebre */
function toCurve(points, y) {
  const P = points.map(([x, z]) => new THREE.Vector3(x, y, z)), path = new THREE.CurvePath();
  let last = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const cut = Math.min(0.3, P[i].distanceTo(P[i - 1]) / 2.1, P[i].distanceTo(P[i + 1]) / 2.1);
    const a = P[i].clone().lerp(P[i - 1], cut / P[i].distanceTo(P[i - 1])), b = P[i].clone().lerp(P[i + 1], cut / P[i].distanceTo(P[i + 1]));
    path.add(new THREE.LineCurve3(last, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    last = b;
  }
  path.add(new THREE.LineCurve3(last, P[P.length - 1]));
  return path;
}
function Cable({ a, b, offset, color, live, dashed, phase }) {
  const curve = useMemo(() => toCurve(route(a, b, offset), 0.09), [a, b, offset]);
  const len = useMemo(() => curve.getLength(), [curve]);
  const dots = useRef([]), t = useRef(phase);
  useFrame((_, dt) => {
    if (!live || dashed) return;
    t.current += (Math.min(dt, 0.05) * 2.1) / len;
    dots.current.forEach((d, i) => d.position.copy(curve.getPointAt((t.current + i / 2) % 1)));
  });
  if (dashed) {
    const n = Math.floor(len / 0.42);
    return Array.from({ length: n }, (_, i) => {
      const p = curve.getPointAt((i + 0.5) / n), d = curve.getTangentAt((i + 0.5) / n);
      return <mesh key={i} position={p} rotation-y={Math.atan2(d.x, d.z)}><boxGeometry args={[0.1, 0.05, 0.22]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} /></mesh>;
    });
  }
  return (
    <>
      <mesh castShadow receiveShadow><tubeGeometry args={[curve, 120, 0.075, 12]} /><meshStandardMaterial color={color} roughness={0.3} emissive={color} emissiveIntensity={0.1} /></mesh>
      {live && [0, 1].map((i) => (
        <group key={i} ref={(el) => { if (el) dots.current[i] = el; }}>
          <mesh><sphereGeometry args={[0.105, 16, 12]} /><meshBasicMaterial color="#ffffff" /></mesh>
          <Glow color={color} size={1.5} position={[0, 0.09, 0]} />
        </group>
      ))}
    </>
  );
}

const HEAD = 3.2; // alto de la figura más alta, para encuadrar
/* Cámara: vista general o acercamiento a una estación, con un leve giro al mover el puntero */
function Rig({ layout, focus, wide, still, labels }) {
  const { camera, size } = useThree();
  const now = useRef(null), aim = useRef({ x: 0, y: 0 }), v = useMemo(() => new THREE.Vector3(), []);
  const home = useMemo(() => {
    // distancia mínima en la que cabe toda la placa
    const [w, h] = layout.slab, cam = new THREE.PerspectiveCamera(26, size.width / size.height, 0.1, 200);
    const corners = [-1, 1].flatMap((x) => [[x * w / 2, 0, h / 2], [x * w / 2, 0, -h / 2], [x * w * 0.32, HEAD, -h * 0.3]].map((p) => new THREE.Vector3(...p)));
    const half = Math.tan(THREE.MathUtils.degToRad(13)), at = { d: 0, pitch: layout.pitch, yaw: layout.yaw, x: 0, y: 0, z: 0 };
    const look = (d) => { place(cam, { ...at, d }); cam.updateMatrixWorld(); return corners.map((c) => c.clone().project(cam)); };
    for (let round = 0; round < 3; round++) {
      let lo = 5, hi = 120;
      for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (look(m).every((q) => Math.abs(q.x) < 0.985 && Math.abs(q.y) < 0.97)) hi = m; else lo = m; }
      at.d = hi;
      // centra la placa en vertical, un poco arriba para dejar sitio a la barra
      const ys = look(hi).map((q) => q.y);
      at.y += ((Math.max(...ys) + Math.min(...ys)) / 2 - (layout.year ? 0.05 : 0)) * half * hi;
    }
    return at;
  }, [layout, size]);

  useFrame(({ pointer }, dt) => {
    const at = focus && layout.at[focus];
    const to = at ? { d: wide ? 12.5 : 13.5, pitch: 0.6, yaw: wide ? -0.28 : -0.15, x: at[0] + (wide ? 1.9 : 0), y: 1.1, z: at[1] + (wide ? 0.5 : 0) } : home;
    const k = still || !now.current ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3.2);
    now.current ??= { ...to };
    for (const key in to) now.current[key] += (to[key] - now.current[key]) * k;
    if (!still && wide) {
      aim.current.x += (pointer.x * 0.07 - aim.current.x) * 0.05;
      aim.current.y += (pointer.y * 0.035 - aim.current.y) * 0.05;
    }
    place(camera, { ...now.current, yaw: now.current.yaw + aim.current.x, pitch: now.current.pitch - aim.current.y });
    camera.updateMatrixWorld();
    // las etiquetas HTML siguen a su estación
    for (const [id, [x, z]] of Object.entries(layout.at)) {
      const el = labels.current[id];
      if (!el) continue;
      el.dataset.ready = "";
      v.set(x, 0, z + 1.62).project(camera);
      el.style.transform = `translate(-50%, 0) translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px)`;
    }
  });
  return null;
}
function place(cam, { d, pitch, yaw, x, y, z }) {
  cam.position.set(x + Math.sin(yaw) * Math.cos(pitch) * d, y + Math.sin(pitch) * d, z + Math.cos(yaw) * Math.cos(pitch) * d);
  cam.lookAt(x, y, z);
}

export default function BoardScene({ stations, years, focus, onPick, still, wide, visible, labels }) {
  const layout = LAYOUTS[wide ? "wide" : "tall"], parts = PARTS[wide ? "wide" : "tall"], live = !still;
  const [w, h] = layout.slab, r = Math.max(w, h) / 2 + 1;
  return (
    <Canvas flat shadows="percentage" scene={{ environmentIntensity: 0.3 }} dpr={[1, 2]} frameloop={visible ? "always" : "never"} camera={{ fov: 26, near: 0.5, far: 200 }} style={{ touchAction: "pan-y" }}>
      <Studio />
      <hemisphereLight args={["#ffffff", "#4660a8", 0.6]} />
      <directionalLight position={[-7, 14, 7]} intensity={1.7} castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} shadow-radius={5}>
        <orthographicCamera attach="shadow-camera" args={[-r, r, r, -r, 0.5, 45]} />
      </directionalLight>
      <directionalLight position={[8, 5, -8]} intensity={0.7} color="#9db8ff" />
      <Rig layout={layout} focus={focus} wide={wide} still={still} labels={labels} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.7, 0]} receiveShadow><planeGeometry args={[90, 90]} /><shadowMaterial color="#0b1a3a" opacity={0.28} /></mesh>
      <Slab slab={layout.slab} at={layout.at} years={years} spots={layout.year} />
      {parts.chips.map(([p, s, turn], i) => <Chip key={i} p={p} s={s} turn={turn} />)}
      {parts.caps.map(([x, z, ht, c], i) => <Cap key={i} p={[x, z]} h={ht} c={c} />)}
      {parts.resistors.map(([x, z, turn], i) => <Resistor key={i} p={[x, z]} turn={turn} />)}
      {parts.leds.map(([x, z, c], i) => <Led key={i} p={[x, z]} c={c} phase={i * 1.3} live={live} />)}
      {LINKS.flatMap((l) => l.cables.map((k, i) => (
        <Cable key={`${l.from}-${l.to}-${k}`} a={layout.at[l.from]} b={layout.at[l.to]} offset={(i - (l.cables.length - 1) / 2) * 0.27} color={C[k]} live={live} phase={i * 0.17} />
      )))}
      <Cable a={layout.at.panel} b={layout.at.next} offset={0} color={C.auto} dashed />
      {stations.map((s, i) => <Station key={s.id} id={s.id} order={i} pos={layout.at[s.id]} on={focus === s.id} onPick={onPick} hue={C[s.cables[0]]} live={live} />)}
      <Socket pos={layout.at.next} live={live} />
    </Canvas>
  );
}
