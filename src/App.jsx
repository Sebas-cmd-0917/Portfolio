import { useState, useEffect } from "react";
import {
  Server, Database, Layout, Github, Linkedin, Mail,
  ExternalLink, FileText, GraduationCap,
  BadgeCheck, Languages, Briefcase, Wrench, Copy, Check,
  ChevronRight, Menu, X, MapPin, Calendar, Sun, Moon, Globe
} from "lucide-react";

import miFoto from "./assets/perfil.jpeg"; // Asegúrate de que tu foto esté en esta ruta
import { translations } from "./data/translations";
import Terminal from "./components/Terminal";
import CoffeeCup from "./components/CoffeeCup";
import "./index.css";

const NAV_IDS = ["hero","about","skills","experience","projects","education","certs","contact"];

export default function App() {
  const [theme,setTheme]   = useState("dark");
  const [lang,setLang]     = useState("es");
  const [drawer,setDrawer] = useState(false);
  const [active,setActive] = useState("hero");
  const [q,setQ]           = useState("");
  const [stk,setStk]       = useState(null);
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

  useEffect(()=>{
    const fn=()=>{ if(window.innerWidth>900) setDrawer(false); };
    window.addEventListener("resize",fn); return()=>window.removeEventListener("resize",fn);
  },[]);

  const go=id=>{ document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setDrawer(false); };
  
  const allStk=[...new Set(t.projects.flatMap(p=>p.stack))].sort();
  const fil=t.projects.filter(p=>{
    const lo=q.toLowerCase();
    const mt=p.title.toLowerCase().includes(lo)||p.desc.toLowerCase().includes(lo)||p.stack.some(s=>s.toLowerCase().includes(lo));
    return mt&&(stk?p.stack.includes(stk):true);
  });
  
  const copy=()=>{ navigator.clipboard.writeText("sebasq39@gmail.com"); setCp(true); setTimeout(()=>setCp(false),2200); };
  const toggleLang=()=>{ setLang(l=>l==="es"?"en":"es"); setStk(null); setQ(""); };
  const toggleTheme=()=>setTheme(th=>th==="dark"?"light":"dark");

  return (
    <>
      <div className="wrap">
        <div className="ambient" aria-hidden="true">
          <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>
        </div>

        {/* NAVBAR */}
        <header>
          <nav className="nav">
            <div className="nav-inner">
              <button className="logo-btn" onClick={()=>go("hero")}>
                JSJ<span className="logo-sub">— dev</span>
              </button>
              <div className="nav-controls">
                <button className="ctrl-btn" onClick={toggleLang} aria-label="Toggle language"><Globe size={13}/>{lang==="es"?"EN":"ES"}</button>
                <button className="ctrl-btn ico" onClick={toggleTheme} aria-label="Toggle theme">{theme==="dark"?<Sun size={14}/>:<Moon size={14}/>}</button>
                <div className="ctrl-sep"/>
                <button className="nav-cta" onClick={()=>go("contact")}>{t.navCta}</button>
                <button className="ham" aria-label="Open menu" onClick={()=>setDrawer(true)}><Menu size={20}/></button>
              </div>
            </div>
          </nav>
          <div className={`drawer-overlay${drawer?" open":""}`} onClick={()=>setDrawer(false)}/>
          <div className={`drawer${drawer?" open":""}`} role="dialog">
            <div className="drawer-head">
              <span className="drawer-logo">JSJ</span>
              <button className="drawer-close" onClick={()=>setDrawer(false)} aria-label="Close"><X size={18}/></button>
            </div>
            <div className="drawer-nav">
              {t.nav.map((label,i)=>(
                <button key={NAV_IDS[i]} className={`drawer-link${active===NAV_IDS[i]?" act":""}`} onClick={()=>go(NAV_IDS[i])}>
                  <span className="dl-dot"/>{label}
                </button>
              ))}
            </div>
            <div className="drawer-sep"/>
            <div className="drawer-footer">
              <div className="drawer-controls">
                <button className="ctrl-btn" onClick={toggleLang} style={{flex:1}}><Globe size={12}/>{lang==="es"?"EN":"ES"}</button>
                <button className="ctrl-btn" onClick={toggleTheme} style={{flex:1}}>{theme==="dark"?<Sun size={14}/>:<Moon size={14}/>}{theme==="dark"?(lang==="es"?"Claro":"Light"):(lang==="es"?"Oscuro":"Dark")}</button>
              </div>
              <button className="nav-cta" style={{width:"100%",justifyContent:"center",height:"36px"}} onClick={()=>go("contact")}>{t.navCta}</button>
            </div>
          </div>
        </header>

        {/* DOT NAV */}
        <nav className="dot-nav" aria-label="Section navigation">
          <div className="dot-track"/>
          {NAV_IDS.map((id,i)=>(
            <div key={id} className={`dot-item${active===id?" active":""}`} onClick={()=>go(id)} role="button" tabIndex={0} aria-label={t.nav[i]} onKeyDown={e=>e.key==="Enter"&&go(id)}>
              <div className="dot-pip"/>
              <span className="dot-label">{t.nav[i]}</span>
            </div>
          ))}
        </nav>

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
                    {t.heroGreet}<br/><em style={{fontStyle:"italic",color:"var(--whiskylt)"}}>Joan Sebastián</em>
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
              <div style={{marginBottom:"40px"}}>
                <div className="sec-label">◆ &nbsp; {t.aboutLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.aboutTitle}</h2>
                <div className="sec-rule"/>
              </div>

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
                    <CoffeeCup/>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* HABILIDADES */}
          <section id="skills" style={{padding:"80px 0"}}>
            <div className="container">
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.skillsLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.skillsTitle}</h2>
                <div className="sec-rule"/>
              </div>
              <div className="sgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
                {t.skills.map((g,idx)=>{
                  const icons=[<Server size={13}/>,<Layout size={13}/>,<Database size={13}/>,<Wrench size={13}/>];
                  return(
                    <div key={idx} className="sg">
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
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.expLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.expTitle}</h2>
                <div className="sec-rule"/>
              </div>
              <div style={{maxWidth:"700px",display:"flex",flexDirection:"column",gap:"14px"}}>
                {t.exp.map(e=>(
                  <div key={e.job} className="ecrd">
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
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.projLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.projTitle}</h2>
                <div className="sec-rule"/>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:"13px",marginBottom:"28px"}}>
                <div className="si">
                  <svg className="si-ico" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  <input className="sinput" placeholder={t.projSearch} value={q} onChange={e=>setQ(e.target.value)}/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
                  <button className={`fchip${stk===null?" on":""}`} onClick={()=>setStk(null)}>{t.projAll}</button>
                  {allStk.map(s=><button key={s} className={`fchip${stk===s?" on":""}`} onClick={()=>setStk(stk===s?null:s)}>{s}</button>)}
                </div>
              </div>
              {fil.length===0
                ?<div style={{textAlign:"center",padding:"60px 0",color:"var(--textMuted)",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.75rem"}}>{t.projNone}</div>
                :<div className="pgrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"14px"}}>
                  {fil.map(p=>(
                    <div key={p.id} className="pcard">
                      <div className="ph">
                        {p.repo
                          ?<a href={p.repo} target="_blank" rel="noreferrer" className="ptit">{p.title}</a>
                          :<span className="ptit">{p.title}</span>}
                        <div className="pmeta"><span className="pdot" style={{background:p.dot}}/>{p.date}</div>
                      </div>
                      <div className="pb">
                        <p style={{fontSize:"0.85rem",color:"var(--textMuted)",lineHeight:1.75,marginBottom:"12px"}}>{p.desc}</p>
                        <div style={{display:"flex",flexWrap:"wrap",gap:"5px",marginBottom:"12px"}}>
                          {p.stack.map(s=><span key={s} className="badge ba">{s}</span>)}
                        </div>
                        <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:"5px"}}>
                          {p.feat.map((f,i)=>(
                            <li key={i} style={{display:"flex",alignItems:"flex-start",gap:"7px",fontSize:"0.8rem",color:"var(--textMuted)"}}>
                              <span style={{color:"var(--whiskydim)",marginTop:"5px",flexShrink:0}}>›</span>{f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="pf">
                        {p.repo
                          ?<a href={p.repo} target="_blank" rel="noreferrer" className="btn-g" style={{padding:"7px 13px",fontSize:"0.67rem"}}><Github size={13}/>{t.projRepo}</a>
                          :<span className="badge bs">{t.projPrivate}</span>}
                        {p.demo&&<a href={p.demo} target="_blank" rel="noreferrer" className="btn-p" style={{padding:"7px 13px",fontSize:"0.67rem"}}><ExternalLink size={13}/>{t.projDemo}</a>}
                      </div>
                    </div>
                  ))}
                </div>
              }
            </div>
          </section>

          {/* EDUCACIÓN */}
          <section id="education" style={{padding:"80px 0"}}>
            <div className="container">
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.eduLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.eduTitle}</h2>
                <div className="sec-rule"/>
              </div>
              <div className="egrid" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"13px"}}>
                {t.edu.map((e,i)=>(
                  <div key={i} className="ecrd">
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
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.certsLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.certsTitle}</h2>
                <div className="sec-rule"/>
              </div>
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
              <div style={{marginBottom:"32px"}}>
                <div className="sec-label">◆ &nbsp; {t.contactLabel} &nbsp; ◆</div>
                <h2 className="sec-title">{t.contactTitle}</h2>
                <div className="sec-rule"/>
              </div>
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