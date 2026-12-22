import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

/* Piezas base. Todas proyectan y reciben sombra. */
const Mat = ({ c, rough = 0.45, metal = 0, glow = 0 }) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={metal} emissive={glow ? c : "#000000"} emissiveIntensity={glow} />
);
const Box = ({ s, p, c, r = 0.04, rot, ...m }) => (
  <RoundedBox args={s} radius={Math.min(r, ...s.map((n) => n / 2.1))} smoothness={3} position={p} rotation={rot} castShadow receiveShadow><Mat c={c} {...m} /></RoundedBox>
);
const Cyl = ({ r, r2 = r, h, p, c, rot, seg = 32, ...m }) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r2, r, h, seg]} /><Mat c={c} {...m} /></mesh>
);
const Ball = ({ r, p, c, ...m }) => (
  <mesh position={p} castShadow><sphereGeometry args={[r, 24, 18]} /><Mat c={c} {...m} /></mesh>
);
const UP = new THREE.Vector3(0, 1, 0);
function Rod({ a, b, r = 0.025, c }) {
  const { mid, q, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), len = d.length();
    return { len, mid: A.addScaledVector(d, 0.5), q: new THREE.Quaternion().setFromUnitVectors(UP, d.divideScalar(len)) };
  }, [a, b]);
  return <mesh position={mid} quaternion={q} castShadow><cylinderGeometry args={[r, r, len, 8]} /><Mat c={c} rough={0.4} /></mesh>;
}
/* Gira o mueve un grupo mientras `live`; con movimiento reducido queda quieto. */
function Moving({ live, tick, children, ...rest }) {
  const g = useRef(), t = useRef(0);
  useFrame((_, dt) => { if (live) { t.current += Math.min(dt, 0.05); tick(g.current, t.current); } });
  return <group ref={g} {...rest}>{children}</group>;
}

const FACING = Math.PI / 4; // de frente a la cámara isométrica
const SCREEN = "#0f1d3d";

const spin = (g, t) => { g.rotation.x = t * 4; };
function Fan({ p, r, c, live }) {
  return (
    <group position={p}>
      <mesh rotation-y={Math.PI / 2} castShadow><torusGeometry args={[r, r * 0.13, 10, 36]} /><Mat c={c.top} /></mesh>
      <Moving live={live} tick={spin}>
        <Cyl r={r * 0.26} h={0.06} rot={[0, 0, Math.PI / 2]} c={c.base} />
        {[0, 1, 2, 3, 4].map((i) => (
          <group key={i} rotation-x={(i / 5) * Math.PI * 2}><Box s={[0.02, r * 0.66, r * 0.42]} p={[0, r * 0.52, 0]} rot={[0, 0.5, 0]} c={c.base} r={0.008} /></group>
        ))}
      </Moving>
    </group>
  );
}

