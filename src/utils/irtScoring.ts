import type {
  AnswerMap,
  CompetencyBreakdown,
  IrtResultSummary,
  QuestionItem,
} from '../types/exam';
import { isAnswerCorrect, isQuestionAnswered } from './questionUtils';

const D_CONST = 1.702;

/**
 * 3-Parameter Logistic (3PL) probability of correct response given latent ability theta.
 */
export function irtProbability3PL(
  theta: number,
  a: number,
  b: number,
  c: number,
): number {
  const z = Math.max(-20, Math.min(20, D_CONST * a * (theta - b)));
  return c + (1 - c) / (1 + Math.exp(-z));
}

function normalPriorLogPdf(theta: number): number {
  return -0.5 * theta * theta;
}

/**
 * Estimates latent ability (theta) using a 2PL Bayesian Expected A Posteriori (EAP)
 * integration across a fine grid [-3.2, +3.2] with standard normal prior N(0, 1).
 * Unanswered items are treated as incorrect (0 points), matching SNBT UTBK rules.
 */
export function estimateThetaEAP(
  questions: QuestionItem[],
  answers: AnswerMap,
): { theta: number; standardError: number } {
  const gridMin = -3.2;
  const gridMax = 3.2;
  const steps = 128;
  const stepSize = (gridMax - gridMin) / steps;

  const meanB =
    questions.length === 0
      ? 0
      : questions.reduce((sum, q) => sum + q.irt.b, 0) / questions.length;

  const logPosteriors: number[] = [];
  const thetas: number[] = [];

  for (let i = 0; i <= steps; i += 1) {
    const theta = gridMin + i * stepSize;
    thetas.push(theta);

    let logP = normalPriorLogPdf(theta);
    for (const q of questions) {
      // Center difficulty around the test mean so 50% accuracy corresponds to theta ~ 0
      // while harder HOTS items still earn higher latent weight than easier items.
      const centeredB = q.irt.b - meanB;
      const p = irtProbability3PL(theta, q.irt.a, centeredB, 0);
      const safeP = Math.min(1 - 1e-9, Math.max(1e-9, p));
      const correct = isQuestionAnswered(q, answers) && isAnswerCorrect(q, answers[q.id]);
      logP += correct ? Math.log(safeP) : Math.log(1 - safeP);
    }
    logPosteriors.push(logP);
  }

  const maxLogP = Math.max(...logPosteriors);
  let weightSum = 0;
  let weightedTheta = 0;
  let weightedThetaSq = 0;

  for (let i = 0; i < thetas.length; i += 1) {
    const w = Math.exp(logPosteriors[i] - maxLogP);
    weightSum += w;
    weightedTheta += thetas[i] * w;
    weightedThetaSq += thetas[i] * thetas[i] * w;
  }

  const theta = weightedTheta / weightSum;
  const variance = Math.max(0.01, weightedThetaSq / weightSum - theta * theta);

  return {
    theta,
    standardError: Math.sqrt(variance),
  };
}

/**
 * Maps latent ability theta and difficulty-weighted accuracy onto the 200-800 simulation scale.
 * Guarantees strict bounds: 0 correct => 200, all correct => 800,
 * and ensures harder correct HOTS items earn a higher score than equally many easy items.
 */
export function scaleThetaToScore(
  theta: number,
  correctCount: number,
  totalQuestions: number,
  weightedRatio?: number,
): number {
  if (totalQuestions === 0 || correctCount === 0) return 200;
  if (correctCount === totalQuestions) return 800;

  const irtComponent = 500 + theta * 155;
  if (typeof weightedRatio === 'number' && Number.isFinite(weightedRatio)) {
    const weightedComponent = 200 + weightedRatio * 600;
    const blended = 0.55 * irtComponent + 0.45 * weightedComponent;
    return Math.max(205, Math.min(795, Math.round(blended)));
  }

  return Math.max(205, Math.min(795, Math.round(irtComponent)));
}

function resolveBandLabel(score: number): string {
  if (score >= 700) return 'Sangat Unggul (Siap PTN Top)';
  if (score >= 620) return 'Unggul (Daya Saing Kuat)';
  if (score >= 540) return 'Baik (Fondasi Solid)';
  if (score >= 450) return 'Cukup (Perlu Penguatan HOTS)';
  return 'Awal (Fokus Kaidah Dasar & Teliti Baca)';
}

function resolveMotivationMessage(score: number, unanswered: number): string {
  if (score >= 700) {
    return 'Luar biasa! Penalaranmu sudah berada di level elit. Pertahankan konsistensi dan jangan lengah pada jebakan ejaan tipis!';
  }
  if (score >= 620) {
    return 'Keren banget! Kemampuan analisis bacaanmu sudah sangat kompetitif. Sedikit polesan di soal HOTS tertinggi akan mengantarmu tembus 700+!';
  }
  if (score >= 540) {
    return 'Progres solid! Dasar kebahasaanmu sudah kebaca jelas. Latih kejelian mendeteksi jebakan distraktor dan konjungsi halus biar skor melesat!';
  }
  if (unanswered >= 6) {
    return `Ada ${unanswered} soal yang belum terjawab—di SNBT tidak ada sistem minus! Lain kali isi seluruh soal dengan eliminasi cepat agar potensi skor maksimal.`;
  }
  return 'Tenang, ini baru simulasi pemanasan! Setiap salah hari ini adalah tabungan benar di hari H SNBT 2027. Bongkar pembahasan GACOR untuk setiap nomor yang meleset!';
}

