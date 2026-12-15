import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ProductArtworkKey } from '../types';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE9DE] via-[#F8F6F1] to-[#E5DDD0] text-[#252525]/60 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 text-[#B79A68] mb-2" strokeWidth={1.25} />
        <span className="font-serif text-sm tracking-wide text-[#252525]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};

interface StudioProductArtworkProps {
  artworkKey: ProductArtworkKey;
  className?: string;
}

export const StudioProductArtwork: React.FC<StudioProductArtworkProps> = ({
  artworkKey,
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`bg-${artworkKey}`} cx="50%" cy="42%" r="68%">
          <stop offset="0%" stopColor="#FAF8F4" />
          <stop offset="65%" stopColor="#EFE9DE" />
          <stop offset="100%" stopColor="#E4DCCE" />
        </radialGradient>
        <linearGradient id={`porcelain-${artworkKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F5F1E9" />
          <stop offset="100%" stopColor="#DDD5C6" />
        </linearGradient>
        <linearGradient id={`travertine-${artworkKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6DCCB" />
          <stop offset="50%" stopColor="#D8CBB6" />
          <stop offset="100%" stopColor="#C4B49C" />
        </linearGradient>
        <linearGradient id={`brass-${artworkKey}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9A7E4F" />
          <stop offset="35%" stopColor="#D4BA8A" />
          <stop offset="65%" stopColor="#B79A68" />
          <stop offset="100%" stopColor="#8A6E40" />
        </linearGradient>
        <linearGradient id={`amber-${artworkKey}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#C97A34" />
          <stop offset="45%" stopColor="#8C4815" />
          <stop offset="100%" stopColor="#4A2107" />
        </linearGradient>
        <linearGradient id={`stoneware-${artworkKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAE3D5" />
          <stop offset="100%" stopColor="#C8BCA8" />
        </linearGradient>
        <filter id={`shadow-${artworkKey}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#252525" floodOpacity="0.11" />
        </filter>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill={`url(#bg-${artworkKey})`} />

      {/* Subtle travertine horizon pedestal */}
      <rect x="0" y="222" width="400" height="78" fill="#E6DEC9" opacity="0.45" />
      <line x1="0" y1="222" x2="400" y2="222" stroke="#D2C7B4" strokeWidth="1" />

      {/* Contact floor shadow */}
      <ellipse cx="200" cy="236" rx="92" ry="12" fill="#252525" opacity="0.09" />

      {renderObject(artworkKey)}
    </svg>
  );
};

function renderObject(key: ProductArtworkKey) {
  switch (key) {
    case 'ribbed-plates':
      return (
        <g filter={`url(#shadow-${key})`}>
          <ellipse cx="200" cy="188" rx="108" ry="44" fill={`url(#porcelain-${key})`} stroke="#D8D0C1" strokeWidth="1" />
          <ellipse cx="200" cy="184" rx="76" ry="29" fill="#FAF8F3" stroke="#E0D8C9" strokeWidth="1" />
          <ellipse cx="200" cy="166" rx="88" ry="35" fill={`url(#porcelain-${key})`} stroke="#D5CCB9" strokeWidth="1" />
          <ellipse cx="200" cy="163" rx="60" ry="22" fill="#FFFFFF" stroke="#E5DDD0" strokeWidth="0.9" />
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2;
            const x1 = 200 + Math.cos(angle) * 62;
            const y1 = 163 + Math.sin(angle) * 23;
            const x2 = 200 + Math.cos(angle) * 86;
            const y2 = 166 + Math.sin(angle) * 34;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D5CCB9" strokeWidth="0.8" opacity="0.7" />;
          })}
        </g>
      );

    case 'espresso-duo':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Back saucer & cup */}
          <ellipse cx="242" cy="184" rx="46" ry="15" fill={`url(#porcelain-${key})`} stroke="#D8D0C1" />
          <path d="M214 134 Q214 180 242 180 Q270 180 270 134 Z" fill={`url(#porcelain-${key})`} />
          <ellipse cx="242" cy="134" rx="28" ry="8" fill="#3B2313" stroke={`url(#brass-${key})`} strokeWidth="2.4" />
          <path d="M270 143 Q285 143 285 155 Q285 166 268 166" fill="none" stroke={`url(#brass-${key})`} strokeWidth="2.5" />
          {/* Front saucer & cup */}
          <ellipse cx="164" cy="204" rx="52" ry="17" fill={`url(#porcelain-${key})`} stroke="#D8D0C1" />
          <ellipse cx="164" cy="204" rx="52" ry="17" fill="none" stroke={`url(#brass-${key})`} strokeWidth="1.2" opacity="0.85" />
          <path d="M132 148 Q132 200 164 200 Q196 200 196 148 Z" fill={`url(#porcelain-${key})`} />
          <ellipse cx="164" cy="148" rx="32" ry="9" fill="#4A2C18" stroke={`url(#brass-${key})`} strokeWidth="2.8" />
          <path d="M196 158 Q214 158 214 172 Q214 185 194 185" fill="none" stroke={`url(#brass-${key})`} strokeWidth="2.8" />
        </g>
      );

    case 'stoneware-bowls':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Stacked bowls back */}
          <path d="M195 148 Q195 196 245 196 Q295 196 295 148 Z" fill={`url(#stoneware-${key})`} />
          <ellipse cx="245" cy="148" rx="50" ry="14" fill="#EFE8DA" stroke="#B7A994" strokeWidth="1.5" />
          {/* Front bowl */}
          <path d="M110 166 Q110 222 170 222 Q230 222 230 166 Z" fill={`url(#stoneware-${key})`} />
          <ellipse cx="170" cy="166" rx="60" ry="16" fill="#E6DEC9" stroke="#B7A994" strokeWidth="1.5" />
          <ellipse cx="170" cy="169" rx="51" ry="12" fill="#D5C8B3" opacity="0.55" />
          {/* Speckled dots */}
          {[
            [135, 192], [154, 206], [182, 198], [202, 186], [166, 185], [225, 174], [255, 168], [272, 176],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="1.4" fill="#6B5B47" opacity="0.55" />
          ))}
        </g>
      );

    case 'fluted-carafe':
      return (
        <g filter={`url(#shadow-${key})`}>
          <path
            d="M168 88 L226 88 L216 122 C212 138 240 162 240 202 C240 224 224 234 200 234 C176 234 160 224 160 202 C160 162 184 138 178 122 Z"
            fill={`url(#porcelain-${key})`}
            stroke="#D5CCB9"
            strokeWidth="1.2"
          />
          <ellipse cx="197" cy="88" rx="29" ry="7" fill="#E9E2D4" stroke="#D5CCB9" />
          <path d="M225 96 Q254 102 252 146 Q250 174 230 176" fill="none" stroke={`url(#porcelain-${key})`} strokeWidth="9" strokeLinecap="round" />
          {[178, 190, 202, 214, 224].map((x, i) => (
            <line key={i} x1={x} y1="145" x2={x + (x - 200) * 0.15} y2="225" stroke="#CFC6B5" strokeWidth="1" opacity="0.65" />
          ))}
        </g>
      );

    case 'travertine-platter':
      return (
        <g filter={`url(#shadow-${key})`}>
          <path d="M98 182 L278 158 L306 186 L126 212 Z" fill={`url(#travertine-${key})`} stroke="#B8A890" strokeWidth="1" />
          <path d="M98 182 L126 212 L126 226 L98 196 Z" fill="#BFA98D" />
          <path d="M126 212 L306 186 L306 200 L126 226 Z" fill="#CBB89D" />
          {/* Brass handles */}
          <path d="M104 185 Q84 176 92 166 Q100 158 116 172" fill="none" stroke={`url(#brass-${key})`} strokeWidth="4" strokeLinecap="round" />
          <path d="M286 164 Q306 155 312 166 Q316 176 296 181" fill="none" stroke={`url(#brass-${key})`} strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'brass-cutlery':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Linen box tray */}
          <rect x="108" y="94" width="184" height="142" rx="4" fill="#EAE2D3" stroke="#CFC4B0" strokeWidth="1.5" />
          <rect x="118" y="104" width="164" height="122" rx="2" fill="#F6F2EA" />
          {/* Knife */}
          <rect x="148" y="122" width="6" height="86" rx="3" fill={`url(#brass-${key})`} />
          <path d="M148 126 Q148 112 154 112 L154 162 L148 162 Z" fill={`url(#brass-${key})`} />
          {/* Fork */}
          <rect x="182" y="144" width="6" height="64" rx="3" fill={`url(#brass-${key})`} />
          <path d="M177 116 L177 142 Q185 148 193 142 L193 116" fill="none" stroke={`url(#brass-${key})`} strokeWidth="2.2" />
          <line x1="182" y1="116" x2="182" y2="144" stroke={`url(#brass-${key})`} strokeWidth="2" />
          <line x1="188" y1="116" x2="188" y2="144" stroke={`url(#brass-${key})`} strokeWidth="2" />
          {/* Spoon */}
          <rect x="216" y="146" width="6" height="62" rx="3" fill={`url(#brass-${key})`} />
          <ellipse cx="219" cy="130" rx="10" ry="17" fill={`url(#brass-${key})`} />
          {/* Teaspoon */}
          <rect x="249" y="158" width="5" height="50" rx="2.5" fill={`url(#brass-${key})`} />
          <ellipse cx="251.5" cy="146" rx="7.5" ry="12" fill={`url(#brass-${key})`} />
        </g>
      );

    case 'arch-vase':
      return (
        <g filter={`url(#shadow-${key})`}>
          <path
            d="M132 230 L132 140 A68 68 0 0 1 268 140 L268 230 L228 230 L228 145 A28 28 0 0 0 172 145 L172 230 Z"
            fill={`url(#travertine-${key})`}
            stroke="#C2B299"
            strokeWidth="1.2"
          />
          {/* Travertine pores */}
          <rect x="145" y="160" width="8" height="2" rx="1" fill="#A6947A" opacity="0.45" />
          <rect x="240" y="185" width="12" height="2" rx="1" fill="#A6947A" opacity="0.45" />
          <rect x="192" y="88" width="10" height="2" rx="1" fill="#A6947A" opacity="0.45" />
          {/* Dried botanical stem */}
          <path d="M200 72 Q212 45 228 36" fill="none" stroke="#8C7B65" strokeWidth="1.5" />
          <ellipse cx="230" cy="35" rx="6" ry="9" fill="#EAE2D2" stroke="#C5B69D" transform="rotate(20 230 35)" />
          <path d="M196 72 Q180 42 164 38" fill="none" stroke="#8C7B65" strokeWidth="1.3" />
          <ellipse cx="163" cy="37" rx="5" ry="8" fill="#EFE8D9" stroke="#C5B69D" transform="rotate(-25 163 37)" />
        </g>
      );

    case 'fluted-amphora':
      return (
        <g filter={`url(#shadow-${key})`}>
          <path
            d="M178 80 L222 80 L216 98 C242 114 258 146 252 184 C247 212 232 232 218 234 L182 234 C168 232 153 212 148 184 C142 146 158 114 184 98 Z"
            fill={`url(#porcelain-${key})`}
            stroke="#D6CEBF"
            strokeWidth="1.2"
          />
          <ellipse cx="200" cy="80" rx="22" ry="6" fill="#E3DBCC" stroke="#CFC6B5" />
          {[-34, -22, -11, 0, 11, 22, 34].map((offset, i) => (
            <path
              key={i}
              d={`M${200 + offset * 0.45} 102 Q${200 + offset * 1.35} 165 ${200 + offset * 0.65} 230`}
              fill="none"
              stroke="#D2C9B8"
              strokeWidth="1.4"
              opacity="0.75"
            />
          ))}
        </g>
      );

    case 'brass-candleholders':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Tall candleholder */}
          <ellipse cx="168" cy="230" rx="28" ry="6" fill={`url(#brass-${key})`} />
          <rect x="165" y="132" width="6" height="96" fill={`url(#brass-${key})`} />
          <path d="M156 116 L180 116 L175 134 L161 134 Z" fill={`url(#brass-${key})`} />
          <rect x="163" y="60" width="10" height="56" rx="2" fill="#FAF7F0" stroke="#E5DEC9" />
          <path d="M168 46 Q172 54 168 58 Q164 54 168 46 Z" fill="#D49A45" />
          {/* Shorter candleholder */}
          <ellipse cx="236" cy="232" rx="24" ry="5.5" fill={`url(#brass-${key})`} />
          <rect x="233.5" y="160" width="5" height="70" fill={`url(#brass-${key})`} />
          <path d="M225 144 L247 144 L242 162 L230 162 Z" fill={`url(#brass-${key})`} />
          <rect x="231.5" y="94" width="9" height="50" rx="2" fill="#FAF7F0" stroke="#E5DEC9" />
          <path d="M236 80 Q240 88 236 92 Q232 88 236 80 Z" fill="#D49A45" />
        </g>
      );

    case 'boucle-cushion':
      return (
        <g filter={`url(#shadow-${key})`}>
          <path
            d="M120 110 Q200 100 280 110 Q290 172 280 232 Q200 242 120 232 Q110 172 120 110 Z"
            fill="#F6F2EA"
            stroke="#DCD4C5"
            strokeWidth="1.5"
          />
          <path d="M124 114 Q200 106 276 114" fill="none" stroke="#E5DDD0" strokeWidth="1" />
          {/* Boucle texture loops */}
          {Array.from({ length: 24 }).map((_, i) => {
            const x = 136 + (i % 6) * 24;
            const y = 128 + Math.floor(i / 6) * 24;
            return <circle key={i} cx={x} cy={y} r="3.5" fill="none" stroke="#D8CFBE" strokeWidth="1" opacity="0.65" />;
          })}
        </g>
      );

    case 'sculptural-knot':
      return (
        <g filter={`url(#shadow-${key})`}>
          <ellipse cx="182" cy="176" rx="52" ry="38" fill="none" stroke={`url(#stoneware-${key})`} strokeWidth="26" transform="rotate(-18 182 176)" />
          <ellipse cx="222" cy="176" rx="52" ry="38" fill="none" stroke="#DDD4C3" strokeWidth="26" transform="rotate(18 222 176)" />
          <path d="M168 142 Q196 155 212 184" fill="none" stroke="#C5B9A4" strokeWidth="2" opacity="0.4" />
        </g>
      );

    case 'amber-lantern':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Travertine circular plinth */}
          <ellipse cx="200" cy="222" rx="64" ry="14" fill={`url(#travertine-${key})`} />
          <rect x="136" y="206" width="128" height="16" fill={`url(#travertine-${key})`} />
          <ellipse cx="200" cy="206" rx="64" ry="14" fill="#E6DEC9" stroke="#C8B99F" />
          {/* Amber glass cylinder */}
          <rect x="156" y="92" width="88" height="114" rx="4" fill={`url(#amber-${key})`} opacity="0.82" />
          <ellipse cx="200" cy="92" rx="44" ry="9" fill="#B86B2B" opacity="0.7" stroke="#E0A56D" strokeWidth="1" />
          {/* Inner glowing pillar candle */}
          <rect x="182" y="138" width="36" height="64" rx="2" fill="#FAF6EC" opacity="0.9" />
          <ellipse cx="200" cy="126" rx="6" ry="11" fill="#F7C86A" opacity="0.95" />
          <line x1="168" y1="104" x2="168" y2="196" stroke="#FFFFFF" strokeWidth="2" opacity="0.22" />
        </g>
      );

    case 'amber-serum':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Amber glass bottle */}
          <rect x="164" y="128" width="72" height="104" rx="12" fill={`url(#amber-${key})`} />
          <rect x="184" y="106" width="32" height="24" fill={`url(#brass-${key})`} />
          {/* Dropper bulb */}
          <path d="M188 106 L188 78 Q188 64 200 64 Q212 64 212 78 L212 106 Z" fill="#8C6D4E" />
          {/* Cream apothecary label */}
          <rect x="171" y="150" width="58" height="62" rx="2" fill="#F8F5EE" />
          <text x="200" y="171" textAnchor="middle" fontSize="8" fontFamily="serif" fill="#252525" letterSpacing="1.2">ACTION</text>
          <line x1="184" y1="178" x2="216" y2="178" stroke="#B79A68" strokeWidth="0.8" />
          <text x="200" y="191" textAnchor="middle" fontSize="6" fill="#555555">SÉRUM ÉCLAT</text>
          <text x="200" y="202" textAnchor="middle" fontSize="5" fill="#888888">30 ML</text>
        </g>
      );

    case 'velvet-cream':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Porcelain jar */}
          <rect x="144" y="144" width="112" height="82" rx="10" fill={`url(#porcelain-${key})`} stroke="#D8D0C0" />
          {/* Walnut lid */}
          <rect x="140" y="120" width="120" height="28" rx="6" fill="#6E472B" />
          <rect x="140" y="120" width="120" height="8" rx="4" fill="#855837" opacity="0.6" />
          {/* Minimal label */}
          <text x="200" y="180" textAnchor="middle" fontSize="9.5" fontFamily="serif" fill="#252525" letterSpacing="1.5">ACTION</text>
          <text x="200" y="196" textAnchor="middle" fontSize="6.5" fill="#777777" letterSpacing="0.8">CRÈME VELOURS · 50 ML</text>
        </g>
      );

    case 'botanical-soap':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Brass tray */}
          <ellipse cx="200" cy="218" rx="92" ry="18" fill={`url(#brass-${key})`} />
          <ellipse cx="200" cy="215" rx="82" ry="14" fill="#C9AD79" />
          {/* Artisanal soap block */}
          <rect x="142" y="132" width="116" height="78" rx="6" fill="#EAE0CC" stroke="#D5C8B0" />
          {/* Oat speckles */}
          {[[156, 148], [238, 152], [160, 195], [242, 192]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="1.5" fill="#8F7B5E" opacity="0.55" />
          ))}
          {/* Linen band */}
          <rect x="140" y="156" width="120" height="32" fill="#F8F5EE" stroke="#DDD4C3" />
          <text x="200" y="176" textAnchor="middle" fontSize="8.5" fontFamily="serif" fill="#252525" letterSpacing="1.6">AVOINE &amp; NÉROLI</text>
        </g>
      );

    case 'oud-candle':
      return (
        <g filter={`url(#shadow-${key})`}>
          <rect x="150" y="114" width="100" height="118" rx="6" fill={`url(#amber-${key})`} />
          <ellipse cx="200" cy="114" rx="50" ry="10" fill="#F3ECE0" stroke="#C98A4B" strokeWidth="2" />
          {/* Flame */}
          <path d="M200 84 Q206 96 200 106 Q194 96 200 84 Z" fill="#F5B951" />
          {/* Label */}
          <rect x="162" y="144" width="76" height="62" rx="2" fill="#F8F5EE" />
          <text x="200" y="166" textAnchor="middle" fontSize="8" fontFamily="serif" fill="#252525" letterSpacing="1">AMBRE &amp; OUD</text>
          <line x1="176" y1="174" x2="224" y2="174" stroke="#B79A68" strokeWidth="0.8" />
          <text x="200" y="188" textAnchor="middle" fontSize="5.5" fill="#666666">BOUGIE PARFUMÉE · 240G</text>
        </g>
      );

    case 'rose-mist':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Frosted bottle */}
          <rect x="164" y="116" width="72" height="116" rx="10" fill="#F3EFE6" stroke="#D5CCB9" strokeWidth="1.5" />
          <rect x="168" y="122" width="64" height="104" rx="8" fill="#EBD8D4" opacity="0.35" />
          {/* Gold spray cap */}
          <rect x="184" y="84" width="32" height="32" rx="3" fill={`url(#brass-${key})`} />
          <rect x="190" y="72" width="20" height="12" rx="2" fill={`url(#brass-${key})`} />
          <rect x="172" y="148" width="56" height="58" fill="#FFFFFF" opacity="0.88" />
          <text x="200" y="170" textAnchor="middle" fontSize="7.5" fontFamily="serif" fill="#252525" letterSpacing="1">ROSE DE DAMAS</text>
          <text x="200" y="185" textAnchor="middle" fontSize="5.5" fill="#777777">BRUME BOTANIQUE</text>
        </g>
      );

    case 'reed-diffuser':
      return (
        <g filter={`url(#shadow-${key})`}>
          {/* Reeds */}
          {[-24, -14, -5, 6, 16, 26].map((offset, i) => (
            <line
              key={i}
              x1={200 + offset * 0.25}
              y1="142"
              x2={200 + offset * 1.4}
              y2={56 + (i % 2) * 8}
              stroke="#3B352F"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          ))}
          {/* Apothecary bottle */}
          <path d="M160 158 Q160 138 184 132 L184 116 L216 116 L216 132 Q240 138 240 158 L240 232 L160 232 Z" fill={`url(#amber-${key})`} />
          <rect x="182" y="112" width="36" height="10" rx="2" fill={`url(#brass-${key})`} />
          <rect x="172" y="164" width="56" height="48" fill="#F8F5EE" />
          <text x="200" y="184" textAnchor="middle" fontSize="7" fontFamily="serif" fill="#252525" letterSpacing="1">CÈDRE &amp; LIN</text>
          <text x="200" y="197" textAnchor="middle" fontSize="5" fill="#777777">200 ML · DIFFUSEUR</text>
        </g>
      );
  }
}
