import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS, QUESTION_GROUPS } from '../data/questions';
import {
  computeProgressCounts,
  formatTimer,
  isAnswerCorrect,
  normalizeNumericAnswer,
} from './questionUtils';
import { evaluateExamIRT, scaleThetaToScore } from './irtScoring';
import { chunkSpeechText, detectSpeechLanguage, sanitizeTextForSpeech } from './ttsUtils';

test('question bank strictly preserves PDF count, grouping, and formats', () => {
  assert.equal(QUESTION_GROUPS.length, 6);
  assert.equal(ALL_QUESTIONS.length, 20);

  const ids = ALL_QUESTIONS.map((q) => q.id);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => i + 1),
  );

  const shortNumberIds = ALL_QUESTIONS.filter((q) => q.type === 'short-number').map((q) => q.id);
  assert.deepEqual(shortNumberIds, [3, 10]);

  // Every group must have a distinct motivational quote
  const quotes = new Set(QUESTION_GROUPS.map((g) => g.motivationQuote));
  assert.equal(quotes.size, QUESTION_GROUPS.length);

  // Every question must have formal + gacor explanation and valid answer key
  for (const q of ALL_QUESTIONS) {
    assert.ok(q.explanation.formal.coreProblem.length > 10);
    assert.ok(q.explanation.gacor.keyCue.length > 10);
    if (q.type === 'multiple-choice') {
      assert.equal(q.options?.length, 5);
      assert.ok(q.options?.some((opt) => opt.key === q.correctAnswer));
    } else {
      assert.match(q.correctAnswer, /^\d+$/);
    }
  }
});

test('numeric normalization and answer checking work strictly', () => {
  assert.equal(normalizeNumericAnswer(' 08 '), '8');
  assert.equal(normalizeNumericAnswer('5'), '5');
  assert.equal(normalizeNumericAnswer('kalimat 8'), '');
  assert.equal(normalizeNumericAnswer(''), '');

  const q3 = ALL_QUESTIONS.find((q) => q.id === 3)!;
  assert.equal(isAnswerCorrect(q3, '8'), true);
  assert.equal(isAnswerCorrect(q3, '08'), true);
  assert.equal(isAnswerCorrect(q3, '7'), false);

  const q1 = ALL_QUESTIONS.find((q) => q.id === 1)!;
  assert.equal(isAnswerCorrect(q1, 'E'), true);
  assert.equal(isAnswerCorrect(q1, 'e'), true);
  assert.equal(isAnswerCorrect(q1, 'A'), false);
});

test('progress counts and timer formatting compute accurately', () => {
  const counts = computeProgressCounts(ALL_QUESTIONS, { 1: 'E', 3: '8', 10: '  ' }, { 1: true, 2: true });
  assert.equal(counts.total, 20);
  assert.equal(counts.answered, 2);
  assert.equal(counts.unanswered, 18);
  assert.equal(counts.flagged, 2);
  assert.equal(counts.percent, 10);

  assert.equal(formatTimer(25 * 60), '25:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(-10), '00:00');
});

test('IRT engine stays within 200-800 and rewards harder items more than easy items', () => {
  const emptyRes = evaluateExamIRT(ALL_QUESTIONS, {});
  assert.equal(emptyRes.scaledScore, 200);
  assert.equal(emptyRes.unansweredCount, 20);

  const allCorrectAnswers = Object.fromEntries(
    ALL_QUESTIONS.map((q) => [q.id, q.correctAnswer]),
  );
  const perfectRes = evaluateExamIRT(ALL_QUESTIONS, allCorrectAnswers);
  assert.equal(perfectRes.scaledScore, 800);
  assert.equal(perfectRes.correctCount, 20);

  // Pick 5 easiest vs 5 hardest items
  const sortedByDiff = [...ALL_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easyAnswers = Object.fromEntries(
    sortedByDiff.slice(0, 5).map((q) => [q.id, q.correctAnswer]),
  );
  const hardAnswers = Object.fromEntries(
    sortedByDiff.slice(-5).map((q) => [q.id, q.correctAnswer]),
  );

  const easyRes = evaluateExamIRT(ALL_QUESTIONS, easyAnswers);
  const hardRes = evaluateExamIRT(ALL_QUESTIONS, hardAnswers);

  assert.ok(easyRes.scaledScore >= 200 && easyRes.scaledScore <= 800);
  assert.ok(hardRes.scaledScore >= 200 && hardRes.scaledScore <= 800);
  assert.ok(
    hardRes.scaledScore > easyRes.scaledScore,
    `Expected harder 5 (${hardRes.scaledScore}) > easier 5 (${easyRes.scaledScore})`,
  );

  assert.equal(scaleThetaToScore(-2, 0, 20), 200);
  assert.equal(scaleThetaToScore(3, 20, 20), 800);
});

test('TTS language detector, sanitizer, and chunker behave reliably', () => {
  assert.equal(
    detectSpeechLanguage('Kalimat manakah yang merupakan perbaikan paling efektif untuk kalimat tersebut?'),
    'id-ID',
  );
  assert.equal(
    detectSpeechLanguage('Which of the following statements best describes the author opinion in the passage?'),
    'en-US',
  );

  const cleaned = sanitizeTextForSpeech('**mempengaruhi** [...] *sakral* → ✓');
  assert.ok(!cleaned.includes('**'));
  assert.ok(!cleaned.includes('[...]'));
  assert.ok(cleaned.includes('bagian rumpang'));

  const longText = 'Kalimat pertama sangat panjang untuk diuji. '.repeat(12);
  const chunks = chunkSpeechText(longText, 120);
  assert.ok(chunks.length > 1);
  assert.ok(chunks.every((c) => c.length <= 130));
});
