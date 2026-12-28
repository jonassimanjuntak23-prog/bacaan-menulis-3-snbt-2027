import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  AnswerMap,
  QuestionGroup,
  QuestionItem,
  ReviewFlagMap,
} from '../types/exam';
import type { NarrationStatus } from '../hooks/useSpeechNarrator';
import {
  computeProgressCounts,
  formatTimer,
  isQuestionAnswered,
} from '../utils/questionUtils';
import { renderFormattedText } from '../utils/richText';
import { NarrationBar } from './NarrationBar';
import { QuestionCard } from './QuestionCard';

interface ExamWorkspaceProps {
  groups: QuestionGroup[];
  allQuestions: QuestionItem[];
  currentSlideIndex: number;
  answers: AnswerMap;
  flags: ReviewFlagMap;
  remainingSeconds: number;
  reviewMode: boolean;
  isFullscreen: boolean;
  narrationStatus: NarrationStatus;
  activeSourceId: string | null;
  detectedLang: 'id-ID' | 'en-US';
  onChangeSlide: (nextIndex: number, focusQuestionId?: number) => void;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onRequestSubmit: () => void;
  onRequestReset: () => void;
  onToggleFullscreen: () => void;
  onBackToCover: () => void;
  onPlayNarration: (text: string, lang: 'id-ID' | 'en-US', sourceId: string) => void;
  onPauseNarration: () => void;
  onResumeNarration: () => void;
  onStopNarration: () => void;
}

