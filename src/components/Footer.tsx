import { FileArchive, Instagram, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { RIEFX_INSTAGRAM_URL, RIEFX_TELEGRAM_URL } from '../data/apps';
import { RoutePath } from '../types';
import { exportFullRiefxProjectZip } from '../utils/projectZip';
import { RiefxLogo } from './RiefxLogo';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [exporting, setExporting] = useState(false);

  const handleZipExport = async () => {
    if (exporting) return;
    setExporting(true);
    await exportFullRiefxProjectZip();
    setExporting(false);
  };

  return (
    <footer className="mt-16 border-t border-zinc-800/80 bg-[#040407]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-4">
            <RiefxLogo size="md" showWordmark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Independent creative resource hub providing verified open-source Tamil &amp; English fonts, genuine editing app directories, 4K wallpapers, and visual overlays.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={RIEFX_TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-purple-500"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Telegram Channel</span>
              </a>
              <a
                href={RIEFX_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 hover:border-zinc-500"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Resource Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Resources</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              {[
                { label: '100+ Tamil Fonts', route: '/tamil-fonts' as RoutePath },
                { label: '100+ English Fonts', route: '/english-fonts' as RoutePath },
                { label: 'Font Preview Tool', route: '/font-preview' as RoutePath },
                { label: 'Video Editing Apps', route: '/video-apps' as RoutePath },
                { label: 'Photo Editing Apps', route: '/photo-apps' as RoutePath },
                { label: 'Wallpapers & Backgrounds', route: '/wallpapers' as RoutePath },
                { label: 'Editing Materials & Drive', route: '/resources' as RoutePath },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Legal &amp; Transparency</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              {[
                { label: 'About Us', route: '/about' as RoutePath },
                { label: 'Contact Us', route: '/contact' as RoutePath },
                { label: 'Privacy Policy', route: '/privacy-policy' as RoutePath },
                { label: 'Disclaimer', route: '/disclaimer' as RoutePath },
                { label: 'Terms & Conditions', route: '/terms' as RoutePath },
                { label: 'Copyright Policy', route: '/copyright-policy' as RoutePath },
                { label: 'Cookie Policy', route: '/cookie-policy' as RoutePath },
                { label: 'Advertisement Disclosure', route: '/advertisement-disclosure' as RoutePath },
              ].map((link) => (
                <li key={link.route}>
                  <a
                    href={`#${link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download Source Project ZIP */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Source Package</h3>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              Export the standalone RIEFX multi-page HTML/CSS/JS archive including manifests and SEO files.
            </p>
            <button
              type="button"
              onClick={handleZipExport}
              disabled={exporting}
              className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap transition-colors hover:border-purple-500/60 hover:bg-zinc-800 disabled:opacity-60"
            >
              {exporting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <FileArchive className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              )}
              <span>{exporting ? 'Building ZIP...' : 'Download ZIP Project'}</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-900 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} RIEFX. All third-party app names and trademarks belong to their respective owners.
          </p>
          <p>
            No modified, cracked, or pirated software is hosted on this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
