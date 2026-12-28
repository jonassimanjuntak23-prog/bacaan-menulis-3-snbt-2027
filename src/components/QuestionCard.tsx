import { BookOpenText, Check, Flag, Hash, X } from 'lucide-react';
import type { QuestionItem } from '../types/exam';
import { isAnswerCorrect, isQuestionAnswered, normalizeNumericAnswer } from '../utils/questionUtils';
import { renderFormattedText } from '../utils/richText';

interface QuestionCardProps {
  question: QuestionItem;
  answer?: string;
  isFlagged: boolean;
  reviewMode?: boolean;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
}

export function QuestionCard({
  question,
  answer,
  isFlagged,
  reviewMode = false,
  onSelectAnswer,
  onToggleFlag,
  onOpenExplanation,
}: QuestionCardProps) {
  const answered = isQuestionAnswered(question, answer ? { [question.id]: answer } : {});
  const correct = reviewMode && answered && isAnswerCorrect(question, answer);

  const cardVariantClass = isFlagged
    ? 'neon-wave-card neon-wave-card-gold'
    : answered
      ? 'neon-wave-card neon-wave-card-emerald'
      : 'neon-wave-card';

  return (
    <article
      id={`question-${question.id}`}
      data-testid={`question-card-${question.id}`}
      className={`${cardVariantClass} scroll-mt-28 p-5 sm:p-6 transition-transform duration-200`}
    >
      <div className="relative z-10 space-y-4">
        {/* Card top row: question index + competency + review flag button */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-400">
              <span className="font-mono-nums font-bold text-sm text-sky-300">
                Soal {question.id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{question.competency}</span>
              <span aria-hidden="true">·</span>
              <span>
                {question.type === 'short-number' ? 'Isian Angka' : 'Pilihan Ganda'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFlag(question.id)}
            aria-pressed={isFlagged}
            aria-label={
              isFlagged
                ? `Hapus tanda tinjau pada Soal ${question.id}`
                : `Tandai Soal ${question.id} untuk ditinjau kembali`
            }
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              isFlagged
                ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-current' : ''}`} aria-hidden="true" />
            <span className="hidden sm:inline">{isFlagged ? 'Ditandai' : 'Tandai'}</span>
          </button>
        </div>

        {/* Prompt */}
        <p className="text-[15px] sm:text-base font-medium text-slate-100 leading-relaxed">
          {renderFormattedText(question.prompt)}
        </p>

        {/* Optional inserted sentence box (Soal 9) */}
        {question.insertedSentence && (
          <blockquote className="rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-4 py-3 text-sm sm:text-[15px] italic text-indigo-100 leading-relaxed">
            {renderFormattedText(question.insertedSentence)}
          </blockquote>
        )}

        {/* Answer Area */}
        {question.type === 'multiple-choice' && question.options ? (
          <div className="space-y-2.5 pt-1" role="radiogroup" aria-label={`Pilihan jawaban Soal ${question.id}`}>
            {question.options.map((opt) => {
              const isSelected = (answer ?? '').toUpperCase() === opt.key;
              const isKey = opt.key === question.correctAnswer;

              let buttonStyle =
                'border-slate-700/80 bg-slate-900/55 text-slate-200 hover:border-sky-400/50 hover:bg-slate-800/80';
              let badgeStyle = 'border-slate-600 text-slate-300 bg-slate-800/80';

              if (reviewMode) {
                if (isKey) {
                  buttonStyle = 'border-emerald-400/70 bg-emerald-500/15 text-emerald-50';
                  badgeStyle = 'border-emerald-400 bg-emerald-400 text-slate-950';
                } else if (isSelected && !isKey) {
                  buttonStyle = 'border-rose-400/70 bg-rose-500/15 text-rose-50';
                  badgeStyle = 'border-rose-400 bg-rose-400 text-slate-950';
                }
              } else if (isSelected) {
                buttonStyle =
                  'border-sky-400 bg-sky-500/18 text-white shadow-[0_0_20px_-6px_rgba(56,189,248,0.55)]';
                badgeStyle = 'border-sky-300 bg-sky-400 text-slate-950';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectAnswer(question.id, opt.key)}
                  className={`flex w-full min-h-[48px] items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer ${buttonStyle}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono-nums text-xs font-bold transition-colors ${badgeStyle}`}
                  >
                    {opt.key}
                  </span>
                  <span className="flex-1 text-sm sm:text-[15px] leading-relaxed">
                    {renderFormattedText(opt.text)}
                  </span>
                  {reviewMode && isKey && (
                    <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-300" aria-label="Kunci benar" />
                  )}
                  {reviewMode && isSelected && !isKey && (
                    <X className="mt-1 h-4 w-4 shrink-0 text-rose-300" aria-label="Jawaban salah" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-4 space-y-2.5">
            <label
              htmlFor={`numeric-input-${question.id}`}
              className="flex items-center gap-2 text-xs font-semibold text-sky-300"
            >
              <Hash className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Masukkan nomor kalimat dalam bentuk angka</span>
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`numeric-input-${question.id}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={2}
                value={answer ?? ''}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 2);
                  onSelectAnswer(question.id, digitsOnly);
                }}
                placeholder={question.inputHint ?? 'Ketik angka...'}
                className="w-40 rounded-xl border border-sky-400/45 bg-[#080E1C] px-4 py-2.5 font-mono-nums text-lg font-bold text-slate-50 placeholder:text-sm placeholder:font-normal placeholder:text-slate-500 focus:border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
              />
              {answered && (
                <span
                  className={`text-xs font-medium ${
                    reviewMode
                      ? correct
                        ? 'text-emerald-300'
                        : 'text-rose-300'
                      : 'text-emerald-300'
                  }`}
                >
                  {reviewMode
                    ? correct
                      ? `Benar (Kalimat ${normalizeNumericAnswer(answer)})`
                      : `Kurang tepat · Kunci: Kalimat ${question.correctAnswer}`
                    : `Tersimpan: Kalimat ${normalizeNumericAnswer(answer)}`}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Explanation action */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-800/80 pt-3.5">
          <span className="text-xs text-slate-400">
            {answered ? 'Status: Sudah dijawab' : 'Status: Belum dijawab'}
            {isFlagged ? ' · Ditandai ditinjau' : ''}
          </span>

          <button
            type="button"
            onClick={() => onOpenExplanation(question)}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/40 bg-indigo-500/12 px-4 py-2 text-xs sm:text-sm font-semibold text-indigo-200 transition-colors duration-150 hover:bg-indigo-500/22 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </article>
  );
}
