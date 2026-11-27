import type {
  AttemptRecord,
  Question,
  QuestionType,
  TopicMastery,
  UserProfile,
} from '../types';
import { TYPE_COUNT, TYPE_LABEL, toScore, correctNeededFor } from '../data/examBlueprint';
import { TOPIC_BY_ID } from '../data/topics';
import { masteryPercent, weakness } from './mastery';

/* ------------------------------------------------------------------ */
/* Bölüm bazlı performans                                              */
/* ------------------------------------------------------------------ */

export interface TypeStat {
  type: QuestionType;
  label: string;
  attempts: number;
  correct: number;
  accuracy: number; // 0–1
  avgSeconds: number;
  /** Sınavda bu tipten kaç soru çıkıyor. */
  examCount: number;
  /** Mevcut doğruluk oranıyla bu bölümden beklenen doğru sayısı. */
  projectedCorrect: number;
}

export function statsByType(
  attempts: AttemptRecord[],
  questionById: Map<string, Question>,
): TypeStat[] {
  const acc = new Map<QuestionType, { c: number; t: number; s: number }>();

  for (const a of attempts) {
    const q = questionById.get(a.questionId);
    if (!q) continue;
    const cur = acc.get(q.type) ?? { c: 0, t: 0, s: 0 };
    cur.t += 1;
    cur.s += a.seconds;
    if (a.correct) cur.c += 1;
    acc.set(q.type, cur);
  }

  return (Object.keys(TYPE_COUNT) as QuestionType[]).map((type) => {
    const v = acc.get(type) ?? { c: 0, t: 0, s: 0 };
    const accuracy = v.t > 0 ? v.c / v.t : 0;
    return {
      type,
      label: TYPE_LABEL[type],
      attempts: v.t,
      correct: v.c,
      accuracy,
      avgSeconds: v.t > 0 ? Math.round(v.s / v.t) : 0,
      examCount: TYPE_COUNT[type],
      projectedCorrect: Math.round(accuracy * TYPE_COUNT[type] * 10) / 10,
    };
  });
}

/**
 * Mevcut performansla tahmini sınav puanı.
 * Hiç denenmemiş tipler için genel ortalama kullanılır; hiç veri yoksa null.
 */
export function projectedScore(stats: TypeStat[]): number | null {
  const withData = stats.filter((s) => s.attempts >= 3);
  if (withData.length === 0) return null;

  const overall =
    withData.reduce((s, x) => s + x.correct, 0) /
    Math.max(1, withData.reduce((s, x) => s + x.attempts, 0));

  const expectedCorrect = stats.reduce((sum, s) => {
    const acc = s.attempts >= 3 ? s.accuracy : overall;
    return sum + acc * s.examCount;
  }, 0);

  return toScore(Math.round(expectedCorrect));
}

/* ------------------------------------------------------------------ */
/* Öncelik listesi — "şimdi neye çalışmalıyım"                         */
/* ------------------------------------------------------------------ */

export interface PriorityItem {
  topicId: string;
  name: string;
  /** 0–100 ustalık. */
  mastery: number;
  /** Bu konuya çalışmanın tahmini puan getirisi. */
  estimatedGain: number;
  attempts: number;
  reason: string;
}

/**
 * Hangi konuya çalışmanın en çok puan getireceğini hesaplar.
 *
 * getiri ≈ zayıflık × konunun ölçüldüğü tiplerin sınavdaki soru sayısı × 1.25 puan
 */
export function priorities(
  mastery: Record<string, TopicMastery>,
  limit = 8,
): PriorityItem[] {
  const items: PriorityItem[] = [];

  for (const [topicId, m] of Object.entries(mastery)) {
    const topic = TOPIC_BY_ID.get(topicId);
    if (!topic) continue;

    const w = weakness(m);
    const examQuestions = topic.types.reduce((s, t) => s + TYPE_COUNT[t], 0);
    // Bir konu, bağlı olduğu tiplerin tamamını tek başına belirlemez.
    const share = 0.25;
    const gain = w * examQuestions * share * (100 / 80);

    let reason: string;
    if (m.attempts === 0) reason = 'Henüz hiç denenmedi — seviyeni ölçmek için gerekli.';
    else if (m.ewma < 0.4) reason = `Doğruluk düşük (%${Math.round(m.ewma * 100)}). Önce konuyu tekrar et.`;
    else if (m.ewma < 0.7) reason = `Oturmamış (%${Math.round(m.ewma * 100)}). Daha fazla pratik gerekiyor.`;
    else reason = 'İyi durumda — aralıklı tekrarla koru.';

    items.push({
      topicId,
      name: topic.name,
      mastery: masteryPercent(m),
      estimatedGain: Math.round(gain * 10) / 10,
      attempts: m.attempts,
      reason,
    });
  }

  return items.sort((a, b) => b.estimatedGain - a.estimatedGain).slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Çalışma planı üretimi                                               */
/* ------------------------------------------------------------------ */

export type PlanPhase = 'temel' | 'cekirdek' | 'yogunlasma' | 'keskinlestirme';

export interface PlanWeek {
  index: number;
  phase: PlanPhase;
  phaseLabel: string;
  title: string;
  topicIds: string[];
  focusTypes: QuestionType[];
  tasks: string[];
}

const PHASE_LABEL: Record<PlanPhase, string> = {
  temel: 'Faz A — Temel',
  cekirdek: 'Faz B — Çekirdek',
  yogunlasma: 'Faz C — Yoğunlaşma',
  keskinlestirme: 'Faz D — Keskinleştirme',
};

/** Tanı testi sonucuna göre program uzunluğunu belirler. */
export function recommendedWeeks(diagnosticCorrect: number, diagnosticTotal: number): number {
  if (diagnosticTotal === 0) return 12;
  const ratio = diagnosticCorrect / diagnosticTotal;
  if (ratio < 0.37) return 16;
  if (ratio < 0.6) return 12;
  if (ratio < 0.8) return 8;
  return 5;
}

/** Sınav tarihine kalan hafta sayısı. */
export function weeksUntil(examDate: string | null): number | null {
  if (!examDate) return null;
  const d = new Date(examDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return null;
  const diff = d.getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (7 * 24 * 60 * 60 * 1000)));
}

