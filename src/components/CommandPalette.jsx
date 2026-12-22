import { useEffect, useMemo, useRef, useState } from "react";
import { FEATURED, PROJECTS } from "../data/content";

const norm = (s) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function CommandPalette({ open, onClose, lang, ui, actions, goTo, showProject }) {
  const ref = useRef(null);
  const list = useRef(null);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const items = useMemo(() => [
    ...Object.entries(ui.nav).map(([id, label]) => ({ group: ui.cmdSec, label, run: () => goTo(id) })),
    ...[...FEATURED, ...PROJECTS].map((p) => ({ group: ui.proyectos, label: p.title[lang], also: p.stack.join(" "), run: () => showProject(p.id) })),
    ...actions.map((a) => ({ group: ui.cmdAct, ...a })),
  ], [ui, lang, actions, goTo, showProject]);
  const found = items.filter((x) => norm(`${x.label} ${x.also ?? ""}`).includes(norm(q.trim())));

  useEffect(() => { list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" }); }, [i]);

  const exec = (x) => { if (x) { onClose(); requestAnimationFrame(x.run); } };
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (found.length) setI((n) => (n + (e.key === "ArrowDown" ? 1 : -1) + found.length) % found.length);
    } else if (e.key === "Enter") { e.preventDefault(); exec(found[i]); }
  };

  return (
    <dialog ref={ref} className="cmd" aria-label={ui.search} onClose={() => { setQ(""); setI(0); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="cmd-in">
        <div className="cmd-top">
          <input autoFocus value={q} placeholder={ui.cmdPh} aria-label={ui.cmdPh} role="combobox" aria-expanded="true" aria-controls="cmd-list"
            aria-activedescendant={found[i] ? `cmd-${i}` : undefined} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={onKey} />
          <button type="button" onClick={onClose}>{ui.close}</button>
        </div>
        <ul id="cmd-list" role="listbox" aria-label={ui.search} ref={list}>
          {found.map((x, n) => (
            <li key={x.group + x.label} id={`cmd-${n}`} role="option" aria-selected={n === i} onPointerMove={() => setI(n)} onClick={() => exec(x)}>
              <span>{x.label}</span><span className="soft">{x.group}</span>
            </li>
          ))}
        </ul>
        {!found.length && <p className="cmd-none">{ui.cmdNone}</p>}
      </div>
    </dialog>
  );
}
