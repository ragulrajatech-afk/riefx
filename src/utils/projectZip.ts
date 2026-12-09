import JSZip from 'jszip';
import { ENGLISH_FONTS } from '../data/englishFonts';
import { PHOTO_APPS, RIEFX_INSTAGRAM_URL, RIEFX_TELEGRAM_URL, VIDEO_APPS } from '../data/apps';
import { DRIVE_LINKS, RESOURCE_MATERIALS, WALLPAPERS } from '../data/resources';
import { TAMIL_FONTS } from '../data/tamilFonts';
import { triggerBlobDownload } from './fontLoader';

function buildStaticPageShell(title: string, description: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | RIEFX</title>
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${title} | RIEFX" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta name="google-adsense-account" content="ca-pub-1582207944576624" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1582207944576624" crossorigin="anonymous"></script>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-row">
      <a href="index.html" class="brand">RIEFX</a>
      <nav class="nav-links">
        <a href="tamil-fonts.html">Tamil Fonts</a>
        <a href="english-fonts.html">English Fonts</a>
        <a href="video-apps.html">Video Apps</a>
        <a href="photo-apps.html">Photo Apps</a>
        <a href="resources.html">Resources</a>
      </nav>
      <a href="${RIEFX_TELEGRAM_URL}" target="_blank" rel="noopener noreferrer" class="btn-primary">Telegram</a>
    </div>
  </header>
  <div class="ad-slot" aria-label="Advertisement">Advertisement — Below Header Responsive Slot</div>
  <main class="container">${bodyHtml}</main>
  <div class="ad-slot" aria-label="Advertisement">Advertisement — Before Footer Responsive Slot</div>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <strong>RIEFX</strong>
        <p>Independent creative editing resources, open-source fonts, and verified app guides.</p>
      </div>
      <div class="footer-links">
        <a href="about.html">About Us</a>
        <a href="contact.html">Contact Us</a>
        <a href="privacy-policy.html">Privacy Policy</a>
        <a href="disclaimer.html">Disclaimer</a>
        <a href="terms.html">Terms &amp; Conditions</a>
        <a href="copyright-policy.html">Copyright Policy</a>
        <a href="cookie-policy.html">Cookie Policy</a>
        <a href="advertisement-disclosure.html">Ad Disclosure</a>
      </div>
      <div class="footer-social">
        <a href="${RIEFX_TELEGRAM_URL}" target="_blank" rel="noopener noreferrer">Telegram</a>
        <a href="${RIEFX_INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </div>
  </footer>
  <script src="script.js"></script>
</body>
</html>`;
}

export async function exportFullRiefxProjectZip(): Promise<void> {
  const zip = new JSZip();
  const root = zip.folder('RIEFX')!;

  const styleCss = `/* RIEFX Static Bundle Stylesheet — Black, Silver & Neon Purple */
:root {
  --bg: #050508;
  --surface: rgba(22, 22, 32, 0.78);
  --border: rgba(212, 212, 226, 0.14);
  --text: #e4e4ec;
  --muted: #9ca3af;
  --accent: #9333ea;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.site-header { border-bottom: 1px solid var(--border); background: rgba(5, 5, 8, 0.9); position: sticky; top: 0; backdrop-filter: blur(16px); z-index: 20; }
.header-row { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 68px; }
.brand { font-weight: 800; letter-spacing: 0.08em; font-size: 1.25rem; color: #fff; text-decoration: none; }
.nav-links { display: flex; gap: 20px; flex-wrap: wrap; }
.nav-links a { color: var(--muted); text-decoration: none; font-size: 0.92rem; }
.nav-links a:hover { color: #fff; }
.btn-primary { background: var(--accent); color: #fff; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 0.9rem; border: none; cursor: pointer; display: inline-block; }
.btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }
.hero { padding: 64px 0 40px; }
.hero h1 { font-size: clamp(2rem, 4vw, 3.25rem); margin-bottom: 14px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin: 28px 0; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
.ad-slot { max-width: 1200px; margin: 20px auto; padding: 18px; border: 1px dashed var(--border); border-radius: 10px; text-align: center; color: var(--muted); font-size: 0.8rem; }
.site-footer { border-top: 1px solid var(--border); padding: 40px 0; margin-top: 60px; color: var(--muted); font-size: 0.9rem; }
.footer-grid { display: flex; flex-wrap: wrap; gap: 24px; justify-content: space-between; }
.footer-links, .footer-social { display: flex; gap: 14px; flex-wrap: wrap; }
.footer-links a, .footer-social a { color: var(--muted); text-decoration: none; }
`;

  const scriptJs = `// RIEFX Dual 15s + 15s Countdown & Search Helper
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-riefx-app]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const appName = btn.getAttribute('data-riefx-app') || 'Editing App';
      startCountdownFlow(appName);
    });
  });
});

