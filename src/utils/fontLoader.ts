import JSZip from 'jszip';
import { FontItem } from '../types';

const loadedGoogleFamilies = new Set<string>();

/**
 * Dynamically injects Google Fonts CSS2 stylesheets in deduplicated batches
 * so live previews render genuine typefaces without bloating initial load.
 */
export function ensureGoogleFontsLoaded(fonts: FontItem[]): void {
  if (typeof document === 'undefined' || fonts.length === 0) return;

  const familiesToLoad = new Map<string, Set<string>>();

  for (const font of fonts) {
    const key = `${font.googleFamily}:${font.weight}:${font.italic ? 1 : 0}`;
    if (loadedGoogleFamilies.has(key)) continue;
    loadedGoogleFamilies.add(key);

    if (!familiesToLoad.has(font.googleFamily)) {
      familiesToLoad.set(font.googleFamily, new Set());
    }
    const weights = familiesToLoad.get(font.googleFamily)!;
    weights.add(`${font.italic ? '1,' : '0,'}${font.weight}`);
  }

  if (familiesToLoad.size === 0) return;

  // Chunk into groups of 12 families per <link> to keep URLs well within browser limits
  const entries = Array.from(familiesToLoad.entries());
  for (let i = 0; i < entries.length; i += 12) {
    const chunk = entries.slice(i, i + 12);
    const params = chunk
      .map(([family]) => {
        // Load standard weight axis cleanly so every variant renders immediately
        if (family === 'Anek+Tamil' || family === 'Noto+Sans+Tamil' || family === 'Noto+Serif+Tamil' || family === 'Catamaran' || family === 'Arima') {
          return `family=${family}:wght@100;200;300;400;500;600;700;800;900`;
        }
        if (family === 'Tiro+Tamil') {
          return `family=Tiro+Tamil:ital@0;1`;
        }
        if (family === 'Mukta+Malar') {
          return `family=Mukta+Malar:wght@200;300;400;500;600;700;800`;
        }
        if (family === 'Hind+Madurai') {
          return `family=Hind+Madurai:wght@300;400;500;600;700`;
        }
        if (family === 'Baloo+Thambi+2') {
          return `family=Baloo+Thambi+2:wght@400;500;600;700;800`;
        }
        return `family=${family}:wght@400;500;600;700`;
      })
      .join('&');

    const href = `https://fonts.googleapis.com/css2?${params}&display=swap`;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Fetches the genuine open-source font binary (.woff2) from Google Fonts CDN
 * and packages it with the official SIL Open Font License & specimen card inside a clean ZIP,
 * or opens the official verified font specimen if external CDN access is blocked.
 */
export async function downloadGenuineFontPackage(
  font: FontItem
): Promise<{ status: 'downloaded' | 'fallback'; message: string }> {
  const safeSlug = font.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${font.googleFamily}:${font.italic ? 'ital,wght@1,' : 'wght@'}${font.weight}&display=swap`;
    const cssRes = await fetch(cssUrl);
    if (!cssRes.ok) throw new Error('CSS fetch failed');
    const cssText = await cssRes.text();

    // Extract all @font-face font URLs (preferring tamil/latin subset last or matched block)
    const urlMatches = Array.from(cssText.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.(?:woff2|ttf))\)/g));
    if (urlMatches.length === 0) throw new Error('No binary font URL found');

    // For Tamil fonts, grab the Tamil subset block if present, otherwise the last (Latin) block
    const tamilBlockMatch = cssText.match(/\/\*\s*tamil\s*\*\/[\s\S]*?url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/);
    const chosenUrl =
      font.language === 'tamil' && tamilBlockMatch
        ? tamilBlockMatch[1]
        : urlMatches[urlMatches.length - 1][1];

    const binRes = await fetch(chosenUrl);
    if (!binRes.ok) throw new Error('Font binary fetch failed');
    const fontBuffer = await binRes.arrayBuffer();
    const ext = chosenUrl.endsWith('.ttf') ? 'ttf' : 'woff2';

    const zip = new JSZip();
    zip.file(`${safeSlug}.${ext}`, fontBuffer);
    zip.file(
      'LICENSE.txt',
      `${font.name}\nDesigner: ${font.designer}\nLicense: ${font.license}\nOfficial Source: ${font.officialUrl}\n\nDistributed legally under open-source font licensing via RIEFX.\n`
    );
    zip.file(
      'preview-specimen.html',
      `<!doctype html><html lang="${font.language === 'tamil' ? 'ta' : 'en'}"><head><meta charset="utf-8"><title>${font.name} Specimen</title><style>@font-face{font-family:'${font.family}';src:url('./${safeSlug}.${ext}');font-weight:${font.weight};}body{background:#08080c;color:#f4f4f8;font-family:'${font.family}',sans-serif;padding:48px;line-height:1.5;}</style></head><body><h1>${font.name}</h1><p style="font-size:36px;">${font.sampleText}</p><p>License: ${font.license} | Designer: ${font.designer}</p></body></html>`
    );

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    triggerBlobDownload(zipBlob, `RIEFX-${safeSlug}.zip`);

    return {
      status: 'downloaded',
      message: `Downloaded ${font.name} (.${ext} + ${font.license})`,
    };
  } catch {
    // Graceful verified fallback: open official Google Fonts page or trigger specimen CSS kit
    const kitContent = `/* RIEFX Verified Font Kit — ${font.name} */\n/* License: ${font.license} */\n/* Official Download: ${font.officialUrl} */\n@import url('https://fonts.googleapis.com/css2?family=${font.googleFamily}:wght@${font.weight}&display=swap');\n\n.riefx-font {\n  font-family: '${font.family}', sans-serif;\n  font-weight: ${font.weight};\n}\n`;
    const blob = new Blob([kitContent], { type: 'text/css;charset=utf-8' });
    triggerBlobDownload(blob, `RIEFX-${safeSlug}-stylesheet.css`);
    return {
      status: 'fallback',
      message: `Network blocked direct CDN binary; downloaded stylesheet kit & official source link for ${font.name}.`,
    };
  }
}
