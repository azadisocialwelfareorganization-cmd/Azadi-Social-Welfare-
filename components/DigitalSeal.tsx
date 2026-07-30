import React, { useState } from 'react';

interface BrandSettings {
  logo: string;
  flag: string;
  name: { en: string; bn: string };
  slogan: { en: string; bn: string };
  address: { en: string; bn: string };
  phone: string;
  email: string;
  website: string;
  signatoryId: string;
  sealVisible: boolean;
  sealLang: 'en' | 'bn';
  watermarkOpacity: number;
}

interface DigitalSealProps {
  brand: BrandSettings;
  lang?: 'en' | 'bn';
  date?: string;
  size?: number | string;
  className?: string;
}

export const DigitalSeal: React.FC<DigitalSealProps> = ({
  brand,
  lang = 'bn',
  date,
  size = 200,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const isBn = lang === 'bn';
  const orgName = isBn 
    ? (brand.name.bn || 'আজাদী সমাজকল্যাণ সংস্থা') 
    : (brand.name.en || 'AZADI SOCIAL WELFARE ORGANIZATION');
  
  const officialWording = isBn 
    ? '★ অফিসিয়াল ডিজিটাল সিল ★ ' 
    : '★ OFFICIAL DIGITAL SEAL ★ ';

  const subWording = isBn ? 'স্থাপিত ১৯৮৮ • সিলেট' : 'ESTD 1988 • SYLHET';

  const formattedDate = date || new Date().toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div 
      className={`relative inline-block pointer-events-none select-none drop-shadow-md ${className}`}
      style={{ width: size, height: size }}
    >
      <svg 
        viewBox="0 0 240 240" 
        className="w-full h-full text-emerald-900 dark:text-emerald-400 fill-current overflow-visible"
        style={{ color: '#004d33' }}
      >
        <defs>
          {/* Curved Text Paths */}
          <path id="sealTopArc" d="M 32, 120 a 88,88 0 1,1 176,0" />
          <path id="sealBottomArc" d="M 208, 120 a 88,88 0 1,1 -176,0" />
          
          {/* Security Pattern Background */}
          <pattern id="securityGrid" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="currentColor" strokeWidth="0.3" strokeOpacity="0.15" />
          </pattern>

          {/* Radial Gradient for Authentic Stamp Look */}
          <radialGradient id="sealGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#004d33" stopOpacity="0.05" />
            <stop offset="85%" stopColor="#004d33" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#004d33" stopOpacity="0.25" />
          </radialGradient>
        </defs>

        {/* Outer Serrated Starburst Security Ring (60 Ticks) */}
        <g stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5">
          {Array.from({ length: 60 }).map((_, i) => (
            <line
              key={i}
              x1="120"
              y1="10"
              x2="120"
              y2={i % 5 === 0 ? "16" : "13"}
              transform={`rotate(${i * 6} 120 120)`}
            />
          ))}
        </g>

        {/* Outer Double Security Circles */}
        <circle cx="120" cy="120" r="114" fill="url(#sealGradient)" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="120" cy="120" r="108" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
        <circle cx="120" cy="120" r="102" fill="none" stroke="currentColor" strokeWidth="1.5" />

        {/* Inner Core Border Ring */}
        <circle cx="120" cy="120" r="72" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="120" cy="120" r="68" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        
        {/* Inner Background Grid Pattern */}
        <circle cx="120" cy="120" r="67" fill="url(#securityGrid)" />

        {/* Top Arc Curved Text - Organization Name */}
        <text 
          className={`${isBn ? 'bn-font' : ''} font-black uppercase tracking-widest`} 
          style={{ fontSize: isBn ? '12px' : '10.5px', fill: 'currentColor' }}
        >
          <textPath xlinkHref="#sealTopArc" startOffset="50%" textAnchor="middle">
            {orgName}
          </textPath>
        </text>

        {/* Bottom Arc Curved Text - Official Security Wording */}
        <text 
          className={`${isBn ? 'bn-font' : ''} font-bold opacity-90 tracking-wider`} 
          style={{ fontSize: isBn ? '10px' : '8.5px', fill: 'currentColor' }}
        >
          <textPath xlinkHref="#sealBottomArc" startOffset="50%" textAnchor="middle">
            {officialWording} {subWording}
          </textPath>
        </text>

        {/* Left & Right Star Dividers */}
        <g transform="translate(24, 120)" fill="currentColor">
          <polygon points="0,-4 1.2,-1.2 4,0 1.2,1.2 0,4 -1.2,1.2 -4,0 -1.2,-1.2" />
        </g>
        <g transform="translate(216, 120)" fill="currentColor">
          <polygon points="0,-4 1.2,-1.2 4,0 1.2,1.2 0,4 -1.2,1.2 -4,0 -1.2,-1.2" />
        </g>

        {/* Center Content Group */}
        <g transform="translate(120, 120)">
          {/* Logo in Center Frame if available */}
          {brand.logo && !imgError ? (
            <foreignObject x="-22" y="-38" width="44" height="44">
              <div className="w-full h-full flex items-center justify-center">
                <img 
                  src={brand.logo} 
                  alt="Logo" 
                  className="max-w-full max-h-full object-contain grayscale opacity-85"
                  onError={() => setImgError(true)}
                />
              </div>
            </foreignObject>
          ) : (
            /* Backup Emblem Icon */
            <path 
              d="M0 -30 L8 -12 L26 -12 L12 0 L18 18 L0 8 L-18 18 L-12 0 L-26 -12 L-8 -12 Z" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.2"
              transform="scale(0.8) translate(0, -10)"
            />
          )}

          {/* Established Ribbon Line */}
          <line x1="-42" y1="8" x2="42" y2="8" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />

          {/* Dynamic Date Display */}
          <text 
            y="22" 
            textAnchor="middle" 
            className={`${isBn ? 'bn-font' : ''} font-black tracking-tight`} 
            style={{ fontSize: '11px', fill: 'currentColor' }}
          >
            {formattedDate}
          </text>

          <line x1="-30" y1="28" x2="30" y2="28" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />

          {/* Authentication Badge Text */}
          <text 
            y="37" 
            textAnchor="middle" 
            className={`${isBn ? 'bn-font' : ''} font-extrabold uppercase tracking-widest`} 
            style={{ fontSize: '6.5px', fill: 'currentColor', opacity: 0.8 }}
          >
            {isBn ? 'সত্যায়িত নথি' : 'AUTHENTICATED'}
          </text>
        </g>
      </svg>
    </div>
  );
};

export default DigitalSeal;
