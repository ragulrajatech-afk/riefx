import { useEffect, useRef } from 'react';

export const ADSENSE_PUBLISHER_ID = 'ca-pub-1582207944576624';

export type AdPlacement =
  | 'below-header'
  | 'below-hero'
  | 'between-fonts'
  | 'between-apps'
  | 'between-resources'
  | 'inside-article'
  | 'before-footer'
  | 'desktop-sidebar'
  | 'mobile-adaptive';

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const PLACEMENT_META: Record<
  AdPlacement,
  { formatLabel: string; minHeightClass: string; visibilityClass?: string; adFormat: string }
> = {
  'below-header': {
    formatLabel: 'Leaderboard Responsive Slot',
    minHeightClass: 'min-h-[90px]',
    adFormat: 'horizontal',
  },
  'below-hero': {
    formatLabel: 'Display Banner Slot',
    minHeightClass: 'min-h-[100px]',
    adFormat: 'auto',
  },
  'between-fonts': {
    formatLabel: 'In-Feed Typography Section Slot',
    minHeightClass: 'min-h-[110px]',
    adFormat: 'fluid',
  },
  'between-apps': {
    formatLabel: 'In-Feed Applications Section Slot',
    minHeightClass: 'min-h-[110px]',
    adFormat: 'auto',
  },
  'between-resources': {
    formatLabel: 'Resource Grid Interstitial Slot',
    minHeightClass: 'min-h-[110px]',
    adFormat: 'auto',
  },
  'inside-article': {
    formatLabel: 'In-Article Editorial Slot',
    minHeightClass: 'min-h-[140px]',
    adFormat: 'fluid',
  },
  'before-footer': {
    formatLabel: 'Pre-Footer Responsive Slot',
    minHeightClass: 'min-h-[100px]',
    adFormat: 'horizontal',
  },
  'desktop-sidebar': {
    formatLabel: 'Desktop Sidebar Slot',
    minHeightClass: 'min-h-[280px]',
    visibilityClass: 'hidden lg:flex',
    adFormat: 'vertical',
  },
  'mobile-adaptive': {
    formatLabel: 'Mobile Adaptive Slot',
    minHeightClass: 'min-h-[100px]',
    visibilityClass: 'flex md:hidden',
    adFormat: 'auto',
  },
};

/**
 * Google AdSense Responsive Ad Container (ca-pub-1582207944576624).
 * - Clearly labeled "Advertisement"
 * - Generously separated from download/countdown buttons
 * - Initializes adsbygoogle safely without layout shift
 */
export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const meta = PLACEMENT_META[placement];
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    const el = insRef.current;
    if (!el || el.getAttribute('data-adsbygoogle-status')) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore if AdSense script is blocked by browser privacy extensions
    }
  }, [placement]);

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className={`my-8 w-full flex-col items-center justify-center rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-4 py-3 text-center ${meta.minHeightClass} ${meta.visibilityClass ?? 'flex'} ${className}`}
    >
      <span className="mb-1.5 text-[11px] font-medium tracking-wider text-zinc-500">
        Advertisement
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full"
        style={{ display: 'block', minHeight: '60px' }}
        data-ad-client={ADSENSE_PUBLISHER_ID}
        data-ad-format={meta.adFormat}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