/* Soporte: torre abierta con sus componentes y un destornillador */
function Tower({ c, live }) {
  return (
    <>
      <group position={[-0.12, 0.2, -0.14]}>
        <Box s={[0.05, 1.4, 1.2]} p={[-0.36, 0.76, 0]} c={c.ink} />
        <Box s={[0.78, 0.07, 1.2]} p={[0, 0.07, 0]} c={c.ink} />
        <Box s={[0.78, 0.07, 1.2]} p={[0, 1.45, 0]} c={c.ink} />
        <Box s={[0.78, 1.4, 0.07]} p={[0, 0.76, 0.57]} c={c.ink} />
        <Box s={[0.78, 1.4, 0.05]} p={[0, 0.76, -0.58]} c={c.ink} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} s={[0.5, 0.045, 0.03]} p={[0, 0.34 + i * 0.11, 0.61]} c={c.top} r={0.015} />)}
        <Cyl r={0.055} h={0.03} p={[0, 1.22, 0.615]} rot={[Math.PI / 2, 0, 0]} c={c.base} glow={0.5} />
        <group position={[0.42, 0, 0]}>
          <Box s={[0.03, 1.05, 0.9]} p={[-0.31, 0.86, -0.02]} c={c.base} r={0.01} rough={0.7} />
          <Fan p={[-0.12, 1.08, -0.18]} r={0.22} c={c} live={live} />
          {[0, 1, 2, 3].map((i) => <Box key={i} s={[0.14, 0.42, 0.035]} p={[-0.2, 1.08, 0.14 + i * 0.075]} c={i % 2 ? c.auto : c.top} r={0.01} />)}
          <Box s={[0.24, 0.13, 0.86]} p={[-0.16, 0.64, -0.02]} c={c.back} />
          <Box s={[0.02, 0.05, 0.6]} p={[-0.035, 0.64, -0.02]} c={c.top} r={0.008} />
          <Box s={[0.3, 0.28, 0.6]} p={[-0.15, 0.26, -0.2]} c={c.top} />
        </group>
      </group>
      <group position={[0.62, 0.29, 0.52]} rotation-y={0.72}>
        <Cyl r={0.085} r2={0.07} h={0.36} p={[-0.2, 0, 0]} rot={[0, 0, Math.PI / 2]} c={c.front} seg={8} />
        <Cyl r={0.024} h={0.4} p={[0.17, -0.01, 0]} rot={[0, 0, Math.PI / 2]} c={c.top} rough={0.25} metal={0.5} />
      </group>
    </>
  );
}

function Book({ y, w, d, h, c, page, turn = 0 }) {
  return (
    <group position={[0, y, 0]} rotation-y={turn}>
      <Box s={[w, 0.035, d]} p={[0, 0.018, 0]} c={c} r={0.015} />
      <Box s={[w, 0.035, d]} p={[0, h - 0.018, 0]} c={c} r={0.015} />
      <Box s={[0.05, h, d]} p={[-w / 2 + 0.02, h / 2, 0]} c={c} r={0.02} />
      <Box s={[w - 0.1, h - 0.07, d - 0.08]} p={[0, h / 2, 0]} c={page} r={0.01} rough={0.9} />
    </group>
  );
}

const CODE = [[0, 0.3, "auto"], [0.1, 0.48, "back"], [0.1, 0.34, "top"], [0.2, 0.42, "front"], [0.1, 0.26, "base"], [0, 0.18, "auto"]];
/* Campuslands: portátil con código sobre los libros, y el café */
function Study({ c }) {
  return (
    <group rotation-y={FACING}>
      <group position={[-0.14, 0, -0.08]}>
        <Book y={0.2} w={1.36} d={0.98} h={0.2} c={c.back} page={c.page} turn={0.07} />
        <Book y={0.4} w={1.24} d={0.92} h={0.17} c={c.front} page={c.page} turn={-0.08} />
        <Box s={[1.14, 0.05, 0.78]} p={[0, 0.6, 0.02]} c={c.top} r={0.02} />
        {[0, 1, 2].map((r) => <Box key={r} s={[0.94, 0.012, 0.09]} p={[0, 0.63, -0.17 + r * 0.12]} c={c.ink} r={0.005} />)}
        <Box s={[0.34, 0.01, 0.17]} p={[0, 0.628, 0.28]} c={c.shade} r={0.004} />
        <group position={[0, 0.63, -0.36]} rotation-x={-0.24}>
          <Box s={[1.14, 0.8, 0.045]} p={[0, 0.4, 0]} c={c.top} r={0.03} />
          <Box s={[1.04, 0.69, 0.02]} p={[0, 0.41, 0.022]} c={SCREEN} r={0.01} />
          {CODE.map(([x, w, k], i) => <Box key={i} s={[w, 0.045, 0.012]} p={[-0.42 + x + w / 2, 0.66 - i * 0.1, 0.038]} c={c[k]} r={0.005} glow={0.35} />)}
        </group>
      </group>
      <group position={[0.8, 0.2, 0.34]}>
        <Cyl r={0.12} r2={0.145} h={0.28} p={[0, 0.14, 0]} c={c.auto} />
        <Cyl r={0.12} h={0.01} p={[0, 0.281, 0]} c="#5a3522" />
        <mesh position={[0.15, 0.15, 0]} castShadow><torusGeometry args={[0.075, 0.022, 10, 24]} /><Mat c={c.auto} /></mesh>
      </group>
    </group>
  );
}

