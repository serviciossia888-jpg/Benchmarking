import React from 'react';

interface UdoLogoProps {
  className?: string;
  style?: React.CSSProperties;
}

export const UdoLogo: React.FC<UdoLogoProps> = ({ 
  className = "h-11 w-11 shrink-0", 
  style = { transform: 'scale(0.95)' } 
}) => {
  return (
    <svg 
      viewBox="0 0 300 300" 
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Logo Universidad de Oriente"
    >
      <defs>
        {/* Arc path for top text "UNIVERSIDAD DE ORIENTE" */}
        <path id="udoTopTextArc" d="M 38,150 A 112,112 0 0,1 262,150" fill="none" />
        {/* Arc path for bottom text "VENEZUELA" */}
        <path id="udoBottomTextArc" d="M 262,150 A 112,112 0 0,1 38,150" fill="none" />
      </defs>

      {/* Outer Yellow Border */}
      <circle cx="150" cy="150" r="148" fill="#FFEA00" />
      {/* Main Orange Ring */}
      <circle cx="150" cy="150" r="143" fill="#FF5100" />
      {/* Inner Yellow Ring Border */}
      <circle cx="150" cy="150" r="102" fill="#FFEA00" />
      {/* Sky Blue Inner Center Circle */}
      <circle cx="150" cy="150" r="97" fill="#4B96F3" />

      {/* Curved Text: UNIVERSIDAD DE ORIENTE */}
      <text fill="#FFEA00" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="21" letterSpacing="1.2">
        <textPath href="#udoTopTextArc" startOffset="50%" textAnchor="middle">
          UNIVERSIDAD DE ORIENTE
        </textPath>
      </text>

      {/* Curved Text: VENEZUELA */}
      <text fill="#FFEA00" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontSize="21" letterSpacing="3">
        <textPath href="#udoBottomTextArc" startOffset="50%" textAnchor="middle">
          VENEZUELA
        </textPath>
      </text>

      {/* Side Separator Dots */}
      <circle cx="48" cy="150" r="5" fill="#FFEA00" />
      <circle cx="252" cy="150" r="5" fill="#FFEA00" />

      {/* Yellow Atomic Orbit Rings */}
      <g stroke="#FFEA00" strokeWidth="2.8" fill="none">
        <ellipse cx="150" cy="150" rx="84" ry="25" transform="rotate(-30 150 150)" />
        <ellipse cx="150" cy="150" rx="84" ry="25" transform="rotate(30 150 150)" />
        <ellipse cx="150" cy="150" rx="84" ry="25" transform="rotate(90 150 150)" />
      </g>

      {/* Yellow Electron Spheres on Orbits */}
      <circle cx="81" cy="110" r="4.5" fill="#FFEA00" />
      <circle cx="219" cy="190" r="4.5" fill="#FFEA00" />
      <circle cx="81" cy="190" r="4.5" fill="#FFEA00" />
      <circle cx="219" cy="110" r="4.5" fill="#FFEA00" />
      <circle cx="150" cy="66" r="4.5" fill="#FFEA00" />
      <circle cx="150" cy="234" r="4.5" fill="#FFEA00" />

      {/* 8-Pointed Compass Star (Black/White dual facets) */}
      <g>
        {/* North Point */}
        <polygon points="150,150 150,42 135,150" fill="#111111" />
        <polygon points="150,150 150,42 165,150" fill="#FFFFFF" />

        {/* South Point */}
        <polygon points="150,150 150,258 165,150" fill="#111111" />
        <polygon points="150,150 150,258 135,150" fill="#FFFFFF" />

        {/* East Point */}
        <polygon points="150,150 258,150 150,135" fill="#111111" />
        <polygon points="150,150 258,150 150,165" fill="#FFFFFF" />

        {/* West Point */}
        <polygon points="150,150 42,150 150,165" fill="#111111" />
        <polygon points="150,150 42,150 150,135" fill="#FFFFFF" />

        {/* NE Point */}
        <polygon points="150,150 210,90 150,138" fill="#111111" />
        <polygon points="150,150 210,90 162,150" fill="#FFFFFF" />

        {/* NW Point */}
        <polygon points="150,150 90,90 138,150" fill="#111111" />
        <polygon points="150,150 90,90 150,138" fill="#FFFFFF" />

        {/* SE Point */}
        <polygon points="150,150 210,210 162,150" fill="#111111" />
        <polygon points="150,150 210,210 150,162" fill="#FFFFFF" />

        {/* SW Point */}
        <polygon points="150,150 90,210 150,162" fill="#111111" />
        <polygon points="150,150 90,210 138,150" fill="#FFFFFF" />
      </g>
    </svg>
  );
};
