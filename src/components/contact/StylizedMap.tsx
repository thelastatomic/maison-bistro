/**
 * Mapa decorativo em SVG — não representa um local real.
 * Evita incorporar mapas de terceiros para um endereço fictício.
 */
export function StylizedMap() {
  return (
    <svg
      viewBox="0 0 600 520"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      role="img"
      aria-label="Ilustração decorativa de mapa com o marcador do restaurante"
    >
      <defs>
        <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#f4ede2" strokeOpacity="0.035" />
        </pattern>
        <radialGradient id="map-glow" cx="50%" cy="45%" r="45%">
          <stop offset="0%" stopColor="#b8955a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#b8955a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="520" fill="#11100d" />
      <rect width="600" height="520" fill="url(#map-grid)" />

      {/* Parque */}
      <path d="M380 60 L520 40 L560 170 L430 200 Z" fill="#5e4634" fillOpacity="0.25" />
      {/* Rio */}
      <path
        d="M-20 420 C 90 380, 160 470, 280 430 S 470 360, 640 400"
        fill="none"
        stroke="#8b8276"
        strokeOpacity="0.18"
        strokeWidth="26"
        strokeLinecap="round"
      />

      {/* Ruas principais */}
      <g fill="none" stroke="#f4ede2" strokeLinecap="round">
        <path d="M-10 230 L610 190" strokeOpacity="0.16" strokeWidth="7" />
        <path d="M250 -10 L310 530" strokeOpacity="0.16" strokeWidth="7" />
        <path d="M-10 90 L380 60" strokeOpacity="0.08" strokeWidth="3" />
        <path d="M60 -10 L120 360" strokeOpacity="0.08" strokeWidth="3" />
        <path d="M440 -10 L470 520" strokeOpacity="0.08" strokeWidth="3" />
        <path d="M-10 330 L610 300" strokeOpacity="0.08" strokeWidth="3" />
        <path d="M160 140 L560 110" strokeOpacity="0.06" strokeWidth="2" />
        <path d="M340 230 L380 520" strokeOpacity="0.06" strokeWidth="2" />
        <path d="M180 240 L200 520" strokeOpacity="0.06" strokeWidth="2" />
      </g>

      {/* Marcador */}
      <circle cx="300" cy="215" r="150" fill="url(#map-glow)" />
      <g transform="translate(300 215)">
        <circle r="34" fill="none" stroke="#b8955a" strokeOpacity="0.35">
          <animate attributeName="r" values="18;44" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.5;0" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle r="16" fill="#0c0b09" stroke="#b8955a" strokeWidth="1.25" />
        <circle r="4" fill="#d4bb8a" />
      </g>
      <text
        x="326"
        y="208"
        fill="#f4ede2"
        fontFamily="var(--font-cormorant), Georgia, serif"
        fontSize="22"
        fontStyle="italic"
      >
        Maison Bistrô
      </text>
      <text
        x="326"
        y="228"
        fill="#b8955a"
        fontFamily="var(--font-manrope), sans-serif"
        fontSize="8"
        letterSpacing="3"
      >
        ENDEREÇO FICTÍCIO
      </text>
    </svg>
  );
}