/**
 * Kişiselleştirilmiş haftalık plan üretir.
 * Zayıf konular öne alınır; güçlü konular yalnızca tekrar olarak görünür.
 */
export function buildStudyPlan(
  mastery: Record<string, TopicMastery>,
  profile: UserProfile,
  diagnostic: { correct: number; total: number },
): PlanWeek[] {
  const available = weeksUntil(profile.examDate);
  const ideal = recommendedWeeks(diagnostic.correct, diagnostic.total);
  const weeks = Math.max(4, Math.min(ideal, available ?? ideal));

  const ranked = priorities(mastery, 100);
  const weak = ranked.filter((p) => p.mastery < 60).map((p) => p.topicId);
  const queue = weak.length >= 6 ? weak : ranked.map((p) => p.topicId);

  // Faz dağılımı: son %30 her zaman keskinleştirme.
  const sharpen = Math.max(1, Math.round(weeks * 0.3));
  const build = weeks - sharpen;
  const foundation = diagnostic.total > 0 && diagnostic.correct / diagnostic.total < 0.37
    ? Math.max(1, Math.round(build * 0.3))
    : 0;
  const core = build - foundation;

  const plan: PlanWeek[] = [];
  let qi = 0;
  const nextTopics = (n: number) => {
    const out: string[] = [];
    for (let i = 0; i < n && queue.length > 0; i++) {
      out.push(queue[qi % queue.length]);
      qi++;
    }
    return out;
  };

  for (let i = 0; i < foundation; i++) {
    plan.push({
      index: plan.length + 1,
      phase: 'temel',
      phaseLabel: PHASE_LABEL.temel,
      title: i === 0 ? 'Cümle iskeleti ve sözcük türleri' : `Temel dilbilgisi ${i + 1}`,
      topicIds: nextTopics(2),
      focusTypes: ['grammar', 'vocabulary'],
      tasks: [
        'Günde 20 yeni akademik kelime',
        'Konu kartlarını oku, 15 soru çöz',
        'Yanlışları hata günlüğüne ekle',
      ],
    });
  }

  const coreFocus: QuestionType[][] = [
    ['grammar', 'vocabulary'],
    ['grammar', 'sentence-completion'],
    ['cloze', 'vocabulary'],
    ['sentence-completion', 'restatement'],
    ['reading', 'vocabulary'],
    ['reading', 'paragraph-completion'],
    ['dialogue', 'translation-en-tr'],
    ['irrelevant-sentence', 'translation-tr-en'],
  ];

  for (let i = 0; i < core; i++) {
    const topics = nextTopics(2);
    const names = topics.map((t) => TOPIC_BY_ID.get(t)?.name ?? t);
    plan.push({
      index: plan.length + 1,
      phase: i < core / 2 ? 'cekirdek' : 'yogunlasma',
      phaseLabel: i < core / 2 ? PHASE_LABEL.cekirdek : PHASE_LABEL.yogunlasma,
      title: names.join(' + ') || `Çalışma haftası ${i + 1}`,
      topicIds: topics,
      focusTypes: coreFocus[i % coreFocus.length],
      tasks: [
        `Günde ${profile.dailyGoal} soru (adaptif pratik)`,
        'Günde 30 yeni kelime + aralıklı tekrar',
        'Haftada 2 zamanlı okuma parçası',
        i % 2 === 1 ? 'Hafta sonu: bölüm testi' : 'Hafta sonu: hata günlüğü tekrarı',
      ],
    });
  }

  for (let i = 0; i < sharpen; i++) {
    const isLast = i === sharpen - 1;
    plan.push({
      index: plan.length + 1,
      phase: 'keskinlestirme',
      phaseLabel: PHASE_LABEL.keskinlestirme,
      title: isLast ? 'Sınav haftası' : `Deneme ve analiz ${i + 1}`,
      topicIds: nextTopics(1),
      focusTypes: ['reading', 'sentence-completion'],
      tasks: isLast
        ? [
            'Yalnızca 1 hafif deneme',
            'Kelime ve hata günlüğü tekrarı',
            'Yeni konu YOK — dinlenme önceliklidir',
          ]
        : [
            'Haftada 2 tam deneme (180 dk, kesintisiz)',
            'Her denemeden sonra yanlış analizi',
            'Zaman stratejisi provası: ilk 16 soru 12 dk',
          ],
    });
  }

  return plan;
}

/** Hedefe ulaşmak için ne kadar yol kaldığını özetler. */
export function gapToTarget(
  stats: TypeStat[],
  profile: UserProfile,
): { current: number | null; needed: number; gap: number | null } {
  const current = projectedScore(stats);
  const needed = correctNeededFor(profile.targetScore);
  return {
    current,
    needed,
    gap: current === null ? null : Math.round((profile.targetScore - current) * 10) / 10,
  };
}
