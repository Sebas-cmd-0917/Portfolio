import { useState, useEffect } from "react";

const TERM_LINES = [
  {t:"@Service",c:"#C8860A"},{t:"public class ReservaService {",c:"inherit"},{t:"",c:""},
  {t:"  @Autowired",c:"#C8860A"},{t:"  private final ReservaPort port;",c:"#A09080"},{t:"",c:""},
  {t:"  public ReservaDTO reservar(",c:"inherit"},{t:"      ReservaCommand cmd) {",c:"inherit"},
  {t:"    validarDisponibilidad(cmd);",c:"#7FB896"},{t:"    var res = mapper.toEntity(cmd);",c:"#A09080"},
  {t:"    return port.save(res);",c:"#7FB896"},{t:"  }",c:"inherit"},{t:"",c:""},
  {t:"  // Hex Architecture ✓",c:"#6A5A48"},{t:"}",c:"inherit"},
];

export default function Terminal() {
  const [ln,setLn] = useState(0);
  const [ch,setCh] = useState(0);
  const [done,setDone] = useState(false);
  
  useEffect(()=>{
    if(done)return;
    if(ln>=TERM_LINES.length){setDone(true);return;}
    const l=TERM_LINES[ln];
    if(ch<l.t.length){const t=setTimeout(()=>setCh(c=>c+1),13);return()=>clearTimeout(t);}
    else{const t=setTimeout(()=>{setLn(v=>v+1);setCh(0);},32);return()=>clearTimeout(t);}
  },[ln,ch,done]);
  
  return(
    <div className="term">
      <div className="term-bar"><span className="td tr"/><span className="td ty"/><span className="td tg"/><span className="tf">ReservaService.java</span></div>
      <div className="term-body">
        {TERM_LINES.map((l,i)=>(
          <div key={i} style={{display:"flex"}}>
            <span className="lnum">{i+1}</span>
            <span style={{color:l.c==="inherit"?"var(--text)":l.c}}>
              {i<ln?l.t:i===ln?l.t.slice(0,ch):""}
              {i===ln&&!done&&<span className="tcur"/>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}