import { useEffect, useRef, useState } from "react";
import { COURSES } from "../data/content";
import { fromIso } from "../lib/dates";

const src = (img, mini) => `${import.meta.env.BASE_URL}certificados/${img}${mini ? "-mini" : ""}.webp`;

export default function Certificates({ lang, ui }) {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const meta = (c) => [c.by, fromIso(c.date, lang), c.hours && `${c.hours.toLocaleString(lang)} ${ui.hours}`].filter(Boolean).join(", ");

  useEffect(() => { if (open && !dialog.current.open) dialog.current.showModal(); }, [open]);

  return (
    <>
      <ul className="certs">
        {COURSES.map((c) => (
          <li key={c.img}>
            <button type="button" onClick={() => setOpen(c)}>
              <img src={src(c.img, true)} alt="" width="560" height={Math.round(560 / c.ratio)} loading="lazy" />
              <span className="sr">{ui.verify}: </span>
              <span className="course" lang="es">{c.name}</span>
            </button>
            <span className="soft">{meta(c)}</span>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="cert" aria-label={open?.name} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
        {open && <>
          <img src={src(open.img)} alt={`${ui.certOf} ${open.name}`} width="1400" height={Math.round(1400 / open.ratio)} />
          <div className="cert-bar">
            <p><span className="course" lang="es">{open.name}</span><br /><span className="soft">{meta(open)}</span></p>
            {open.href && <a href={open.href} target="_blank" rel="noreferrer">{ui.issuer}</a>}
            <button type="button" className="btn" onClick={() => dialog.current.close()}>{ui.close}</button>
          </div>
        </>}
      </dialog>
    </>
  );
}
