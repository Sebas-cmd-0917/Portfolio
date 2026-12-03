import { lazy, Suspense, useEffect, useRef, useState, Component } from "react";
import CoffeeCup from "./CoffeeCup";

const Cup3D = lazy(() => import("./Cup3D"));

function hasWebGL() {
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

// Carga la taza 3D solo cuando entra al viewport y hay WebGL; si no, queda la taza SVG.
export default function CoffeeCupLazy() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [webgl] = useState(hasWebGL);
  const [reduce] = useState(() => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = <CoffeeCup />;
  return (
    <div ref={ref} className="cup3d" aria-label="Taza de café 3D, arrastra para girarla" role="img">
      {visible && webgl
        ? <Boundary fallback={fallback}><Suspense fallback={fallback}><Cup3D reduceMotion={reduce} /></Suspense></Boundary>
        : fallback}
    </div>
  );
}
