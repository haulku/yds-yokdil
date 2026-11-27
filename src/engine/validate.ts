import type { Choice, Difficulty, Question, QuestionType } from '../types';
import { TYPE_LABEL } from '../data/examBlueprint';
import { TOPIC_BY_ID } from '../data/topics';

const CHOICES: Choice[] = ['A', 'B', 'C', 'D', 'E'];
const TYPES = Object.keys(TYPE_LABEL) as QuestionType[];

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function str(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

/**
 * İçe aktarılan ham JSON'u Question nesnelerine çevirir.
 * Geçerli olanları döndürür, geçersizlerin nedenini Türkçe açıklar.
 */
export function validateQuestions(input: unknown[]): { valid: Question[]; errors: string[] } {
  const valid: Question[] = [];
  const errors: string[] = [];
  const seen = new Set<string>();

  input.forEach((raw, i) => {
    const label = `#${i + 1}`;
    if (!isObj(raw)) {
      errors.push(`${label}: nesne değil, atlandı.`);
      return;
    }

    const id = raw.id;
    if (!str(id)) {
      errors.push(`${label}: "id" alanı zorunlu (benzersiz metin).`);
      return;
    }
    if (seen.has(id)) {
      errors.push(`${label}: "${id}" kimliği dosya içinde iki kez geçiyor, ikincisi atlandı.`);
      return;
    }

    const type = raw.type;
    if (!str(type) || !TYPES.includes(type as QuestionType)) {
      errors.push(`${label} (${id}): "type" geçersiz. Geçerli değerler: ${TYPES.join(', ')}.`);
      return;
    }

    if (!str(raw.stem)) {
      errors.push(`${label} (${id}): "stem" (soru kökü) boş olamaz.`);
      return;
    }

    if (!Array.isArray(raw.options) || raw.options.length !== 5) {
      errors.push(`${label} (${id}): "options" tam 5 şık içermeli.`);
      return;
    }
    const options: Question['options'] = [];
    for (let k = 0; k < 5; k++) {
      const o = raw.options[k];
      if (!isObj(o) || !str(o.text)) {
        errors.push(`${label} (${id}): ${k + 1}. şıkta "text" eksik.`);
        return;
      }
      const oid = str(o.id) && CHOICES.includes(o.id as Choice) ? (o.id as Choice) : CHOICES[k];
      options.push({ id: oid, text: o.text });
    }

    const answer = raw.answer;
    if (!str(answer) || !CHOICES.includes(answer as Choice)) {
      errors.push(`${label} (${id}): "answer" A–E arasında bir harf olmalı.`);
      return;
    }
    if (!options.some((o) => o.id === answer)) {
      errors.push(`${label} (${id}): "answer" (${answer}) şıklarla eşleşmiyor.`);
      return;
    }

    const ex = raw.explanation;
    if (!isObj(ex) || !str(ex.why)) {
      errors.push(`${label} (${id}): "explanation.why" (doğru cevabın gerekçesi) zorunlu.`);
      return;
    }

    const rawTopics = Array.isArray(raw.topicIds) ? raw.topicIds.filter(str) : [];
    const topicIds = rawTopics.filter((t) => TOPIC_BY_ID.has(t));
    const unknown = rawTopics.filter((t) => !TOPIC_BY_ID.has(t));
    if (unknown.length > 0) {
      errors.push(
        `${label} (${id}): tanınmayan konu kimliği yoksayıldı: ${unknown.join(', ')}.`,
      );
    }
    if (topicIds.length === 0) {
      errors.push(
        `${label} (${id}): geçerli bir "topicIds" verilmedi; soru konu istatistiklerine girmeyecek.`,
      );
    }

    const diffNum = Number(raw.difficulty);
    const difficulty = (
      Number.isFinite(diffNum) ? Math.min(5, Math.max(1, Math.round(diffNum))) : 3
    ) as Difficulty;

    const secNum = Number(raw.targetSeconds);
    const targetSeconds = Number.isFinite(secNum) && secNum > 0 ? Math.round(secNum) : 60;

    const distractors: Question['explanation']['distractors'] = {};
    if (isObj(ex.distractors)) {
      for (const c of CHOICES) {
        const d = ex.distractors[c];
        if (str(d)) distractors[c] = d;
      }
    }

    const vocab = Array.isArray(ex.vocab)
      ? ex.vocab
          .filter(isObj)
          .filter((v) => str(v.term) && str(v.meaning))
          .map((v) => ({
            term: v.term as string,
            meaning: v.meaning as string,
            collocation: str(v.collocation) ? (v.collocation as string) : undefined,
          }))
      : undefined;

    seen.add(id);
    valid.push({
      id,
      type: type as QuestionType,
      topicIds,
      difficulty,
      stem: raw.stem,
      options,
      answer: answer as Choice,
      targetSeconds,
      source: 'imported',
      explanation: {
        strategy: str(ex.strategy) ? ex.strategy : 'Şıkları eleyerek ilerleyin.',
        why: ex.why,
        distractors,
        rule: str(ex.rule) ? ex.rule : undefined,
        translation: str(ex.translation) ? ex.translation : undefined,
        tip: str(ex.tip) ? ex.tip : undefined,
        vocab: vocab && vocab.length > 0 ? vocab : undefined,
      },
    });
  });

  return { valid, errors };
}
