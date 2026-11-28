import type { Passage, Question, QuestionType } from '../../types';
import { VOCABULARY_QUESTIONS } from './vocabulary';
import { GRAMMAR_QUESTIONS } from './grammar';
import { CLOZE_PASSAGES, CLOZE_QUESTIONS } from './cloze';
import { SENTENCE_COMPLETION_QUESTIONS } from './sentenceCompletion';
import { TRANSLATION_QUESTIONS } from './translation';
import { READING_PASSAGES, READING_QUESTIONS } from './reading';
import { READING_FEN_PASSAGES, READING_FEN_QUESTIONS } from './readingFen';
import { DIALOGUE_QUESTIONS } from './dialogue';
import { RESTATEMENT_QUESTIONS } from './restatement';
import { PARAGRAPH_COMPLETION_QUESTIONS } from './paragraphCompletion';
import { IRRELEVANT_SENTENCE_QUESTIONS } from './irrelevantSentence';

/** Tüm özgün sorular, soru tipi sırasına göre. */
export const QUESTIONS: Question[] = [
  ...VOCABULARY_QUESTIONS,
  ...GRAMMAR_QUESTIONS,
  ...CLOZE_QUESTIONS,
  ...SENTENCE_COMPLETION_QUESTIONS,
  ...TRANSLATION_QUESTIONS,
  ...READING_QUESTIONS,
  ...READING_FEN_QUESTIONS,
  ...DIALOGUE_QUESTIONS,
  ...RESTATEMENT_QUESTIONS,
  ...PARAGRAPH_COMPLETION_QUESTIONS,
  ...IRRELEVANT_SENTENCE_QUESTIONS,
].map((q) => ({ ...q, source: q.source ?? ('original' as const) }));

export const PASSAGES: Passage[] = [...CLOZE_PASSAGES, ...READING_PASSAGES, ...READING_FEN_PASSAGES];

export const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
export const PASSAGE_BY_ID = new Map(PASSAGES.map((p) => [p.id, p]));

export function questionsOfType(type: QuestionType): Question[] {
  return QUESTIONS.filter((q) => q.type === type);
}

/** Bankadaki soru sayısı dökümü — arayüzde gösterilir. */
export function bankSummary(questions: Question[] = QUESTIONS): Record<QuestionType, number> {
  const out = {} as Record<QuestionType, number>;
  for (const q of questions) out[q.type] = (out[q.type] ?? 0) + 1;
  return out;
}

/**
 * TANI TESTİ (diagnostic).
 * 11 soru tipinin hepsinden örnek içerir ve kullanıcının bölüm profilini çıkarır.
 * Cloze ve okuma soruları parçalarıyla birlikte, ardışık gelir.
 */
export const DIAGNOSTIC_QUESTION_IDS: string[] = [
  // Kelime bilgisi (2)
  'voc-001',
  'voc-004',
  // Dilbilgisi (4) — farklı konulardan
  'gra-010', // bağlaç: despite/although
  'gra-001', // zaman: since
  'gra-004', // koşul: mixed
  'gra-008', // relative: quantifier + of which
  // Cloze (5) — bir tam parça
  'clz-001',
  'clz-002',
  'clz-003',
  'clz-004',
  'clz-005',
  // Cümle tamamlama (2)
  'sec-001',
  'sec-007',
  // Çeviri (2) — her yönden bir tane
  'trn-003',
  'trn-006',
  // Okuma (4) — bir tam parça
  'rdg-001',
  'rdg-002',
  'rdg-003',
  'rdg-004',
  // Diyalog (1)
  'dlg-002',
  // Restatement (1)
  'rst-002',
  // Paragraf tamamlama (1)
  'prc-001',
  // Bozan cümle (1)
  'irr-002',
];

export const DIAGNOSTIC_TOTAL = DIAGNOSTIC_QUESTION_IDS.length;
