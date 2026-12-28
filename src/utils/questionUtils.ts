import type { AnswerMap, QuestionItem, ReviewFlagMap } from '../types/exam';

/**
 * Normalizes a numeric short-answer string (trims whitespace, removes leading zeros for integer comparison).
 * Returns empty string if input is empty or non-numeric.
 */
export function normalizeNumericAnswer(raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return '';
  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) ? String(parsed) : '';
}

export function isQuestionAnswered(question: QuestionItem, answers: AnswerMap): boolean {
  const value = answers[question.id];
  if (typeof value !== 'string') return false;
  if (question.type === 'short-number') {
    return normalizeNumericAnswer(value).length > 0;
  }
  return value.trim().length > 0;
}

export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  if (!rawAnswer) return false;
  if (question.type === 'short-number') {
    return normalizeNumericAnswer(rawAnswer) === normalizeNumericAnswer(question.correctAnswer);
  }
  return rawAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

export interface ProgressCounts {
  total: number;
  answered: number;
  unanswered: number;
  flagged: number;
  percent: number;
}

export function computeProgressCounts(
  questions: QuestionItem[],
  answers: AnswerMap,
  flags: ReviewFlagMap,
): ProgressCounts {
  const total = questions.length;
  let answered = 0;
  let flagged = 0;

  for (const q of questions) {
    if (isQuestionAnswered(q, answers)) answered += 1;
    if (flags[q.id]) flagged += 1;
  }

  return {
    total,
    answered,
    unanswered: Math.max(0, total - answered),
    flagged,
    percent: total === 0 ? 0 : Math.round((answered / total) * 100),
  };
}

export function formatTimer(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
