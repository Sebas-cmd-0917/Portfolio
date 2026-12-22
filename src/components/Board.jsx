import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { STATIONS } from "../data/content";
import { elapsed, period } from "../lib/dates";
import { useMedia } from "../lib/useMedia";
import Cables from "./Cables";

const BoardScene = lazy(() => import("./BoardScene"));
const YEARS = Object.fromEntries(STATIONS.map((s) => [s.id, String(s.from[0])]));
const hasWebGL = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
const STAY = 4600; // ms en cada estación durante el recorrido

// Los botones de cada estación son HTML: si WebGL falla, quedan como una lista normal.
class SceneGuard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Board({ lang, ui }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const wide = useMedia("(min-width: 900px)");
  const [focus, setFocus] = useState(null);
  const [touring, setTouring] = useState(false);
  const [visible, setVisible] = useState(true);
  const [flat, setFlat] = useState(() => !hasWebGL());
  const box = useRef(null), labels = useRef({});

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const i = STATIONS.findIndex((x) => x.id === focus), s = STATIONS[i];
  const go = useCallback((id) => { setTouring(false); setFocus(id); }, []);
  // El recorrido avanza solo; cualquier elección de la persona lo detiene
  useEffect(() => {
    if (!touring || !visible) return;
    const t = setTimeout(() => {
      if (i === STATIONS.length - 1) { setTouring(false); setFocus(null); } else setFocus(STATIONS[i + 1].id);
    }, STAY);
    return () => clearTimeout(t);
  }, [touring, visible, i]);
  useEffect(() => {
    if (!focus) return;
    const fn = (e) => { if (e.key === "Escape" && !document.querySelector("dialog[open]")) go(null); };
    addEventListener("keydown", fn);
    return () => removeEventListener("keydown", fn);
  }, [focus, go]);

  const time = s && elapsed(s, ui);
  return (
    <section className={`board${focus ? " focused" : ""}${flat ? " flat" : ""}`} aria-label={ui.board}>
      <div className="board-stage" ref={box}>
        {!flat && <SceneGuard onFail={() => setFlat(true)}>
          <Suspense fallback={null}>
            <BoardScene stations={STATIONS} years={YEARS} focus={focus} onPick={go} still={still} wide={wide} visible={visible} labels={labels} />
          </Suspense>
        </SceneGuard>}
        {STATIONS.map((x) => (
          <button key={x.id} ref={(el) => { labels.current[x.id] = el; }} type="button" className={`station${x.id === focus ? " on" : ""}`} aria-pressed={x.id === focus} onClick={() => go(x.id)}>{x.short[lang]}</button>
        ))}
        <a ref={(el) => { labels.current.next = el; }} className="station next" href="#contacto">{ui.next}</a>
      </div>
      <div className="board-card" aria-live={touring ? "off" : "polite"}>
        {s ? <>
          <div className="board-text">
            <h2>{s.role[lang]}</h2>
            <p className="soft">{s.org[lang]}<br />{period(s, lang, ui)}{time && ` (${time})`}</p>
            <p>{s.line[lang]}</p>
            <Cables of={s.cables} lang={lang} />
            <a href={`#${s.id}`}>{ui.more}</a>
          </div>
          <div className="board-nav">
            <button type="button" className="btn" disabled={i === 0} onClick={() => go(STATIONS[i - 1].id)}>{ui.prev}</button>
            <button type="button" className="btn" disabled={i === STATIONS.length - 1} onClick={() => go(STATIONS[i + 1].id)}>{ui.nextBtn}</button>
            <button type="button" className="btn" onClick={() => go(null)}>{ui.whole}</button>
          </div>
        </> : <>
          <p>{ui.hint}</p>
          {!still && <button type="button" className="btn solid" onClick={() => { setTouring(true); setFocus(STATIONS[0].id); }}>{ui.run}</button>}
        </>}
      </div>
    </section>
  );
}
