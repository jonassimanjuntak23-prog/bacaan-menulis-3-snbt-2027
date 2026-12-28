import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { AnswerMap, IrtResultSummary, QuestionItem } from '../types/exam';
import { isAnswerCorrect, isQuestionAnswered } from '../utils/questionUtils';

interface ResultScreenProps {
  result: IrtResultSummary;
  questions: QuestionItem[];
  answers: AnswerMap;
  elapsedSeconds: number;
  onReviewQuestion: (question: QuestionItem) => void;
  onBackToExam: () => void;
  onRequestReset: () => void;
  onBackToCover: () => void;
}

export function ResultScreen({
  result,
  questions,
  answers,
  elapsedSeconds,
  onReviewQuestion,
  onBackToExam,
  onRequestReset,
  onBackToCover,
}: ResultScreenProps) {
  const ratio = Math.max(0, Math.min(1, (result.scaledScore - 200) / 600));
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  return (
    <div className="min-h-screen bg-[#060913] cover-grid-bg flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060913]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
          <button
            type="button"
            onClick={onBackToCover}
            className="font-display text-sm sm:text-base font-bold text-sky-300 hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            GACOR MISTER JONAS 3
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToExam}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Soal</span>
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/12 px-3.5 py-2 text-xs sm:text-sm font-semibold text-rose-200 hover:bg-rose-500/22 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
              <span className="sm:hidden">Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 py-8 sm:py-10 space-y-8 animate-panel-in">
        {/* Top Evaluation Banner */}
        <section className="neon-wave-box p-6 sm:p-8">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Circular IRT Gauge */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center">
              <div className="relative h-48 w-48 flex items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180" aria-hidden="true">
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="rgba(148,163,184,0.16)"
                    strokeWidth="12"
                  />
                  <defs>
                    <linearGradient id="irt-score-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="50%" stopColor="#818CF8" />
                      <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="90"
                    cy="90"
                    r={radius}
                    fill="none"
                    stroke="url(#irt-score-gradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[11px] font-medium text-slate-400">Estimasi Skor IRT</span>
                  <span
                    data-testid="irt-score-value"
                    className="font-mono-nums text-5xl font-bold text-slate-50 tracking-tight"
                  >
                    {result.scaledScore}
                  </span>
                  <span className="text-xs text-slate-400 font-mono-nums">Rentang 200–800</span>
                </div>
              </div>
              <p className="mt-2 font-display text-sm font-bold text-sky-300 text-center">
                {result.bandLabel}
              </p>
              <p className="mt-1 text-xs text-slate-400 font-mono-nums">
                Theta (θ): {result.theta > 0 ? `+${result.theta}` : result.theta} · SE ±
                {result.standardError}
              </p>
            </div>

            {/* Summary Metrics & Motivation */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>Hasil Evaluasi Try Out SNBT 2027</span>
                </p>
                <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-50">
                  Laporan Performa Pemahaman Bacaan &amp; Menulis
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {result.motivationMessage}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Benar</span>
                  </div>
                  <p className="mt-1 font-mono-nums text-2xl font-bold text-emerald-100">
                    {result.correctCount}
                  </p>
                </div>

                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-rose-300">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Salah</span>
                  </div>
                  <p className="mt-1 font-mono-nums text-2xl font-bold text-rose-100">
                    {result.incorrectCount}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Kosong</span>
                  </div>
                  <p className="mt-1 font-mono-nums text-2xl font-bold text-slate-100">
                    {result.unansweredCount}
                  </p>
                </div>

                <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-sky-300">
                    <Target className="h-4 w-4" aria-hidden="true" />
                    <span>Bobot Akurasi</span>
                  </div>
                  <p className="mt-1 font-mono-nums text-2xl font-bold text-sky-100">
                    {result.weightedAccuracy}%
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-400 font-mono-nums">
                Waktu pengerjaan tercatat: {minutes} menit {seconds} detik dari alokasi 25 menit.
              </p>
            </div>
          </div>

          {/* Mandatory Simulation Disclaimer */}
          <div className="relative z-10 mt-6 flex items-start gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-xs text-slate-300 leading-relaxed">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
            <p>
              <strong className="text-slate-100">Catatan Simulasi IRT:</strong> Skor 200–800 di
              atas dihitung menggunakan model estimasi kemampuan Bayesian EAP 2PL yang dipadukan
              dengan pembobotan tingkat kesulitan soal (terinspirasi dari Item Response Theory).
              Nilai ini merupakan <strong>estimasi simulasi mandiri</strong>, bukan skor resmi
              SNBT ataupun hasil kalibrasi IRT nasional.
            </p>
          </div>
        </section>

        {/* Diagnostics & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="neon-wave-card lg:col-span-7 p-6">
            <div className="relative z-10 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-50">
                Analisis Performa per Kompetensi
              </h2>
              <div className="space-y-4">
                {result.competencies.map((comp) => {
                  const barColor =
                    comp.accuracyPercent >= 75
                      ? 'bg-emerald-400'
                      : comp.accuracyPercent >= 50
                        ? 'bg-sky-400'
                        : 'bg-amber-400';
                  return (
                    <div key={comp.competency} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-slate-200">{comp.competency}</span>
                        <span className="font-mono-nums text-xs text-slate-300 whitespace-nowrap">
                          {comp.correct}/{comp.total} benar · {comp.accuracyPercent}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${comp.accuracyPercent}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono-nums">
                        Rata-rata tingkat kesulitan (b): {comp.averageDifficulty}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="neon-wave-card lg:col-span-5 p-6">
            <div className="relative z-10 space-y-4">
              <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-50">
                <Compass className="h-5 w-5 text-sky-400" aria-hidden="true" />
                <span>Rekomendasi Prioritas Belajar</span>
              </h2>
              <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
                {result.recommendations.map((rec, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-slate-900/65 p-3.5"
                  >
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Review Matrix */}
        <section className="neon-wave-card p-6">
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-50">
                  Tinjauan Kunci &amp; Pembahasan (Soal 1–20)
                </h2>
                <p className="text-xs text-slate-400">
                  Klik salah satu nomor soal untuk membuka pembahasan formal dan cara cepat GACOR.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> Benar
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <XCircle className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" /> Salah
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" /> Kosong
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2.5">
              {questions.map((q) => {
                const answered = isQuestionAnswered(q, answers);
                const correct = answered && isAnswerCorrect(q, answers[q.id]);
                const stateStyle = !answered
                  ? 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                  : correct
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                    : 'border-rose-400/50 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25';

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onReviewQuestion(q)}
                    className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 transition-colors cursor-pointer ${stateStyle}`}
                  >
                    <span className="font-mono-nums text-sm font-bold">{q.id}</span>
                    <span className="mt-0.5 text-[11px] font-mono-nums opacity-90">
                      {answered ? answers[q.id] : '—'} / {q.correctAnswer}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
