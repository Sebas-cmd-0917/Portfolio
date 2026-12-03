import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* ───────── colores del tema (se leen de las variables CSS y se actualizan al cambiar de tema) ───────── */
const VARS = { body:"--cup-body", rim:"--cup-rim", inner:"--cup-inner", coffee:"--coffee-top", foam:"--coffee-foam", saucer:"--saucer", bg:"--bg", shadow:"--textHead" };
function readColors() {
  const cs = getComputedStyle(document.documentElement);
  return Object.fromEntries(Object.entries(VARS).map(([k, v]) => [k, cs.getPropertyValue(v).trim() || "#9C6644"]));
}
function useThemeColors() {
  const [colors, setColors] = useState(readColors);
  useEffect(() => {
    const mo = new MutationObserver(() => setColors(readColors()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return colors;
}

/* ───────── geometría procedural ───────── */
const smooth = (pts, n) => new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(n);

// perfil exterior → borde → interior (r, y)
const CUP_PROFILE = smooth([
  [0.0, 0.0], [0.5, 0.0], [0.58, 0.05], [0.72, 0.45], [0.85, 0.98], [0.88, 1.1],
  [0.845, 1.12], [0.81, 1.08], [0.7, 0.5], [0.52, 0.18], [0.0, 0.14],
], 90);
const SAUCER_PROFILE = smooth([
  [0.0, 0.0], [0.95, 0.0], [1.35, 0.07], [1.52, 0.17], [1.55, 0.21],
  [1.48, 0.21], [1.15, 0.13], [0.75, 0.11], [0.0, 0.11],
], 60);

/* arte latte (rosetta) dibujado en un canvas 2D */
function makeLatteTexture(coffee, foam) {
  const S = 512, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(S / 2, S / 2, 20, S / 2, S / 2, S / 2);
  grad.addColorStop(0, "#6B4630"); grad.addColorStop(0.55, coffee); grad.addColorStop(1, "#2A190D");
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  // crema en el borde
  const ring = g.createRadialGradient(S / 2, S / 2, S * 0.36, S / 2, S / 2, S / 2);
  ring.addColorStop(0, "rgba(221,184,146,0)"); ring.addColorStop(1, "rgba(221,184,146,0.55)");
  g.fillStyle = ring; g.fillRect(0, 0, S, S);
  // rosetta: hojas apiladas que se estrechan hacia arriba + tallo
  g.strokeStyle = foam; g.fillStyle = foam; g.lineCap = "round"; g.lineJoin = "round";
  const cx = S / 2, top = S * 0.2, bottom = S * 0.8, leaves = 7;
  for (let i = 0; i < leaves; i++) {
    const t = i / (leaves - 1);
    const y = bottom - t * (bottom - top - 30);
    const w = (1 - t * 0.72) * S * 0.26;
    g.globalAlpha = 0.92 - t * 0.15;
    g.lineWidth = 15 - t * 6;
    g.beginPath(); g.moveTo(cx, y); g.quadraticCurveTo(cx - w, y - 26, cx - w * 0.55, y - 52); g.stroke();
    g.beginPath(); g.moveTo(cx, y); g.quadraticCurveTo(cx + w, y - 26, cx + w * 0.55, y - 52); g.stroke();
  }
  g.globalAlpha = 0.95; g.lineWidth = 11;
  g.beginPath(); g.moveTo(cx, bottom + 30); g.lineTo(cx, top - 12); g.stroke();
  g.beginPath(); g.arc(cx, top - 28, 15, 0, Math.PI * 2); g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

/* vapor: partículas suaves que suben, se ensanchan y se desvanecen */
function makeSteam(count = 60) {
  const geo = new THREE.BufferGeometry();
  const seed = new Float32Array(count * 3).map(() => Math.random());
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geo.setAttribute("aLife", new THREE.BufferAttribute(new Float32Array(count), 1));
  geo.userData.seed = seed;
  return geo;
}
const STEAM_VERT = `
  attribute float aLife; varying float vLife; uniform float uSize;
  void main(){ vLife = aLife; vec4 mv = modelViewMatrix * vec4(position,1.0);
    gl_PointSize = uSize * (0.6 + aLife * 1.6) / -mv.z; gl_Position = projectionMatrix * mv; }`;
const STEAM_FRAG = `
  varying float vLife; uniform vec3 uColor;
  void main(){ float d = length(gl_PointCoord - 0.5); float soft = 1.0 - smoothstep(0.0, 0.5, d);
    gl_FragColor = vec4(uColor, soft * soft * sin(3.14159 * vLife) * 0.15); }`;

function Steam({ color, still }) {
  const geo = useMemo(() => makeSteam(), []);
  const pts = useRef();
  useFrame(({ clock }) => {
    const g = pts.current?.geometry; if (!g) return;
    const t = still ? 2 : clock.elapsedTime;
    const pos = g.attributes.position, life = g.attributes.aLife, seed = g.userData.seed;
    for (let i = 0; i < pos.count; i++) {
      const l = (t * 0.16 + seed[i * 3]) % 1;
      const sway = Math.sin(t * 1.1 + seed[i * 3 + 1] * 6.28 + l * 5) * 0.1 * l;
      pos.setXYZ(i, (seed[i * 3 + 2] - 0.5) * 0.36 + sway, 1.2 + l * 0.95, (seed[i * 3 + 1] - 0.5) * 0.3);
      life.setX(i, l);
    }
    pos.needsUpdate = true; life.needsUpdate = true;
  });
  return (
    <points ref={pts} geometry={geo} frustumCulled={false}>
      <shaderMaterial transparent depthWrite={false} vertexShader={STEAM_VERT} fragmentShader={STEAM_FRAG}
        uniforms={{ uColor: { value: new THREE.Color(color) }, uSize: { value: 150 } }} />
    </points>
  );
}

function Cup({ colors }) {
  const latte = useMemo(() => makeLatteTexture(colors.coffee, colors.foam), [colors.coffee, colors.foam]);
  useEffect(() => () => latte.dispose(), [latte]);
  const ceramic = { roughness: 0.32, metalness: 0.02, clearcoat: 0.7, clearcoatRoughness: 0.18 };
  return (
    <group position={[0, -0.55, 0]}>
      {/* platillo */}
      <mesh position={[0, -0.11, 0]}>
        <latheGeometry args={[SAUCER_PROFILE, 72]} />
        <meshPhysicalMaterial color={colors.saucer} side={THREE.DoubleSide} {...ceramic} />
      </mesh>
      {/* cuerpo */}
      <mesh>
        <latheGeometry args={[CUP_PROFILE, 72]} />
        <meshPhysicalMaterial color={colors.body} side={THREE.DoubleSide} {...ceramic} />
      </mesh>
      {/* borde */}
      <mesh position={[0, 1.11, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.865, 0.022, 12, 72]} />
        <meshPhysicalMaterial color={colors.rim} {...ceramic} />
      </mesh>
      {/* asa */}
      <mesh position={[0.84, 0.6, 0]} rotation-z={-Math.PI / 2} scale={[1, 0.8, 1]}>
        <torusGeometry args={[0.3, 0.07, 18, 40, Math.PI]} />
        <meshPhysicalMaterial color={colors.body} {...ceramic} />
      </mesh>
      {/* café con arte latte */}
      <mesh position={[0, 1.02, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.8, 64]} />
        <meshStandardMaterial map={latte} roughness={0.28} />
      </mesh>
    </group>
  );
}

export default function Cup3D({ reduceMotion = false }) {
  const colors = useThemeColors();
  return (
    <Canvas flat dpr={[1, 2]} camera={{ position: [0, 2.5, 7.1], fov: 30 }} gl={{ antialias: true, alpha: true }} style={{ touchAction: "pan-y" }}>
      <hemisphereLight args={["#fff3e4", colors.bg, 1.15]} />
      <directionalLight position={[3.5, 5, 3]} intensity={2.1} />
      <directionalLight position={[-4, 2.5, -3]} intensity={0.9} color="#ffd9b0" />
      <Cup colors={colors} />
      <Steam color={colors.rim} still={reduceMotion} />
      <ContactShadows position={[0, -0.66, 0]} opacity={0.42} scale={5.2} blur={2.8} far={2} color={colors.shadow} />
      <OrbitControls makeDefault enablePan={false} enableZoom={false} enableDamping
        minPolarAngle={1.2} maxPolarAngle={1.2} autoRotate={!reduceMotion} autoRotateSpeed={1.2} target={[0, 0.45, 0]} />
    </Canvas>
  );
}
