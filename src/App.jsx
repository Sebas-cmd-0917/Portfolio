import { useCallback, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Search, Sun } from "lucide-react";
import photo from "./assets/perfil.jpeg";
import Board from "./components/Board";
import Cables from "./components/Cables";
import CommandPalette from "./components/CommandPalette";
import Projects from "./components/Projects";
import { CABLES, COURSES, EDUCATION, LINKS, SKILLS, SKILL_EN, STATIONS, UI } from "./data/content";
import { elapsed, fromIso, period } from "./lib/dates";
import "./index.css";

const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* almacenamiento bloqueado: se usa solo en esta visita */ } };

const goTo = (id) => { location.hash = ""; location.hash = id; };

export default function App() {
  // index.html fija data-theme y lang antes de pintar
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const [lang, setLang] = useState(() => (document.documentElement.lang === "en" ? "en" : "es"));
  const [cmd, setCmd] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cable, setCable] = useState(null);
  const ui = UI[lang];
  const tech = (s) => (lang === "en" && SKILL_EN[s]) || s;

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; document.title = UI[lang].title; }, [lang]);
  useEffect(() => {
    const fn = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((o) => !o); } };
    addEventListener("keydown", fn);
    return () => removeEventListener("keydown", fn);
  }, []);

  const flipTheme = useCallback(() => setTheme((t) => { const n = t === "dark" ? "light" : "dark"; save("theme", n); return n; }), []);
  const flipLang = useCallback(() => setLang((l) => { const n = l === "es" ? "en" : "es"; save("lang", n); return n; }), []);
  const copy = useCallback(async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { location.href = `mailto:${LINKS.email}`; }
  }, []);
  const closeCmd = useCallback(() => setCmd(false), []);
  // Un proyecto oculto por el filtro no se puede enfocar: se quita el filtro antes de ir a él
  const showProject = useCallback((id) => { flushSync(() => setCable(null)); goTo(id); }, []);
  const actions = useMemo(() => [
    { label: ui.theme, run: flipTheme }, { label: ui.lang, run: flipLang }, { label: ui.copy, run: copy },
    { label: ui.cv, run: () => window.open(LINKS.cv, "_blank", "noopener") },
  ], [ui, flipTheme, flipLang, copy]);

  return (
    <>
      <a className="skip" href="#contenido">{ui.skip}</a>
      <header className="top wrap">
        <a className="brand" href="#inicio">Joan Jaimes</a>
        <nav>{Object.entries(ui.nav).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="tools">
          <button type="button" onClick={() => setCmd(true)} aria-label={ui.search} title={`${ui.search} (⌘K)`}><Search size={18} /></button>
          <button type="button" onClick={flipTheme} aria-label={ui.theme} title={ui.theme}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button type="button" onClick={flipLang} aria-label={ui.lang} title={ui.lang}>{ui.langShort}</button>
        </div>
      </header>
      <CommandPalette open={cmd} onClose={closeCmd} lang={lang} ui={ui} actions={actions} goTo={goTo} showProject={showProject} />

      <main id="contenido">
        <section id="inicio" className="hero wrap">
          <h1>Joan Sebastián Jaimes</h1>
          <div className="hero-text">
            <p className="lead">{ui.lead}</p>
            <div>
              <p>{ui.status}</p>
              <p className="actions">
                <a className="btn solid" href={`mailto:${LINKS.email}`}>{ui.write}</a>
                <a className="btn" href={LINKS.cv} target="_blank" rel="noreferrer">{ui.cv}</a>
              </p>
            </div>
          </div>
        </section>

        <div className="wrap"><Board lang={lang} ui={ui} /></div>

        <section id="trayectoria" className="wrap section">
          <div className="who">
            <img src={photo} alt={ui.photo} width="800" height="800" loading="lazy" />
            <div><h2>{ui.trayectoria}</h2><p className="lead">{ui.trayectoriaIntro}</p></div>
          </div>
          <ol className="jobs">
            {[...STATIONS].reverse().map((s) => {
              const time = elapsed(s, ui);
              return (
                <li key={s.id} id={s.id}>
                  <div className="when"><strong>{time ?? period(s, lang, ui)}</strong>{time && <span className="soft">{period(s, lang, ui)}</span>}</div>
                  <div>
                    <h3>{s.role[lang]}</h3>
                    <p className="soft">{s.org[lang]}</p>
                    <ul className="plain">{s.points[lang].map((x) => <li key={x}>{x}</li>)}</ul>
                    <p className="stack">{s.stack.map(tech).join(", ")}</p>
                    <Cables of={s.cables} lang={lang} />
                  </div>
                </li>
              );
            })}
          </ol>
          <h3 className="rest-title">{ui.stack}</h3>
          <dl className="skills">
            {SKILLS.map((g) => (
              <div key={g.cable} style={{ "--c": `var(--${g.cable})` }}>
                <dt>{CABLES[g.cable][lang]}</dt><dd>{g.items.map(tech).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Projects lang={lang} ui={ui} cable={cable} setCable={setCable} />

        <section id="formacion" className="wrap section">
          <h2>{ui.formacion}</h2>
          <div className="study">
            <div>
              <h3>{ui.cursos}</h3>
              <ul className="courses">
                {COURSES.map((c) => (
                  <li key={c.name}>
                    <span className="course" lang="es">{c.name}</span>
                    <span className="soft">{[c.by, fromIso(c.date, lang), c.hours && `${c.hours.toLocaleString(lang)} ${ui.hours}`].filter(Boolean).join(", ")}</span>
                    {c.href && <a href={c.href} target="_blank" rel="noreferrer">{ui.verify}<span className="sr">: {c.name}</span></a>}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{ui.estudios}</h3>
              <ul className="courses">
                {EDUCATION.map((e) => <li key={e.name.es}><span className="course">{e.name[lang]}</span><span className="soft">{e.by}, {e.when[lang]}</span></li>)}
              </ul>
              <p className="langs">{ui.idiomas}</p>
            </div>
          </div>
        </section>

        <section id="contacto" className="contact">
          <div className="wrap">
            <h2>{ui.contacto}</h2>
            <p className="lead">{ui.contactoText}</p>
            <p><a className="mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a></p>
            <p className="links">
              <button type="button" onClick={copy}>{copied ? ui.copied : ui.copy}</button>
              <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
            <span className="sr" role="status">{copied ? ui.copied : ""}</span>
            <p className="foot">{ui.foot}</p>
          </div>
        </section>
      </main>
    </>
  );
}
