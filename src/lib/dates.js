const locale = { es: "es-CO", en: "en-US" };

export function monthYear([y, m], lang) {
  if (!m) return String(y);
  const s = new Date(y, m - 1, 1).toLocaleDateString(locale[lang], { month: "short", year: "numeric" });
  return s.replace(" de ", " ");
}
export const fromIso = (iso, lang) => monthYear(iso.split("-").map(Number), lang);

export function period(s, lang, ui) {
  return `${monthYear(s.from, lang)} ${lang === "es" ? "a" : "to"} ${s.to ? monthYear(s.to, lang) : ui.now}`;
}

// Tiempo transcurrido hasta hoy. Solo se calcula cuando se conoce el mes de inicio y el trabajo sigue.
export function elapsed(s, ui, now = new Date()) {
  if (s.to || !s.from[1]) return null;
  const n = (now.getFullYear() - s.from[0]) * 12 + now.getMonth() + 1 - s.from[1];
  if (n < 1) return null;
  const say = (v, [one, many]) => `${v} ${v === 1 ? one : many}`;
  const y = Math.floor(n / 12), m = n % 12;
  return [y && say(y, ui.year), m && say(m, ui.month)].filter(Boolean).join(" ");
}
