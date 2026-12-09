import { useState } from 'react';

interface RiefxLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export function RiefxLogo({ size = 'md', showWordmark = true }: RiefxLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dim = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span className={`${dim} relative overflow-hidden rounded-lg border border-zinc-700/60 bg-black shrink-0 flex items-center justify-center`}>
        {!imgFailed ? (
          <img
            src="/src/assets/images/riefx_logo_mark_1796797495169.jpg"
            alt="RIEFX official monogram logo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
            <defs>
              <linearGradient id="riefxFallbackSilver" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#9CA3AF" />
              </linearGradient>
            </defs>
            <path
              d="M16 50V14h18c9 0 15 5 15 13 0 6-4 11-10 12l11 11h-10L30 39h-5v11h-9zm9-19h8c4 0 7-2 7-5.5S37 20 33 20h-8v11z"
              fill="url(#riefxFallbackSilver)"
            />
          </svg>
        )}
      </span>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          RIEFX
        </span>
      )}
    </span>
  );
}
