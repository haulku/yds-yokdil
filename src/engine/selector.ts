import type { AttemptRecord, Passage, Question, QuestionType, TopicMastery } from '../types';
import { TYPE_WEIGHT, BLUEPRINT } from '../data/examBlueprint';
import { PASSAGE_BY_ID } from '../data/questions';
import { isDue, weakness } from './mastery';

/**
 * Adaptif soru seçimi.
 *
 * Her soruya bir öncelik puanı verilir:
 *
 *   puan = zayıflık × sınav-ağırlığı × tekrar-zamanı × zorluk-uyumu × tazelik
 *
 * - **zayıflık**: konuda ne kadar kötüysen o kadar yüksek
 * - **sınav-ağırlığı**: okuma (20 soru) kelimeden (6 soru) daha değerli
 * - **tekrar-zamanı**: Leitner aralığı dolan konular öne çıkar
 * - **zorluk-uyumu**: seviyenin bir tık üstü sorular en çok öğretir
 * - **tazelik**: yakınlarda çözülen soru tekrar gelmez
 */

export type PassageField = NonNullable<Passage['field']>;

/** Sorunun bağlı olduğu parçanın alanı (parçasız sorularda undefined). */
function fieldOf(q: Question): PassageField | undefined {
  return q.passageId ? PASSAGE_BY_ID.get(q.passageId)?.field : undefined;
}

/** Alan tercihi uyuyorsa puanı yükseltir; parçasız sorular etkilenmez. */
function fieldFit(q: Question, prefer?: PassageField[]): number {
  if (!prefer?.length) return 1;
  const f = fieldOf(q);
  if (!f) return 1;
  if (prefer.includes(f)) return 1.7;
  return f === 'genel' ? 1 : 0.7;
}

export interface SelectOptions {
  count: number;
  /** Yalnızca bu tiplerden seç. */
  types?: QuestionType[];
  /** Yalnızca bu konulardan seç. */
  topicIds?: string[];
  /** Bu alanlardaki okuma/cloze parçaları öne çıkarılır (YÖKDİL alan tercihi). */
  preferFields?: PassageField[];
  /** Aynı oturumda tekrar sorulmasın. */
  excludeIds?: Set<string>;
  now?: number;
}

/** Son 24 saat içinde doğru çözülen soru tekrar gösterilmez. */
const RECENT_CORRECT_COOLDOWN_MS = 24 * 60 * 60 * 1000;
/** Son 2 saat içinde yanlış yapılan soru da hemen tekrarlanmaz. */
const RECENT_WRONG_COOLDOWN_MS = 2 * 60 * 60 * 1000;

function lastAttemptIndex(attempts: AttemptRecord[]): Map<string, AttemptRecord> {
  const map = new Map<string, AttemptRecord>();
  for (const a of attempts) {
    const prev = map.get(a.questionId);
    if (!prev || a.at > prev.at) map.set(a.questionId, a);
  }
  return map;
}

/** Kullanıcının genel seviyesine en uygun zorluk (1–5). */
export function estimateLevel(mastery: Record<string, TopicMastery>): number {
  const seen = Object.values(mastery).filter((m) => m.attempts > 0);
  if (seen.length === 0) return 2.5;
  const avg = seen.reduce((s, m) => s + m.ewma, 0) / seen.length;
  // %30 doğruluk → seviye 1.6 ; %85 doğruluk → seviye 4.1
  return Math.max(1, Math.min(5, 1 + avg * 3.6));
}

