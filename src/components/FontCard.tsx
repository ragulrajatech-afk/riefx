import { Download, Eye, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { FontItem } from '../types';
import { downloadGenuineFontPackage } from '../utils/fontLoader';

interface FontCardProps {
  font: FontItem;
  customPreviewText?: string;
  onSelectForPreview?: (font: FontItem) => void;
}

export function FontCard({ font, customPreviewText, onSelectForPreview }: FontCardProps) {
  const [downloading, setDownloading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const displaySample =
    customPreviewText && customPreviewText.trim().length > 0
      ? customPreviewText
      : font.sampleText;

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    setFeedback(null);
    const res = await downloadGenuineFontPackage(font);
    setDownloading(false);
    setFeedback(res.status === 'downloaded' ? 'ZIP downloaded' : 'Kit downloaded');
    setTimeout(() => setFeedback(null), 3500);
  };

  return (
    <article className="riefx-glass riefx-glass-hover group flex flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div>
        {/* Quiet unboxed metadata header */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
          <span className="text-purple-300 font-medium">{font.category}</span>
          <span aria-hidden="true">·</span>
          <span>{font.format}</span>
          <span aria-hidden="true">·</span>
          <span>{font.license}</span>
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-white tracking-tight">
            {font.name}
          </h3>
          <span className="text-xs text-zinc-500 whitespace-nowrap shrink-0">
            by {font.designer}
          </span>
        </div>

        {/* Live Font Specimen Surface */}
        <div className="mt-4 rounded-xl border border-zinc-800/80 bg-[#07070b] px-4 py-5">
          <p
            className="break-words text-xl sm:text-2xl leading-snug text-zinc-100"
            style={{
              fontFamily: `'${font.family}', sans-serif`,
              fontWeight: font.weight,
              fontStyle: font.italic ? 'italic' : 'normal',
              fontStretch: font.widthPercent ? `${font.widthPercent}%` : 'normal',
              letterSpacing: font.letterSpacing ?? 'normal',
            }}
          >
            {displaySample}
          </p>

          {font.alphabetPreview && (
            <p
              className="mt-3 border-t border-zinc-800/70 pt-3 text-xs leading-relaxed text-zinc-400"
              style={{
                fontFamily: `'${font.family}', sans-serif`,
                fontWeight: font.weight,
              }}
            >
              {font.alphabetPreview}
            </p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-purple-500 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{downloading ? 'Preparing...' : 'Download Font'}</span>
          </button>

          {onSelectForPreview && (
            <button
              type="button"
              onClick={() => onSelectForPreview(font)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-700/80 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-purple-500/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview</span>
            </button>
          )}
        </div>

        <a
          href={font.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-400 underline decoration-zinc-700 underline-offset-4 hover:text-zinc-200 whitespace-nowrap shrink-0"
        >
          {feedback ?? 'Verify License'}
        </a>
      </div>
    </article>
  );
}
