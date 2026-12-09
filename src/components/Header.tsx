import { Menu, Send, X } from 'lucide-react';
import { useState } from 'react';
import { RIEFX_INSTAGRAM_URL, RIEFX_TELEGRAM_URL } from '../data/apps';
import { RoutePath } from '../types';
import { RiefxLogo } from './RiefxLogo';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; route: RoutePath }> = [
    { label: 'Tamil Fonts', route: '/tamil-fonts' },
    { label: 'English Fonts', route: '/english-fonts' },
    { label: 'Font Tool', route: '/font-preview' },
    { label: 'Video Apps', route: '/video-apps' },
    { label: 'Resources', route: '/resources' },
  ];

  const handleNav = (route: RoutePath) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#050508]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean Brand lockup */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg"
          aria-label="RIEFX Home"
        >
          <RiefxLogo size="sm" showWordmark />
        </a>

        {/* Zone 2: 5 crisp single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-purple-500" aria-hidden="true" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RIEFX_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Telegram
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/70 text-zinc-200 hover:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800/80 bg-[#07070d]/95 px-4 py-5 backdrop-blur-2xl">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', route: '/' as RoutePath },
              { label: 'Tamil Fonts', route: '/tamil-fonts' as RoutePath },
              { label: 'English Fonts', route: '/english-fonts' as RoutePath },
              { label: 'Font Preview Tool', route: '/font-preview' as RoutePath },
              { label: 'Video Apps', route: '/video-apps' as RoutePath },
              { label: 'Photo Apps', route: '/photo-apps' as RoutePath },
              { label: 'Wallpapers', route: '/wallpapers' as RoutePath },
              { label: 'Resources', route: '/resources' as RoutePath },
              { label: 'About Us', route: '/about' as RoutePath },
              { label: 'Contact Us', route: '/contact' as RoutePath },
            ].map((item) => (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                  currentRoute === item.route
                    ? 'bg-purple-600/20 text-white border border-purple-500/40'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap gap-3 border-t border-zinc-800/80 pt-4">
            <a
              href={RIEFX_TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 text-sm font-semibold text-white"
            >
              Join Telegram
            </a>
            <a
              href={RIEFX_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-4 text-sm font-medium text-zinc-200"
            >
              Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
