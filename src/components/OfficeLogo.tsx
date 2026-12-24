interface OfficeLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<OfficeLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
  lg: 'h-20 w-20 sm:h-24 sm:w-24',
};

/**
 * Logo sementara monogram "FA" dengan aksen pena bulu emas (#8B6B2E).
 * Untuk mengganti dengan file logo asli (SVG/PNG), cukup ganti isi
 * elemen return di komponen ini dengan:
 * <img src="/path/ke/logo-asli.png" alt="Logo Kantor Notaris & PPAT" className={...} />
 */
export function OfficeLogo({ className = '', size = 'md' }: OfficeLogoProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Monogram FA Kantor Notaris & PPAT"
      className={`shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      {/* Bingkai oval/lingkaran ganda halus */}
      <circle cx="48" cy="48" r="44" stroke="#8B6B2E" strokeWidth="1.25" />
      <circle cx="48" cy="48" r="39" stroke="#8B6B2E" strokeWidth="0.75" strokeOpacity="0.5" />

      {/* Pena bulu emas minimalis di sisi kanan-bawah menuju kiri-atas */}
      <g stroke="#8B6B2E" strokeLinecap="round" strokeLinejoin="round">
        {/* Batang pena (quill shaft) */}
        <path d="M26 73C35 61 52 38 71 21" strokeWidth="1.25" strokeOpacity="0.85" />
        {/* Helai bulu halus */}
        <path
          d="M71 21C67 19 60 22 55 27C51 31 48 36 47 41C52 39 58 35 63 30C67 26 70 23 71 21Z"
          fill="#8B6B2E"
          fillOpacity="0.16"
          strokeWidth="1.1"
        />
        <path d="M55 29L60 29" strokeWidth="0.8" strokeOpacity="0.7" />
        <path d="M51 34L57 34" strokeWidth="0.8" strokeOpacity="0.7" />
        {/* Ujung pena */}
        <path d="M25 74L29 68" strokeWidth="1.6" />
      </g>

      {/* Monogram "FA" serif */}
      <text
        x="48"
        y="56"
        textAnchor="middle"
        fill="#171614"
        fontFamily="'EB Garamond', Georgia, serif"
        fontSize="31"
        fontWeight="500"
        letterSpacing="1.5"
      >
        FA
      </text>
    </svg>
  );
}
