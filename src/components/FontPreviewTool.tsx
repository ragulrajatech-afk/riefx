import { Check, Copy, Download, ImageDown, Loader2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ENGLISH_FONTS } from '../data/englishFonts';
import { TAMIL_FONTS } from '../data/tamilFonts';
import { FontItem } from '../types';
import { downloadGenuineFontPackage, ensureGoogleFontsLoaded, triggerBlobDownload } from '../utils/fontLoader';

interface FontPreviewToolProps {
  initialFont?: FontItem | null;
}

const TEXT_SWATCHES = ['#F4F4F8', '#D4D4DC', '#C084FC', '#A855F7', '#FBBF24', '#38BDF8', '#09090F'];
const BG_SWATCHES = ['#050508', '#11111B', '#1C1429', '#1F2937', '#F4F4F6', '#00FF00'];

export function FontPreviewTool({ initialFont }: FontPreviewToolProps) {
  const allFonts = useMemo(() => [...TAMIL_FONTS, ...ENGLISH_FONTS], []);
  const [languageFilter, setLanguageFilter] = useState<'all' | 'tamil' | 'english'>(
    initialFont ? initialFont.language : 'all'
  );
  const [selectedId, setSelectedId] = useState<string>(
    initialFont?.id ?? TAMIL_FONTS[3].id
  );
  const [text, setText] = useState<string>(
    initialFont?.sampleText ?? 'தமிழ் மற்றும் English Typography Studio — RIEFX'
  );
  const [fontSize, setFontSize] = useState<number>(44);
  const [textColor, setTextColor] = useState<string>('#F4F4F8');
  const [bgColor, setBgColor] = useState<string>('#050508');
  const [copied, setCopied] = useState<'text' | 'css' | null>(null);
  const [downloading, setDownloading] = useState(false);
  const previewBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialFont) {
      setSelectedId(initialFont.id);
      setLanguageFilter(initialFont.language);
      setText(initialFont.sampleText);
    }
  }, [initialFont]);

  const filteredFonts = useMemo(() => {
    if (languageFilter === 'all') return allFonts;
    return allFonts.filter((f) => f.language === languageFilter);
  }, [allFonts, languageFilter]);

  const activeFont = useMemo(
    () => allFonts.find((f) => f.id === selectedId) ?? filteredFonts[0] ?? TAMIL_FONTS[0],
    [allFonts, filteredFonts, selectedId]
  );

  useEffect(() => {
    ensureGoogleFontsLoaded([activeFont]);
  }, [activeFont]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('text');
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard denied fallback
    }
  };

  const handleCopyCss = async () => {
    const css = `font-family: '${activeFont.family}', sans-serif;\nfont-weight: ${activeFont.weight};\nfont-size: ${fontSize}px;\ncolor: ${textColor};`;
    try {
      await navigator.clipboard.writeText(css);
      setCopied('css');
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard denied fallback
    }
  };

  const handleDownloadFont = async () => {
    setDownloading(true);
    await downloadGenuineFontPackage(activeFont);
    setDownloading(false);
  };

  const handleExportPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = textColor;
    ctx.font = `${activeFont.italic ? 'italic ' : ''}${activeFont.weight} ${Math.round(fontSize * 1.4)}px "${activeFont.family}", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text || activeFont.sampleText, canvas.width / 2, canvas.height / 2, canvas.width - 120);

    canvas.toBlob((blob) => {
      if (blob) {
        triggerBlobDownload(blob, `riefx-preview-${activeFont.family.toLowerCase().replace(/\s+/g, '-')}.png`);
      }
    }, 'image/png');
  };

  return (
    <section aria-labelledby="font-preview-heading" className="riefx-glass rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-purple-400">
            Interactive Typography Workbench
          </p>
          <h2 id="font-preview-heading" className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Font Preview Tool
          </h2>
          <p className="mt-1.5 text-sm text-zinc-400">
            Test any Tamil or English typeface in real time, customize scale and color contrast, copy styles, or download the permitted font archive.
          </p>
        </div>

        {/* Language Segmented Filter */}
        <div className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#07070c] p-1 self-start">
          {(['all', 'tamil', 'english'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => {
                setLanguageFilter(lang);
                if (lang === 'tamil') setText('தமிழ் மொழி அழகு — RIEFX');
                if (lang === 'english') setText('Precision Typography & Motion — RIEFX');
              }}
              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold capitalize whitespace-nowrap shrink-0 transition-colors ${
                languageFilter === lang
                  ? 'bg-purple-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {lang === 'all' ? 'All Fonts' : `${lang} Fonts`}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label htmlFor="preview-text-input" className="block text-xs font-medium text-zinc-300">
            Custom Preview Text
          </label>
          <input
            id="preview-text-input"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type Tamil or English text..."
            className="mt-2 h-11 w-full rounded-xl border border-zinc-800 bg-[#07070c] px-4 text-sm text-white placeholder:text-zinc-500 focus:border-purple-500 focus:outline-none"
          />
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="preview-font-select" className="block text-xs font-medium text-zinc-300">
            Select Font ({filteredFonts.length} available)
          </label>
          <select
            id="preview-font-select"
            value={activeFont.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="mt-2 h-11 w-full rounded-xl border border-zinc-800 bg-[#07070c] px-3 text-sm text-white focus:border-purple-500 focus:outline-none"
          >
            {filteredFonts.map((font) => (
              <option key={font.id} value={font.id}>
                {font.name} ({font.category})
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <div className="flex items-center justify-between">
            <label htmlFor="preview-size-range" className="text-xs font-medium text-zinc-300">
              Font Size
            </label>
            <span className="font-mono-tabular text-xs text-purple-300">{fontSize}px</span>
          </div>
          <input
            id="preview-size-range"
            type="range"
            min={18}
            max={96}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="mt-4 w-full accent-purple-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Color Pickers Row */}
      <div className="mt-5 flex flex-wrap items-center gap-6 border-y border-zinc-800/70 py-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-medium text-zinc-400">Text Color:</span>
          {TEXT_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setTextColor(hex)}
              aria-label={`Set text color ${hex}`}
              className={`h-6 w-6 rounded-md border transition-transform hover:scale-110 ${
                textColor === hex ? 'border-purple-400 ring-2 ring-purple-500/40' : 'border-zinc-700'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            aria-label="Custom text color"
            className="h-7 w-8 cursor-pointer rounded border border-zinc-700 bg-transparent"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-medium text-zinc-400">Background:</span>
          {BG_SWATCHES.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setBgColor(hex)}
              aria-label={`Set background color ${hex}`}
              className={`h-6 w-6 rounded-md border transition-transform hover:scale-110 ${
                bgColor === hex ? 'border-purple-400 ring-2 ring-purple-500/40' : 'border-zinc-700'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            aria-label="Custom background color"
            className="h-7 w-8 cursor-pointer rounded border border-zinc-700 bg-transparent"
          />
        </div>
      </div>

      {/* Live Canvas Output */}
      <div
        ref={previewBoxRef}
        className="mt-6 flex min-h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 px-6 py-10 text-center transition-colors"
        style={{ backgroundColor: bgColor }}
      >
        <p
          className="break-words max-w-full leading-snug"
          style={{
            fontFamily: `'${activeFont.family}', sans-serif`,
            fontWeight: activeFont.weight,
            fontStyle: activeFont.italic ? 'italic' : 'normal',
            fontStretch: activeFont.widthPercent ? `${activeFont.widthPercent}%` : 'normal',
            letterSpacing: activeFont.letterSpacing ?? 'normal',
            fontSize: `${fontSize}px`,
            color: textColor,
          }}
        >
          {text || activeFont.sampleText}
        </p>
      </div>

      {/* Action Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-zinc-400">
          <span className="font-semibold text-zinc-200">{activeFont.name}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>{activeFont.license}</span>
          <span className="mx-2" aria-hidden="true">·</span>
          <span>Designer: {activeFont.designer}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 hover:border-zinc-500"
          >
            {copied === 'text' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied === 'text' ? 'Copied Text' : 'Copy Text'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyCss}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 hover:border-zinc-500"
          >
            {copied === 'css' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied === 'css' ? 'Copied CSS' : 'Copy CSS'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportPng}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 hover:border-zinc-500"
          >
            <ImageDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export PNG</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadFont}
            disabled={downloading}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-purple-500 disabled:opacity-60"
          >
            {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
            <span>{downloading ? 'Packaging...' : 'Download Font'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
