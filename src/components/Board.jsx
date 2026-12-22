import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { STATIONS } from "../data/content";
import { elapsed, period } from "../lib/dates";
import { LAYOUTS, TILT } from "../lib/boardLayout";
import { useMedia } from "../lib/useMedia";
import Cables from "./Cables";

const BoardScene = lazy(() => import("./BoardScene"));

// Los botones de cada estación son HTML sobre la escena: si WebGL falla, siguen funcionando.
class SceneGuard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export default function Board({ lang, ui }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const tall = useMedia("(max-width: 719px)");
  const [selected, setSelected] = useState("panel");
  const [run, setRun] = useState(0);
  const [running, setRunning] = useState(false);
  const [visible, setVisible] = useState(true);
  const box = useRef(null);
  const following = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pick = useCallback((id) => { following.current = false; setSelected(id); }, []);
  // El recorrido solo cambia la ficha si la persona lo pidió y no eligió otra estación entretanto
  const arrive = useCallback((id) => { if (following.current) setSelected(id); }, []);
  const end = useCallback(() => { following.current = false; setRunning(false); }, []);
  const start = () => { following.current = true; setRunning(true); setRun((n) => n + 1); };

  const s = STATIONS.find((x) => x.id === selected);
  const time = elapsed(s, ui);
  const layout = LAYOUTS[tall ? "tall" : "wide"];

  return (
    <section className="board" aria-label={ui.board}>
      <div className="board-stage" ref={box} style={{ "--w": layout.size[0], "--h": layout.size[1] }}>
        <SceneGuard fallback={null}>
          <Suspense fallback={null}>
            <BoardScene stations={STATIONS} selected={selected} onPick={pick} onArrive={arrive} onEnd={end} run={run} still={still} tall={tall} visible={visible} />
          </Suspense>
        </SceneGuard>
        {STATIONS.map((x) => {
          const [u, v] = layout.at[x.id];
          return (
            <button key={x.id} type="button" className={`station${x.id === selected ? " on" : ""}`} aria-pressed={x.id === selected}
              style={{ "--u": u, "--v": v * TILT + 0.98 }} onClick={() => pick(x.id)}>{x.short[lang]}</button>
          );
        })}
      </div>
      <div className="board-card">
        <div className="board-text" aria-live={running ? "off" : "polite"}>
          <h2>{s.role[lang]}</h2>
          <p className="soft">{s.org[lang]}, {period(s, lang, ui)}{time && ` (${time})`}</p>
          <p>{s.line[lang]}</p>
          <a href={`#${s.id}`}>{ui.more}</a>
        </div>
        <div className="board-side">
          <Cables of={s.cables} lang={lang} />
          {!still && <button type="button" className="btn" onClick={start} disabled={running}>{ui.run}</button>}
        </div>
      </div>
    </section>
  );
}
