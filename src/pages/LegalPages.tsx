import { CheckCircle2, Instagram, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { RIEFX_INSTAGRAM_URL, RIEFX_TELEGRAM_URL } from '../data/apps';
import { RoutePath } from '../types';

export type LegalPageKey =
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/disclaimer'
  | '/terms'
  | '/copyright-policy'
  | '/cookie-policy'
  | '/advertisement-disclosure';

interface LegalPagesProps {
  route: LegalPageKey;
  onNavigate: (route: RoutePath) => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalPageKey, '/contact'>,
  { title: string; updated: string; sections: Array<{ heading: string; body: string }> }
> = {
  '/about': {
    title: 'About RIEFX',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Our Mission',
        body: 'RIEFX is an independent creative resource platform built for video editors, graphic designers, motion artists, and Tamil & English content creators. We organize legally distributable open-source fonts, verified application guides, 4K wallpapers, and post-production materials in one accessible workspace.',
      },
      {
        heading: 'Ethical & Open-Source Commitment',
        body: 'Every Tamil and English typeface listed on RIEFX is sourced from genuine open-source foundries and Google Fonts repositories under SIL Open Font License 1.1 or Apache License 2.0. We never host pirated, modified, or cracked third-party applications.',
      },
      {
        heading: 'Community Channels',
        body: 'Creator updates, curated resource announcements, and community support are published through our official Telegram channel (t.me/riefxxz) and Instagram profile.',
      },
    ],
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'RIEFX does not require user registration or collect sensitive personal profiles to browse fonts, test typefaces in our preview tool, or download open-source assets. If you submit a message through our Contact Us form, your name, email address, and message are used solely to respond to your inquiry.',
      },
      {
        heading: 'Third-Party Links & External Services',
        body: 'Clicking external links—including our official RIEFX Telegram channel (https://t.me/riefxxz), Instagram, Google Drive resource folders, or official software developer websites—directs you to third-party platforms governed by their own privacy policies.',
      },
      {
        heading: 'Google AdSense & Advertising',
        body: 'RIEFX displays clearly labeled advertisements served via Google AdSense (publisher ID ca-pub-1582207944576624). Google and third-party vendors may use cookies to serve relevant ads based on visits to this or other websites. You can manage personalized advertising settings via Google Ads Settings.',
      },
    ],
  },
  '/disclaimer': {
    title: 'Disclaimer',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Independent Directory Notice',
        body: 'RIEFX is an independent creative directory and educational resource website. RIEFX is not affiliated with, endorsed by, or the official developer of any third-party video or photo editing applications listed on this site (including CapCut, Adobe Lightroom, Adobe Photoshop, DaVinci Resolve, KineMaster, Alight Motion, VN, Canva, or others).',
      },
      {
        heading: 'No Pirated or Modified Software',
        body: 'RIEFX strictly prohibits the distribution of cracked, patched, or pirated APK/desktop software. Application cards provide verified official product information and route users through a two-step verification flow to our official RIEFX Telegram channel.',
      },
      {
        heading: 'Destination Disclosure',
        body: 'All application resource flows clearly disclose the destination URL (https://t.me/riefxxz) across two mandatory 15-second confirmation stages before any external window is opened.',
      },
    ],
  },
  '/terms': {
    title: 'Terms & Conditions',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Acceptable Use',
        body: 'By accessing RIEFX, you agree to use all fonts, wallpapers, overlays, and guides lawfully. You may not scrape, automate mass downloads, or misrepresent RIEFX original assets as your own.',
      },
      {
        heading: 'Font & Material Licensing',
        body: 'Fonts provided through RIEFX remain subject to their respective open-source licenses (SIL OFL 1.1 or Apache 2.0), which are included inside downloaded font ZIP packages. Always verify license terms before commercial redistribution.',
      },
      {
        heading: 'Changes to Service',
        body: 'RIEFX reserves the right to update resource catalogs, external Drive links, and site policies at any time without prior notice.',
      },
    ],
  },
  '/copyright-policy': {
    title: 'Copyright Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Respect for Intellectual Property',
        body: 'RIEFX respects the copyrights and trademarks of type designers, software publishers, and visual artists. All open-source fonts carry explicit designer attribution and license documentation.',
      },
      {
        heading: 'Takedown & Attribution Requests',
        body: 'If you believe any resource, trademark reference, or external link on RIEFX requires updated attribution or removal, please reach out via our Contact Us page or official Telegram channel with specific details for prompt review.',
      },
    ],
  },
  '/cookie-policy': {
    title: 'Cookie Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'How Cookies & Local Storage Are Used',
        body: 'RIEFX operates primarily as a client-side web application and minimizes browser storage usage. Basic browser state may be used temporarily during your session to manage font preview preferences and multi-step countdown verification.',
      },
      {
        heading: 'Advertising Cookies',
        body: 'Google AdSense (ca-pub-1582207944576624) uses cookies to deliver and measure advertisements across compliant placements. Visitors may opt out of personalized advertising at any time through Google Ad Settings or browser privacy controls.',
      },
    ],
  },
  '/advertisement-disclosure': {
    title: 'Advertisement Disclosure',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Transparent Ad Placement',
        body: 'To keep RIEFX free for creators, our layout integrates responsive Google AdSense (ca-pub-1582207944576624) placements below the header, below the hero, between content sections, inside educational articles, in desktop sidebars, on mobile views, and above the footer.',
      },
      {
        heading: 'User Safety & AdSense Compliance',
        body: 'Every advertisement space is clearly labeled "Advertisement" and kept separate from download buttons and countdown controls. RIEFX never places ads inside popups, never disguises ads as download buttons, and never obscures countdown timers.',
      },
    ],
  },
};

