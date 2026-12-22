import { CABLES } from "../data/content";

export default function Cables({ of, lang }) {
  return (
    <ul className="cables">
      {of.map((k) => <li key={k} style={{ "--c": `var(--${k})` }}>{CABLES[k][lang]}</li>)}
    </ul>
  );
}
