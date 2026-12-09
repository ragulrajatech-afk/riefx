import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { EditingApp } from '../types';
import { AppBadgeIcon } from './AppBadgeIcon';

interface AppCardProps {
  app: EditingApp;
  onStartTelegramFlow: (app: EditingApp) => void;
}

export function AppCard({ app, onStartTelegramFlow }: AppCardProps) {
  return (
    <article className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <AppBadgeIcon monogram={app.monogram} accentColor={app.accentColor} name={app.name} />
            <div>
              <h3 className="font-display text-lg font-bold text-white tracking-tight">
                {app.name}
              </h3>
              <p className="text-xs text-zinc-400">
                {app.developer} · {app.badgeNote}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {app.description}
        </p>

        <ul className="mt-4 space-y-1.5 text-xs text-zinc-400">
          {app.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-zinc-400">
          <span className="text-zinc-500">Platforms:</span>{' '}
          <span className="text-zinc-300">{app.platforms.join(' · ')}</span>
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
        <button
          type="button"
          onClick={() => onStartTelegramFlow(app)}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <span>RIEFX Telegram Resource</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <a
          href={app.officialSite}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200 whitespace-nowrap shrink-0"
        >
          <span>Official Site</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