export function selectQuestions(
  pool: Question[],
  mastery: Record<string, TopicMastery>,
  attempts: AttemptRecord[],
  opts: SelectOptions,
): Question[] {
  const now = opts.now ?? Date.now();
  const last = lastAttemptIndex(attempts);
  const level = estimateLevel(mastery);

  let candidates = pool;
  if (opts.types?.length) {
    const set = new Set(opts.types);
    candidates = candidates.filter((q) => set.has(q.type));
  }
  if (opts.topicIds?.length) {
    const set = new Set(opts.topicIds);
    candidates = candidates.filter((q) => q.topicIds.some((t) => set.has(t)));
  }
  if (opts.excludeIds?.size) {
    candidates = candidates.filter((q) => !opts.excludeIds!.has(q.id));
  }

  const scored = candidates.map((q) => {
    // 1. Zayıflık: sorunun bağlı olduğu konuların en zayıfı belirleyici.
    const w = Math.max(...q.topicIds.map((t) => weakness(mastery[t])));

    // 2. Sınav ağırlığı — normalize edilmiş (en ağır tip = 1).
    const typeW = TYPE_WEIGHT[q.type] / 0.25;

    // 3. Tekrar zamanı.
    const due = q.topicIds.some((t) => isDue(mastery[t], now)) ? 1.3 : 0.7;

    // 4. Zorluk uyumu: seviyenin ~0.5 üstü ideal.
    const ideal = level + 0.5;
    const diffFit = 1 / (1 + Math.abs(q.difficulty - ideal) * 0.55);

    // 5. Tazelik.
    const la = last.get(q.id);
    let freshness = 1;
    if (la) {
      const age = now - la.at;
      const cooldown = la.correct ? RECENT_COOLDOWN(la) : RECENT_WRONG_COOLDOWN_MS;
      freshness = age < cooldown ? 0.03 : la.correct ? 0.35 : 0.9;
    }

    // Küçük rastgelelik: aynı sıra tekrar etmesin.
    const jitter = 0.85 + Math.random() * 0.3;

    // 6. Alan uyumu: fen adayına fen parçası, sağlık adayına sağlık parçası.
    const fieldW = fieldFit(q, opts.preferFields);

    return { q, score: w * typeW * due * diffFit * freshness * fieldW * jitter };
  });

  scored.sort((a, b) => b.score - a.score);

  // Cloze / okuma soruları parça bazlı gelmeli: bir parça seçildiyse
  // o parçanın tüm soruları ardışık olarak eklenir.
  const picked: Question[] = [];
  const takenPassages = new Set<string>();
  const takenIds = new Set<string>();

  for (const { q } of scored) {
    if (picked.length >= opts.count) break;
    if (takenIds.has(q.id)) continue;

    if (q.passageId && !takenPassages.has(q.passageId)) {
      const group = pool
        .filter((x) => x.passageId === q.passageId)
        .sort((a, b) => a.id.localeCompare(b.id));
      takenPassages.add(q.passageId);
      for (const g of group) {
        if (takenIds.has(g.id)) continue;
        picked.push(g);
        takenIds.add(g.id);
      }
    } else if (!q.passageId) {
      picked.push(q);
      takenIds.add(q.id);
    }
  }

  return picked.slice(0, Math.max(opts.count, picked.length > opts.count ? opts.count : picked.length));
}

function RECENT_COOLDOWN(a: AttemptRecord): number {
  // Hızlı ve doğru çözülen soru daha uzun süre geri gelmez.
  return a.seconds < 30 ? RECENT_CORRECT_COOLDOWN_MS * 2 : RECENT_CORRECT_COOLDOWN_MS;
}

/**
 * Bir konuda yanlış yapıldığında aynı konudan ek alıştırma seçer.
 * Kullanıcının isteğinde belirttiği "ilgili konuyu anlaması için başka sorular"
 * davranışı budur.
 */