function startCountdownFlow(appName) {
  const modal = document.getElementById('riefx-countdown-stage');
  if (!modal) return;
  let stage = 1;
  let seconds = 15;
  modal.hidden = false;
  const titleEl = modal.querySelector('[data-stage-title]');
  const timerEl = modal.querySelector('[data-stage-timer]');
  const descEl = modal.querySelector('[data-stage-desc]');
  const nextBtn = modal.querySelector('[data-stage-next]');

  function runTimer() {
    nextBtn.disabled = true;
    titleEl.textContent = stage === 1 ? appName + ' — Verification Step 1' : appName + ' — Final Confirmation Step 2';
    descEl.textContent = stage === 1
      ? 'This resource opens through the official RIEFX Telegram channel (https://t.me/riefxxz). Please wait 15 seconds.'
      : 'Final 15-second security wait before opening https://t.me/riefxxz.';
    timerEl.textContent = seconds + 's';
    const interval = setInterval(() => {
      seconds -= 1;
      timerEl.textContent = seconds + 's';
      if (seconds <= 0) {
        clearInterval(interval);
        nextBtn.disabled = false;
      }
    }, 1000);
  }

  nextBtn.onclick = () => {
    if (stage === 1) {
      stage = 2;
      seconds = 15;
      runTimer();
    } else {
      window.open('${RIEFX_TELEGRAM_URL}', '_blank', 'noopener,noreferrer');
    }
  };
  runTimer();
}
`;

  root.file('style.css', styleCss);
  root.file('script.js', scriptJs);

  const countdownMarkup = `
  <section id="riefx-countdown-stage" hidden class="card" style="margin:24px 0;">
    <h2 data-stage-title>Preparing Resource</h2>
    <p data-stage-desc></p>
    <p style="font-size:2rem;font-weight:700;margin:12px 0;" data-stage-timer>15s</p>
    <button class="btn-primary" data-stage-next disabled>Continue</button>
  </section>`;

  root.file(
    'index.html',
    buildStaticPageShell(
      'RIEFX – Premium Editing Resources',
      '100+ Tamil and English fonts, video & photo editing apps, wallpapers, and creative assets.',
      `<section class="hero">
        <h1>RIEFX Editing Resources</h1>
        <p>100+ genuine Tamil fonts, 100+ English fonts, verified video and photo editing apps, 4K wallpapers, and Google Drive asset vaults.</p>
      </section>
      <div class="grid">
        <a class="card" href="tamil-fonts.html"><h2>${TAMIL_FONTS.length} Tamil Fonts</h2><p>Unicode open-source Tamil fonts across 10 categories.</p></a>
        <a class="card" href="english-fonts.html"><h2>${ENGLISH_FONTS.length} English Fonts</h2><p>Genuine SIL OFL English typefaces across 12 categories.</p></a>
        <a class="card" href="video-apps.html"><h2>${VIDEO_APPS.length} Video Apps</h2><p>Verified specs and RIEFX Telegram resource flow.</p></a>
        <a class="card" href="photo-apps.html"><h2>${PHOTO_APPS.length} Photo Apps</h2><p>Verified desktop and mobile retouching tools.</p></a>
      </div>
      <div class="grid">
        ${DRIVE_LINKS.map((d) => `<div class="card"><h3>${d.code}: ${d.title}</h3><p>${d.description}</p><br/><a class="btn-primary" href="${d.url}" target="_blank" rel="noopener noreferrer">Open Google Drive</a></div>`).join('')}
      </div>`
    )
  );

  root.file(
    'tamil-fonts.html',
    buildStaticPageShell(
      '100+ Tamil Fonts',
      'Browse and download over 100 genuine open-source Tamil fonts.',
      `<h1>100+ Tamil Fonts (${TAMIL_FONTS.length} Editions)</h1>
      <div class="grid">${TAMIL_FONTS.map(
        (f) => `<div class="card"><h3>${f.name}</h3><p>${f.category} · ${f.format}</p><p style="margin:10px 0;">${f.sampleText}</p><small>${f.license}</small><br/><a class="btn-primary" style="margin-top:10px;" href="${f.officialUrl}" target="_blank" rel="noopener noreferrer">Official Font File</a></div>`
      ).join('')}</div>`
    )
  );

  root.file(
    'english-fonts.html',
    buildStaticPageShell(
      '100+ English Fonts',
      'Browse and download over 100 genuine open-source English fonts.',
      `<h1>100+ English Fonts (${ENGLISH_FONTS.length} Families)</h1>
      <div class="grid">${ENGLISH_FONTS.map(
        (f) => `<div class="card"><h3>${f.name}</h3><p>${f.category} · ${f.format}</p><p style="margin:10px 0;">${f.sampleText}</p><small>${f.license}</small><br/><a class="btn-primary" style="margin-top:10px;" href="${f.officialUrl}" target="_blank" rel="noopener noreferrer">Official Font File</a></div>`
      ).join('')}</div>`
    )
  );

  root.file(
    'video-apps.html',
    buildStaticPageShell(
      'Video Editing Apps',
      '15 verified video editing applications with RIEFX Telegram resource links.',
      `<h1>Video Editing Apps</h1>${countdownMarkup}<div class="grid">${VIDEO_APPS.map(
        (a) => `<div class="card"><h3>${a.name}</h3><p>${a.developer} · ${a.platforms.join(', ')}</p><p style="margin:10px 0;">${a.description}</p><button class="btn-primary" data-riefx-app="${a.name}">RIEFX Telegram Resource</button></div>`
      ).join('')}</div>`
    )
  );

  root.file(
    'photo-apps.html',
    buildStaticPageShell(
      'Photo Editing Apps',
      '15 verified photo editing applications with RIEFX Telegram resource links.',
      `<h1>Photo Editing Apps</h1>${countdownMarkup}<div class="grid">${PHOTO_APPS.map(
        (a) => `<div class="card"><h3>${a.name}</h3><p>${a.developer} · ${a.platforms.join(', ')}</p><p style="margin:10px 0;">${a.description}</p><button class="btn-primary" data-riefx-app="${a.name}">RIEFX Telegram Resource</button></div>`
      ).join('')}</div>`
    )
  );

  root.file(
    'wallpapers.html',
    buildStaticPageShell(
      'Wallpapers & Backgrounds',
      '4K desktop and mobile wallpapers for creators.',
      `<h1>Wallpapers &amp; Cinematic Backgrounds</h1><div class="grid">${WALLPAPERS.map(
        (w) => `<div class="card"><h3>${w.title}</h3><p>${w.kind} · ${w.resolution}</p></div>`
      ).join('')}</div>`
    )
  );

  root.file(
    'resources.html',
    buildStaticPageShell(
      'Editing Resources & Google Drive Vaults',
      'Editing materials, presets, overlays, and Google Drive folders.',
      `<h1>Editing Resources</h1><div class="grid">${DRIVE_LINKS.map(
        (d) => `<div class="card"><h3>${d.code} — ${d.title}</h3><p>${d.description}</p><br/><a class="btn-primary" href="${d.url}" target="_blank" rel="noopener noreferrer">Open Drive Folder</a></div>`
      ).join('')}${RESOURCE_MATERIALS.map(
        (m) => `<div class="card"><h3>${m.title}</h3><p>${m.category} · ${m.format}</p><p>${m.description}</p></div>`
      ).join('')}</div>`
    )
  );

  const legalPages: Array<[string, string, string]> = [
    ['privacy-policy.html', 'Privacy Policy', '<p>RIEFX respects visitor privacy. We do not sell personal information. Essential local preferences and future AdSense cookie disclosures are transparently documented here.</p>'],
    ['disclaimer.html', 'Disclaimer', '<p>RIEFX is an independent creative resource directory. Third-party trademarks, app icons, and names belong to their respective developers. RIEFX does not host or distribute cracked, modified, or pirated software.</p>'],
    ['terms.html', 'Terms & Conditions', '<p>All fonts and creative materials provided on RIEFX must be used in accordance with their individual open-source or creator licenses (such as SIL OFL 1.1).</p>'],
    ['about.html', 'About Us', '<p>RIEFX curates legally distributable Tamil &amp; English fonts, verified editing app information, 4K wallpapers, and visual overlays for editors worldwide.</p>'],
    ['contact.html', 'Contact Us', `<p>Reach the RIEFX team via Telegram (<a href="${RIEFX_TELEGRAM_URL}">${RIEFX_TELEGRAM_URL}</a>) or Instagram (<a href="${RIEFX_INSTAGRAM_URL}">@ri_efx_____</a>).</p>`],
    ['copyright-policy.html', 'Copyright Policy', '<p>All fonts listed in our Tamil and English catalogs are distributed under verified open-source licenses (SIL OFL 1.1 / Apache 2.0). Copyright holders may contact us for immediate attribution updates or removal.</p>'],
    ['cookie-policy.html', 'Cookie Policy', '<p>RIEFX uses minimal functional browser storage alongside Google AdSense (ca-pub-1582207944576624) advertising cookies where permitted by visitor settings.</p>'],
    ['advertisement-disclosure.html', 'Advertisement Disclosure', '<p>Advertisement slots on RIEFX use Google AdSense (ca-pub-1582207944576624), are clearly labeled, and remain strictly separated from download and countdown buttons.</p>'],
  ];

  for (const [file, pageTitle, content] of legalPages) {
    root.file(file, buildStaticPageShell(pageTitle, `${pageTitle} for RIEFX editing resources platform.`, `<h1>${pageTitle}</h1><div class="card" style="margin-top:20px;">${content}</div>`));
  }

  root.file('ads.txt', `google.com, pub-1582207944576624, DIRECT, f08c47fec0942fa0\n`);
  root.file(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://riefx.example/index.html</loc></url>\n  <url><loc>https://riefx.example/tamil-fonts.html</loc></url>\n  <url><loc>https://riefx.example/english-fonts.html</loc></url>\n  <url><loc>https://riefx.example/video-apps.html</loc></url>\n  <url><loc>https://riefx.example/photo-apps.html</loc></url>\n  <url><loc>https://riefx.example/wallpapers.html</loc></url>\n  <url><loc>https://riefx.example/resources.html</loc></url>\n</urlset>`
  );
  root.file('robots.txt', `User-agent: *\nAllow: /\nSitemap: https://riefx.example/sitemap.xml\n`);

  // Asset folders & JSON manifests
  root.folder('assets')?.folder('logo')?.file('README.txt', 'RIEFX original geometric monogram logo directory.');
  root.folder('assets')?.folder('icons')?.file('README.txt', 'RIEFX UI and verified app vector insignia directory.');
  root.folder('assets')?.folder('tamil-fonts')?.file('tamil-fonts-manifest.json', JSON.stringify(TAMIL_FONTS, null, 2));
  root.folder('assets')?.folder('english-fonts')?.file('english-fonts-manifest.json', JSON.stringify(ENGLISH_FONTS, null, 2));
  root.folder('assets')?.folder('apps')?.file('apps-manifest.json', JSON.stringify({ videoApps: VIDEO_APPS, photoApps: PHOTO_APPS }, null, 2));
  root.folder('assets')?.folder('wallpapers')?.file('wallpapers-manifest.json', JSON.stringify(WALLPAPERS, null, 2));
  root.folder('assets')?.folder('backgrounds')?.file('materials-manifest.json', JSON.stringify(RESOURCE_MATERIALS, null, 2));

  // Also include our generated studio images in the ZIP if reachable
  const imageAssets: Array<[string, string]> = [
    ['assets/logo/riefx-logo.jpg', '/src/assets/images/riefx_logo_mark_1796797495169.jpg'],
    ['assets/wallpapers/obsidian-prism-4k.jpg', '/src/assets/images/wallpaper_obsidian_prism_1796797495515.jpg'],
    ['assets/wallpapers/liquid-chrome-mobile.jpg', '/src/assets/images/wallpaper_chrome_waves_1796797497432.jpg'],
    ['assets/backgrounds/cinematic-smoke.jpg', '/src/assets/images/bg_cinematic_smoke_1796797495481.jpg'],
    ['assets/backgrounds/light-refraction.jpg', '/src/assets/images/material_light_leaks_1796797497893.jpg'],
  ];

  await Promise.all(
    imageAssets.map(async ([zipPath, srcUrl]) => {
      try {
        const res = await fetch(srcUrl);
        if (res.ok) {
          const buf = await res.arrayBuffer();
          root.file(zipPath, buf);
        }
      } catch {
        // Ignore if asset unavailable
      }
    })
  );

  const blob = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(blob, 'RIEFX-Complete-Website-Project.zip');
}
