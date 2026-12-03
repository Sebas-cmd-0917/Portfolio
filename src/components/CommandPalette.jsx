import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, CornerDownLeft, Hash, FolderGit2, Sun, Languages, Copy, ExternalLink } from "lucide-react";
import { NAV_IDS } from "../data/nav";

export default function CommandPalette(props) {
  const { open } = props;
  return (
    <AnimatePresence>
      {open && <Palette key="palette" {...props} />}
    </AnimatePresence>
  );
}

function Palette({ onClose, t, go, projects, toggleTheme, toggleLang, copy }) {
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const items = useMemo(() => {
    const sections = NAV_IDS.map((id, i) => ({ key: "s-" + id, group: t.cmdSections, label: t.nav[i], icon: Hash, run: () => go(id) }));
    const projs = projects.map(p => ({
      key: "p-" + p.id, group: t.cmdProjects, label: p.title, hint: p.date, icon: p.repo ? ExternalLink : FolderGit2,
      run: () => (p.repo ? window.open(p.repo, "_blank", "noopener") : go("projects")),
    }));
    const actions = [
      { key: "a-theme", group: t.cmdActions, label: t.cmdTheme, icon: Sun, run: toggleTheme },
      { key: "a-lang", group: t.cmdActions, label: t.cmdLang, icon: Languages, run: toggleLang },
      { key: "a-copy", group: t.cmdActions, label: t.copyEmail, icon: Copy, run: copy },
    ];
    return [...sections, ...projs, ...actions];
  }, [t, go, projects, toggleTheme, toggleLang, copy]);

  const filtered = useMemo(() => {
    const lo = q.trim().toLowerCase();
    return lo ? items.filter(i => i.label.toLowerCase().includes(lo)) : items;
  }, [items, q]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const exec = item => { if (!item) return; onClose(); setTimeout(item.run, 60); };

  const onKey = e => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setIdx(i => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx(i => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); exec(filtered[idx]); }
    else if (e.key === "Tab") { e.preventDefault(); inputRef.current?.focus(); } // foco atrapado en el input
  };

  let lastGroup = null;
  return (
    <>
        <motion.div className="cmdk-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} onMouseDown={onClose}>
          <motion.div
            className="cmdk" role="dialog" aria-modal="true" aria-label={t.cmdPlaceholder}
            initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 520, damping: 38 }}
            onMouseDown={e => e.stopPropagation()} onKeyDown={onKey}
          >
            <div className="cmdk-input-row">
              <Search size={15} />
              <input
                ref={inputRef} className="cmdk-input" placeholder={t.cmdPlaceholder} value={q} onChange={e => { setQ(e.target.value); setIdx(0); }}
                role="combobox" aria-expanded="true" aria-controls="cmdk-list" aria-activedescendant={filtered[idx] ? "cmdk-" + filtered[idx].key : undefined}
              />
              <span className="kbd">esc</span>
            </div>
            <div className="cmdk-list" id="cmdk-list" role="listbox" ref={listRef}>
              {filtered.length === 0 && <div className="cmdk-empty">{t.cmdEmpty}</div>}
              {filtered.map((it, i) => {
                const head = it.group !== lastGroup ? <div className="cmdk-group" key={"g" + it.group}>{it.group}</div> : null;
                lastGroup = it.group;
                const Icon = it.icon;
                return (
                  <div key={it.key}>
                    {head}
                    <div id={"cmdk-" + it.key} data-i={i} role="option" aria-selected={i === idx}
                      className={`cmdk-item${i === idx ? " sel" : ""}`} onMouseMove={() => setIdx(i)} onClick={() => exec(it)}>
                      <Icon size={14} /><span className="cmdk-label">{it.label}</span>
                      {it.hint && <span className="cmdk-hint">{it.hint}</span>}
                      {i === idx && <CornerDownLeft size={12} className="cmdk-enter" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cmdk-foot">
              <span><span className="kbd">↑</span><span className="kbd">↓</span> {t.cmdNav}</span>
              <span><span className="kbd">↵</span> {t.cmdSelect}</span>
              <span><span className="kbd">esc</span> {t.cmdClose}</span>
            </div>
          </motion.div>
        </motion.div>
    </>
  );
}
