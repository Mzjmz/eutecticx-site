interface BrandLogoProps {
  size?: number;
}

/**
 * EutecticX (共晶万象) Emblem:
 * Geometric eutectic V-liquidus curves converging onto a precision eutectic point
 * above refined lamellar crystal bands.
 */
export function BrandLogo({ size = 34 }: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="currentColor" fillOpacity="0.08" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="13"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="2"
      />
      <path
        d="M13 18L32 41L51 18"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 41H49"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M22 49H42"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="41" r="5" fill="var(--accent)" />
      <circle cx="32" cy="41" r="2" fill="var(--bg-elevated)" />
    </svg>
  );
}