const orbit = (g, t) => { g.rotation.y = t * 0.45; };
const bob = (g, t) => { g.position.y = Math.sin(t * 1.8) * 0.03; };
const blink = (g, t) => { g.scale.y = t % 3.4 > 3.25 ? 0.12 : 1; };
/* FullService: un agente con los nodos de su flujo alrededor */
function Agent({ c, live }) {
  return (
    <>
      <group rotation-y={FACING}>
        <Moving live={live} tick={bob}>
          <Cyl r={0.2} r2={0.26} h={0.16} p={[0, 0.34, 0]} c={c.ink} />
          <Box s={[0.72, 0.56, 0.54]} p={[0, 0.68, 0]} c={c.auto} r={0.16} />
          <Box s={[0.34, 0.2, 0.03]} p={[0, 0.7, 0.27]} c={c.top} r={0.03} />
          {["auto", "back", "front"].map((k, i) => <Ball key={k} r={0.033} p={[-0.1 + i * 0.1, 0.7, 0.29]} c={c[k]} glow={0.4} />)}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.44, 0.7, 0.02]} rotation-z={s * 0.28}>
              <mesh castShadow><capsuleGeometry args={[0.075, 0.24, 6, 16]} /><Mat c={c.ink} /></mesh>
              <Ball r={0.095} p={[0, -0.22, 0]} c={c.top} />
            </group>
          ))}
          <Cyl r={0.13} h={0.12} p={[0, 1, 0]} c={c.ink} />
          <Box s={[0.98, 0.66, 0.64]} p={[0, 1.36, 0]} c={c.top} r={0.2} />
          <Box s={[0.78, 0.42, 0.05]} p={[0, 1.36, 0.31]} c={SCREEN} r={0.1} />
          <Moving live={live} tick={blink} position={[0, 1.4, 0.345]}>
            {[-0.18, 0.18].map((x) => <Box key={x} s={[0.1, 0.17, 0.02]} p={[x, 0, 0]} c={c.auto} r={0.045} glow={0.7} />)}
          </Moving>
          <Box s={[0.18, 0.035, 0.02]} p={[0, 1.24, 0.345]} c={c.auto} r={0.015} glow={0.7} />
          {[-1, 1].map((s) => <Cyl key={s} r={0.14} h={0.1} p={[s * 0.52, 1.36, 0]} rot={[0, 0, Math.PI / 2]} c={c.auto} />)}
          <Cyl r={0.022} h={0.22} p={[0, 1.79, 0]} c={c.ink} />
          <Ball r={0.075} p={[0, 1.93, 0]} c={c.front} glow={0.25} />
        </Moving>
      </group>
      <Moving live={live} tick={orbit} position={[0, 0.5, 0]}>
        <mesh rotation-x={Math.PI / 2} castShadow><torusGeometry args={[0.94, 0.018, 8, 72]} /><Mat c={c.ink} /></mesh>
        {["back", "front", "base"].map((k, i) => {
          const a = (i / 3) * Math.PI * 2 + 0.5;
          return (
            <group key={k} position={[Math.cos(a) * 0.94, 0, Math.sin(a) * 0.94]} rotation-y={-a}>
              <Box s={[0.2, 0.24, 0.26]} c={c[k]} r={0.06} />
              <Box s={[0.02, 0.1, 0.12]} p={[0.1, 0, 0]} c={c.top} r={0.02} />
            </group>
          );
        })}
      </Moving>
    </>
  );
}

