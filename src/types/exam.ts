export type QuestionType = 'multiple-choice' | 'short-number';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  /** Plain or inline-formatted HTML-safe text (uses *italic* and **bold** markers parsed safely by React). */
  text: string;
}

export interface ExplanationContent {
  formal: {
    stimulusAnalysis: string;
    coreProblem: string;
    reasoningSteps: string[];
    correctJustification: string;
    distractorNotes?: string[];
  };
  gacor: {
    keyCue: string;
    eliminationTrick: string;
    fastReadingTip: string;
    snbtTrapWarning: string;
  };
}

export interface IrtParams {
  /** Discrimination parameter (a): typically 0.8 to 2.2 */
  a: number;
  /** Difficulty parameter (b): typically -1.5 (easy) to +2.4 (very hard) */
  b: number;
  /** Pseudo-guessing parameter (c): 0.20 for 5-option MC, 0.02 for short-answer */
  c: number;
  /** Difficulty label for UI display */
  level: 'Menengah' | 'Sulit' | 'HOTS Tinggi';
}

export interface QuestionItem {
  id: number; // 1..20
  groupId: string;
  type: QuestionType;
  competency:
    | 'Keefektifan Kalimat'
    | 'Diksi & Ketepatan Kata'
    | 'PUEBI/EYD V & Tanda Baca'
    | 'Kalimat Inti & Struktur'
    | 'Kohesi & Koherensi'
    | 'Pemahaman & Sintesis Bacaan';
  /** Prompt text supporting *italic* and **bold** markers */
  prompt: string;
  /** Optional extra quoted sentence (e.g., sentence to insert in Soal 9) */
  insertedSentence?: string;
  options?: QuestionOption[];
  /** For MC: 'A'..'E'; For short-number: digit string like '8' */
  correctAnswer: string;
  /** Optional placeholder/hint for short-number input */
  inputHint?: string;
  explanation: ExplanationContent;
  irt: IrtParams;
  language: 'id-ID' | 'en-US';
}

export interface PassageParagraph {
  id: string;
  /** Text with optional superscript sentence numbers like "(1)" rendered cleanly and **bold** / *italic* / [...] markers */
  sentences: Array<{
    number: number;
    text: string;
  }>;
}

export interface QuestionGroup {
  id: string;
  slideIndex: number; // 0..5
  label: string; // e.g., "Teks 1", "Soal 19"
  questionRangeLabel: string; // e.g., "Soal 1–5"
  stimulusType: 'paragraf' | 'paragraf-rumpang' | 'mandiri';
  stimulusTitle?: string;
  instruction: string;
  source?: string;
  paragraphs?: PassageParagraph[];
  motivationQuote: string;
  language: 'id-ID' | 'en-US';
  questions: QuestionItem[];
}

export type AnswerMap = Record<number, string>;

export type ReviewFlagMap = Record<number, boolean>;

export type AppScreen = 'cover' | 'exam' | 'results';

export interface CompetencyBreakdown {
  competency: QuestionItem['competency'];
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracyPercent: number;
  averageDifficulty: number;
}

export interface IrtResultSummary {
  /** Simulated IRT scaled score strictly within [200, 800] */
  scaledScore: number;
  /** Estimated latent ability theta in [-3, +3] */
  theta: number;
  /** Standard error of theta estimate */
  standardError: number;
  /** Percentile-like descriptive band label */
  bandLabel: string;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalQuestions: number;
  weightedAccuracy: number;
  competencies: CompetencyBreakdown[];
  recommendations: string[];
  motivationMessage: string;
}
