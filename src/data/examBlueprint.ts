import type { BlueprintSection, QuestionType } from '../types';

/**
 * ÖSYM 2026-YDS/2 İngilizce Temel Soru Kitapçığı'ndan (22 Kasım 2026)
 * birebir doğrulanmış sınav planı.
 *
 * Kitapçığın AÇIKLAMA sayfası: 80 soru, 180 dakika, 5 şık,
 * "değerlendirme doğru cevap sayısı üzerinden yapılacak, yanlış cevaplar
 * dikkate alınmayacaktır".
 */

export const EXAM_META = {
  totalQuestions: 80,
  totalMinutes: 180,
  optionCount: 5,
  /** Yanlış doğruyu götürmez. */
  penaltyForWrong: false,
  pointsPerCorrect: 100 / 80, // 1.25
  source: 'ÖSYM 2026-YDS/2 İngilizce Temel Soru Kitapçığı (%10), 22 Kasım 2026',
} as const;

export const BLUEPRINT: BlueprintSection[] = [
  {
    from: 1,
    to: 6,
    type: 'vocabulary',
    label: 'Kelime bilgisi',
    instruction: 'For these questions, choose the best word or expression to fill the space.',
    targetMinutes: 3,
  },
  {
    from: 7,
    to: 16,
    type: 'grammar',
    label: 'Dilbilgisi',
    instruction:
      'For these questions, choose the best word(s) or expression(s) to fill the space(s).',
    targetMinutes: 8,
  },
  {
    from: 17,
    to: 21,
    type: 'cloze',
    label: 'Cloze test – 1. parça',
    instruction:
      'For these questions, choose the best word or expression to fill the spaces in the passage.',
    targetMinutes: 4,
  },
  {
    from: 22,
    to: 26,
    type: 'cloze',
    label: 'Cloze test – 2. parça',
    instruction:
      'For these questions, choose the best word or expression to fill the spaces in the passage.',
    targetMinutes: 4,
  },
  {
    from: 27,
    to: 36,
    type: 'sentence-completion',
    label: 'Cümle tamamlama',
    instruction: 'For these questions, choose the best option to complete the given sentence.',
    targetMinutes: 13,
  },
  {
    from: 37,
    to: 42,
    type: ['translation-en-tr', 'translation-tr-en'],
    label: 'Çeviri',
    instruction:
      'For these questions, choose the most accurate Turkish translation of the sentences in English, and the most accurate English translation of the sentences in Turkish.',
    targetMinutes: 9,
  },
  {
    from: 43,
    to: 62,
    type: 'reading',
    label: 'Okuma parçaları (5 parça × 4 soru)',
    instruction: 'Answer these questions according to the passage below.',
    targetMinutes: 55,
  },
  {
    from: 63,
    to: 67,
    type: 'dialogue',
    label: 'Diyalog tamamlama',
    instruction: 'For these questions, choose the best option to complete the dialogue.',
    targetMinutes: 7,
  },
  {
    from: 68,
    to: 71,
    type: 'restatement',
    label: 'Anlamca en yakın cümle',
    instruction: 'For these questions, choose the best rephrased form of the given sentence.',
    targetMinutes: 6,
  },
  {
    from: 72,
    to: 75,
    type: 'paragraph-completion',
    label: 'Paragraf tamamlama',
    instruction:
      'For these questions, choose the best option to complete the missing part of the passage.',
    targetMinutes: 8,
  },
  {
    from: 76,
    to: 80,
    type: 'irrelevant-sentence',
    label: 'Anlam bütünlüğünü bozan cümle',
    instruction: 'For these questions, choose the irrelevant sentence in the passage.',
    targetMinutes: 8,
  },
];

/** Soru tipinin okunabilir Türkçe adı. */
export const TYPE_LABEL: Record<QuestionType, string> = {
  vocabulary: 'Kelime bilgisi',
  grammar: 'Dilbilgisi',
  cloze: 'Cloze test',
  'sentence-completion': 'Cümle tamamlama',
  'translation-en-tr': 'Çeviri (İng → Tür)',
  'translation-tr-en': 'Çeviri (Tür → İng)',
  reading: 'Okuma',
  dialogue: 'Diyalog tamamlama',
  restatement: 'Anlamca en yakın cümle',
  'paragraph-completion': 'Paragraf tamamlama',
  'irrelevant-sentence': 'Anlam bütünlüğünü bozan cümle',
};

export const TYPE_SHORT: Record<QuestionType, string> = {
  vocabulary: 'Kelime',
  grammar: 'Dilbilgisi',
  cloze: 'Cloze',
  'sentence-completion': 'Cümle tam.',
  'translation-en-tr': 'Çeviri EN→TR',
  'translation-tr-en': 'Çeviri TR→EN',
  reading: 'Okuma',
  dialogue: 'Diyalog',
  restatement: 'Restatement',
  'paragraph-completion': 'Paragraf tam.',
  'irrelevant-sentence': 'Bozan cümle',
};

/** Sınavda her tipten kaç soru çıkıyor. */
export const TYPE_COUNT: Record<QuestionType, number> = {
  vocabulary: 6,
  grammar: 10,
  cloze: 10,
  'sentence-completion': 10,
  'translation-en-tr': 3,
  'translation-tr-en': 3,
  reading: 20,
  dialogue: 5,
  restatement: 4,
  'paragraph-completion': 4,
  'irrelevant-sentence': 5,
};

/** Tipin sınavdaki ağırlığı (0–1). Adaptif seçimde kullanılır. */
export const TYPE_WEIGHT: Record<QuestionType, number> = Object.fromEntries(
  Object.entries(TYPE_COUNT).map(([t, n]) => [t, n / EXAM_META.totalQuestions]),
) as Record<QuestionType, number>;

/** Belirli bir soru numarasının hangi bölüme ait olduğunu döndürür. */
export function sectionForQuestionNumber(n: number): BlueprintSection | undefined {
  return BLUEPRINT.find((s) => n >= s.from && n <= s.to);
}

/** Ham doğru sayısını 100'lük puana çevirir. */
export function toScore(correct: number): number {
  return Math.round(correct * EXAM_META.pointsPerCorrect * 100) / 100;
}

/** Hedef puan için gereken doğru sayısı. */
export function correctNeededFor(score: number): number {
  return Math.ceil(score / EXAM_META.pointsPerCorrect);
}
