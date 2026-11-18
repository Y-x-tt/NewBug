interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 32, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="NewBug"
    >
      <defs>
        <linearGradient id="newbug-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="55%" stopColor="#2878FF" />
          <stop offset="100%" stopColor="#24C5EF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#newbug-logo-grad)" />
      <path
        d="M18 46V18h4.2l14.1 19.4V18H42v28h-4.2L23.7 26.6V46H18Z"
        fill="#F4F6FF"
      />
      <circle cx="48" cy="17" r="3.2" fill="#F4F6FF" opacity="0.9" />
      <circle cx="48" cy="47" r="3.2" fill="#F4F6FF" opacity="0.9" />
    </svg>
  );
}