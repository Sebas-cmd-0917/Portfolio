import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon, Globe, Command } from "lucide-react";
import { NAV_IDS, PILL_IDS } from "../data/nav";

export default function Header({ t, lang, theme, active, go, toggleLang, toggleTheme, openCmd }) {
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = () => { if (window.innerWidth > 900) setDrawer(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const nav = id => { go(id); setDrawer(false); };
  const label = id => t.nav[NAV_IDS.indexOf(id)];

  return (
    <header>
      <div className="pill-wrap">
        <motion.nav layout className={`header-pill${scrolled ? " small" : ""}`} aria-label="Principal">
          <button className="logo-btn" onClick={() => nav("hero")}>
            JSJ<span className="logo-sub">— dev</span>
          </button>

          <div className="pill-links">
            {PILL_IDS.map(id => (
              <button key={id} className={`pill-link${active === id ? " act" : ""}`} onClick={() => nav(id)}>
                {active === id && <motion.span layoutId="nav-pill" className="pill-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="pill-txt">{label(id)}</span>
              </button>
            ))}
          </div>

          <div className="nav-controls">
            <button className="cmd-trigger" onClick={openCmd} aria-label="Abrir paleta de comandos">
              <Command size={12} /><span className="kbd">K</span>
            </button>
            <button className="ctrl-btn" onClick={toggleLang} aria-label="Toggle language"><Globe size={13} />{lang === "es" ? "EN" : "ES"}</button>
            <button className="ctrl-btn ico" onClick={toggleTheme} aria-label="Toggle theme">{theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}</button>
            <button className="ham" aria-label="Open menu" onClick={() => setDrawer(true)}><Menu size={20} /></button>
          </div>
        </motion.nav>
      </div>

      <div className={`drawer-overlay${drawer ? " open" : ""}`} onClick={() => setDrawer(false)} />
      <div className={`drawer${drawer ? " open" : ""}`} role="dialog" aria-label="Menu">
        <div className="drawer-head">
          <span className="drawer-logo">JSJ</span>
          <button className="drawer-close" onClick={() => setDrawer(false)} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="drawer-nav">
          {t.nav.map((l, i) => (
            <button key={NAV_IDS[i]} className={`drawer-link${active === NAV_IDS[i] ? " act" : ""}`} onClick={() => nav(NAV_IDS[i])}>
              <span className="dl-dot" />{l}
            </button>
          ))}
        </div>
        <div className="drawer-sep" />
        <div className="drawer-footer">
          <div className="drawer-controls">
            <button className="ctrl-btn" onClick={toggleLang} style={{ flex: 1 }}><Globe size={12} />{lang === "es" ? "EN" : "ES"}</button>
            <button className="ctrl-btn" onClick={toggleTheme} style={{ flex: 1 }}>{theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}{theme === "dark" ? (lang === "es" ? "Claro" : "Light") : (lang === "es" ? "Oscuro" : "Dark")}</button>
          </div>
          <button className="nav-cta" style={{ width: "100%", justifyContent: "center", height: "36px" }} onClick={() => nav("contact")}>{t.navCta}</button>
        </div>
      </div>
    </header>
  );
}
