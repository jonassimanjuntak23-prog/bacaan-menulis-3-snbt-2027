import { useEffect } from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  details?: Array<{ label: string; value: string; tone?: 'neutral' | 'emerald' | 'amber' | 'rose' }>;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: 'primary' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  details,
  confirmLabel,
  cancelLabel = 'Batal',
  variant = 'primary',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const toneClass = (tone?: 'neutral' | 'emerald' | 'amber' | 'rose') => {
    if (tone === 'emerald') return 'text-emerald-300';
    if (tone === 'amber') return 'text-amber-300';
    if (tone === 'rose') return 'text-rose-300';
    return 'text-slate-100';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={onCancel}
    >
      <div
        className="neon-wave-card w-full max-w-md p-6 shadow-2xl animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {variant === 'danger' ? (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
              )}
              <h2
                id="confirm-modal-title"
                className="font-display text-lg font-bold text-slate-50 leading-tight"
              >
                {title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onCancel}
              aria-label="Tutup dialog"
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-4 text-sm text-slate-300 leading-relaxed">{description}</p>

          {details && details.length > 0 && (
            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-slate-900/70 p-3 border border-slate-800">
              {details.map((item) => (
                <div key={item.label} className="text-center">
                  <dt className="text-[11px] text-slate-400">{item.label}</dt>
                  <dd className={`mt-1 font-mono-nums text-lg font-bold ${toneClass(item.tone)}`}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer whitespace-nowrap"
            >
              {cancelLabel}
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1424] cursor-pointer whitespace-nowrap ${
                variant === 'danger'
                  ? 'bg-rose-500 text-white hover:bg-rose-400 focus-visible:ring-rose-400'
                  : 'bg-gradient-to-r from-sky-500 to-indigo-500 text-slate-950 hover:from-sky-400 hover:to-indigo-400 focus-visible:ring-sky-400'
              }`}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
