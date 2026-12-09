import { Info, Search } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { AppCard } from '../components/AppCard';
import { PHOTO_APPS, VIDEO_APPS } from '../data/apps';
import { EditingApp, RoutePath } from '../types';

interface AppsCatalogPageProps {
  mode: 'video' | 'photo';
  onStartTelegramFlow: (app: EditingApp) => void;
  onNavigate: (route: RoutePath) => void;
}

export function AppsCatalogPage({
  mode,
  onStartTelegramFlow,
  onNavigate,
}: AppsCatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');

  const apps = mode === 'video' ? VIDEO_APPS : PHOTO_APPS;

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesPlatform =
        platformFilter === 'All' || app.platforms.includes(platformFilter);
      const matchesQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.developer.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q);
      return matchesPlatform && matchesQuery;
    });
  }, [apps, platformFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header + Segmented Switcher */}
      <div className="flex flex-col gap-5 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-purple-400">
            Verified Editing Software Directory
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {mode === 'video' ? '15 Video Editing Apps' : '15 Photo Editing Apps'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {mode === 'video'
              ? 'Official information, supported platforms, and RIEFX Telegram community resources for 15 leading mobile and desktop video editors.'
              : 'Official developer profiles, key capabilities, and RIEFX Telegram resource links for 15 top photo editing applications.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#08080e] p-1 self-start">
          <button
            type="button"
            onClick={() => onNavigate('/video-apps')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              mode === 'video' ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Video Apps (15)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/photo-apps')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              mode === 'photo' ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Photo Apps (15)
          </button>
        </div>
      </div>

      {/* Transparency & Non-Piracy Disclosure */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-950/70 px-4 py-3.5 text-xs leading-relaxed text-zinc-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" aria-hidden="true" />
        <p>
          <strong className="text-white">Independent Resource Notice:</strong> RIEFX is not the official developer of any third-party application listed below and never distributes modified, cracked, or pirated software. Clicking &ldquo;RIEFX Telegram Resource&rdquo; initiates a transparent two-step verification countdown before opening our official Telegram channel.
        </p>
      </div>

      {/* Search & Platform Filters */}
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center rounded-xl border border-zinc-800 bg-[#0b0b12] px-4 focus-within:border-purple-500">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${mode} editing apps or developers...`}
            className="h-11 w-full bg-transparent px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', 'iOS', 'Android', 'Windows', 'macOS', 'Web'].map((plat) => (
            <button
              key={plat}
              type="button"
              onClick={() => setPlatformFilter(plat)}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                platformFilter === plat
                  ? 'bg-purple-600 text-white'
                  : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
              }`}
            >
              {plat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid + Desktop Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9">
          {filteredApps.length === 0 ? (
            <div className="riefx-glass rounded-2xl p-10 text-center text-sm text-zinc-400">
              No applications matched your filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredApps.map((app, index) => (
                <Fragment key={app.id}>
                  <AppCard app={app} onStartTelegramFlow={onStartTelegramFlow} />
                  {(index + 1) % 6 === 0 && index + 1 < filteredApps.length && (
                    <div className="md:col-span-2">
                      <AdSlot placement="between-apps" className="my-2" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-3 space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <AdSlot placement="desktop-sidebar" className="my-0" />
            <div className="riefx-glass rounded-2xl p-5">
              <h2 className="font-display text-base font-bold text-white">
                Official Channel Verification
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                All app resource guides open strictly through our official Telegram community (<span className="text-purple-300">t.me/riefxxz</span>) after two mandatory 15-second confirmation steps.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
