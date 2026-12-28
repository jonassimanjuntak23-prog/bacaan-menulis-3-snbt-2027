import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Flame, ShieldAlert, X, Zap } from 'lucide-react';
import type { QuestionItem } from '../types/exam';
import type { NarrationStatus } from '../hooks/useSpeechNarrator';
import { NarrationBar } from './NarrationBar';
import { renderFormattedText } from '../utils/richText';

interface ExplanationDrawerProps {
  question: QuestionItem | null;
  userAnswer?: string;
  onClose: () => void;
  narrationStatus: NarrationStatus;
  activeSourceId: string | null;
  detectedLang: 'id-ID' | 'en-US';
  onPlayNarration: (text: string, lang: 'id-ID' | 'en-US', sourceId: string) => void;
  onPauseNarration: () => void;
  onResumeNarration: () => void;
  onStopNarration: () => void;
}

export function ExplanationDrawer({
  question,
  userAnswer,
  onClose,
  narrationStatus,
  activeSourceId,
  detectedLang,
  onPlayNarration,
  onPauseNarration,
  onResumeNarration,
  onStopNarration,
}: ExplanationDrawerProps) {
  const [tab, setTab] = useState<'formal' | 'gacor'>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.id]);

  useEffect(() => {
    if (!question) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, onClose]);

  if (!question) return null;

  const { formal, gacor } = question.explanation;
  const sourceId = `explanation-${question.id}-${tab}`;

  const buildNarrationText = () => {
    if (tab === 'formal') {
      const parts = [
        `Pembahasan formal soal nomor ${question.id}.`,
        `Kunci jawaban adalah ${question.correctAnswer}.`,
        `Analisis stimulus: ${formal.stimulusAnalysis}`,
        `Inti permasalahan: ${formal.coreProblem}`,
        `Langkah penalaran: ${formal.reasoningSteps.join(' ')}`,
        `Alasan jawaban benar: ${formal.correctJustification}`,
      ];
      if (formal.distractorNotes && formal.distractorNotes.length > 0) {
        parts.push(`Catatan opsi lainnya: ${formal.distractorNotes.join(' ')}`);
      }
      return parts.join(' ');
    }

    return [
      `Cara cepat strategi gacor soal nomor ${question.id}.`,
      `Kunci jawaban adalah ${question.correctAnswer}.`,
      `Kata kunci utama: ${gacor.keyCue}`,
      `Trik eliminasi: ${gacor.eliminationTrick}`,
      `Tips membaca cepat: ${gacor.fastReadingTip}`,
      `Peringatan jebakan SNBT: ${gacor.snbtTrapWarning}`,
    ].join(' ');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col bg-[#0A101E] border-l border-slate-700/60 shadow-2xl animate-panel-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-5">
          <div>
            <p className="text-xs text-slate-400">
              Soal {question.id}
              <span aria-hidden="true"> · </span>
              {question.competency}
              <span aria-hidden="true"> · </span>
              Level {question.irt.level}
            </p>
            <h2
              id="explanation-title"
              className="mt-1 font-display text-xl font-bold text-slate-50"
            >
              Pembahasan Soal {question.id}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel pembahasan"
            className="rounded-xl border border-slate-700/70 bg-slate-900 p-2 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Answer summary & narration */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0D1527] px-6 py-3.5">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Kunci: </span>
              <span className="font-mono-nums text-base text-emerald-200">
                {question.type === 'short-number'
                  ? `Kalimat ${question.correctAnswer}`
                  : `Opsi ${question.correctAnswer}`}
              </span>
            </span>
            {userAnswer && (
              <span className="text-xs text-slate-400">
                Jawabanmu:{' '}
                <strong className="font-mono-nums text-slate-200">
                  {question.type === 'short-number' ? `Kalimat ${userAnswer}` : `Opsi ${userAnswer}`}
                </strong>
              </span>
            )}
          </div>

          <NarrationBar
            compact
            sourceId={sourceId}
            label="Narasi Pembahasan"
            status={narrationStatus}
            activeSourceId={activeSourceId}
            detectedLang={detectedLang}
            onPlay={() => onPlayNarration(buildNarrationText(), question.language, sourceId)}
            onPause={onPauseNarration}
            onResume={onResumeNarration}
            onStop={onStopNarration}
          />
        </div>

        {/* Segmented tabs */}
        <div className="px-6 pt-4 pb-2">
          <div
            className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-900/90 p-1 border border-slate-800"
            role="tablist"
            aria-label="Pendekatan Pembahasan"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'formal'}
              onClick={() => {
                onStopNarration();
                setTab('formal');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                tab === 'formal'
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Pembahasan Formal</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'gacor'}
              onClick={() => {
                onStopNarration();
                setTab('gacor');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                tab === 'gacor'
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              <span>Cara Cepat / GACOR</span>
            </button>
          </div>
        </div>

        {/* Tab content */}
        <div className="custom-scroll flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {tab === 'formal' ? (
            <>
              <section className="space-y-1.5">
                <h3 className="font-display text-sm font-bold text-sky-300">
                  Analisis Stimulus
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFormattedText(formal.stimulusAnalysis)}
                </p>
              </section>

              <section className="space-y-1.5 border-t border-slate-800/80 pt-4">
                <h3 className="font-display text-sm font-bold text-sky-300">
                  Inti Permasalahan
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFormattedText(formal.coreProblem)}
                </p>
              </section>

              <section className="space-y-2 border-t border-slate-800/80 pt-4">
                <h3 className="font-display text-sm font-bold text-sky-300">
                  Proses Penalaran
                </h3>
                <ol className="space-y-2 text-sm text-slate-200 leading-relaxed list-decimal pl-5">
                  {formal.reasoningSteps.map((step, idx) => (
                    <li key={idx}>{renderFormattedText(step)}</li>
                  ))}
                </ol>
              </section>

              <section className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-4 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-emerald-300">
                  Mengapa Jawaban Benar
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  {renderFormattedText(formal.correctJustification)}
                </p>
              </section>

              {formal.distractorNotes && formal.distractorNotes.length > 0 && (
                <section className="space-y-2 border-t border-slate-800/80 pt-4 pb-2">
                  <h3 className="font-display text-sm font-bold text-slate-200">
                    Evaluasi Opsi Pengecoh
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                    {formal.distractorNotes.map((note, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg bg-slate-900/60 border border-slate-800 px-3.5 py-2.5"
                      >
                        {renderFormattedText(note)}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          ) : (
            <>
              <section className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 space-y-1.5">
                <h3 className="inline-flex items-center gap-2 font-display text-sm font-bold text-amber-200">
                  <Flame className="h-4 w-4" aria-hidden="true" />
                  <span>Kata Kunci &amp; Radar Cepat</span>
                </h3>
                <p className="text-sm text-amber-50/95 leading-relaxed">
                  {renderFormattedText(gacor.keyCue)}
                </p>
              </section>

              <section className="space-y-1.5 border-t border-slate-800/80 pt-4">
                <h3 className="font-display text-sm font-bold text-sky-300">
                  Trik Eliminasi Pilihan
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFormattedText(gacor.eliminationTrick)}
                </p>
              </section>

              <section className="space-y-1.5 border-t border-slate-800/80 pt-4">
                <h3 className="font-display text-sm font-bold text-emerald-300">
                  Trik Membaca Kritis &amp; Cepat
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFormattedText(gacor.fastReadingTip)}
                </p>
              </section>

              <section className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 space-y-1.5">
                <h3 className="inline-flex items-center gap-2 font-display text-sm font-bold text-rose-200">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Waspada Jebakan SNBT 2027</span>
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  {renderFormattedText(gacor.snbtTrapWarning)}
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800 px-6 py-3.5 flex justify-end bg-[#080D18]">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-semibold text-slate-100 transition-colors hover:bg-slate-800 cursor-pointer"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
