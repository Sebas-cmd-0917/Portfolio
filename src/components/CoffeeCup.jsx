export default function CoffeeCup() {
  return (
    <svg
      className="coffee-scene"
      width="240" height="300"
      viewBox="0 0 240 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      <defs>
        <linearGradient id="cupGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="var(--cup-rim)"/>
          <stop offset="35%"  stopColor="var(--cup-body)"/>
          <stop offset="100%" stopColor="var(--cup-inner)"/>
        </linearGradient>
        <linearGradient id="cupHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.28)"/>
          <stop offset="22%" stopColor="rgba(255,255,255,0.06)"/>
          <stop offset="100%" stopColor="rgba(59,38,22,0.22)"/>
        </linearGradient>
        <linearGradient id="rimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"  stopColor="var(--cup-rim)"/>
          <stop offset="100%" stopColor="var(--cup-body)"/>
        </linearGradient>
        <radialGradient id="coffeeGrad" cx="45%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="#7F5539"/>
          <stop offset="45%"  stopColor="var(--coffee-top)"/>
          <stop offset="100%" stopColor="#2A190D"/>
        </radialGradient>
        <radialGradient id="cremaGrad" cx="50%" cy="50%" r="50%">
          <stop offset="60%" stopColor="transparent"/>
          <stop offset="80%" stopColor="var(--coffee-foam)" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="var(--coffee-foam)" stopOpacity="0.55"/>
        </radialGradient>
        <linearGradient id="saucerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="var(--cup-rim)"/>
          <stop offset="100%" stopColor="var(--saucer)"/>
        </linearGradient>
        <linearGradient id="saucerHL" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"  stopColor="rgba(255,255,255,0.07)"/>
          <stop offset="100%" stopColor="transparent"/>
        </linearGradient>
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" style={{floodColor:"var(--cup-shadow)"}}/>
        </filter>
        <filter id="steamBlur">
          <feGaussianBlur stdDeviation="2.2"/>
        </filter>
        <clipPath id="coffeeClip">
          <ellipse cx="120" cy="166" rx="52" ry="20"/>
        </clipPath>
        <clipPath id="cupClip">
          <polygon points="68,148 172,148 188,268 52,268"/>
        </clipPath>
        <filter id="glowFilter">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <g filter="url(#steamBlur)" opacity="0.85">
        <path className="steam-path sp1" d="M100,145 C98,130 108,122 104,108 C100,94 90,88 94,74" stroke="var(--steam-c)" strokeWidth="3.5" transform-origin="100 145"/>
        <path className="steam-path sp2" d="M120,142 C122,127 112,118 116,103 C120,88 132,82 128,68" stroke="var(--steam-c)" strokeWidth="4" transform-origin="120 142"/>
        <path className="steam-path sp3" d="M140,145 C144,130 134,121 138,106 C142,91 152,86 148,72" stroke="var(--steam-c)" strokeWidth="3" transform-origin="140 145"/>
        <path className="steam-path sp4" d="M88,148 C84,136 92,128 88,116 C84,104 76,99 80,87" stroke="var(--steam-c)" strokeWidth="2" transform-origin="88 148"/>
      </g>

      <g opacity="0.5" filter="url(#steamBlur)">
        <circle className="particle" cx="105" cy="140" r="2.5" fill="var(--steam-c)"/>
        <circle className="particle p2" cx="135" cy="138" r="1.8" fill="var(--steam-c)"/>
        <circle className="particle p3" cx="118" cy="143" r="2" fill="var(--steam-c)"/>
      </g>

      <g filter="url(#dropShadow)">
        <g className="saucer-group">
          <ellipse cx="120" cy="278" rx="86" ry="14" fill="url(#saucerGrad)"/>
          <ellipse cx="120" cy="274" rx="86" ry="8" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2"/>
          <ellipse cx="120" cy="272" rx="84" ry="10" fill="url(#saucerHL)" opacity="0.5"/>
          <ellipse cx="120" cy="272" rx="40" ry="5" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="2"/>
          <ellipse cx="120" cy="288" rx="72" ry="5" fill="rgba(0,0,0,0.3)" opacity="0.5"/>
        </g>

        <path d="M184,180 C210,180 218,194 218,208 C218,222 210,232 184,234" fill="none" stroke="url(#cupGrad)" strokeWidth="14" strokeLinecap="round"/>
        <path d="M184,180 C208,181 214,194 214,208 C214,222 208,231 184,234" fill="none" stroke="rgba(0,0,0,0.25)" strokeWidth="5" strokeLinecap="round"/>

        <polygon points="68,150 172,150 188,268 52,268" fill="url(#cupGrad)" rx="8"/>
        <polygon points="68,150 172,150 188,268 52,268" fill="url(#cupHighlight)"/>

        <ellipse cx="120" cy="150" rx="52" ry="10" fill="url(#rimGrad)"/>
        <ellipse cx="120" cy="148" rx="51" ry="8" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="2"/>

        <ellipse cx="120" cy="166" rx="50" ry="19" fill="url(#coffeeGrad)"/>

        <g className="liquid-wave" clipPath="url(#coffeeClip)">
          <ellipse cx="120" cy="166" rx="66" ry="24" fill="rgba(59,38,22,0.25)"/>
        </g>

        <ellipse cx="120" cy="166" rx="50" ry="19" fill="url(#cremaGrad)" className="crema-shine"/>
        <ellipse cx="100" cy="160" rx="12" ry="4" fill="rgba(255,240,215,0.18)" transform="rotate(-15,100,160)" className="cup-glint"/>

        <g clipPath="url(#coffeeClip)">
          <ellipse cx="120" cy="166" rx="36" ry="13" fill="none" stroke="var(--latte-stroke)" strokeWidth="1.2" className="latte-draw ld1"/>
          <line x1="120" y1="153" x2="120" y2="179" stroke="var(--latte-stroke)" strokeWidth="1.4" strokeDasharray="30" strokeDashoffset="30" className="latte-draw ld2"/>
          <path d="M120,166 Q103,157 90,163 Q103,160 120,166" stroke="var(--latte-stroke)" strokeWidth="1.2" className="latte-draw ld3"/>
          <path d="M120,166 Q103,175 90,169 Q103,172 120,166" stroke="var(--latte-stroke)" strokeWidth="1.2" className="latte-draw ld3"/>
          <path d="M120,166 Q137,157 150,163 Q137,160 120,166" stroke="var(--latte-stroke)" strokeWidth="1.2" className="latte-draw ld4"/>
          <path d="M120,166 Q137,175 150,169 Q137,172 120,166" stroke="var(--latte-stroke)" strokeWidth="1.2" className="latte-draw ld4"/>
          <path d="M96,166 Q108,161 120,166 Q132,171 144,166" stroke="var(--latte-stroke)" strokeWidth="1" opacity="0.6" className="latte-draw ld5"/>
          <path d="M100,162 Q110,157 120,162 Q130,167 140,162" stroke="var(--latte-stroke)" strokeWidth="0.8" opacity="0.4" className="latte-draw ld5"/>
        </g>

        <path d="M78,158 Q74,200 78,255" fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="5" strokeLinecap="round"/>
        <line x1="54" y1="267" x2="186" y2="267" stroke="rgba(0,0,0,0.25)" strokeWidth="3"/>
      </g>
    </svg>
  );
}