export function followUpQuestions(
  pool: Question[],
  wrong: Question,
  attempts: AttemptRecord[],
  mastery: Record<string, TopicMastery>,
  count = 2,
  excludeIds: Iterable<string> = [],
): Question[] {
  const exclude = new Set<string>([wrong.id, ...excludeIds]);

  const sameTopic = pool.filter(
    (q) => !exclude.has(q.id) && q.topicIds.some((t) => wrong.topicIds.includes(t)),
  );

  const out: Question[] = [];
  const take = (qs: Question[]) => {
    for (const q of qs) {
      if (out.length >= count) return;
      if (exclude.has(q.id)) continue;
      exclude.add(q.id);
      out.push(q);
    }
  };

  // 1) Parçaya bağlı olmayan sorular: kuralı tek başına test ederler.
  //    Önce bir tık kolayı (kuralı pekiştir), sonra aynı/üst seviyeden biri.
  const standalone = sameTopic.filter((q) => !q.passageId);
  take(standalone.filter((q) => q.difficulty <= wrong.difficulty).sort((a, b) => b.difficulty - a.difficulty));
  take(standalone.filter((q) => q.difficulty > wrong.difficulty).sort((a, b) => a.difficulty - b.difficulty));

  // 2) Aynı konudan, ama BAŞKA bir parçaya ait sorular (okuma/cloze için tek yol budur).
  if (out.length < count) {
    take(
      sameTopic
        .filter((q) => q.passageId && q.passageId !== wrong.passageId)
        .sort(
          (a, b) =>
            Math.abs(a.difficulty - wrong.difficulty) - Math.abs(b.difficulty - wrong.difficulty),
        ),
    );
  }

  // 3) Hâlâ eksikse: aynı soru tipinden, konusu farklı olsa da benzer beceriyi ölçen sorular.
  if (out.length < count) {
    const sameType = pool.filter((q) => !exclude.has(q.id) && q.type === wrong.type);
    take(
      selectQuestions(sameType, mastery, attempts, {
        count: count - out.length,
        excludeIds: exclude,
      }),
    );
  }

  return out.slice(0, count);
}

/**
 * Tam deneme sınavı kurar: resmî blueprint sırasına sadık, 80 soru.
 * Bankada yeterli soru yoksa olabildiğince yaklaşır ve eksik bölümleri bildirir.
 */
export interface MockExamBuild {
  questions: Question[];
  /** Hangi bölümde kaç soru eksik kaldı. */
  shortfall: { label: string; missing: number }[];
}

export function buildMockExam(
  pool: Question[],
  attempts: AttemptRecord[],
  preferFields?: PassageField[],
): MockExamBuild {
  const used = new Set<string>();
  const questions: Question[] = [];
  const shortfall: MockExamBuild['shortfall'] = [];
  const last = lastAttemptIndex(attempts);

  for (const section of BLUEPRINT) {
    const need = section.to - section.from + 1;
    const types = Array.isArray(section.type) ? section.type : [section.type];
    const typeSet = new Set(types);

    let avail = pool.filter((q) => typeSet.has(q.type) && !used.has(q.id));

    // Önce alan tercihi, sonra en az görülmüş sorular.
    avail = avail.sort((a, b) => {
      const fa = fieldFit(a, preferFields);
      const fb = fieldFit(b, preferFields);
      if (fa !== fb) return fb - fa;
      const la = last.get(a.id)?.at ?? 0;
      const lb = last.get(b.id)?.at ?? 0;
      if (la !== lb) return la - lb;
      return Math.random() - 0.5;
    });

    const chosen: Question[] = [];
    const takenPassages = new Set<string>();

    for (const q of avail) {
      if (chosen.length >= need) break;
      if (used.has(q.id)) continue;

      if (q.passageId) {
        if (takenPassages.has(q.passageId)) continue;
        const group = pool
          .filter((x) => x.passageId === q.passageId && !used.has(x.id))
          .sort((a, b) => a.id.localeCompare(b.id));
        if (chosen.length + group.length > need) continue; // parça sığmıyorsa atla
        takenPassages.add(q.passageId);
        for (const g of group) {
          chosen.push(g);
          used.add(g.id);
        }
      } else {
        chosen.push(q);
        used.add(q.id);
      }
    }

    questions.push(...chosen);
    if (chosen.length < need) {
      shortfall.push({ label: section.label, missing: need - chosen.length });
    }
  }

  return { questions, shortfall };
}
