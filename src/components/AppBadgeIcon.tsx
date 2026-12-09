interface AppBadgeIconProps {
  monogram: string;
  accentColor: string;
  name: string;
}

export function AppBadgeIcon({ monogram, accentColor, name }: AppBadgeIconProps) {
  return (
    <div
      className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-zinc-700/60 bg-[#0b0b12]"
      aria-label={`${name} icon`}
    >
      <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={`grad-${monogram}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#09090F" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" fill={`url(#grad-${monogram})`} />
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="9"
          fill="none"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      </svg>
      <span
        className="absolute font-display text-sm font-bold tracking-tight"
        style={{ color: accentColor }}
      >
        {monogram}
      </span>
    </div>
  );
}