export function LegalPages({ route, onNavigate }: LegalPagesProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const navItems: Array<{ label: string; route: LegalPageKey }> = [
    { label: 'About Us', route: '/about' },
    { label: 'Contact Us', route: '/contact' },
    { label: 'Privacy Policy', route: '/privacy-policy' },
    { label: 'Disclaimer', route: '/disclaimer' },
    { label: 'Terms & Conditions', route: '/terms' },
    { label: 'Copyright Policy', route: '/copyright-policy' },
    { label: 'Cookie Policy', route: '/cookie-policy' },
    { label: 'Ad Disclosure', route: '/advertisement-disclosure' },
  ];

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Legal Navigation */}
        <aside className="lg:col-span-3">
          <div className="riefx-glass rounded-2xl p-4">
            <p className="px-3 text-xs font-semibold text-purple-300">Legal &amp; Site Info</p>
            <nav className="mt-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                    route === item.route
                      ? 'bg-purple-600/20 text-white border border-purple-500/40'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {route === '/contact' ? (
            <section className="riefx-glass rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-medium text-purple-400">Get in Touch</p>
              <h1 className="mt-1 font-display text-3xl font-bold text-white">Contact Us</h1>
              <p className="mt-2 text-sm text-zinc-300">
                Have a font licensing question, resource suggestion, or takedown inquiry? Send a message below or connect directly on Telegram and Instagram.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={RIEFX_TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Telegram: t.me/riefxxz</span>
                </a>
                <a
                  href={RIEFX_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Instagram: @ri_efx_____</span>
                </a>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <h2 className="font-display text-lg font-semibold">Message Recorded</h2>
                  </div>
                  <p className="mt-2 text-sm text-zinc-300">
                    Thank you, {name}. Your inquiry has been validated. For urgent requests, you can also reach our channel directly on Telegram at {RIEFX_TELEGRAM_URL}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                  {error && (
                    <p className="rounded-lg border border-rose-500/40 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-300">
                      {error}
                    </p>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-zinc-800 bg-[#07070c] px-4 text-sm text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-zinc-800 bg-[#07070c] px-4 text-sm text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Font license, resource request, or general inquiry"
                      className="mt-1.5 h-11 w-full rounded-xl border border-zinc-800 bg-[#07070c] px-4 text-sm text-white focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-[#07070c] p-4 text-sm text-white focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-xl bg-purple-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-purple-500"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </section>
          ) : (
            <article className="riefx-glass rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-medium text-purple-400">
                Last Updated: {LEGAL_CONTENT[route].updated}
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold text-white">
                {LEGAL_CONTENT[route].title}
              </h1>
              <div className="mt-6 space-y-6">
                {LEGAL_CONTENT[route].sections.map((sec) => (
                  <section key={sec.heading} className="border-t border-zinc-800/70 pt-5 first:border-t-0 first:pt-0">
                    <h2 className="font-display text-lg font-semibold text-white">{sec.heading}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">{sec.body}</p>
                  </section>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
