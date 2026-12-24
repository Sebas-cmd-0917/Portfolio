import { useEffect, useRef, useState } from "react";

const src = (img, mini) => `${import.meta.env.BASE_URL}pantallas/${img}${mini ? "-mini" : ""}.webp`;

// Miniaturas de un proyecto y visor para verlas en grande
export default function Shots({ p, lang, ui }) {
  const [i, setI] = useState(null);
  const dialog = useRef(null);
  const n = p.shots.length, open = i !== null, shot = open ? p.shots[i] : null;
  const go = (d) => setI((x) => (x + d + n) % n);

  useEffect(() => { if (open && !dialog.current.open) dialog.current.showModal(); }, [open]);

  const onKey = (e) => {
    if (n < 2 || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    go(e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <div className="shots">
      <ul aria-label={`${ui.shots}: ${p.title[lang]}`}>
        {p.shots.map((s, k) => (
          <li key={s.img}>
            <button type="button" onClick={() => setI(k)}>
              <img src={src(s.img, true)} alt={s.alt[lang]} width="560" height="350" loading="lazy" />
              <span className="sr">. {ui.zoom}</span>
            </button>
          </li>
        ))}
      </ul>
      {p.sample && <p className="soft">{ui.sample}</p>}
      <dialog ref={dialog} className="cert" aria-label={`${ui.shots}: ${p.title[lang]}`} onClose={() => setI(null)} onKeyDown={onKey} onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        {open && <>
          <img key={shot.img} src={src(shot.img)} alt={shot.alt[lang]} width={shot.w} height={shot.h} />
          <div className="cert-bar">
            <p role="status"><span className="course">{shot.alt[lang]}</span><br /><span className="soft">{[p.title[lang], n > 1 && `${i + 1} / ${n}`].filter(Boolean).join(", ")}{p.sample && `. ${ui.sample}`}</span></p>
            {n > 1 && <>
              <button type="button" className="btn" onClick={() => go(-1)}>{ui.prev}</button>
              <button type="button" className="btn" onClick={() => go(1)}>{ui.nextBtn}</button>
            </>}
            <button type="button" className="btn" onClick={() => dialog.current.close()}>{ui.close}</button>
          </div>
        </>}
      </dialog>
    </div>
  );
}
