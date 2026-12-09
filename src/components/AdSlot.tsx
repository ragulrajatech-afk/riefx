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

const PLACEMENT_META: Record<
  AdPlacement,
  { formatLabel: string; minHeightClass: string; visibilityClass?: string; ratioHint: string }
> = {
  'below-header': {
    formatLabel: 'Leaderboard Responsive Slot',
    minHeightClass: 'min-h-[90px]',
    ratioHint: '728 × 90 Desktop / 320 × 100 Mobile',
  },
  'below-hero': {
    formatLabel: 'Display Banner Slot',
    minHeightClass: 'min-h-[100px]',
    ratioHint: 'Responsive Horizontal Unit',
  },
  'between-fonts': {
    formatLabel: 'In-Feed Typography Section Slot',
    minHeightClass: 'min-h-[110px]',
    ratioHint: 'Fluid Native / Display Unit',
  },
  'between-apps': {
    formatLabel: 'In-Feed Applications Section Slot',
    minHeightClass: 'min-h-[110px]',
    ratioHint: 'Responsive Rectangle / Banner',
  },
  'between-resources': {
    formatLabel: 'Resource Grid Interstitial Slot',
    minHeightClass: 'min-h-[110px]',
    ratioHint: 'Responsive Multiplex / Display Unit',
  },
  'inside-article': {
    formatLabel: 'In-Article Editorial Slot',
    minHeightClass: 'min-h-[140px]',
    ratioHint: 'Fluid In-Article AdSense Unit',
  },
  'before-footer': {
    formatLabel: 'Pre-Footer Responsive Slot',
    minHeightClass: 'min-h-[100px]',
    ratioHint: '970 × 90 / Adaptive Banner',
  },
  'desktop-sidebar': {
    formatLabel: 'Desktop Sidebar Slot',
    minHeightClass: 'min-h-[280px]',
    visibilityClass: 'hidden lg:flex',
    ratioHint: '300 × 250 or 300 × 600',
  },
  'mobile-adaptive': {
    formatLabel: 'Mobile Adaptive Slot',
    minHeightClass: 'min-h-[100px]',
    visibilityClass: 'flex md:hidden',
    ratioHint: '320 × 100 Mobile Banner',
  },
};

/**
 * Google AdSense Compliant Placeholder Container.
 * - Clearly labeled "Advertisement"
 * - Generously separated from download/countdown buttons
 * - Zero fabricated publisher IDs or fake ad visuals
 */
export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const meta = PLACEMENT_META[placement];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      data-ad-status="pending-publisher-id"
      className={`my-8 w-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800/90 bg-zinc-950/60 px-4 py-4 text-center ${meta.minHeightClass} ${meta.visibilityClass ?? 'flex'} ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wider text-zinc-500">
        Advertisement
      </span>
      <p className="mt-1 text-xs font-medium text-zinc-400">
        {meta.formatLabel}
      </p>
      <p className="mt-0.5 text-[11px] text-zinc-600">
        {meta.ratioHint} · Reserved for verified Google AdSense integration
      </p>
    </aside>
  );
}
