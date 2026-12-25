import React from 'react';

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 34, showWordmark = true }) => (
  <span className="brand-link" dir="ltr">
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0F1322" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="url(#nb_logo_border)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M18 46V18L36 42V18"
        stroke="#F5F6FC"
        strokeWidth="4.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M44 18V33C44 37.9706 39.9706 42 35 42"
        stroke="url(#nb_logo_accent)"
        strokeWidth="4.4"
        strokeLinecap="square"
      />
      <rect x="40.5" y="40.5" width="7" height="7" rx="1.5" fill="#388BFF" />
      <rect x="14.5" y="14.5" width="7" height="7" rx="1.5" fill="#8055FF" />
      <defs>
        <linearGradient id="nb_logo_accent" x1="44" y1="18" x2="35" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#388BFF" />
          <stop offset="1" stopColor="#8055FF" />
        </linearGradient>
        <linearGradient id="nb_logo_border" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8055FF" />
          <stop offset="1" stopColor="#388BFF" />
        </linearGradient>
      </defs>
    </svg>
    {showWordmark && (
      <span className="brand-wordmark">
        New<span>Bug</span>
      </span>
    )}
  </span>
);
