import React, { useState } from 'react';
import { ArtworkKind } from '../types/marketplace';

interface ProductArtworkProps {
  imageUrl?: string;
  artworkKind: ArtworkKind;
  title: string;
  accentTone?: string;
  className?: string;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  imageUrl,
  artworkKind,
  title,
  accentTone = '#7000FF',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F3F3F7] p-6 transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
      aria-label={title}
    >
      <div className="absolute inset-x-8 bottom-4 h-4 rounded-full bg-black/[0.06] blur-md" />
      <StudioVectorIllustration kind={artworkKind} accent={accentTone} />
    </div>
  );
};

const StudioVectorIllustration: React.FC<{ kind: ArtworkKind; accent: string }> = ({ kind, accent }) => {
  switch (kind) {
    case 'laptop':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-sm" fill="none">
          <rect x="34" y="20" width="152" height="96" rx="8" fill="#18181B" />
          <rect x="40" y="26" width="140" height="84" rx="4" fill="#0F172A" />
          <path d="M40 104 L180 26 L180 110 L40 110 Z" fill={accent} fillOpacity="0.22" />
          <circle cx="110" cy="68" r="18" fill={accent} fillOpacity="0.35" />
          <path d="M18 118 H202 L192 132 H28 L18 118 Z" fill="#D4D4D8" />
          <rect x="88" y="121" width="44" height="4" rx="2" fill="#A1A1AA" />
        </svg>
      );
    case 'smartwatch':
      return (
        <svg viewBox="0 0 180 160" className="h-36 w-40 drop-shadow-sm" fill="none">
          <path d="M68 14 H112 L108 42 H72 L68 14 Z" fill="#3F3F46" />
          <path d="M72 118 H108 L112 146 H68 L72 118 Z" fill="#3F3F46" />
          <rect x="52" y="34" width="76" height="92" rx="20" fill="#71717A" />
          <rect x="57" y="39" width="66" height="82" rx="16" fill="#09090B" />
          <circle cx="90" cy="80" r="22" stroke={accent} strokeWidth="3" strokeOpacity="0.8" />
          <path d="M90 80 L90 66 M90 80 L101 86" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="128" y="56" width="5" height="16" rx="2" fill="#52525B" />
          <rect x="128" y="80" width="4" height="22" rx="2" fill="#EA580C" />
        </svg>
      );
    case 'vacuum':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <ellipse cx="100" cy="96" rx="68" ry="38" fill="#E4E4E7" />
          <ellipse cx="100" cy="84" rx="68" ry="38" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2" />
          <circle cx="100" cy="78" r="18" fill="#27272A" />
          <circle cx="100" cy="78" r="10" fill="#52525B" />
          <rect x="95" y="106" width="10" height="4" rx="2" fill={accent} />
        </svg>
      );
    case 'humidifier':
      return (
        <svg viewBox="0 0 180 160" className="h-36 w-40 drop-shadow-sm" fill="none">
          <rect x="56" y="36" width="68" height="100" rx="14" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="2" />
          <rect x="56" y="36" width="68" height="24" rx="10" fill="#F4F4F5" />
          <ellipse cx="90" cy="40" rx="20" ry="4" fill="#D4D4D8" />
          <path d="M84 26 Q80 16 88 10 M96 26 Q102 16 94 10" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.6" />
          <rect x="86" y="114" width="8" height="8" rx="4" fill={accent} fillOpacity="0.8" />
        </svg>
      );
    case 'backpack':
      return (
        <svg viewBox="0 0 180 160" className="h-36 w-40 drop-shadow-sm" fill="none">
          <path d="M72 28 C72 16 108 16 108 28" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
          <rect x="48" y="32" width="84" height="108" rx="20" fill="#334155" />
          <rect x="56" y="74" width="68" height="54" rx="12" fill="#475569" />
          <line x1="60" y1="66" x2="120" y2="66" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <rect x="80" y="84" width="20" height="6" rx="3" fill="#94A3B8" />
        </svg>
      );
    case 'jacket':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <path d="M74 22 H126 L156 54 L142 128 H126 V136 H74 V128 H58 L44 54 L74 22 Z" fill="#1E293B" />
          <path d="M100 22 V136" stroke="#0F172A" strokeWidth="3" />
          <path d="M76 22 Q100 36 124 22" fill="#334155" />
          <rect x="68" y="88" width="20" height="26" rx="4" fill="#334155" />
          <rect x="112" y="88" width="20" height="26" rx="4" fill="#334155" />
        </svg>
      );
    case 'keyboard':
      return (
        <svg viewBox="0 0 220 160" className="h-36 w-48 drop-shadow-sm" fill="none">
          <rect x="24" y="48" width="172" height="72" rx="10" fill="#27272A" />
          <rect x="32" y="56" width="156" height="56" rx="6" fill="#18181B" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={38 + col * 18}
                y={62 + row * 12}
                width={col === 7 && row === 3 ? 14 : 14}
                height="8"
                rx="2"
                fill={col === 0 && row === 0 ? accent : row === 3 && col >= 2 && col <= 5 ? '#52525B' : '#E4E4E7'}
              />
            ))
          )}
        </svg>
      );
    case 'speaker':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <rect x="36" y="54" width="128" height="62" rx="31" fill="#18181B" />
          <circle cx="42" cy="85" r="22" fill="#27272A" stroke="#3F3F46" strokeWidth="3" />
          <circle cx="158" cy="85" r="22" fill="#27272A" stroke="#3F3F46" strokeWidth="3" />
          <rect x="86" y="76" width="28" height="16" rx="4" fill={accent} />
          <text x="100" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">JBL</text>
        </svg>
      );
    case 'kettle':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <rect x="64" y="122" width="76" height="12" rx="4" fill="#27272A" />
          <path d="M72 44 H126 L132 120 H66 L72 44 Z" fill={accent === '#E2E8F0' ? '#FFFFFF' : '#18181B'} stroke="#D4D4D8" strokeWidth="2" />
          <path d="M68 96 Q44 92 44 64 Q44 52 54 50" stroke={accent === '#E2E8F0' ? '#94A3B8' : '#27272A'} strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M128 54 H146 V102 H130" stroke="#52525B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="82" y="36" width="34" height="8" rx="4" fill="#52525B" />
        </svg>
      );
    case 'helmet':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <path d="M40 96 C40 48 80 30 118 36 C152 42 168 68 164 98 L40 96 Z" fill="#18181B" />
          <path d="M62 56 Q94 42 124 54" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M88 96 L96 130 M112 96 L104 130" stroke="#52525B" strokeWidth="4" strokeLinecap="round" />
          <rect x="42" y="84" width="12" height="8" rx="3" fill="#EF4444" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 180 160" className="h-36 w-40 drop-shadow-sm" fill="none">
          <rect x="48" y="22" width="84" height="116" rx="6" fill="#7C2D12" />
          <rect x="48" y="22" width="14" height="116" rx="3" fill="#5C1D0C" />
          <rect x="72" y="40" width="46" height="44" rx="2" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="78" y1="54" x2="112" y2="54" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
          <line x1="82" y1="66" x2="108" y2="66" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
          <rect x="54" y="132" width="76" height="6" rx="2" fill="#FEF3C7" />
        </svg>
      );
    case 'dashcam':
      return (
        <svg viewBox="0 0 200 160" className="h-36 w-44 drop-shadow-sm" fill="none">
          <rect x="48" y="54" width="104" height="62" rx="12" fill="#1E293B" />
          <circle cx="84" cy="85" r="22" fill="#09090B" stroke="#475569" strokeWidth="3" />
          <circle cx="84" cy="85" r="10" fill={accent} fillOpacity="0.6" />
          <rect x="116" y="66" width="24" height="16" rx="3" fill="#0F172A" />
          <path d="M88 32 H112 L108 54 H92 L88 32 Z" fill="#475569" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 160" className="h-36 w-40 drop-shadow-sm" fill="none">
          <rect x="46" y="46" width="88" height="72" rx="14" fill="#18181B" />
          <circle cx="90" cy="82" r="18" fill={accent} fillOpacity="0.5" />
        </svg>
      );
  }
};
