export function PortraitPlaceholder({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 520"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="pp-glow" cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <linearGradient id="pp-silhouette" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.95)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.55)" />
        </linearGradient>
      </defs>
      <rect width="400" height="520" fill="url(#pp-glow)" />
      <g fill="url(#pp-silhouette)">
        <circle cx="200" cy="180" r="78" />
        <path d="M60 520 C60 380 130 300 200 300 C270 300 340 380 340 520 Z" />
      </g>
    </svg>
  );
}
