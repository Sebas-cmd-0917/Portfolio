/* eslint-disable react-refresh/only-export-components */
// Herramienta de desarrollo: muestra cada ilustración a 1200 × 1000 para guardarla como imagen en public/arte.
import { createRoot } from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import { Glow, Plinth, Studio } from "./components/BoardScene";
import { C } from "./lib/boardColors";
import StationModel from "./components/StationModels";

const VIEWS = { panel: { zoom: 262, y: 0.72 }, sicti: { zoom: 262, y: 0.72 }, meal: { zoom: 255, y: 0.8 } };
const HUE = { panel: C.auto, sicti: C.back, meal: C.base };

function Art({ id }) {
  const { zoom, y } = VIEWS[id], e = 20;
  return (
    <div style={{ width: 1200, height: 1000 }} data-art={id}>
      <Canvas orthographic flat shadows="percentage" dpr={1} scene={{ environmentIntensity: 0.35 }} gl={{ preserveDrawingBuffer: true }}
        camera={{ position: [e, e * 0.86 + y, e], zoom, near: 0.1, far: 100 }} onCreated={({ camera }) => camera.lookAt(0, y, 0)}>
        <color attach="background" args={[C.slab]} />
        <Studio />
        <hemisphereLight args={["#ffffff", "#4660a8", 0.65]} />
        <directionalLight position={[-3, 12, 9]} intensity={1.8} castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.02} shadow-radius={5}>
          <orthographicCamera attach="shadow-camera" args={[-4, 4, 4, -4, 0.5, 40]} />
        </directionalLight>
        <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[60, 60]} /><shadowMaterial color="#040a1c" opacity={0.45} /></mesh>
        <Glow color={HUE[id]} size={8} opacity={0.5} position={[0, 0.01, 0]} />
        <group scale={[1.5, 1, 1.5]}><Plinth /></group>
        <StationModel id={`arte-${id}`} c={C} live={false} />
      </Canvas>
    </div>
  );
}
createRoot(document.getElementById("root")).render(Object.keys(VIEWS).map((id) => <Art key={id} id={id} />));
