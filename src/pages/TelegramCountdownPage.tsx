import { ArrowRight, ExternalLink, Lock, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALL_APPS, RIEFX_TELEGRAM_URL } from '../data/apps';
import { RoutePath } from '../types';

interface TelegramCountdownPageProps {
  step: 1 | 2;
  appId: string;
  step1VerifiedAppId: string | null;
  onCompleteStep1: (appId: string) => void;
  onNavigate: (route: RoutePath) => void;
}

export function TelegramCountdownPage({
  step,
  appId,
  step1VerifiedAppId,
  onCompleteStep1,
  onNavigate,
}: TelegramCountdownPageProps) {
  const app = ALL_APPS.find((a) => a.id === appId) ?? ALL_APPS[0];
  const [secondsLeft, setSecondsLeft] = useState<number>(15);

  // Enforce Step 1 before Step 2 if user manually pastes Step 2 URL
  useEffect(() => {
    if (step === 2 && step1VerifiedAppId !== app.id) {
      onNavigate(`/redirect/step-1/${app.id}`);
      return;
    }
    setSecondsLeft(15);
  }, [step, app.id, step1VerifiedAppId, onNavigate]);

  // Strict 15-second countdown with zero auto-redirect and zero skip
  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const unlocked = secondsLeft === 0;
  const progressPercent = Math.round(((15 - secondsLeft) / 15) * 100);

  const handleStep1Continue = () => {
    if (!unlocked) return;
    onCompleteStep1(app.id);
    onNavigate(`/redirect/step-2/${app.id}`);
  };

  const handleFinalTelegramRedirect = () => {
    if (!unlocked) return;
    window.open(RIEFX_TELEGRAM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-2xl items-center justify-center px-4 py-12 sm:px-6">
      <section className="riefx-glass w-full rounded-3xl p-7 sm:p-10">
        {/* Progress Stage Indicator */}
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span className="font-semibold text-purple-300">
            {step === 1 ? 'Step 1 of 2 · Resource Preparation' : 'Step 2 of 2 · Final Destination Confirmation'}
          </span>
          <span className="font-mono-tabular">15s Mandatory Wait</span>
        </div>

        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {app.name}
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          Developer: {app.developer} · Platforms: {app.platforms.join(', ')}
        </p>

        {/* Clear Disclosure Message */}
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-[#07070c] p-5 text-sm leading-relaxed text-zinc-300">
          {step === 1 ? (
            <>
              <p>
                Resources and community guidance for <strong className="text-white">{app.name}</strong> open exclusively through the official RIEFX Telegram channel (<span className="font-mono-tabular text-purple-300">{RIEFX_TELEGRAM_URL}</span>).
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                RIEFX is an independent resource directory and is not the official developer of {app.name}. Please wait 15 seconds to unlock the Continue button for Step 2.
              </p>
            </>
          ) : (
            <>
              <p>
                You are about to leave RIEFX and open our official Telegram channel at{' '}
                <strong className="text-purple-300">{RIEFX_TELEGRAM_URL}</strong> for <strong className="text-white">{app.name}</strong>.
              </p>
              <p className="mt-2 text-xs text-zinc-400">
                No automatic redirect will occur. Once this final 15-second countdown completes, click the Continue button below to proceed to Telegram.
              </p>
            </>
          )}
        </div>

        {/* Countdown Display */}
        <div className="mt-8 flex flex-col items-center">
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-purple-500/40 bg-[#08080f]">
            <span className="font-mono-tabular text-4xl font-bold text-white">
              {secondsLeft}
            </span>
            <span className="text-[11px] text-zinc-400">seconds</span>
          </div>

          <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-zinc-900">
            <div
              className="h-full bg-purple-600 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Unobstructed Action Button */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => onNavigate(app.type === 'video' ? '/video-apps' : '/photo-apps')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 px-5 py-2.5 text-xs font-medium text-zinc-400 hover:text-white"
          >
            Back to Apps
          </button>

          {step === 1 ? (
            <button
              type="button"
              disabled={!unlocked}
              onClick={handleStep1Continue}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              {unlocked ? (
                <>
                  <span>Continue to Step 2</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Please wait {secondsLeft}s...</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              disabled={!unlocked}
              onClick={handleFinalTelegramRedirect}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              {unlocked ? (
                <>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Continue to RIEFX Telegram</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Please wait {secondsLeft}s...</span>
                </>
              )}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
