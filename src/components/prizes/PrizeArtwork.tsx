'use client';

/**
 * Playful illustrated vector artwork for the 7 EkSpark Reward Vault virtual drops.
 */
export function PrizeArtwork({ id }: { id: string }) {
  switch (id) {
    case 'p1': // Chocolate cig
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <g transform="rotate(-14 60 45)">
            <rect x="20" y="34" width="60" height="22" rx="4" fill="#fffdf7" stroke="#101721" strokeWidth="3.5" />
            <rect x="20" y="34" width="22" height="22" rx="4" fill="#d9944a" stroke="#101721" strokeWidth="3.5" />
            <rect x="80" y="34" width="20" height="22" rx="3" fill="#5e3722" stroke="#101721" strokeWidth="3.5" />
            <path d="M90 28 C96 20, 86 14, 94 7" fill="none" stroke="#101721" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          </g>
        </svg>
      );
    case 'p2': // Double burger
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <path d="M24 40 C24 18, 96 18, 96 40 Z" fill="#f3a952" stroke="#101721" strokeWidth="3.5" />
          <circle cx="44" cy="28" r="2" fill="#101721" />
          <circle cx="62" cy="25" r="2" fill="#101721" />
          <circle cx="77" cy="30" r="2" fill="#101721" />
          <path d="M22 44 Q35 39 48 44 T74 44 T98 44" fill="none" stroke="#2cb67d" strokeWidth="6" strokeLinecap="round" />
          <rect x="22" y="48" width="76" height="10" rx="5" fill="#6b3e26" stroke="#101721" strokeWidth="3" />
          <rect x="24" y="56" width="72" height="7" rx="3" fill="#ffda36" stroke="#101721" strokeWidth="2.5" />
          <rect x="22" y="61" width="76" height="10" rx="5" fill="#6b3e26" stroke="#101721" strokeWidth="3" />
          <rect x="26" y="70" width="68" height="11" rx="5" fill="#f3a952" stroke="#101721" strokeWidth="3.5" />
        </svg>
      );
    case 'p3': // The relapse pillow
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <path d="M24 22 Q60 12 96 22 Q104 45 96 68 Q60 78 24 68 Q16 45 24 22 Z" fill="#ffffff" stroke="#101721" strokeWidth="3.5" />
          <path d="M36 32 Q60 40 84 32" fill="none" stroke="#b5a3ef" strokeWidth="3" strokeLinecap="round" />
          <text x="58" y="57" textAnchor="middle" fill="#6746a4" fontSize="14" fontWeight="800" fontFamily="sans-serif">zzz</text>
        </svg>
      );
    case 'p4': // Unsent letter
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <rect x="20" y="20" width="80" height="52" rx="6" fill="#fff7f0" stroke="#101721" strokeWidth="3.5" />
          <path d="M22 23 L60 52 L98 23" fill="none" stroke="#101721" strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="60" cy="49" r="10" fill="#ff5e78" stroke="#101721" strokeWidth="3" />
          <path d="M56 49 L64 49" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'p5': // Chocolate bar
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <g transform="rotate(-10 60 45)">
            <rect x="28" y="14" width="64" height="62" rx="6" fill="#633a24" stroke="#101721" strokeWidth="3.5" />
            <rect x="35" y="21" width="22" height="14" rx="2" fill="#7c4a30" stroke="#101721" strokeWidth="2" />
            <rect x="63" y="21" width="22" height="14" rx="2" fill="#7c4a30" stroke="#101721" strokeWidth="2" />
            <rect x="35" y="40" width="22" height="14" rx="2" fill="#7c4a30" stroke="#101721" strokeWidth="2" />
            <rect x="63" y="40" width="22" height="14" rx="2" fill="#7c4a30" stroke="#101721" strokeWidth="2" />
            <rect x="26" y="48" width="68" height="30" rx="4" fill="#ff4d6d" stroke="#101721" strokeWidth="3.5" />
          </g>
        </svg>
      );
    case 'p6': // Decaf betrayal mug
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <path d="M84 36 C99 36, 99 60, 84 60" fill="none" stroke="#101721" strokeWidth="4" />
          <rect x="30" y="26" width="54" height="46" rx="8" fill="#ffffff" stroke="#101721" strokeWidth="3.5" />
          <rect x="34" y="30" width="46" height="8" rx="4" fill="#7d5239" />
          <text x="57" y="57" textAnchor="middle" fill="#176596" fontSize="11" fontWeight="900" fontFamily="monospace">DECAF</text>
          <path d="M46 18 Q48 11 45 7 M62 18 Q65 11 61 7" fill="none" stroke="#101721" strokeWidth="2.8" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    default: // p7 Getaway cab
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-28" aria-hidden="true">
          <path d="M22 50 L36 28 H80 L98 50 Z" fill="#ffda36" stroke="#101721" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="16" y="46" width="88" height="22" rx="6" fill="#ffda36" stroke="#101721" strokeWidth="3.5" />
          <rect x="42" y="33" width="16" height="12" rx="2" fill="#e1f4ff" stroke="#101721" strokeWidth="2.5" />
          <rect x="62" y="33" width="16" height="12" rx="2" fill="#e1f4ff" stroke="#101721" strokeWidth="2.5" />
          <rect x="52" y="20" width="16" height="8" rx="2" fill="#101721" />
          <circle cx="34" cy="68" r="10" fill="#101721" />
          <circle cx="34" cy="68" r="4" fill="#e1e7ec" />
          <circle cx="86" cy="68" r="10" fill="#101721" />
          <circle cx="86" cy="68" r="4" fill="#e1e7ec" />
        </svg>
      );
  }
}
