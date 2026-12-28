export const animatedRightingArmCurveSvg = (
  <svg
    viewBox="0 0 680 360"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    role="img"
    aria-label="A dot climbs the GZ curve while the ship heels in sync, up to the vanishing angle"
    style={{ width: '100%', height: 'auto', fontFamily: 'var(--font-inter),system-ui,sans-serif' }}
  >
    <line x1="70" y1="300" x2="560" y2="300" stroke="#3a4d63" strokeWidth="1.4" />
    <line x1="70" y1="300" x2="70" y2="60" stroke="#3a4d63" strokeWidth="1.4" />
    <text x="300" y="344" fontSize="12" fill="#5a6b80" textAnchor="middle">
      heel angle θ (°)
    </text>
    <text
      x="30"
      y="180"
      fontSize="12"
      fill="#5a6b80"
      textAnchor="middle"
      transform="rotate(-90 30 180)"
    >
      GZ (m)
    </text>
    <g fontSize="10.5" fill="#5a6b80" textAnchor="middle">
      <text x="70" y="316">
        0
      </text>
      <text x="233" y="316">
        30
      </text>
      <text x="397" y="316">
        60
      </text>
      <text x="560" y="316">
        90
      </text>
    </g>
    <line
      x1="70"
      y1="252"
      x2="560"
      y2="252"
      stroke="#c9b487"
      strokeWidth="1"
      strokeDasharray="5 4"
    />
    <text x="556" y="247" fontSize="10" fill="#9a6a12" textAnchor="end">
      IS Code min 0.20 m
    </text>
    <g fontSize="9.5" fill="#8595a8" textAnchor="end">
      <text x="60" y="256">
        0.2
      </text>
      <text x="60" y="208">
        0.4
      </text>
      <text x="60" y="160">
        0.6
      </text>
      <text x="60" y="112">
        0.8
      </text>
      <text x="60" y="63">
        1.0
      </text>
    </g>
    <path
      id="gzHeroPath"
      d="M70,300 C118,270 190,205 233,175 C275,148 300,127 315,127 C348,127 415,175 478,300"
      fill="none"
      stroke="#2e63da"
      strokeWidth="2.8"
    />
    <circle cx="0" cy="0" r="6.5" fill="#e07b1e" stroke="#ffffff" strokeWidth="1.6">
      <animateMotion
        dur="8s"
        repeatCount="indefinite"
        keyPoints="0;1;0"
        keyTimes="0;0.5;1"
        calcMode="linear"
      >
        <mpath xlinkHref="#gzHeroPath" />
      </animateMotion>
    </circle>
    <line x1="556" y1="150" x2="672" y2="150" stroke="#3a6a95" strokeWidth="1.2" />
    <g>
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="0 614 150;75 614 150;0 614 150"
        keyTimes="0;0.5;1"
        dur="8s"
        repeatCount="indefinite"
      />
      <path
        d="M586,112 L642,112 L642,140 Q642,150 633,150 L595,150 Q586,150 586,140 Z"
        fill="#f4f7fa"
        stroke="#3a4d63"
        strokeWidth="1.5"
      />
      <line
        x1="614"
        y1="108"
        x2="614"
        y2="150"
        stroke="#9fb0c0"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <circle cx="614" cy="126" r="4" fill="#16283d" stroke="#ffffff" strokeWidth="1.2" />
      <text x="622" y="123" fontSize="10" fontWeight="700" fill="#16283d">
        G
      </text>
    </g>
    <text x="614" y="172" fontSize="10" fill="#5a6b80" textAnchor="middle">
      same ship, heeling
    </text>
  </svg>
);
export const hoggingAndSaggingSvg = (
  <svg
    viewBox="0 0 640 300"
    role="img"
    aria-label="Hull flexing between hogging and sagging on a wave"
    style={{ width: '100%', height: 'auto', fontFamily: 'var(--font-inter),system-ui,sans-serif' }}
  >
    <defs>
      <linearGradient id="hullFill" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#17b9d6" />
        <stop offset="1" stopColor="#2e63da" />
      </linearGradient>
    </defs>
    <text x="320" y="36" textAnchor="middle" fontSize="16" fontWeight="700" fill="#16283d">
      HOGGING
      <animate
        attributeName="opacity"
        values="1;1;0;0;1"
        keyTimes="0;0.35;0.5;0.85;1"
        dur="6s"
        repeatCount="indefinite"
      />
    </text>
    <text x="320" y="36" textAnchor="middle" fontSize="16" fontWeight="700" fill="#16283d">
      SAGGING
      <animate
        attributeName="opacity"
        values="0;0;1;1;0"
        keyTimes="0;0.35;0.5;0.85;1"
        dur="6s"
        repeatCount="indefinite"
      />
    </text>
    <path fill="url(#hullFill)" stroke="#3a4d63" strokeWidth="2">
      <animate
        attributeName="d"
        dur="6s"
        repeatCount="indefinite"
        keyTimes="0;0.5;1"
        values="M120,120 C240,102 400,102 520,120 L520,168 C400,150 240,150 120,168 Z;M120,120 C240,140 400,140 520,120 L520,168 C400,188 240,188 120,168 Z;M120,120 C240,102 400,102 520,120 L520,168 C400,150 240,150 120,168 Z"
      />
    </path>
    <path fill="none" stroke="#2e63da" strokeWidth="2.5" opacity="0.7">
      <animate
        attributeName="d"
        dur="6s"
        repeatCount="indefinite"
        keyTimes="0;0.5;1"
        values="M40,236 Q320,200 600,236;M40,206 Q320,242 600,206;M40,236 Q320,200 600,236"
      />
    </path>
    <text x="320" y="286" textAnchor="middle" fontSize="12" fill="#5a6b80">
      Wave crest amidships → hog · trough amidships → sag
    </text>
  </svg>
);
export const shipTonnageSvg = (
  <svg
    id="tonnageMap"
    viewBox="0 0 720 400"
    role="img"
    aria-label="Ship measurement quantities map"
    style={{ width: '100%', height: 'auto' }}
  >
    <style>{`
    #tonnageMap text{font-family:var(--font-inter),system-ui,sans-serif}
    #tonnageMap .term{cursor:pointer}
    #tonnageMap .chip{fill:#ffffff;stroke:#c8d3df;stroke-width:1}
    #tonnageMap .term:hover .chip{stroke:#16283d;stroke-width:1.5}
    #tonnageMap .hl,#tonnageMap .desc{opacity:0;pointer-events:none;transition:opacity .12s}
    #tonnageMap .term:hover .hl,#tonnageMap .term:hover .desc{opacity:1}
  `}</style>
    <text x="24" y="26" fontSize="14" fontWeight="700" fill="#16283d">
      Ship measurement map
    </text>
    <text x="24" y="44" fontSize="11" fill="#5a6b80">
      Hover a quantity on the right to highlight it
    </text>
    <rect x="24" y="55" width="11" height="11" rx="2" fill="#e07b1e" />
    <text x="40" y="64" fontSize="10" fill="#5a6b80">
      Weight
    </text>
    <rect x="96" y="55" width="11" height="11" rx="2" fill="#2e63da" />
    <text x="112" y="64" fontSize="10" fill="#5a6b80">
      Volume
    </text>
    <rect x="170" y="55" width="11" height="11" rx="2" fill="#5a6b80" />
    <text x="186" y="64" fontSize="10" fill="#5a6b80">
      Size
    </text>
    <rect x="28" y="192" width="520" height="58" fill="#8fbbe0" />
    <line x1="28" y1="192" x2="548" y2="192" stroke="#3a6a95" strokeWidth="1.4" />
    <path
      d="M52,126 L120,135 L470,135 L470,238 L100,238 Z"
      fill="#ffffff"
      stroke="#3a4d63"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <g fill="#f4f7fa" stroke="#b9c6d4" strokeWidth="1">
      <rect x="110" y="142" width="54" height="90" />
      <rect x="170" y="142" width="54" height="90" />
      <rect x="230" y="142" width="54" height="90" />
      <rect x="290" y="142" width="54" height="90" />
      <rect x="350" y="142" width="54" height="90" />
    </g>
    <rect
      x="412"
      y="100"
      width="58"
      height="35"
      fill="#eef2f6"
      stroke="#3a4d63"
      strokeWidth="1.3"
    />
    <rect x="436" y="82" width="14" height="18" fill="#cdd7e2" stroke="#3a4d63" strokeWidth="1" />
    <text x="441" y="120" fontSize="9" fill="#16283d" textAnchor="middle">
      Acc.
    </text>
    <text x="441" y="190" fontSize="9" fill="#5a6b80" textAnchor="middle">
      E/R
    </text>
    <g stroke="#3a4d63" strokeWidth="3" strokeLinecap="round">
      <line x1="175" y1="135" x2="175" y2="103" />
      <line x1="175" y1="105" x2="150" y2="120" />
      <line x1="257" y1="135" x2="257" y2="103" />
      <line x1="257" y1="105" x2="232" y2="120" />
      <line x1="339" y1="135" x2="339" y2="103" />
      <line x1="339" y1="105" x2="314" y2="120" />
    </g>
    <rect x="24" y="300" width="512" height="80" rx="10" fill="#ffffff" stroke="#d8e1ec" />
    <g className="term">
      <rect className="chip" x="556" y="90" width="148" height="32" rx="7" />
      <rect x="556" y="90" width="5" height="32" rx="2" fill="#5a6b80" />
      <text x="572" y="110" fontSize="12" fill="#16283d">
        Draft
      </text>
      <g className="hl">
        <polygon points="80,192 470,192 470,238 100,238" fill="#5a6b80" fillOpacity="0.42" />
        <line x1="478" y1="192" x2="478" y2="238" stroke="#5a6b80" strokeWidth="1.4" />
        <line x1="474" y1="192" x2="482" y2="192" stroke="#5a6b80" strokeWidth="1.4" />
        <line x1="474" y1="238" x2="482" y2="238" stroke="#5a6b80" strokeWidth="1.4" />
        <text x="486" y="219" fontSize="11" fill="#5a6b80">
          Draft
        </text>
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Draft — vertical distance keel to waterline.
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        How deep she sits. A dimension, in metres.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="128" width="148" height="32" rx="7" />
      <rect x="556" y="128" width="5" height="32" rx="2" fill="#5a6b80" />
      <text x="572" y="148" fontSize="12" fill="#16283d">
        Freeboard
      </text>
      <g className="hl">
        <polygon points="52,126 120,135 470,135 470,192 80,192" fill="#5a6b80" fillOpacity="0.42" />
        <line x1="478" y1="135" x2="478" y2="192" stroke="#5a6b80" strokeWidth="1.4" />
        <line x1="474" y1="135" x2="482" y2="135" stroke="#5a6b80" strokeWidth="1.4" />
        <line x1="474" y1="192" x2="482" y2="192" stroke="#5a6b80" strokeWidth="1.4" />
        <text x="486" y="167" fontSize="11" fill="#5a6b80">
          F/B
        </text>
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Freeboard — waterline to freeboard deck.
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        Reserve buoyancy; minimum set by Load Line.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="166" width="148" height="32" rx="7" />
      <rect x="556" y="166" width="5" height="32" rx="2" fill="#e07b1e" />
      <text x="572" y="186" fontSize="12" fill="#16283d">
        Displacement
      </text>
      <g className="hl">
        <polygon points="80,192 470,192 470,238 100,238" fill="#e07b1e" fillOpacity="0.78" />
        <line x1="288" y1="122" x2="288" y2="250" stroke="#e07b1e" strokeWidth="2.4" />
        <polygon points="282,244 288,256 294,244" fill="#e07b1e" />
        <text x="298" y="150" fontSize="11" fontWeight="600" fill="#e07b1e">
          W
        </text>
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Displacement — total weight of the ship
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        = weight of displaced water. A WEIGHT, in tonnes.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="204" width="148" height="32" rx="7" />
      <rect x="556" y="204" width="5" height="32" rx="2" fill="#e07b1e" />
      <text x="572" y="224" fontSize="12" fill="#16283d">
        Deadweight (DWT)
      </text>
      <g className="hl" fill="#e07b1e" fillOpacity="0.82">
        <rect x="110" y="142" width="54" height="90" />
        <rect x="170" y="142" width="54" height="90" />
        <rect x="230" y="142" width="54" height="90" />
        <rect x="290" y="142" width="54" height="90" />
        <rect x="350" y="142" width="54" height="90" />
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Deadweight — cargo + fuel + water + ballast + stores.
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        What she carries: DWT = displacement - lightship. A WEIGHT.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="242" width="148" height="32" rx="7" />
      <rect x="556" y="242" width="5" height="32" rx="2" fill="#e07b1e" />
      <text x="572" y="262" fontSize="12" fill="#16283d">
        Lightship
      </text>
      <g className="hl" fill="none" stroke="#e07b1e" strokeWidth="4.5">
        <path d="M52,126 L120,135 L470,135 L470,238 L100,238 Z" strokeLinejoin="round" />
        <rect x="412" y="100" width="58" height="35" />
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Lightship — weight of the empty ship
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        (hull, machinery, gear). No cargo, fuel or ballast.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="280" width="148" height="32" rx="7" />
      <rect x="556" y="280" width="5" height="32" rx="2" fill="#2e63da" />
      <text x="572" y="300" fontSize="12" fill="#16283d">
        Gross tonnage (GT)
      </text>
      <g className="hl">
        <path
          d="M52,126 L120,135 L470,135 L470,238 L100,238 Z"
          fill="#1f7fd6"
          fillOpacity="0.55"
          stroke="#1f7fd6"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect
          x="412"
          y="100"
          width="58"
          height="35"
          fill="#1f7fd6"
          fillOpacity="0.55"
          stroke="#1f7fd6"
          strokeWidth="1.5"
        />
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Gross tonnage — index of TOTAL enclosed volume
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        (Tonnage 1969). Sets which rules apply. A VOLUME.
      </text>
    </g>
    <g className="term">
      <rect className="chip" x="556" y="318" width="148" height="32" rx="7" />
      <rect x="556" y="318" width="5" height="32" rx="2" fill="#2e63da" />
      <text x="572" y="338" fontSize="12" fill="#16283d">
        Net tonnage (NT)
      </text>
      <g className="hl" fill="#1f7fd6" fillOpacity="0.80">
        <rect x="110" y="142" width="54" height="90" />
        <rect x="170" y="142" width="54" height="90" />
        <rect x="230" y="142" width="54" height="90" />
        <rect x="290" y="142" width="54" height="90" />
        <rect x="350" y="142" width="54" height="90" />
      </g>
      <text className="desc" x="40" y="332" fontSize="12.5" fontWeight="600" fill="#16283d">
        Net tonnage — index of CARGO (earning) volume.
      </text>
      <text className="desc" x="40" y="354" fontSize="11.5" fill="#5a6b80">
        Basis for port &amp; canal dues. A VOLUME, not weight.
      </text>
    </g>
  </svg>
);
export const loadingCentreOfGravityShiftSvg = (
  <svg
    id="loadG"
    viewBox="0 0 720 380"
    role="img"
    aria-label="How loading moves the centre of gravity"
    style={{ width: '100%', height: 'auto' }}
  >
    <style>{`
    #loadG text{font-family:var(--font-inter),system-ui,sans-serif}
    #loadG .opt{cursor:pointer}
    #loadG .chip{fill:#ffffff;stroke:#c8d3df;stroke-width:1}
    #loadG .opt:hover .chip{stroke:#16283d;stroke-width:1.5}
    #loadG .fx,#loadG .desc{opacity:0;pointer-events:none;transition:opacity .12s}
    #loadG .opt:hover .fx,#loadG .opt:hover .desc{opacity:1}
  `}</style>
    <defs>
      <marker
        id="lArr"
        markerWidth="11"
        markerHeight="10"
        refX="8"
        refY="5"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M0,0.5 L9,5 L0,9.5 Z" fill="#e07b1e" />
      </marker>
    </defs>
    <text x="24" y="26" fontSize="14" fontWeight="700" fill="#16283d">
      Loading moves G
    </text>
    <text x="24" y="44" fontSize="11" fill="#5a6b80">
      Hover an action to see how the centre of gravity shifts
    </text>
    <rect x="60" y="195" width="360" height="115" fill="#8fbbe0" />
    <line x1="60" y1="195" x2="420" y2="195" stroke="#3a6a95" strokeWidth="1.3" />
    <text x="66" y="189" fontSize="10" fill="#3a6a95">
      Waterline
    </text>
    <path
      d="M120,110 L360,110 L360,288 Q360,310 338,310 L142,310 Q120,310 120,288 Z"
      fill="#ffffff"
      stroke="#3a4d63"
      strokeWidth="1.8"
    />
    <line
      x1="240"
      y1="104"
      x2="240"
      y2="316"
      stroke="#9fb0c0"
      strokeWidth="1"
      strokeDasharray="4 3"
    />
    <circle cx="240" cy="310" r="3" fill="#16283d" />
    <text x="248" y="314" fontSize="11" fill="#16283d">
      K
    </text>
    <circle cx="240" cy="250" r="4.5" fill="#1f7fd6" stroke="#ffffff" strokeWidth="1.5" />
    <text x="248" y="254" fontSize="12" fontWeight="700" fill="#1f7fd6">
      B
    </text>
    <circle cx="240" cy="168" r="5" fill="#16283d" stroke="#ffffff" strokeWidth="1.5" />
    <text x="226" y="164" fontSize="12" fontWeight="700" fill="#16283d" textAnchor="end">
      G
    </text>
    <rect x="24" y="322" width="396" height="50" rx="8" fill="#ffffff" stroke="#d8e1ec" />
    <g className="opt">
      <rect className="chip" x="440" y="95" width="260" height="34" rx="7" />
      <text x="454" y="117" fontSize="12" fill="#16283d">
        Load low — hold / double bottom
      </text>
      <g className="fx">
        <line
          x1="240"
          y1="168"
          x2="240"
          y2="192"
          stroke="#e07b1e"
          strokeWidth="2.4"
          markerEnd="url(#lArr)"
        />
        <circle cx="240" cy="198" r="5" fill="#e07b1e" stroke="#ffffff" strokeWidth="1.5" />
        <text x="252" y="202" fontSize="12" fontWeight="700" fill="#e07b1e">
          G′
        </text>
      </g>
      <text className="desc" x="36" y="344" fontSize="12.5" fontWeight="600" fill="#16283d">
        Load low → G drops → stiffer, more stable.
      </text>
      <text className="desc" x="36" y="363" fontSize="11.5" fill="#5a6b80">
        But a jerky, quick roll — hard on cargo and hull.
      </text>
    </g>
    <g className="opt">
      <rect className="chip" x="440" y="137" width="260" height="34" rx="7" />
      <text x="454" y="159" fontSize="12" fill="#16283d">
        Load high — deck / top of hold
      </text>
      <g className="fx">
        <line
          x1="240"
          y1="166"
          x2="240"
          y2="140"
          stroke="#e07b1e"
          strokeWidth="2.4"
          markerEnd="url(#lArr)"
        />
        <circle cx="240" cy="134" r="5" fill="#e07b1e" stroke="#ffffff" strokeWidth="1.5" />
        <text x="252" y="138" fontSize="12" fontWeight="700" fill="#e07b1e">
          G′
        </text>
      </g>
      <text className="desc" x="36" y="344" fontSize="12.5" fontWeight="600" fill="#16283d">
        Load high → G rises → tender.
      </text>
      <text className="desc" x="36" y="363" fontSize="11.5" fill="#5a6b80">
        Slow return upright, less reserve stability.
      </text>
    </g>
    <g className="opt">
      <rect className="chip" x="440" y="179" width="260" height="34" rx="7" />
      <text x="454" y="201" fontSize="12" fill="#16283d">
        Burn fuel from a low tank
      </text>
      <g className="fx">
        <line
          x1="240"
          y1="166"
          x2="240"
          y2="150"
          stroke="#e07b1e"
          strokeWidth="2.4"
          markerEnd="url(#lArr)"
        />
        <circle cx="240" cy="144" r="5" fill="#e07b1e" stroke="#ffffff" strokeWidth="1.5" />
        <text x="252" y="148" fontSize="12" fontWeight="700" fill="#e07b1e">
          G′
        </text>
      </g>
      <text className="desc" x="36" y="344" fontSize="12.5" fontWeight="600" fill="#16283d">
        Remove low weight → G rises.
      </text>
      <text className="desc" x="36" y="363" fontSize="11.5" fill="#5a6b80">
        Track G along the voyage as bunkers burn off.
      </text>
    </g>
    <g className="opt">
      <rect className="chip" x="440" y="221" width="260" height="34" rx="7" />
      <text x="454" y="243" fontSize="12" fill="#16283d">
        Shift weight to one side
      </text>
      <g className="fx">
        <line
          x1="244"
          y1="168"
          x2="282"
          y2="168"
          stroke="#e07b1e"
          strokeWidth="2.4"
          markerEnd="url(#lArr)"
        />
        <circle cx="288" cy="168" r="5" fill="#e07b1e" stroke="#ffffff" strokeWidth="1.5" />
        <text x="298" y="164" fontSize="12" fontWeight="700" fill="#e07b1e">
          G′
        </text>
      </g>
      <text className="desc" x="36" y="344" fontSize="12.5" fontWeight="600" fill="#16283d">
        Shift to a side → G moves off-centre.
      </text>
      <text className="desc" x="36" y="363" fontSize="11.5" fill="#5a6b80">
        The ship takes a list until G is over B again.
      </text>
    </g>
  </svg>
);
