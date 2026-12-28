import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_QUESTIONS,
  QUESTION_GROUPS,
  TOTAL_EXAM_DURATION_SECONDS,
} from './data/questions';
import type {
  AnswerMap,
  AppScreen,
  QuestionItem,
  ReviewFlagMap,
} from './types/exam';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { computeProgressCounts } from './utils/questionUtils';
import { evaluateExamIRT } from './utils/irtScoring';
import { CoverScreen } from './components/CoverScreen';
import { ExamWorkspace } from './components/ExamWorkspace';
import { ExplanationDrawer } from './components/ExplanationDrawer';
import { ResultScreen } from './components/ResultScreen';
import { ConfirmModal } from './components/ConfirmModal';

const STORAGE_KEY = 'gmj3_pbm_snbt2027_session_v1';

interface SavedSession {
  answers: AnswerMap;
  flags: ReviewFlagMap;
  currentSlideIndex: number;
  remainingSeconds: number;
  hasSubmitted: boolean;
}

function loadSession(): SavedSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedSession>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flags: parsed.flags && typeof parsed.flags === 'object' ? parsed.flags : {},
      currentSlideIndex:
        typeof parsed.currentSlideIndex === 'number' &&
        parsed.currentSlideIndex >= 0 &&
        parsed.currentSlideIndex < QUESTION_GROUPS.length
          ? parsed.currentSlideIndex
          : 0,
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' && parsed.remainingSeconds >= 0
          ? parsed.remainingSeconds
          : TOTAL_EXAM_DURATION_SECONDS,
      hasSubmitted: Boolean(parsed.hasSubmitted),
    };
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadSession(), []);
  const shouldAutostart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [screen, setScreen] = useState<AppScreen>(shouldAutostart ? 'exam' : 'cover');
  const [answers, setAnswers] = useState<AnswerMap>(saved?.answers ?? {});
  const [flags, setFlags] = useState<ReviewFlagMap>(saved?.flags ?? {});
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(
    saved?.currentSlideIndex ?? 0,
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    saved?.remainingSeconds ?? TOTAL_EXAM_DURATION_SECONDS,
  );
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(saved?.hasSubmitted ?? false);

  const [activeExplanation, setActiveExplanation] = useState<QuestionItem | null>(null);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const narrator = useSpeechNarrator();

  // Persist session state locally (question bank, keys, and explanations remain untouched)
  useEffect(() => {
    try {
      const payload: SavedSession = {
        answers,
        flags,
        currentSlideIndex,
        remainingSeconds,
        hasSubmitted,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [answers, flags, currentSlideIndex, remainingSeconds, hasSubmitted]);

  // Countdown timer active only while student is in exam mode before submission
  useEffect(() => {
    if (screen !== 'exam' || hasSubmitted) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [screen, hasSubmitted]);

  // Keep fullscreen state synced with browser API
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const progress = useMemo(
    () => computeProgressCounts(ALL_QUESTIONS, answers, flags),
    [answers, flags],
  );

  const irtResult = useMemo(
    () => evaluateExamIRT(ALL_QUESTIONS, answers),
    [answers],
  );

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore gracefully in restricted iframe environments
    }
  }, []);

  const handleStart = useCallback(() => {
    narrator.stop();
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleChangeSlide = useCallback(
    (nextIndex: number) => {
      const bounded = Math.max(0, Math.min(QUESTION_GROUPS.length - 1, nextIndex));
      // Stop speech when switching slides (never auto-play on navigation)
      narrator.stop();
      setActiveExplanation(null);
      setCurrentSlideIndex(bounded);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [narrator],
  );

  const handleSelectAnswer = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[questionId];
        return next;
      }
      return { ...prev, [questionId]: value };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setFlags((prev) => {
      const next = { ...prev };
      if (next[questionId]) {
        delete next[questionId];
      } else {
        next[questionId] = true;
      }
      return next;
    });
  }, []);

  const handleOpenExplanation = useCallback(
    (question: QuestionItem) => {
      narrator.stop();
      setActiveExplanation(question);
    },
    [narrator],
  );

  const handleCloseExplanation = useCallback(() => {
    narrator.stop();
    setActiveExplanation(null);
  }, [narrator]);

  const handleConfirmSubmit = useCallback(() => {
    narrator.stop();
    setActiveExplanation(null);
    setConfirmSubmitOpen(false);
    setHasSubmitted(true);
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleRequestSubmit = useCallback(() => {
    if (hasSubmitted) {
      narrator.stop();
      setActiveExplanation(null);
      setScreen('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setConfirmSubmitOpen(true);
  }, [hasSubmitted, narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    setActiveExplanation(null);
    setConfirmResetOpen(false);
    setAnswers({});
    setFlags({});
    setCurrentSlideIndex(0);
    setRemainingSeconds(TOTAL_EXAM_DURATION_SECONDS);
    setHasSubmitted(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setScreen('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleBackToCover = useCallback(() => {
    narrator.stop();
    setActiveExplanation(null);
    setScreen('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const elapsedSeconds = Math.max(0, TOTAL_EXAM_DURATION_SECONDS - remainingSeconds);
  const hasSavedProgress = progress.answered > 0 || progress.flagged > 0;

  return (
    <>
      {screen === 'cover' && (
        <CoverScreen
          onStart={handleStart}
          hasSavedProgress={hasSavedProgress}
          answeredCount={progress.answered}
          totalQuestions={progress.total}
        />
      )}

      {screen === 'exam' && (
        <ExamWorkspace
          groups={QUESTION_GROUPS}
          allQuestions={ALL_QUESTIONS}
          currentSlideIndex={currentSlideIndex}
          answers={answers}
          flags={flags}
          remainingSeconds={remainingSeconds}
          reviewMode={hasSubmitted}
          isFullscreen={isFullscreen}
          narrationStatus={narrator.status}
          activeSourceId={narrator.activeSourceId}
          detectedLang={narrator.detectedLang}
          onChangeSlide={handleChangeSlide}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onOpenExplanation={handleOpenExplanation}
          onRequestSubmit={handleRequestSubmit}
          onRequestReset={() => setConfirmResetOpen(true)}
          onToggleFullscreen={handleToggleFullscreen}
          onBackToCover={handleBackToCover}
          onPlayNarration={narrator.play}
          onPauseNarration={narrator.pause}
          onResumeNarration={narrator.resume}
          onStopNarration={narrator.stop}
        />
      )}

      {screen === 'results' && (
        <ResultScreen
          result={irtResult}
          questions={ALL_QUESTIONS}
          answers={answers}
          elapsedSeconds={elapsedSeconds}
          onReviewQuestion={handleOpenExplanation}
          onBackToExam={() => {
            narrator.stop();
            setScreen('exam');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setConfirmResetOpen(true)}
          onBackToCover={handleBackToCover}
        />
      )}

      {/* Explanation Panel Drawer (shared by Exam & Result Review) */}
      <ExplanationDrawer
        question={activeExplanation}
        userAnswer={activeExplanation ? answers[activeExplanation.id] : undefined}
        onClose={handleCloseExplanation}
        narrationStatus={narrator.status}
        activeSourceId={narrator.activeSourceId}
        detectedLang={narrator.detectedLang}
        onPlayNarration={narrator.play}
        onPauseNarration={narrator.pause}
        onResumeNarration={narrator.resume}
        onStopNarration={narrator.stop}
      />

      {/* Submit Confirmation Dialog */}
      <ConfirmModal
        open={confirmSubmitOpen}
        title="Akhiri & Kumpulkan Jawaban?"
        description="Pastikan kamu sudah meninjau soal yang masih ditandai atau belum terjawab. Setelah dikumpulkan, estimasi skor simulasi IRT (200–800) dan laporan evaluasi akan ditampilkan."
        details={[
          { label: 'Dijawab', value: String(progress.answered), tone: 'emerald' },
          { label: 'Ditandai', value: String(progress.flagged), tone: 'amber' },
          { label: 'Belum Dijawab', value: String(progress.unanswered), tone: 'rose' },
        ]}
        confirmLabel="Ya, Kumpulkan Sekarang"
        cancelLabel="Kembali Periksa"
        variant="primary"
        onConfirm={handleConfirmSubmit}
        onCancel={() => setConfirmSubmitOpen(false)}
      />

      {/* Reset Progress Confirmation Dialog */}
      <ConfirmModal
        open={confirmResetOpen}
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban, penanda tinjau, dan mengembalikan timer ke 25:00. Bank soal, kunci jawaban, dan pembahasan tidak akan terhapus."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </>
  );
}