export function evaluateExamIRT(
  questions: QuestionItem[],
  answers: AnswerMap,
): IrtResultSummary {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let earnedDifficultyWeight = 0;
  let totalDifficultyWeight = 0;

  const compMap = new Map<
    QuestionItem['competency'],
    { total: number; correct: number; incorrect: number; unanswered: number; diffSum: number }
  >();

  for (const q of questions) {
    const itemWeight = Math.max(0.5, 1 + q.irt.b * 0.45);
    totalDifficultyWeight += itemWeight;

    const current = compMap.get(q.competency) ?? {
      total: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      diffSum: 0,
    };
    current.total += 1;
    current.diffSum += q.irt.b;

    if (!isQuestionAnswered(q, answers)) {
      unansweredCount += 1;
      current.unanswered += 1;
    } else if (isAnswerCorrect(q, answers[q.id])) {
      correctCount += 1;
      current.correct += 1;
      earnedDifficultyWeight += itemWeight;
    } else {
      incorrectCount += 1;
      current.incorrect += 1;
    }

    compMap.set(q.competency, current);
  }

  const { theta, standardError } = estimateThetaEAP(questions, answers);
  const weightedRatio =
    totalDifficultyWeight === 0 ? 0 : earnedDifficultyWeight / totalDifficultyWeight;
  const scaledScore = scaleThetaToScore(theta, correctCount, totalQuestions, weightedRatio);

  const competencies: CompetencyBreakdown[] = Array.from(compMap.entries())
    .map(([competency, stats]) => ({
      competency,
      total: stats.total,
      correct: stats.correct,
      incorrect: stats.incorrect,
      unanswered: stats.unanswered,
      accuracyPercent: stats.total === 0 ? 0 : Math.round((stats.correct / stats.total) * 100),
      averageDifficulty: Number((stats.diffSum / stats.total).toFixed(2)),
    }))
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const recommendations: string[] = [];
  const weakest = competencies.filter((c) => c.accuracyPercent < 70).slice(0, 3);
  for (const comp of weakest) {
    if (comp.competency === 'PUEBI/EYD V & Tanda Baca') {
      recommendations.push(
        'Prioritaskan aturan EYD V: peluluhan K–T–S–P, penulisan bentuk terikat (pasca-, antar-), partikel pun, dan larangan koma di antara subjek–predikat.',
      );
    } else if (comp.competency === 'Keefektifan Kalimat') {
      recommendations.push(
        'Latih kepekaan memotong pleonasme ("masing-masing ... sendiri-sendiri"), konjungsi ganda ("apabila ..., maka ..."), serta syarat konjungsi tujuan ("untuk" vs "agar").',
      );
    } else if (comp.competency === 'Diksi & Ketepatan Kata') {
      recommendations.push(
        'Perdalam pasangan konjungsi korelatif baku (tidak hanya–tetapi juga vs bukan hanya–melainkan juga) dan kesesuaian kolokasi ilmiah verba aktif–pasif.',
      );
    } else if (comp.competency === 'Kohesi & Koherensi') {
      recommendations.push(
        'Gunakan teknik jangkar anaforis: cocokkan kata tunjuk ("tersebut", "inilah") langsung ke kalimat tepat sebelumnya dan bedakan konjungsi antarkalimat vs intrakalimat.',
      );
    } else if (comp.competency === 'Kalimat Inti & Struktur') {
      recommendations.push(
        'Biasakan mengurung klausa relatif "yang ..." untuk memastikan keberadaan predikat utama dan menemukan struktur inti S–P–O tanpa terganggu perluasan.',
      );
    } else {
      recommendations.push(
        'Pertajam ketelitian parafrase dan sintesis bacaan dengan memeriksa kata modalitas ("berisiko" vs "pasti") serta menjaga kesesuaian cakupan judul terhadap seluruh paragraf.',
      );
    }
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Seluruh kompetensi sudah berada pada level tinggi (≥70%). Tingkatkan kecepatan eksekusi di bawah 1 menit per soal sambil menjaga ketelitian membaca stimulus panjang.',
    );
  }

  return {
    scaledScore,
    theta: Number(theta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    bandLabel: resolveBandLabel(scaledScore),
    correctCount,
    incorrectCount,
    unansweredCount,
    totalQuestions,
    weightedAccuracy:
      totalDifficultyWeight === 0
        ? 0
        : Math.round((earnedDifficultyWeight / totalDifficultyWeight) * 100),
    competencies,
    recommendations,
    motivationMessage: resolveMotivationMessage(scaledScore, unansweredCount),
  };
}
