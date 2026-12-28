import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarrationStatus } from '../hooks/useSpeechNarrator';

interface NarrationBarProps {
  sourceId: string;
  label?: string;
  status: NarrationStatus;
  activeSourceId: string | null;
  detectedLang: 'id-ID' | 'en-US';
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  compact?: boolean;
}

export function NarrationBar({
  sourceId,
  label = 'Putar Narasi',
  status,
  activeSourceId,
  detectedLang,
  onPlay,
  onPause,
  onResume,
  onStop,
  compact = false,
}: NarrationBarProps) {
  const isThisActive = activeSourceId === sourceId && (status === 'playing' || status === 'paused');
  const isPlaying = isThisActive && status === 'playing';
  const isPaused = isThisActive && status === 'paused';
  const langLabel = detectedLang === 'en-US' ? 'English' : 'Bahasa Indonesia';

  if (status === 'unsupported') {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Narator suara tidak didukung pada peramban ini.</span>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? 'text-xs' : 'text-xs sm:text-[13px]'
      }`}
      role="group"
      aria-label="Kontrol Narator Suara"
    >
      {!isThisActive && (
        <button
          type="button"
          onClick={onPlay}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 font-medium text-sky-200 transition-colors duration-150 hover:bg-sky-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>{label}</span>
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={onPause}
          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 font-medium text-amber-200 transition-colors duration-150 hover:bg-amber-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Jeda</span>
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 font-medium text-emerald-200 transition-colors duration-150 hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <span>Lanjutkan</span>
        </button>
      )}

      {isThisActive && (
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 font-medium text-rose-200 transition-colors duration-150 hover:bg-rose-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
          <span>Hentikan</span>
        </button>
      )}

      {isThisActive && (
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>{isPlaying ? 'Membacakan' : 'Dijeda'}</span>
          <span aria-hidden="true">·</span>
          <span>{langLabel}</span>
        </span>
      )}
    </div>
  );
}
