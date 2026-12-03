import { useState, useEffect, useCallback } from "react";
import {
  Server, Database, Layout, Github, Linkedin, Mail,
  ExternalLink, FileText, GraduationCap,
  BadgeCheck, Languages, Briefcase, Wrench, Copy, Check,
  ChevronRight, MapPin, Calendar
} from "lucide-react";

import miFoto from "./assets/perfil.jpeg"; // Asegúrate de que tu foto esté en esta ruta
import { translations } from "./data/translations";
import Terminal from "./components/Terminal";
import CoffeeCupLazy from "./components/CoffeeCupLazy";
import Header from "./components/Header";
import CommandPalette from "./components/CommandPalette";
import Projects from "./components/Projects";
import Reveal from "./components/Reveal";
import WavingHand from "./components/WavingHand";
import { NAV_IDS } from "./data/nav";
import "./index.css";

export default function App() {
  const [theme,setTheme]   = useState("light");
  const [lang,setLang]     = useState("es");
  const [cmdOpen,setCmdOpen] = useState(false);
  const [active,setActive] = useState("hero");
  const [cp,setCp]         = useState(false);
  
  const t = translations[lang];

  useEffect(()=>{ document.documentElement.setAttribute("data-theme",theme); },[theme]);

  useEffect(()=>{
    const obs=[];
    NAV_IDS.forEach(id=>{
      const el=document.getElementById(id); if(!el) return;
      const o=new IntersectionObserver(([e])=>{ if(e.isIntersecting) setActive(id); },{rootMargin:"-40% 0px -55% 0px"});
      o.observe(el); obs.push(o);
    });
    return()=>obs.forEach(o=>o.disconnect());
  },[]);


  const go=useCallback(id=>{ document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); },[]);
  const copy=useCallback(()=>{ navigator.clipboard.writeText("sebasq39@gmail.com"); setCp(true); setTimeout(()=>setCp(false),2200); },[]);
  const toggleLang=useCallback(()=>setLang(l=>l==="es"?"en":"es"),[]);
  const toggleTheme=useCallback(()=>setTheme(th=>th==="dark"?"light":"dark"),[]);

  // ⌘K / Ctrl+K abre la paleta
  useEffect(()=>{
    const fn=e=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){ e.preventDefault(); setCmdOpen(o=>!o); } };
    window.addEventListener("keydown",fn); return()=>window.removeEventListener("keydown",fn);
  },[]);

  // Spotlight: delega pointermove en cualquier .glow-card
  useEffect(()=>{
    const fn=e=>{
      const c=e.target.closest?.(".glow-card"); if(!c) return;
      const r=c.getBoundingClientRect();
      c.style.setProperty("--mx",`${e.clientX-r.left}px`); c.style.setProperty("--my",`${e.clientY-r.top}px`);
    };
    document.addEventListener("pointermove",fn,{passive:true}); return()=>document.removeEventListener("pointermove",fn);
  },[]);

  return (
    <>
      <div className="wrap">
        <div className="ambient" aria-hidden="true">
          <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>
        </div>

        <Header t={t} lang={lang} theme={theme} active={active} go={go} toggleLang={toggleLang} toggleTheme={toggleTheme} openCmd={()=>setCmdOpen(true)}/>
        <CommandPalette open={cmdOpen} onClose={()=>setCmdOpen(false)} t={t} go={go} projects={t.projects} toggleTheme={toggleTheme} toggleLang={toggleLang} copy={copy}/>

        <main style={{paddingTop:"58px"}}>

          {/* HERO */}
          <section id="hero" style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"80px 0"}}>
            <div className="container">
              <div className="hgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"56px",alignItems:"center"}}>
                <div>
                  <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--whiskydim)",marginBottom:"14px",display:"flex",alignItems:"center",gap:"8px"}}>
                    <span style={{width:"6px",height:"6px",borderRadius:"50%",background:"var(--whisky)",display:"inline-block",animation:"blink 2s ease-in-out infinite"}}/>
                    {t.heroAvail}
                  </p>
                  <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(2.4rem,5vw,3.8rem)",fontWeight:700,lineHeight:1.1,color:"var(--textHead)",marginBottom:"16px"}}>
                    {t.heroGreet}<WavingHand/><br/><em style={{fontStyle:"italic",color:"var(--whiskylt)"}}>Joan Sebastián</em>
                  </h1>
                  <p style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.15rem",color:"var(--text)",lineHeight:1.6,marginBottom:"10px",fontStyle:"italic"}}>{t.heroSlogan}</p>
                  <p style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.72rem",color:"var(--textMuted)",letterSpacing:"0.03em",marginBottom:"36px"}}>{t.heroSub}</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"12px"}}>
                    <button className="btn-p" onClick={()=>go("projects")}>{t.heroProjects}<ChevronRight size={14}/></button>
                    <a className="btn-g" href="https://drive.google.com/drive/folders/1iF9ulFPEi_8bQVpJnJ0RE3Xi3gaT5Tl3" target="_blank" rel="noreferrer"><FileText size={14}/>{t.heroCv}</a>
                  </div>
                </div>
                <div className="hvis"><Terminal/></div>
              </div>
            </div>
          </section>

          <div className="orn">◆ &nbsp; {lang==="es"?"sobre el autor":"about the author"} &nbsp; ◆</div>

          {/* SOBRE MÍ — coffee atmosphere */}
          <section id="about" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"40px"}}>
                <div className="sec-label">◆ &nbsp; {t.aboutLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.aboutTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>

              {/* Atmosphere card */}
              <div className="about-atmosphere">
                {/* Coffee ring stains */}
                <div className="coffee-ring coffee-ring-3"/>
                <div className="coffee-ring coffee-ring-1"/>
                <div className="coffee-ring coffee-ring-2"/>

                <div className="about-inner">
                  <div className="about-grid" style={{display:"grid",gridTemplateColumns:"1fr auto",gap:"48px",alignItems:"start"}}>

                    {/* Left: avatar + bio */}
                    <div>
                      {/* Identity row */}
                      <div style={{display:"flex",alignItems:"center",gap:"24px",marginBottom:"28px",flexWrap:"wrap"}}>
                        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"8px"}}>
                          <div className="av-ring">
                            <img src={miFoto} alt="Joan Sebastián" className="av-img"/>
                          </div>
                        </div>
                        <div>
                          <div style={{fontFamily:"'Playfair Display',Georgia,serif",fontWeight:700,color:"var(--textHead)",fontSize:"1.4rem",lineHeight:1.1}}>Joan Sebastián</div>
                          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.62rem",color:"var(--whisky)",letterSpacing:"0.12em",marginTop:"4px"}}>JAIMES QUINTERO</div>
                          <div style={{display:"flex",alignItems:"center",gap:"4px",marginTop:"8px"}}>
                            <MapPin size={11} color="var(--textMuted)"/>
                            <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",color:"var(--textMuted)"}}>Colombia</span>
                          </div>
                          {/* Coffee badge */}
                          <div style={{marginTop:"12px",display:"inline-flex",alignItems:"center",gap:"7px",padding:"5px 12px",borderRadius:"20px",background:"var(--amberfaint)",border:"1px solid var(--border)"}}>
                            <span style={{fontSize:"1rem"}}>☕</span>
                            <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.82rem",color:"var(--textMuted)",fontStyle:"italic"}}>{t.coffeeTag}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bio text */}
                      <p style={{color:"var(--textBody)",fontSize:"1.05rem",lineHeight:1.85}}>{t.aboutBio}</p>
                    </div>

                    {/* Right: animated coffee cup */}
                    <CoffeeCupLazy/>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HABILIDADES */}
          <section id="skills" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.skillsLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.skillsTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <div className="sgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
                {t.skills.map((g,idx)=>{
                  const icons=[<Server size={13}/>,<Layout size={13}/>,<Database size={13}/>,<Wrench size={13}/>];
                  return(
                    <div key={idx} className="sg glow-card">
                      <div className="sgt"><span style={{color:"var(--whisky)"}}>{icons[idx]}</span>{g.lbl}</div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
                        {g.items.map(it=><span key={it} className="chip">{it}</span>)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* EXPERIENCIA */}
          <section id="experience" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.expLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.expTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <div style={{maxWidth:"700px",display:"flex",flexDirection:"column",gap:"14px"}}>
                {t.exp.map(e=>(
                  <div key={e.job} className="ecrd glow-card">
                    <div style={{display:"flex",alignItems:"flex-start",gap:"14px"}}>
                      <div style={{padding:"9px",borderRadius:"8px",background:"var(--amberfaint)",border:"1px solid var(--border)",flexShrink:0}}>
                        <Briefcase size={18} color="var(--whisky)"/>
                      </div>
                      <div style={{flex:1}}>
                        <div className="etit">{e.job}</div>
                        <div className="einst">{e.org}</div>
                        <div className="eper" style={{marginBottom:"12px"}}><Calendar size={9} style={{display:"inline",marginRight:"4px",verticalAlign:"middle"}}/>{e.period}</div>
                        <p style={{fontSize:"0.92rem",color:"var(--textBody)",lineHeight:1.75}}>{e.desc}</p>
                        <div style={{display:"flex",flexWrap:"wrap",gap:"6px",marginTop:"14px"}}>
                          {e.tags.map(s=>(
                            <span key={s} className="badge bs">{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROYECTOS */}
          <section id="projects" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.projLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.projTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <Projects t={t}/>
            </div>
          </section>

          {/* EDUCACIÓN */}
          <section id="education" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.eduLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.eduTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <div className="egrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"13px"}}>
                {t.edu.map((e,i)=>(
                  <div key={i} className="ecrd glow-card">
                    <div style={{display:"flex",alignItems:"flex-start",gap:"10px"}}>
                      <GraduationCap size={16} color="var(--whisky)" style={{flexShrink:0,marginTop:"3px"}}/>
                      <div>
                        <div className="etit">{e.t}</div>
                        <div className="einst">{e.i}</div>
                        <div className="eper"><Calendar size={9} style={{display:"inline",marginRight:"4px",verticalAlign:"middle"}}/>{e.p}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CERTIFICACIONES */}
          <section id="certs" style={{padding:"80px 0"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.certsLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.certsTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"9px",marginBottom:"22px"}}>
                {t.certs.map((c,i)=>(
                  <div key={i} className="crow">
                    <BadgeCheck size={15} color="var(--whisky)"/>
                    <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"0.92rem",color:"var(--text)"}}>{c}</span>
                  </div>
                ))}
              </div>
              <a href="https://drive.google.com/drive/folders/1xphKw3JKl2A5KpBj8Zi7BSsEMEy61goV" target="_blank" rel="noreferrer" className="btn-g">
                <BadgeCheck size={14}/>{t.certsBtn}<ExternalLink size={13}/>
              </a>
            </div>
          </section>

          {/* IDIOMAS */}
          <section style={{padding:"0 0 72px"}}>
            <div className="container">
              <div className="card" style={{padding:"20px 24px",display:"flex",alignItems:"center",gap:"20px",flexWrap:"wrap"}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <Languages size={16} color="var(--whisky)"/>
                  <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.64rem",letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--whiskydim)"}}>{t.langTitle}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",color:"var(--text)",fontSize:"0.95rem"}}>{t.langEs}</span>
                  <span className="badge bs">{t.langNative}</span>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{fontFamily:"'Cormorant Garamond',Georgia,serif",color:"var(--text)",fontSize:"0.95rem"}}>{t.langEn}</span>
                  <span className="badge bs">A2</span>
                </div>
              </div>
            </div>
          </section>

          {/* CONTACTO */}
          <section id="contact" style={{padding:"80px 0 120px"}}>
            <div className="container">
              <Reveal style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.contactLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.contactTitle}</h2>
                <div className="sec-rule"/>
              </Reveal>
              <div className="cgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"48px",alignItems:"start"}}>
                <div>
                  <p style={{fontFamily:"'Cormorant Garamond',Georgia,serif",fontSize:"1.15rem",color:"var(--text)",lineHeight:1.75,marginBottom:"32px",fontStyle:"italic"}}>"{t.contactQuote}"</p>
                  <div style={{display:"flex",flexDirection:"column",gap:"9px"}}>
                    <a href="mailto:sebasq39@gmail.com" className="clink"><Mail size={14} color="var(--whisky)"/>sebasq39@gmail.com</a>
                    <button className="clink" onClick={copy} aria-label="Copy email">
                      {cp?<Check size={14} color="var(--whisky)"/>:<Copy size={14} color="var(--textMuted)"/>}
                      <span style={{color:cp?"var(--whiskylt)":"var(--textMuted)"}}>{cp?t.copied:t.copyEmail}</span>
                    </button>
                    <a href="https://github.com/Sebas-cmd-0917" target="_blank" rel="noreferrer" className="clink"><Github size={14} color="var(--whisky)"/>GitHub</a>
                    <a href="https://www.linkedin.com/in/joan-sebastian-jaimes-quintero-39378b260/" target="_blank" rel="noreferrer" className="clink"><Linkedin size={14} color="var(--whisky)"/>LinkedIn</a>
                  </div>
                </div>
                <div className="card" style={{padding:"28px"}}>
                  <div style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.05rem",color:"var(--textHead)",marginBottom:"18px",fontWeight:600}}>{t.formTitle}</div>
                  <div style={{display:"flex",flexDirection:"column",gap:"11px"}}>
                    <input className="fi" type="text" placeholder={t.formName}/>
                    <input className="fi" type="email" placeholder={t.formEmail}/>
                    <textarea className="fi" placeholder={t.formMsg} rows={4} style={{resize:"none"}}/>
                    <button className="btn-p" style={{justifyContent:"center",width:"100%"}} onClick={()=>{}}>{t.formSend}</button>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </main>

        <footer className="foot">
          <div style={{marginBottom:"4px"}}>{t.footerLine1}</div>
          <div>{t.footerLine2}</div>
        </footer>
      </div>
    </>
  );
}