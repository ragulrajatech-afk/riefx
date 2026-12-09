import { Search } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { AdSlot } from '../components/AdSlot';
import { FontCard } from '../components/FontCard';
import { ENGLISH_CATEGORIES, ENGLISH_FONTS } from '../data/englishFonts';
import { TAMIL_CATEGORIES, TAMIL_FONTS } from '../data/tamilFonts';
import { FontItem, RoutePath } from '../types';
import { ensureGoogleFontsLoaded } from '../utils/fontLoader';

interface FontCatalogPageProps {
  language: 'tamil' | 'english';
  onSelectForPreview: (font: FontItem) => void;
  onNavigate: (route: RoutePath) => void;
}

export function FontCatalogPage({
  language,
  onSelectForPreview,
  onNavigate,
}: FontCatalogPageProps) {
  const allFonts = language === 'tamil' ? TAMIL_FONTS : ENGLISH_FONTS;
  const categories = language === 'tamil' ? TAMIL_CATEGORIES : ENGLISH_CATEGORIES;

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [customPreviewText, setCustomPreviewText] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(24);

  useEffect(() => {
    setSelectedCategory('All');
    setSearchQuery('');
    setVisibleLimit(24);
  }, [language]);

  const filteredFonts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allFonts.filter((font) => {
      const matchesCat = selectedCategory === 'All' || font.category === selectedCategory;
      const matchesQuery =
        !q ||
        font.name.toLowerCase().includes(q) ||
        font.category.toLowerCase().includes(q) ||
        font.designer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allFonts, searchQuery, selectedCategory]);

  const visibleFonts = useMemo(
    () => filteredFonts.slice(0, visibleLimit),
    [filteredFonts, visibleLimit]
  );

  // Load Google Font stylesheets dynamically for all currently visible cards
  useEffect(() => {
    ensureGoogleFontsLoaded(visibleFonts);
  }, [visibleFonts]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-purple-400">
            {language === 'tamil' ? 'Unicode Tamil Font Library' : 'Open-Source English Type Library'}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {language === 'tamil'
              ? `100+ Tamil Fonts (${allFonts.length} Editions)`
              : `100+ English Fonts (${allFonts.length} Families)`}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {language === 'tamil'
              ? 'Genuine SIL Open Font License Unicode Tamil fonts across 10 creative categories. Preview live Tamil text and download verified archives.'
              : 'Curated genuine open-source English fonts across 12 categories—from Luxury and Calligraphy to Gaming, Bold, and Modern sans-serifs.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/font-preview')}
          className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-purple-600 px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-purple-500"
        >
          Open Full Font Preview Tool
        </button>
      </div>

      {/* Interactive Search + Live Custom Text Bar */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center rounded-xl border border-zinc-800 bg-[#0b0b12] px-4 focus-within:border-purple-500">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${allFonts.length} ${language} fonts by name or designer...`}
            className="h-11 w-full bg-transparent px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
          />
        </div>

        <input
          type="text"
          value={customPreviewText}
          onChange={(e) => setCustomPreviewText(e.target.value)}
          placeholder={
            language === 'tamil'
              ? 'Type custom Tamil sample text to test all cards...'
              : 'Type custom English sample text to test all cards...'
          }
          className="h-11 w-full rounded-xl border border-zinc-800 bg-[#0b0b12] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-purple-500 focus:outline-none"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Font categories">
        <button
          type="button"
          onClick={() => setSelectedCategory('All')}
          className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'All'
              ? 'bg-purple-600 text-white'
              : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:text-white'
          }`}
        >
          All ({allFonts.length})
        </button>
        {categories.map((cat) => {
          const count = allFonts.filter((f) => f.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white'
                  : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:text-white'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Main Content + Desktop Sidebar Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9">
          {visibleFonts.length === 0 ? (
            <div className="riefx-glass rounded-2xl p-10 text-center">
              <p className="text-sm text-zinc-300">No fonts matched your filter criteria.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleFonts.map((font, index) => (
                <Fragment key={font.id}>
                  <FontCard
                    font={font}
                    customPreviewText={customPreviewText}
                    onSelectForPreview={(f) => {
                      onSelectForPreview(f);
                      onNavigate('/font-preview');
                    }}
                  />
                  {/* Ad Placement 3: Between Font Sections every 12 cards */}
                  {(index + 1) % 12 === 0 && index + 1 < visibleFonts.length && (
                    <div className="md:col-span-2">
                      <AdSlot placement="between-fonts" className="my-2" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}

          {/* Pagination / Show All 100+ Fonts Controls */}
          {visibleLimit < filteredFonts.length && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 36)}
                className="min-h-[44px] rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
              >
                Load More Fonts ({filteredFonts.length - visibleLimit} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filteredFonts.length)}
                className="min-h-[44px] rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-500"
              >
                Show All {filteredFonts.length} Fonts
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sidebar with Compliant Ad Placement 8 */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <AdSlot placement="desktop-sidebar" className="my-0" />

            <div className="riefx-glass rounded-2xl p-5">
              <h2 className="font-display text-base font-bold text-white">
                License Verification
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                Every font in the RIEFX catalog is distributed under SIL Open Font License 1.1 or Apache 2.0. Downloaded ZIP packages include the genuine font binary, specimen HTML, and original license file.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
