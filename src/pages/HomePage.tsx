import {
  ArrowRight,
  ExternalLink,
  FileArchive,
  FolderOpen,
  Instagram,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { AppCard } from '../components/AppCard';
import { FontCard } from '../components/FontCard';
import { FontPreviewTool } from '../components/FontPreviewTool';
import { PHOTO_APPS, RIEFX_INSTAGRAM_URL, RIEFX_TELEGRAM_URL, VIDEO_APPS } from '../data/apps';
import { ENGLISH_FONTS } from '../data/englishFonts';
import { DRIVE_LINKS, EDUCATIONAL_ARTICLES, RESOURCE_MATERIALS, WALLPAPERS } from '../data/resources';
import { TAMIL_FONTS } from '../data/tamilFonts';
import { EditingApp, FontItem, RoutePath } from '../types';
import { downloadResourceMaterial, downloadWallpaperAsset } from '../utils/assetGenerators';
import { ensureGoogleFontsLoaded } from '../utils/fontLoader';
import { exportFullRiefxProjectZip } from '../utils/projectZip';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
  onStartTelegramFlow: (app: EditingApp) => void;
  onSelectFontPreview: (font: FontItem) => void;
  previewTargetFont: FontItem | null;
}

export function HomePage({
  onNavigate,
  onStartTelegramFlow,
  onSelectFontPreview,
  previewTargetFont,
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [zipLoading, setZipLoading] = useState(false);

  const featuredTamilFonts = useMemo(() => [TAMIL_FONTS[3], TAMIL_FONTS[6], TAMIL_FONTS[35], TAMIL_FONTS[48]], []);
  const featuredEnglishFonts = useMemo(() => [ENGLISH_FONTS[9], ENGLISH_FONTS[1], ENGLISH_FONTS[63], ENGLISH_FONTS[99]], []);
  const stylishFonts = useMemo(() => [ENGLISH_FONTS[10], ENGLISH_FONTS[14], TAMIL_FONTS[2], TAMIL_FONTS[44]], []);

  useEffect(() => {
    ensureGoogleFontsLoaded([...featuredTamilFonts, ...featuredEnglishFonts, ...stylishFonts]);
  }, [featuredTamilFonts, featuredEnglishFonts, stylishFonts]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matchedTamil = TAMIL_FONTS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 4);
    const matchedEnglish = ENGLISH_FONTS.filter(
      (f) => f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
    ).slice(0, 4);
    const matchedApps = [...VIDEO_APPS, ...PHOTO_APPS].filter(
      (a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    ).slice(0, 4);
    const matchedMaterials = RESOURCE_MATERIALS.filter(
      (m) => m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    ).slice(0, 3);
    return { matchedTamil, matchedEnglish, matchedApps, matchedMaterials };
  }, [searchQuery]);

  const handleZipDownload = async () => {
    setZipLoading(true);
    await exportFullRiefxProjectZip();
    setZipLoading(false);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
      {/* 1. HERO SPLIT SECTION */}
      <section className="pt-8 pb-6 lg:pt-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Typography & Search Anchor */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-purple-400">
                RIEFX Creative Directory
              </p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Fonts, Editing Apps &amp; Studio Assets in One Place
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
                Browse {TAMIL_FONTS.length} genuine Unicode Tamil fonts, {ENGLISH_FONTS.length} open-source English typefaces, verified specs for 30 video and photo editing apps, 4K wallpapers, and organized Google Drive packs.
              </p>

              {/* Global Resource Search Bar */}
              <div className="relative mt-6">
                <label htmlFor="home-global-search" className="sr-only">
                  Search fonts, editing apps, wallpapers, and materials
                </label>
                <div className="flex items-center rounded-xl border border-zinc-700/80 bg-[#0b0b12] px-4 focus-within:border-purple-500">
                  <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                  <input
                    id="home-global-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Tamil fonts, English fonts, CapCut, Lightroom, LUTs..."
                    className="h-12 w-full bg-transparent px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-zinc-400 hover:text-white whitespace-nowrap shrink-0"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Live Search Results Panel */}
                {searchResults && (
                  <div className="riefx-glass absolute left-0 right-0 top-14 z-30 max-h-[380px] overflow-y-auto rounded-2xl p-4 shadow-2xl">
                    {searchResults.matchedTamil.length === 0 &&
                    searchResults.matchedEnglish.length === 0 &&
                    searchResults.matchedApps.length === 0 &&
                    searchResults.matchedMaterials.length === 0 ? (
                      <p className="py-4 text-center text-sm text-zinc-400">
                        No matching resources found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {searchResults.matchedTamil.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-purple-300">Tamil Fonts</p>
                            <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {searchResults.matchedTamil.map((font) => (
                                <button
                                  key={font.id}
                                  type="button"
                                  onClick={() => {
                                    onSelectFontPreview(font);
                                    setSearchQuery('');
                                  }}
                                  className="flex items-center justify-between rounded-lg bg-zinc-900/80 px-3 py-2 text-left text-xs text-zinc-200 hover:bg-zinc-800"
                                >
                                  <span className="truncate font-medium">{font.name}</span>
                                  <span className="text-zinc-500 ml-2 shrink-0">{font.category.replace(' Fonts', '')}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {searchResults.matchedEnglish.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-purple-300">English Fonts</p>
                            <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {searchResults.matchedEnglish.map((font) => (
                                <button
                                  key={font.id}
                                  type="button"
                                  onClick={() => {
                                    onSelectFontPreview(font);
                                    setSearchQuery('');
                                  }}
                                  className="flex items-center justify-between rounded-lg bg-zinc-900/80 px-3 py-2 text-left text-xs text-zinc-200 hover:bg-zinc-800"
                                >
                                  <span className="truncate font-medium">{font.name}</span>
                                  <span className="text-zinc-500 ml-2 shrink-0">{font.category.replace(' Fonts', '')}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {searchResults.matchedApps.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-purple-300">Editing Apps</p>
                            <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {searchResults.matchedApps.map((app) => (
                                <button
                                  key={app.id}
                                  type="button"
                                  onClick={() => {
                                    onStartTelegramFlow(app);
                                    setSearchQuery('');
                                  }}
                                  className="flex items-center justify-between rounded-lg bg-zinc-900/80 px-3 py-2 text-left text-xs text-zinc-200 hover:bg-zinc-800"
                                >
                                  <span className="truncate font-medium">{app.name}</span>
                                  <span className="text-zinc-500 ml-2 shrink-0 uppercase">{app.type}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {searchResults.matchedMaterials.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-purple-300">Materials</p>
                            <div className="mt-1.5 space-y-1.5">
                              {searchResults.matchedMaterials.map((mat) => (
                                <button
                                  key={mat.id}
                                  type="button"
                                  onClick={() => {
                                    onNavigate('/resources');
                                    setSearchQuery('');
                                  }}
                                  className="flex w-full items-center justify-between rounded-lg bg-zinc-900/80 px-3 py-2 text-left text-xs text-zinc-200 hover:bg-zinc-800"
                                >
                                  <span className="truncate font-medium">{mat.title}</span>
                                  <span className="text-zinc-500 ml-2 shrink-0">{mat.format}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Single Primary CTA + Supporting Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/tamil-fonts')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-purple-500"
              >
                <span>Explore 100+ Tamil Fonts</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/english-fonts')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 hover:border-zinc-500"
              >
                <span>Explore English Fonts</span>
              </button>

              <button
                type="button"
                onClick={handleZipDownload}
                disabled={zipLoading}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 hover:border-purple-500/50 hover:text-white"
              >
                <FileArchive className="h-4 w-4 text-purple-400" aria-hidden="true" />
                <span>{zipLoading ? 'Building ZIP...' : 'Download ZIP'}</span>
              </button>
            </div>
          </div>

          {/* Right Dominant 16:9 Studio Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-zinc-800 bg-[#0b0b12]">
              <img
                src="/src/assets/images/hero_riefx_studio_1796797494683.jpg"
                alt="RIEFX darkroom film editing workstation with color grading scopes"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/35 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-purple-300">Official Creator Channel</p>
                  <p className="font-display text-lg font-bold text-white">
                    Curated Post-Production Suite
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={RIEFX_TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-black/75 px-3 py-1.5 text-xs font-medium text-white border border-zinc-700 backdrop-blur-md hover:border-purple-400 whitespace-nowrap"
                  >
                    <Send className="h-3.5 w-3.5 text-purple-400" />
                    <span>t.me/riefxxz</span>
                  </a>
                  <a
                    href={RIEFX_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-black/75 px-3 py-1.5 text-xs font-medium text-zinc-200 border border-zinc-700 backdrop-blur-md hover:border-zinc-400 whitespace-nowrap"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero Split */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Genuine Tamil Fonts', value: `${TAMIL_FONTS.length}+`, detail: '10 Unicode Categories', route: '/tamil-fonts' as RoutePath },
            { label: 'Genuine English Fonts', value: `${ENGLISH_FONTS.length}`, detail: '12 Typographic Styles', route: '/english-fonts' as RoutePath },
            { label: 'Verified Editing Apps', value: '30', detail: '15 Video · 15 Photo', route: '/video-apps' as RoutePath },
            { label: 'Resource Categories', value: '11+', detail: 'Drive Vaults & 4K Packs', route: '/resources' as RoutePath },
          ].map((stat) => (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.route)}
              className="riefx-glass riefx-glass-hover flex flex-col items-start rounded-xl p-4 text-left"
            >
              <span className="font-mono-tabular text-2xl font-bold text-white">{stat.value}</span>
              <span className="mt-1 text-sm font-semibold text-zinc-200">{stat.label}</span>
              <span className="mt-0.5 text-xs text-zinc-400">{stat.detail}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Ad Placement 2: Below Hero Banner */}
      <AdSlot placement="below-hero" />

      {/* 2. TRENDING RESOURCES BENTO */}
      <section className="py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">Trending Resources</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Essential Creative Libraries
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/resources')}
            className="text-sm font-medium text-zinc-300 hover:text-white underline decoration-zinc-700 underline-offset-4"
          >
            View All Materials
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12">
          <button
            type="button"
            onClick={() => onNavigate('/tamil-fonts')}
            className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-6 text-left md:col-span-7"
          >
            <div>
              <p className="text-xs text-zinc-400">Typography · {TAMIL_FONTS.length} Editions</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                100+ Tamil Unicode Fonts
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                Stylish, Modern, Traditional, Calligraphy, Handwriting, Bold, Cinematic, Wedding Invitation, Poster, and Logo Tamil faces.
              </p>
            </div>
            <p className="mt-6 text-xl font-semibold text-purple-300" style={{ fontFamily: `'Anek Tamil', sans-serif` }}>
              தமிழ் வடிவமைப்பு எழுத்துருக்கள்
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/english-fonts')}
            className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-6 text-left md:col-span-5"
          >
            <div>
              <p className="text-xs text-zinc-400">Typography · {ENGLISH_FONTS.length} Families</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                100+ English Fonts
              </h3>
              <p className="mt-2 text-sm text-zinc-300">
                Aesthetic, Signature, Calligraphy, Luxury, Gaming, Vintage, and Cinematic display typefaces licensed under SIL OFL 1.1.
              </p>
            </div>
            <p className="mt-6 font-display text-xl font-semibold text-zinc-200">
              Signature · Luxury · Cinematic
            </p>
          </button>
        </div>
      </section>

      {/* 3. FEATURED TAMIL, ENGLISH & STYLISH FONTS */}
      <section className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">Tamil Font Showcase</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Popular Tamil Fonts
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/tamil-fonts')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>Browse all {TAMIL_FONTS.length} Tamil Fonts</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {featuredTamilFonts.map((font) => (
            <FontCard key={font.id} font={font} onSelectForPreview={onSelectFontPreview} />
          ))}
        </div>

        {/* Ad Placement 3: Between Font Sections */}
        <AdSlot placement="between-fonts" />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">English &amp; Stylish Typography</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Stylish &amp; English Fonts
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/english-fonts')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>Browse all {ENGLISH_FONTS.length} English Fonts</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {[...featuredEnglishFonts.slice(0, 2), ...stylishFonts.slice(0, 2)].map((font) => (
            <FontCard key={font.id} font={font} onSelectForPreview={onSelectFontPreview} />
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE FONT PREVIEW TOOL */}
      <div id="home-font-preview-section" className="py-6">
        <FontPreviewTool initialFont={previewTargetFont} />
      </div>

      {/* 5. VIDEO & PHOTO EDITING APPS */}
      <section className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">Verified Software Directory</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Video Editing Apps
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/video-apps')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>View all 15 Video Apps</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {VIDEO_APPS.slice(0, 3).map((app) => (
            <AppCard key={app.id} app={app} onStartTelegramFlow={onStartTelegramFlow} />
          ))}
        </div>

        {/* Ad Placement 4: Between Application Sections */}
        <AdSlot placement="between-apps" />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">Retouching &amp; Color Grading</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Photo Editing Apps
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/photo-apps')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>View all 15 Photo Apps</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PHOTO_APPS.slice(0, 3).map((app) => (
            <AppCard key={app.id} app={app} onStartTelegramFlow={onStartTelegramFlow} />
          ))}
        </div>
      </section>

      {/* 6. GOOGLE DRIVE RESOURCE VAULTS & WALLPAPERS */}
      <section className="py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">Direct Cloud Vaults</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
              Google Drive Editing Packs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/resources')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>All 11 Material Categories</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DRIVE_LINKS.map((drive) => (
            <article key={drive.id} className="riefx-glass riefx-glass-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-purple-300">
                  <span className="font-mono-tabular font-semibold">{drive.code}</span>
                  <span>Google Drive Folder</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {drive.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {drive.description}
                </p>
                <p className="mt-3 text-xs text-zinc-400">
                  Includes: {drive.highlights.join(' · ')}
                </p>
              </div>
              <div className="mt-5 pt-2">
                <a
                  href={drive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-purple-600 px-5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-purple-500"
                >
                  <FolderOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Open {drive.code} Drive</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Ad Placement 5: Between Resource Cards */}
        <AdSlot placement="between-resources" />

        {/* Wallpapers & Backgrounds Preview */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-purple-400">4K &amp; Mobile Studio Visuals</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Wallpapers, Backgrounds &amp; Materials
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/wallpapers')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 hover:text-purple-200 whitespace-nowrap"
          >
            <span>Open Wallpapers Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WALLPAPERS.slice(0, 4).map((wp) => (
            <article key={wp.id} className="riefx-glass riefx-glass-hover flex flex-col overflow-hidden rounded-2xl">
              <div className="aspect-video w-full overflow-hidden bg-zinc-950">
                <img
                  src={wp.imageUrl}
                  alt={wp.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-xs text-zinc-400">
                    {wp.kind} · {wp.resolution}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {wp.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => downloadWallpaperAsset(wp)}
                  className="mt-4 inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100 hover:border-purple-500/60"
                >
                  Download Asset
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {RESOURCE_MATERIALS.slice(2, 5).map((mat) => (
            <article key={mat.id} className="riefx-glass flex flex-col justify-between rounded-2xl p-5">
              <div>
                <p className="text-xs text-purple-300">
                  {mat.category} · {mat.format}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">{mat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{mat.description}</p>
              </div>
              <button
                type="button"
                onClick={() => downloadResourceMaterial(mat)}
                className="mt-4 inline-flex min-h-[38px] items-center justify-center rounded-lg bg-zinc-900 border border-zinc-700 px-4 py-2 text-xs font-semibold text-white hover:border-purple-500"
              >
                Download {mat.format}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 7. USEFUL EDUCATIONAL ARTICLES (with Inside-Article AdSense Unit) */}
      <section className="py-8">
        <div>
          <p className="text-xs font-medium text-purple-400">Creator Guides</p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
            Editing &amp; Typography Articles
          </h2>
        </div>

        <div className="mt-6 space-y-6">
          <article className="riefx-glass rounded-2xl p-6 sm:p-8">
            <p className="text-xs text-zinc-400">
              {EDUCATIONAL_ARTICLES[0].category} · {EDUCATIONAL_ARTICLES[0].readTime}
            </p>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
              {EDUCATIONAL_ARTICLES[0].title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {EDUCATIONAL_ARTICLES[0].paragraphs[0]}
            </p>

            {/* Ad Placement 6: Inside Useful Educational Articles */}
            <AdSlot placement="inside-article" />

            <p className="text-sm leading-relaxed text-zinc-300">
              {EDUCATIONAL_ARTICLES[0].paragraphs[1]}
            </p>
          </article>

          <article className="riefx-glass rounded-2xl p-6 sm:p-8">
            <p className="text-xs text-zinc-400">
              {EDUCATIONAL_ARTICLES[1].category} · {EDUCATIONAL_ARTICLES[1].readTime}
            </p>
            <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
              {EDUCATIONAL_ARTICLES[1].title}
            </h3>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300">
              {EDUCATIONAL_ARTICLES[1].paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* Ad Placement 9: Mobile-Friendly Adaptive Section */}
      <AdSlot placement="mobile-adaptive" />

      {/* 8. SOCIAL CHANNELS & QUICK LEGAL ACCESS */}
      <section className="riefx-glass my-6 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium text-purple-400">Community &amp; Updates</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Connect with RIEFX Official Channels
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-300">
              Follow our Telegram channel and Instagram profile for newly curated font packs, preset updates, and verified creative app announcements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={RIEFX_TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-purple-500"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Telegram Channel</span>
            </a>
            <a
              href={RIEFX_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap hover:border-zinc-500"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 border-t border-zinc-800/80 pt-5 text-xs text-zinc-400">
          {[
            { label: 'About Us', route: '/about' as RoutePath },
            { label: 'Contact Us', route: '/contact' as RoutePath },
            { label: 'Privacy Policy', route: '/privacy-policy' as RoutePath },
            { label: 'Disclaimer', route: '/disclaimer' as RoutePath },
            { label: 'Terms & Conditions', route: '/terms' as RoutePath },
            { label: 'Copyright Policy', route: '/copyright-policy' as RoutePath },
          ].map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="hover:text-white underline decoration-zinc-700 underline-offset-4"
            >
              {item.label}
            </button>
          ))}
          <span className="inline-flex items-center gap-1 text-zinc-500 ml-auto">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
            All resources legally distributed
          </span>
        </div>
      </section>
    </div>
  );
}