const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const LEVELS = [[0.2, 0.5], [0.62, 0.36], [1, 0.235], [1.34, 0.13], [1.72, 0.1], [2.1, 0.07]]; // altura, medio ancho
const LATTICE = LEVELS.slice(1).flatMap(([y2, w2], i) => {
  const [y1, w1] = LEVELS[i];
  return CORNERS.flatMap(([x, z], k) => {
    const [nx, nz] = CORNERS[(k + 1) % 4];
    const lo = [x * w1, y1, z * w1], hi = [x * w2, y2, z * w2], loN = [nx * w1, y1, nz * w1], hiN = [nx * w2, y2, nz * w2];
    return [{ a: lo, b: hi, r: 0.03 }, { a: lo, b: hiN, r: 0.014 }, { a: loN, b: hi, r: 0.014 }, { a: hi, b: hiN, r: 0.016 }];
  });
});
const ARMS = [[1.42, 0.8], [1.8, 0.6]].flatMap(([y, x]) => [-1, 1].flatMap((s) => [
  { a: [0, y, 0.09], b: [s * x, y, 0], r: 0.022 }, { a: [0, y, -0.09], b: [s * x, y, 0], r: 0.022 }, { a: [0, y + 0.2, 0], b: [s * x, y, 0], r: 0.018 },
]));
/* Aisladores: tres fases por lado, con los colores del código eléctrico */
const PHASES = [["auto", -0.8, 1.42], ["back", 0.8, 1.42], ["front", -0.6, 1.8], ["auto", 0.6, 1.8]];
/* ESSA: torre de transmisión con celosía y un transformador */
function Pylon({ c }) {
  return (
    <>
      {CORNERS.map(([x, z]) => <Box key={`${x}${z}`} s={[0.2, 0.09, 0.2]} p={[x * 0.5, 0.23, z * 0.5]} c={c.shade} r={0.02} />)}
      {LATTICE.map((l, i) => <Rod key={i} {...l} c={c.ink} />)}
      <Rod a={TIP[0]} b={TIP[1]} r={0.03} c={c.ink} />
      <group rotation-y={FACING}>
        {ARMS.map((l, i) => <Rod key={i} {...l} c={c.ink} />)}
        {PHASES.map(([k, x, y]) => (
          <group key={`${x}${y}`} position={[x, y, 0]}>
            <Cyl r={0.012} h={0.3} p={[0, -0.15, 0]} c={c.ink} />
            {[0, 1, 2].map((i) => <Cyl key={i} r={0.075} r2={0.04} h={0.045} p={[0, -0.08 - i * 0.065, 0]} c={c[k]} rough={0.25} />)}
            <Ball r={0.042} p={[0, -0.29, 0]} c={c.top} />
          </group>
        ))}
        <group position={[0, 0.2, 0.84]}>
          <Box s={[0.42, 0.3, 0.26]} p={[0, 0.17, 0]} c={c.base} r={0.03} />
          {[-0.14, -0.05, 0.04, 0.13].map((x) => <Box key={x} s={[0.03, 0.22, 0.03]} p={[x, 0.16, 0.14]} c={c.top} r={0.01} />)}
          {["auto", "back", "front"].map((k, i) => <Cyl key={k} r={0.035} r2={0.02} h={0.12} p={[-0.13 + i * 0.13, 0.37, 0]} c={c[k]} />)}
        </group>
      </group>
    </>
  );
}
const TIP = [[0, 2.08, 0], [0, 2.32, 0]];