export function ExamWorkspace({
  groups,
  allQuestions,
  currentSlideIndex,
  answers,
  flags,
  remainingSeconds,
  reviewMode,
  isFullscreen,
  narrationStatus,
  activeSourceId,
  detectedLang,
  onChangeSlide,
  onSelectAnswer,
  onToggleFlag,
  onOpenExplanation,
  onRequestSubmit,
  onRequestReset,
  onToggleFullscreen,
  onBackToCover,
  onPlayNarration,
  onPauseNarration,
  onResumeNarration,
  onStopNarration,
}: ExamWorkspaceProps) {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const pendingFocusIdRef = useRef<number | null>(null);

  const currentGroup = groups[currentSlideIndex];
  const progress = computeProgressCounts(allQuestions, answers, flags);
  const isFirstSlide = currentSlideIndex === 0;
  const isLastSlide = currentSlideIndex === groups.length - 1;
  const isTimeWarning = remainingSeconds <= 300; // <= 5 minutes

  useEffect(() => {
    const targetId = pendingFocusIdRef.current;
    if (targetId == null) return;
    pendingFocusIdRef.current = null;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(`question-${targetId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [currentSlideIndex]);

  const jumpToQuestion = (q: QuestionItem) => {
    const targetGroup = groups.find((g) => g.id === q.groupId);
    if (!targetGroup) return;
    setNavDrawerOpen(false);

    if (targetGroup.slideIndex === currentSlideIndex) {
      const el = document.getElementById(`question-${q.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      pendingFocusIdRef.current = q.id;
      onChangeSlide(targetGroup.slideIndex, q.id);
    }
  };

  const buildSlideNarrationText = (group: QuestionGroup) => {
    const parts: string[] = [];
    parts.push(`${group.label}. ${group.instruction}`);
    if (group.stimulusTitle) {
      parts.push(`Judul bacaan: ${group.stimulusTitle}.`);
    }
    if (group.paragraphs) {
      for (const p of group.paragraphs) {
        for (const s of p.sentences) {
          parts.push(`Kalimat ${s.number}: ${s.text}`);
        }
      }
    }
    for (const q of group.questions) {
      parts.push(`Soal nomor ${q.id}: ${q.prompt}`);
      if (q.insertedSentence) {
        parts.push(`Kalimat yang ditambahkan: ${q.insertedSentence}`);
      }
      if (q.options) {
        for (const opt of q.options) {
          parts.push(`Pilihan ${opt.key}: ${opt.text}`);
        }
      }
    }
    return parts.join(' ');
  };

  const renderNumberGrid = () => (
    <div className="flex flex-wrap items-center gap-1.5" aria-label="Navigasi Nomor Soal">
      {allQuestions.map((q) => {
        const answered = isQuestionAnswered(q, answers);
        const flagged = Boolean(flags[q.id]);
        const inCurrentSlide = q.groupId === currentGroup.id;

        let cls =
          'border-slate-700/90 bg-slate-900/70 text-slate-300 hover:border-sky-400/50 hover:text-white';
        if (flagged) {
          cls = 'border-amber-400/70 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30';
        } else if (answered) {
          cls = 'border-emerald-400/60 bg-emerald-500/18 text-emerald-200 hover:bg-emerald-500/28';
        }

        const ring = inCurrentSlide ? 'ring-2 ring-sky-400/80 ring-offset-1 ring-offset-[#060913]' : '';

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => jumpToQuestion(q)}
            aria-label={`Soal ${q.id} ${flagged ? 'ditandai' : answered ? 'sudah dijawab' : 'belum dijawab'}`}
            className={`relative flex h-8 w-8 items-center justify-center rounded-lg border font-mono-nums text-xs font-bold transition-all duration-150 cursor-pointer shrink-0 ${cls} ${ring}`}
          >
            {q.id}
            {flagged && (
              <Flag
                className="absolute -top-1 -right-1 h-2.5 w-2.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#060913] flex flex-col">
      {/* Crisp Single-Row Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/85 bg-[#060913]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-3">
          {/* Brand */}
          <button
            type="button"
            onClick={onBackToCover}
            className="font-display text-sm sm:text-base font-extrabold tracking-wide text-sky-300 hover:text-sky-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            GACOR MISTER JONAS 3
          </button>

          {/* Center status: timer + progress (desktop) */}
          <div className="hidden md:flex items-center gap-5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-mono-nums">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>
                {progress.answered}/{progress.total} dijawab ({progress.percent}%)
              </span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 font-mono-nums font-semibold ${
                isTimeWarning ? 'text-rose-300' : 'text-slate-200'
              }`}
              aria-label="Sisa waktu ujian"
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formatTimer(remainingSeconds)}</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setNavDrawerOpen(true)}
              aria-label="Buka daftar nomor soal"
              className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-nums">{progress.answered}/{progress.total}</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk ke mode layar penuh'}
              title={isFullscreen ? 'Keluar Fullscreen' : 'Mode Fullscreen'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/90 bg-slate-900 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-200 cursor-pointer shrink-0"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/20 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>

            <button
              type="button"
              onClick={onRequestSubmit}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-all hover:from-sky-400 hover:to-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{reviewMode ? 'Lihat Hasil IRT' : 'Selesai & Kumpulkan'}</span>
            </button>
          </div>
        </div>

        {/* Subtle progress hairline bar */}
        <div className="h-[2px] w-full bg-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </header>

      {/* Desktop Question Navigator Strip */}
      <div className="hidden lg:block border-b border-slate-800/60 bg-[#090F1E]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-2.5">
          {renderNumberGrid()}
          <div className="flex items-center gap-3 text-[11px] text-slate-400 whitespace-nowrap shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/50 border border-emerald-400" />
              <span>Dijawab ({progress.answered})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500/50 border border-amber-400" />
              <span>Ditandai ({progress.flagged})</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-800 border border-slate-600" />
              <span>Kosong ({progress.unanswered})</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 sm:px-6 py-6 sm:py-8">
        {/* Slide context header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-400">
              Slide {currentSlideIndex + 1} dari {groups.length}
              <span aria-hidden="true"> · </span>
              {currentGroup.questionRangeLabel}
              <span aria-hidden="true"> · </span>
              {currentGroup.stimulusType === 'mandiri'
                ? 'Soal Mandiri'
                : currentGroup.stimulusType === 'paragraf-rumpang'
                  ? 'Stimulus Paragraf Rumpang & Kata Tebal'
                  : 'Stimulus Paragraf'}
            </p>
            <h1 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-slate-50">
              {currentGroup.label}
              {currentGroup.stimulusTitle ? (
                <>
                  {' — '}
                  {renderFormattedText(currentGroup.stimulusTitle)}
                </>
              ) : null}
            </h1>
          </div>

          <NarrationBar
            sourceId={`slide-${currentGroup.id}`}
            label="Putar Narasi"
            status={narrationStatus}
            activeSourceId={activeSourceId}
            detectedLang={detectedLang}
            onPlay={() =>
              onPlayNarration(
                buildSlideNarrationText(currentGroup),
                currentGroup.language,
                `slide-${currentGroup.id}`,
              )
            }
            onPause={onPauseNarration}
            onResume={onResumeNarration}
            onStop={onStopNarration}
          />
        </div>

        {/* Grouped stimulus layout vs Standalone layout */}
        {currentGroup.paragraphs ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Stimulus Panel (Left Sticky on Desktop) */}
            <section
              aria-label={`Stimulus ${currentGroup.label}`}
              className="neon-wave-box lg:col-span-6 lg:sticky lg:top-[84px] p-5 sm:p-7"
            >
              <div className="relative z-10 flex flex-col max-h-none lg:max-h-[calc(100vh-140px)]">
                <div className="border-b border-slate-800 pb-3 mb-4">
                  <p className="text-xs sm:text-[13px] italic text-sky-200/90 leading-relaxed">
                    {currentGroup.instruction}
                  </p>
                </div>

                <div className="custom-scroll space-y-4 overflow-y-auto pr-1 passage-text text-[15.5px] sm:text-base text-slate-200 leading-[1.88]">
                  {currentGroup.paragraphs.map((paragraph) => (
                    <p key={paragraph.id} className="text-pretty indent-6 sm:indent-8">
                      {paragraph.sentences.map((sentence, idx) => (
                        <span key={sentence.number}>
                          <sup className="mr-1 font-mono-nums text-[11px] font-bold text-sky-400 select-none">
                            ({sentence.number})
                          </sup>
                          {renderFormattedText(sentence.text)}
                          {idx < paragraph.sentences.length - 1 ? ' ' : ''}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>

                {currentGroup.source && (
                  <p className="mt-5 pt-3 border-t border-slate-800/80 text-right text-xs italic text-slate-400">
                    {currentGroup.source}
                  </p>
                )}
              </div>
            </section>

            {/* Questions Column (Right) */}
            <div className="lg:col-span-6 space-y-5 animate-panel-in" key={currentGroup.id}>
              {currentGroup.questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  answer={answers[question.id]}
                  isFlagged={Boolean(flags[question.id])}
                  reviewMode={reviewMode}
                  onSelectAnswer={onSelectAnswer}
                  onToggleFlag={onToggleFlag}
                  onOpenExplanation={onOpenExplanation}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-5 animate-panel-in" key={currentGroup.id}>
            <div className="rounded-xl border border-slate-800 bg-[#0D1424]/80 px-5 py-3 text-sm italic text-sky-200/90">
              {currentGroup.instruction}
            </div>
            {currentGroup.questions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                answer={answers[question.id]}
                isFlagged={Boolean(flags[question.id])}
                reviewMode={reviewMode}
                onSelectAnswer={onSelectAnswer}
                onToggleFlag={onToggleFlag}
                onOpenExplanation={onOpenExplanation}
              />
            ))}
          </div>
        )}

        {/* Slide Navigation Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-6">
          <button
            type="button"
            disabled={isFirstSlide}
            onClick={() => onChangeSlide(currentSlideIndex - 1)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Slide Sebelumnya</span>
          </button>

          <div className="text-xs text-slate-400 font-mono-nums sm:hidden">
            {formatTimer(remainingSeconds)} · {progress.answered}/{progress.total}
          </div>

          {!isLastSlide ? (
            <button
              type="button"
              onClick={() => onChangeSlide(currentSlideIndex + 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-500 px-6 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer whitespace-nowrap"
            >
              <span>Slide Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onRequestSubmit}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-sky-400 px-6 py-2.5 text-sm font-bold text-slate-950 transition-opacity hover:opacity-95 cursor-pointer whitespace-nowrap"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{reviewMode ? 'Lihat Hasil IRT' : 'Selesai & Kumpulkan'}</span>
            </button>
          )}
        </div>
      </main>

      {/* Motivational SNBT 2027 Footer (Unique per slide!) */}
      <footer className="mt-auto border-t border-slate-800/80 bg-[#080D1A]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-2.5 px-4 sm:px-6 py-4 text-center">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
            {renderFormattedText(currentGroup.motivationQuote)}
          </p>
        </div>
      </footer>

      {/* Mobile Number Navigator Drawer */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Nomor Soal"
          onClick={() => setNavDrawerOpen(false)}
        >
          <div
            className="neon-wave-card w-full max-w-md p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-50">
                  Navigasi Nomor Soal (1–20)
                </h2>
                <button
                  type="button"
                  onClick={() => setNavDrawerOpen(false)}
                  aria-label="Tutup navigasi soal"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {renderNumberGrid()}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs text-slate-400">
                <span>Dijawab: {progress.answered}</span>
                <span>Ditandai: {progress.flagged}</span>
                <span>Kosong: {progress.unanswered}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNavDrawerOpen(false);
                  onRequestSubmit();
                }}
                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-4 py-2.5 text-sm font-bold text-slate-950 cursor-pointer"
              >
                {reviewMode ? 'Lihat Hasil IRT' : 'Selesai & Kumpulkan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
