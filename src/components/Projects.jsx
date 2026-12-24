import { CABLES, FEATURED, PROJECTS } from "../data/content";
import { fromIso } from "../lib/dates";
import Cables from "./Cables";
import Shots from "./Shots";

const Links = ({ p, lang, ui }) => p.links
  ? <p className="links">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label[lang]}<span className="sr"> ({p.title[lang]})</span></a>)}</p>
  : <p className="soft">{ui.private}</p>;

export default function Projects({ lang, ui, cable, setCable }) {
  const match = (p) => !cable || p.cables.includes(cable);
  const featured = FEATURED.filter(match), rest = PROJECTS.filter(match);
  return (
    <section id="proyectos" className="wrap section">
      <div className="head">
        <h2>{ui.proyectos}</h2>
        <div className="filters" role="group" aria-label={ui.filter}>
          <button type="button" aria-pressed={!cable} onClick={() => setCable(null)}>{ui.all}</button>
          {["auto", "back", "front"].map((k) => (
            <button key={k} type="button" aria-pressed={cable === k} style={{ "--c": `var(--${k})` }} onClick={() => setCable(cable === k ? null : k)}>{CABLES[k][lang]}</button>
          ))}
        </div>
        <p className="soft" role="status">{ui.count(featured.length + rest.length)}</p>
      </div>

      {featured.map((p) => (
        <article key={p.id} className="feature" id={p.id}>
          <div className="feature-art"><img src={`${import.meta.env.BASE_URL}arte/${p.id}.webp`} alt="" width="1200" height="1000" loading="lazy" /></div>
          <div className="feature-text">
            <Cables of={p.cables} lang={lang} />
            <h3>{p.title[lang]}</h3>
            <p className="soft">{p.ongoing ? ui.ongoing : fromIso(p.date, lang)}</p>
            <p className="feature-desc">{p.desc[lang]}</p>
            <h4>{ui.part}</h4>
            <ul className="plain">{p.part[lang].map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="stack">{p.stack.join(", ")}</p>
            {p.shots && <Shots p={p} lang={lang} ui={ui} />}
            <Links p={p} lang={lang} ui={ui} />
          </div>
        </article>
      ))}

      {rest.length > 0 && <>
        <h3 className="rest-title">{ui.rest}</h3>
        <ul className="rest">
          {rest.map((p) => (
            <li key={p.id} id={p.id}>
              <div className="strands" aria-hidden="true">{p.cables.map((k) => <i key={k} style={{ background: `var(--${k})` }} />)}</div>
              <div className="rest-text">
                <h4>{p.title[lang]}</h4>
                <p className="soft">{fromIso(p.date, lang)}</p>
                <p>{p.desc[lang]}</p>
                <p className="stack">{p.stack.join(", ")}</p>
                <div className="sr">{<Cables of={p.cables} lang={lang} />}</div>
                <Links p={p} lang={lang} ui={ui} />
              </div>
              {p.shots && <Shots p={p} lang={lang} ui={ui} />}
            </li>
          ))}
        </ul>
      </>}
    </section>
  );
}
