import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ChevronDown, Lock } from "lucide-react";
import Reveal from "./Reveal";

function Links({ p, t }) {
  return (
    <div className="plinks">
      {p.repo
        ? <a href={p.repo} target="_blank" rel="noreferrer" className="btn-g sm"><Github size={13} />{p.repoLabel || t.projRepo}</a>
        : <span className="badge bs"><Lock size={10} style={{ marginRight: 5 }} />{t.projPrivate}</span>}
      {p.repo2 && <a href={p.repo2} target="_blank" rel="noreferrer" className="btn-g sm"><Github size={13} />{p.repo2Label}</a>}
      {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn-p sm"><ExternalLink size={13} />{t.projDemo}</a>}
    </div>
  );
}

function Detail({ p, t }) {
  return (
    <div className="proj-detail-in">
      <p className="pdesc">{p.desc}</p>
      <div className="prole"><span>{t.projRole}</span>{p.role}</div>
      <ul className="pfeat">{p.feat.map((f, i) => <li key={i}><span>›</span>{f}</li>)}</ul>
      <div className="pstack">{p.stack.map(s => <span key={s} className="badge ba">{s}</span>)}</div>
      <Links p={p} t={t} />
    </div>
  );
}

export default function Projects({ t }) {
  const [q, setQ] = useState("");
  const [stk, setStk] = useState(null);
  const [open, setOpen] = useState(null);

  const sorted = useMemo(() => [...t.projects].sort((a, b) => b.ord - a.ord), [t.projects]);
  // Solo las tecnologías más repetidas, para que la barra de filtros no sea ruidosa
  const allStk = useMemo(() => {
    const count = {};
    t.projects.forEach(p => p.stack.forEach(s => { count[s] = (count[s] || 0) + 1; }));
    return Object.keys(count).sort((a, b) => count[b] - count[a] || a.localeCompare(b)).slice(0, 12);
  }, [t.projects]);
  const filtering = q.trim() !== "" || stk !== null;

  const fil = sorted.filter(p => {
    const lo = q.toLowerCase();
    const mt = p.title.toLowerCase().includes(lo) || p.desc.toLowerCase().includes(lo) || p.stack.some(s => s.toLowerCase().includes(lo));
    return mt && (stk ? p.stack.includes(stk) : true);
  });
  const featured = sorted.filter(p => p.featured);
  const years = [...new Set(fil.map(p => p.year))];

  return (
    <>
      {!filtering && (
        <Reveal>
          <div className="proj-sub">{t.projFeatured}</div>
          <div className="pgrid">
            {featured.map(p => (
              <div key={p.id} className="pcard feat glow-card">
                <div className="ph">
                  <span className="ptit">{p.title}</span>
                  <div className="pmeta"><span className="pdot" style={{ background: p.dot }} />{p.date} · {p.role}</div>
                </div>
                <div className="pb">
                  <p className="pdesc">{p.desc}</p>
                  <div className="pstack">{p.stack.map(s => <span key={s} className="badge ba">{s}</span>)}</div>
                </div>
                <div className="pf"><Links p={p} t={t} /></div>
              </div>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal>
        <div className="proj-sub" style={{ marginTop: filtering ? 0 : 44 }}>{t.projByYear}</div>
        <div className="proj-filters">
          <div className="si">
            <svg className="si-ico" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <input className="sinput" placeholder={t.projSearch} value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div className="chips-row">
            <button className={`fchip${stk === null ? " on" : ""}`} onClick={() => setStk(null)}>{t.projAll}</button>
            {allStk.map(s => <button key={s} className={`fchip${stk === s ? " on" : ""}`} onClick={() => setStk(stk === s ? null : s)}>{s}</button>)}
          </div>
        </div>

        {fil.length === 0
          ? <div className="proj-none">{t.projNone}</div>
          : years.map(y => (
            <div key={y} className="year-group">
              <div className="year-label">{y}</div>
              <div className="year-list">
                {fil.filter(p => p.year === y).map(p => {
                  const isOpen = open === p.id;
                  return (
                    <div key={p.id} className={`proj-row${isOpen ? " open" : ""}`}>
                      <button className="proj-head" onClick={() => setOpen(isOpen ? null : p.id)} aria-expanded={isOpen} title={isOpen ? t.projLess : t.projMore}>
                        <span className="pdot" style={{ background: p.dot }} />
                        <span className="proj-title">{p.title}</span>
                        <span className="proj-stack">{p.stack.slice(0, 3).join(" · ")}</span>
                        <span className="proj-date">{p.date}</span>
                        <ChevronDown size={14} className="proj-chev" />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div className="proj-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                            <Detail p={p} t={t} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
      </Reveal>
    </>
  );
}