const BARS = [["auto", 0.24], ["back", 0.38], ["front", 0.18], ["base", 0.31], ["back", 0.27]];
const TREND = new THREE.CatmullRomCurve3([[-0.42, 0], [-0.25, 0.1], [-0.08, 0.05], [0.12, 0.2], [0.28, 0.15], [0.46, 0.3]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
function Bars({ c, live }) {
  const ticks = useMemo(() => BARS.map((_, i) => (g, t) => { g.scale.y = 1 + Math.sin(t * 1.3 + i * 1.7) * 0.22; }), []);
  return BARS.map(([k, h], i) => (
    <Moving key={i} live={live} tick={ticks[i]} position={[-0.42 + i * 0.13, 0, 0]}><Box s={[0.085, h, 0.025]} p={[0, h / 2, 0]} c={c[k]} r={0.012} glow={0.3} /></Moving>
  ));
}
const pulse = (g, t) => { g.scale.setScalar(1 + Math.sin(t * 3) * 0.16); };
/* Panel de Agentes: monitor con el tablero en vivo */
function Dashboard({ c, live }) {
  return (
    <group rotation-y={FACING}>
      <Cyl r={0.42} h={0.05} p={[0, 0.225, -0.2]} c={c.ink} seg={48} />
      <Box s={[0.16, 0.5, 0.08]} p={[0, 0.45, -0.26]} c={c.ink} />
      <group position={[0, 1.24, -0.12]} rotation-x={-0.06}>
        <Box s={[1.84, 1.2, 0.1]} c={c.ink} r={0.05} />
        <Box s={[1.72, 1.08, 0.03]} p={[0, 0, 0.045]} c={SCREEN} r={0.012} />
        <group position={[0, 0, 0.07]}>
          <Box s={[0.26, 1, 0.012]} p={[-0.7, 0, 0]} c={c.back} r={0.005} />
          <Ball r={0.05} p={[-0.7, 0.38, 0.01]} c={c.top} />
          {[0, 1, 2, 3].map((i) => <Box key={i} s={[0.15, 0.035, 0.012]} p={[-0.7, 0.2 - i * 0.12, 0.012]} c={c.top} r={0.005} />)}
          {["auto", "front", "base"].map((k, i) => (
            <group key={k} position={[-0.32 + i * 0.44, 0.37, 0]}>
              <Box s={[0.38, 0.21, 0.02]} c="#22365f" r={0.008} />
              <Moving live={live} tick={pulse} position={[-0.11, 0, 0.02]}><Ball r={0.038} c={c[k]} glow={0.5} /></Moving>
              <Box s={[0.17, 0.04, 0.012]} p={[0.05, 0, 0.014]} c={c.top} r={0.005} />
            </group>
          ))}
          <group position={[0.12, -0.44, 0]}><Bars c={c} live={live} /></group>
          <group position={[0.12, -0.14, 0.02]}>
            <mesh castShadow><tubeGeometry args={[TREND, 48, 0.017, 8]} /><Mat c={c.auto} glow={0.5} /></mesh>
            <Ball r={0.042} p={[0.46, 0.3, 0]} c={c.top} glow={0.3} />
          </group>
          <mesh position={[0.52, -0.31, 0.01]}><torusGeometry args={[0.1, 0.034, 10, 36, Math.PI * 1.45]} /><Mat c={c.base} glow={0.3} /></mesh>
          <mesh position={[0.52, -0.31, 0.01]} rotation-z={Math.PI * 1.5}><torusGeometry args={[0.1, 0.034, 10, 24, Math.PI * 0.45]} /><Mat c={c.front} glow={0.3} /></mesh>
        </group>
      </group>
      <Box s={[0.86, 0.05, 0.28]} p={[-0.08, 0.23, 0.6]} c={c.top} r={0.02} />
      {[0, 1, 2].map((i) => <Box key={i} s={[0.76, 0.014, 0.055]} p={[-0.08, 0.258, 0.52 + i * 0.078]} c={c.ink} r={0.005} />)}
      <mesh position={[0.52, 0.24, 0.6]} scale={[0.09, 0.05, 0.13]} castShadow><sphereGeometry args={[1, 24, 16]} /><Mat c={c.top} /></mesh>
    </group>
  );
}

/* Ilustraciones de los proyectos destacados. Se renderizan a imagen con arte.html. */
function Contract({ c }) {
  return (
    <group rotation-y={FACING}>
      <group position={[-0.25, 0.2, 0]} rotation-x={-0.2}>
        <Box s={[1.5, 2, 0.1]} p={[0, 1, 0]} c={c.back} r={0.05} />
        <Box s={[1.3, 1.72, 0.03]} p={[0, 0.95, 0.065]} c={c.page} r={0.01} rough={0.85} />
        <Box s={[0.6, 0.17, 0.1]} p={[0, 1.93, 0.07]} c={c.ink} metal={0.5} />
        <Box s={[0.7, 0.085, 0.015]} p={[-0.18, 1.62, 0.085]} c={SCREEN} r={0.006} />
        {["base", "base", "base", "auto"].map((k, i) => (
          <group key={i} position={[0, 1.36 - i * 0.22, 0.085]}>
            <Box s={[0.13, 0.13, 0.03]} p={[-0.47, 0, 0]} c={c[k]} r={0.03} />
            <Box s={[[0.72, 0.56, 0.66, 0.42][i], 0.05, 0.012]} p={[-0.32 + [0.72, 0.56, 0.66, 0.42][i] / 2, 0, 0]} c={c.shade} r={0.005} />
          </group>
        ))}
        <Box s={[0.46, 0.022, 0.012]} p={[-0.28, 0.32, 0.085]} c={SCREEN} r={0.004} />
        <Cyl r={0.19} h={0.05} p={[0.36, 0.38, 0.1]} rot={[Math.PI / 2, 0, 0]} c={c.auto} seg={14} />
        <Cyl r={0.12} h={0.03} p={[0.36, 0.38, 0.135]} rot={[Math.PI / 2, 0, 0]} c={c.front} />
      </group>
      <group position={[0.98, 0.2, 0.42]} rotation-y={-0.3}>
        <Box s={[0.78, 0.72, 0.16]} p={[0, 0.38, 0]} c={c.top} r={0.05} />
        <Box s={[0.78, 0.18, 0.17]} p={[0, 0.67, 0]} c={c.front} r={0.05} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Box key={i} s={[0.12, 0.11, 0.03]} p={[-0.255 + (i % 4) * 0.17, 0.42 - Math.floor(i / 4) * 0.18, 0.085]} c={c[["base", "base", "shade", "back", "base", "auto", "shade", "shade"][i]]} r={0.02} />)}
      </group>
      {[0, 1, 2, 3, 4].map((i) => <Cyl key={i} r={0.2} h={0.07} p={[-1.08 + (i % 2) * 0.02, 0.24 + i * 0.075, 0.66]} c={c.auto} rough={0.3} metal={0.3} />)}
      {[0, 1].map((i) => <Cyl key={i} r={0.2} h={0.07} p={[-0.62, 0.24 + i * 0.075, 0.86]} c={c.auto} rough={0.3} metal={0.3} />)}
    </group>
  );
}
const Shelf = ({ y }) => <Box s={[1.04, 0.035, 0.66]} p={[0, y, 0.02]} c="#a9c6f2" r={0.01} />;
function Fridge({ c }) {
  return (
    <group rotation-y={FACING}>
      <group position={[-0.2, 0.2, -0.2]}>
        <Box s={[1.24, 2.15, 0.08]} p={[0, 1.08, -0.36]} c={c.top} />
        {[-0.58, 0.58].map((x) => <Box key={x} s={[0.09, 2.15, 0.8]} p={[x, 1.08, 0]} c={c.top} />)}
        {[0.05, 2.12].map((y) => <Box key={y} s={[1.24, 0.09, 0.8]} p={[0, y, 0]} c={c.top} />)}
        <Box s={[1.06, 1.98, 0.02]} p={[0, 1.08, -0.31]} c="#cfe0fb" r={0.005} glow={0.12} />
        <Shelf y={0.72} /><Shelf y={1.36} />
        <group position={[0.59, 1.08, 0.4]} rotation-y={0.5}>
          <Box s={[0.1, 2.15, 1.12]} p={[0, 0, 0.56]} c={c.top} />
          <Box s={[0.05, 0.5, 0.06]} p={[0.08, 0.1, 1]} c={c.ink} metal={0.5} />
          {[-0.55, 0.15].map((y) => <Box key={y} s={[0.16, 0.14, 0.86]} p={[-0.1, y, 0.56]} c={c.back} />)}
          <Cyl r={0.08} h={0.42} p={[-0.11, -0.26, 0.36]} c={c.front} /><Cyl r={0.08} h={0.34} p={[-0.11, -0.3, 0.62]} c={c.auto} />
          <Cyl r={0.075} h={0.36} p={[-0.11, 0.4, 0.5]} c={c.base} />
        </group>
        {[[-0.34, 0.1], [-0.08, 0.16], [-0.2, -0.12]].map(([x, z], i) => <group key={i} position={[x, 0.88, z]}><Ball r={0.14} c={c.front} rough={0.25} /><Cyl r={0.02} h={0.07} p={[0, 0.15, 0]} c={c.base} /></group>)}
        {[0.2, 0.34].map((x) => <group key={x} position={[x, 0.82, 0.05]} rotation={[1.45, 0, 0]}><Cyl r={0.02} r2={0.085} h={0.5} c="#ff9640" /><Cyl r={0.05} r2={0.02} h={0.16} p={[0, 0.31, 0]} c={c.base} /></group>)}
        <Box s={[0.24, 0.4, 0.24]} p={[-0.32, 1.59, 0]} c={c.top} r={0.03} /><Box s={[0.245, 0.14, 0.245]} p={[-0.32, 1.56, 0]} c={c.auto} r={0.02} />
        <group position={[0.18, 1.45, 0.02]}>
          <Cyl r={0.07} r2={0.09} h={0.18} p={[0, 0, 0]} c="#9be08a" />
          {[[0, 0.2, 0], [0.13, 0.13, 0.04], [-0.13, 0.13, 0.04], [0, 0.13, 0.14], [0.03, 0.14, -0.12]].map((p, i) => <Ball key={i} r={0.125} p={p} c={c.base} rough={0.8} />)}
        </group>
        <Box s={[0.94, 0.4, 0.58]} p={[0, 0.32, 0.02]} c="#a9c6f2" r={0.04} />
        <Box s={[0.3, 0.05, 0.04]} p={[0, 0.42, 0.33]} c={c.back} r={0.02} />
      </group>
      <group position={[-1.02, 0.24, 0.6]} rotation={[-0.32, 0.3, 0]}>
        <Box s={[0.6, 1.08, 0.07]} p={[0, 0.54, 0]} c={c.ink} r={0.034} />
        <Box s={[0.52, 0.96, 0.02]} p={[0, 0.54, 0.035]} c={SCREEN} r={0.008} />
        {[[-0.06, 0.86, 0.34, "top"], [0.05, 0.68, 0.36, "base"], [-0.08, 0.48, 0.3, "top"], [0.06, 0.28, 0.34, "base"]].map(([x, y, w, k]) => <Box key={y} s={[w, 0.13, 0.025]} p={[x, y, 0.055]} c={c[k]} r={0.012} />)}
      </group>
    </group>
  );
}
function PanelArt({ c, live }) {
  return (
    <>
      <Dashboard c={c} live={live} />
      {[[-1.02, 1.1], [1.1, -1.02]].map(([x, z]) => <group key={x} position={[x, 0.09, z]} scale={0.54}><Agent c={c} live={live} /></group>)}
    </>
  );
}

const MODELS = { soporte: Tower, campus: Study, fullservice: Agent, essa: Pylon, panel: Dashboard, "arte-panel": PanelArt, "arte-sicti": Contract, "arte-meal": Fridge };
export default function StationModel({ id, c, live }) {
  const M = MODELS[id];
  return <M c={c} live={live} />;
}
