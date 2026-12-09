import { Download, ExternalLink, FolderOpen } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { DRIVE_LINKS, EDUCATIONAL_ARTICLES, MATERIAL_CATEGORIES, RESOURCE_MATERIALS, WALLPAPERS } from '../data/resources';
import { MaterialCategory, RoutePath } from '../types';
import { downloadResourceMaterial, downloadWallpaperAsset } from '../utils/assetGenerators';

interface ResourcesAndWallpapersPageProps {
  view: 'resources' | 'wallpapers';
  onNavigate: (route: RoutePath) => void;
}

export function ResourcesAndWallpapersPage({
  view,
  onNavigate,
}: ResourcesAndWallpapersPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MaterialCategory>('All');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filteredMaterials = useMemo(() => {
    if (selectedCategory === 'All') return RESOURCE_MATERIALS;
    return RESOURCE_MATERIALS.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  const handleMaterialDownload = async (id: string) => {
    const mat = RESOURCE_MATERIALS.find((m) => m.id === id);
    if (!mat) return;
    setBusyId(id);
    await downloadResourceMaterial(mat);
    setBusyId(null);
  };

  const handleWallpaperDownload = async (id: string) => {
    const wp = WALLPAPERS.find((w) => w.id === id);
    if (!wp) return;
    setBusyId(id);
    await downloadWallpaperAsset(wp);
    setBusyId(null);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-5 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium text-purple-400">
            {view === 'wallpapers' ? '4K Desktop & Mobile Studio Visuals' : 'Creative Vaults & Production Assets'}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {view === 'wallpapers'
              ? 'Wallpapers & Cinematic Backgrounds'
              : 'Editing Materials & Google Drive Packs'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {view === 'wallpapers'
              ? 'Download genuine 4K obsidian, silver, and neon-violet wallpapers alongside anamorphic backgrounds for motion design.'
              : 'Access curated Google Drive asset folders, Lightroom .XMP presets, transparent HUD PNGs, green screen mattes, wedding frames, and SVG marks.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#08080e] p-1 self-start">
          <button
            type="button"
            onClick={() => onNavigate('/resources')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              view === 'resources' ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Materials &amp; Drive
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/wallpapers')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap ${
              view === 'wallpapers' ? 'bg-purple-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Wallpapers (4K)
          </button>
        </div>
      </div>

      {/* Google Drive Vault Cards */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-bold text-white">
          Verified Google Drive Repositories
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DRIVE_LINKS.map((drive) => (
            <article key={drive.id} className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="font-mono-tabular text-xs font-semibold text-purple-300">
                  {drive.code} · Official RIEFX Archive
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">{drive.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{drive.description}</p>
                <p className="mt-3 text-xs text-zinc-400">Contents: {drive.highlights.join(' · ')}</p>
              </div>
              <div className="mt-5">
                <a
                  href={drive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-purple-600 px-5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-purple-500"
                >
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Open {drive.code}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AdSlot placement="between-resources" />

      {view === 'wallpapers' ? (
        <section className="mt-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Downloadable 4K Wallpapers &amp; Studio Backdrops
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WALLPAPERS.map((wp) => (
              <article key={wp.id} className="riefx-glass riefx-glass-hover flex flex-col overflow-hidden rounded-2xl">
                <div className="aspect-video w-full overflow-hidden bg-[#07070b] relative">
                  {wp.imageUrl ? (
                    <img
                      src={wp.imageUrl}
                      alt={wp.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center p-6 text-center"
                      style={{
                        background: `linear-gradient(135deg, ${wp.proceduralTheme?.bg1 ?? '#050508'}, ${wp.proceduralTheme?.bg2 ?? '#1a0b2e'})`,
                      }}
                    >
                      <span className="font-display text-sm font-semibold text-zinc-200 border border-white/15 px-4 py-2 rounded-lg backdrop-blur-sm">
                        {wp.title} · {wp.resolution}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-purple-300">
                      {wp.kind} · {wp.resolution}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{wp.title}</h3>
                  </div>
                  <button
                    type="button"
                    disabled={busyId === wp.id}
                    onClick={() => handleWallpaperDownload(wp.id)}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-500 disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{busyId === wp.id ? 'Rendering 4K...' : 'Download Full Resolution'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <h2 className="font-display text-2xl font-bold text-white">
              11 Editing Material Categories
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  selectedCategory === 'All'
                    ? 'bg-purple-600 text-white'
                    : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                All Categories ({RESOURCE_MATERIALS.length})
              </button>
              {MATERIAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-purple-600 text-white'
                      : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredMaterials.map((mat, index) => (
                <Fragment key={mat.id}>
                  <article className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-5">
                    <div>
                      <p className="text-xs text-purple-300">
                        {mat.category} · {mat.format} · {mat.resolution}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                        {mat.title}
                      </h3>
                      {mat.imageUrl && (
                        <div className="mt-3 aspect-video overflow-hidden rounded-xl border border-zinc-800">
                          <img
                            src={mat.imageUrl}
                            alt={mat.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <p className="mt-3 text-xs leading-relaxed text-zinc-300">
                        {mat.description}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
                      <span className="text-[11px] text-zinc-500">{mat.license}</span>
                      <button
                        type="button"
                        disabled={busyId === mat.id}
                        onClick={() => handleMaterialDownload(mat.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-purple-600 px-4 py-1.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-purple-500 disabled:opacity-60"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{busyId === mat.id ? 'Generating...' : 'Download File'}</span>
                      </button>
                    </div>
                  </article>
                  {(index + 1) % 4 === 0 && index + 1 < filteredMaterials.length && (
                    <div className="md:col-span-2">
                      <AdSlot placement="between-resources" className="my-2" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>

            {/* Educational Article with Inside-Article AdSlot */}
            <article className="riefx-glass mt-10 rounded-2xl p-6 sm:p-8">
              <p className="text-xs text-purple-300">
                {EDUCATIONAL_ARTICLES[1].category} · {EDUCATIONAL_ARTICLES[1].readTime}
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white">
                {EDUCATIONAL_ARTICLES[1].title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {EDUCATIONAL_ARTICLES[1].paragraphs[0]}
              </p>
              <AdSlot placement="inside-article" />
              <p className="text-sm leading-relaxed text-zinc-300">
                {EDUCATIONAL_ARTICLES[1].paragraphs[1]}
              </p>
            </article>
          </div>

          <aside className="lg:col-span-3 space-y-6">
            <div className="lg:sticky lg:top-24 space-y-6">
              <AdSlot placement="desktop-sidebar" className="my-0" />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
