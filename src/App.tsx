import { useCallback, useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { Footer } from './components/Footer';
import { FontPreviewTool } from './components/FontPreviewTool';
import { Header } from './components/Header';
import { AppsCatalogPage } from './pages/AppsCatalogPage';
import { FontCatalogPage } from './pages/FontCatalogPage';
import { HomePage } from './pages/HomePage';
import { LegalPageKey, LegalPages } from './pages/LegalPages';
import { ResourcesAndWallpapersPage } from './pages/ResourcesAndWallpapersPage';
import { TelegramCountdownPage } from './pages/TelegramCountdownPage';
import { EditingApp, FontItem, RoutePath } from './types';

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'RIEFX – Premium Editing Resources, Tamil & English Fonts',
    description:
      'Explore 100+ genuine Tamil and English fonts, interactive font preview tool, verified video and photo editing apps, 4K wallpapers, and creative materials at RIEFX.',
  },
  '/tamil-fonts': {
    title: '100+ Genuine Tamil Fonts | RIEFX',
    description:
      'Preview and download over 100 genuine Unicode Tamil fonts across Stylish, Modern, Traditional, Calligraphy, Bold, Cinematic, and Wedding categories.',
  },
  '/english-fonts': {
    title: '100+ Genuine English Fonts | RIEFX',
    description:
      'Browse and download over 100 open-source English fonts including Aesthetic, Cursive, Signature, Luxury, Gaming, Vintage, and Modern styles.',
  },
  '/font-preview': {
    title: 'Live Tamil & English Font Preview Tool | RIEFX',
    description:
      'Test custom Tamil and English text with adjustable font size, colors, PNG export, CSS copy, and permitted font file downloads.',
  },
  '/video-apps': {
    title: '15 Video Editing Apps Directory | RIEFX',
    description:
      'Verified developer specs, features, and RIEFX Telegram resource links for 15 leading video editing apps including CapCut, DaVinci Resolve, and Alight Motion.',
  },
  '/photo-apps': {
    title: '15 Photo Editing Apps Directory | RIEFX',
    description:
      'Verified platform details and RIEFX Telegram resource guides for 15 photo editing apps including Adobe Lightroom, Photoshop, Snapseed, and Canva.',
  },
  '/wallpapers': {
    title: '4K Wallpapers & Cinematic Backgrounds | RIEFX',
    description:
      'Download 4K obsidian, silver, and neon-violet desktop and mobile wallpapers alongside studio backgrounds.',
  },
  '/resources': {
    title: 'Editing Materials & Google Drive Vaults | RIEFX',
    description:
      'Access RIEFX Google Drive packs, Lightroom presets, video overlays, transparent PNGs, green screen mattes, and wedding editing materials.',
  },
};

function parseHashRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return (raw.startsWith('/') ? raw : `/${raw}`) as RoutePath;
}

const LEGAL_ROUTES: LegalPageKey[] = [
  '/about',
  '/contact',
  '/privacy-policy',
  '/disclaimer',
  '/terms',
  '/copyright-policy',
  '/cookie-policy',
  '/advertisement-disclosure',
];

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [previewTargetFont, setPreviewTargetFont] = useState<FontItem | null>(null);
  const [step1VerifiedAppId, setStep1VerifiedAppId] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: RoutePath) => {
    window.location.hash = nextRoute === '/' ? '/' : nextRoute;
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Update SEO document title, description, Open Graph & canonical per route
  useEffect(() => {
    const meta = ROUTE_SEO[route] ?? {
      title: `${route.replace('/', '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} | RIEFX`,
      description:
        'RIEFX creative editing resources, open-source typography, verified editing app guides, and legal transparency documentation.',
    };
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${window.location.origin}${window.location.pathname}#${route}`);
    }
  }, [route]);

  const handleStartTelegramFlow = useCallback(
    (app: EditingApp) => {
      setStep1VerifiedAppId(null);
      navigate(`/redirect/step-1/${app.id}`);
    },
    [navigate]
  );

  const isCountdownPage =
    route.startsWith('/redirect/step-1/') || route.startsWith('/redirect/step-2/');

  const renderPage = () => {
    if (route.startsWith('/redirect/step-1/')) {
      const appId = route.replace('/redirect/step-1/', '');
      return (
        <TelegramCountdownPage
          step={1}
          appId={appId}
          step1VerifiedAppId={step1VerifiedAppId}
          onCompleteStep1={(id) => setStep1VerifiedAppId(id)}
          onNavigate={navigate}
        />
      );
    }

    if (route.startsWith('/redirect/step-2/')) {
      const appId = route.replace('/redirect/step-2/', '');
      return (
        <TelegramCountdownPage
          step={2}
          appId={appId}
          step1VerifiedAppId={step1VerifiedAppId}
          onCompleteStep1={(id) => setStep1VerifiedAppId(id)}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/tamil-fonts') {
      return (
        <FontCatalogPage
          language="tamil"
          onSelectForPreview={(f) => setPreviewTargetFont(f)}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/english-fonts') {
      return (
        <FontCatalogPage
          language="english"
          onSelectForPreview={(f) => setPreviewTargetFont(f)}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/font-preview') {
      return (
        <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8">
          <FontPreviewTool initialFont={previewTargetFont} />
        </div>
      );
    }

    if (route === '/video-apps') {
      return (
        <AppsCatalogPage
          mode="video"
          onStartTelegramFlow={handleStartTelegramFlow}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/photo-apps') {
      return (
        <AppsCatalogPage
          mode="photo"
          onStartTelegramFlow={handleStartTelegramFlow}
          onNavigate={navigate}
        />
      );
    }

    if (route === '/wallpapers') {
      return <ResourcesAndWallpapersPage view="wallpapers" onNavigate={navigate} />;
    }

    if (route === '/resources') {
      return <ResourcesAndWallpapersPage view="resources" onNavigate={navigate} />;
    }

    if (LEGAL_ROUTES.includes(route as LegalPageKey)) {
      return <LegalPages route={route as LegalPageKey} onNavigate={navigate} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onStartTelegramFlow={handleStartTelegramFlow}
        onSelectFontPreview={(font) => {
          setPreviewTargetFont(font);
          const el = document.getElementById('home-font-preview-section');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            navigate('/font-preview');
          }
        }}
        previewTargetFont={previewTargetFont}
      />
    );
  };

  return (
    <div className="riefx-grid-bg flex min-h-screen flex-col bg-[#050508] text-[#E4E4EC]">
      <Header currentRoute={route} onNavigate={navigate} />

      {/* Ad Placement 1: Below Header (omitted on countdown pages per compliance) */}
      {!isCountdownPage && (
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <AdSlot placement="below-header" className="my-4" />
        </div>
      )}

      <main className="flex-1">{renderPage()}</main>

      {/* Ad Placement 7: Before Footer (omitted on countdown pages per compliance) */}
      {!isCountdownPage && (
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <AdSlot placement="before-footer" className="mb-0 mt-8" />
        </div>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
