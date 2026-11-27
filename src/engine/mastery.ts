import type { AttemptRecord, Question, TopicMastery } from '../types';
import { LEAF_TOPICS } from '../data/topics';

/**
 * Konu ustalığı motoru.
 *
 * İki sinyali birleştirir:
 *  1. **EWMA doğruluk** — son cevaplar daha ağırlıklı hareketli ortalama.
 *     Böylece "3 ay önce 20 doğru yapmıştım" geçmişi, bugünkü 2 yanlışı gizlemez.
 *  2. **Leitner kutusu** — aralıklı tekrar. Doğru cevap kutuyu yükseltir ve
 *     tekrar aralığını uzatır; yanlış cevap kutuyu sıfırlar.
 */

/** EWMA yumuşatma katsayısı. 0.3 ⇒ son cevap %30 ağırlıklı. */
const ALPHA = 0.3;

/** Leitner kutularının tekrar aralıkları (gün). */
const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 16, 35];

const DAY_MS = 24 * 60 * 60 * 1000;

export function emptyMastery(topicId: string): TopicMastery {
  return {
    topicId,
    attempts: 0,
    correct: 0,
    ewma: 0.5, // bilinmeyen = ortada varsay
    box: 0,
    lastSeen: 0,
    dueAt: 0,
    streak: 0,
  };
}

export function initMasteryMap(): Record<string, TopicMastery> {
  const map: Record<string, TopicMastery> = {};
  for (const t of LEAF_TOPICS) map[t.id] = emptyMastery(t.id);
  return map;
}

/**
 * Bir cevabı işleyip ilgili konuların ustalığını günceller.
 * Soru birden çok konuya bağlıysa hepsi güncellenir.
 */
export function applyAttempt(
  map: Record<string, TopicMastery>,
  question: Question,
  correct: boolean,
  at: number = Date.now(),
): Record<string, TopicMastery> {
  const next = { ...map };

  for (const topicId of question.topicIds) {
    const prev = next[topicId] ?? emptyMastery(topicId);

    // Zor soruyu doğru yapmak daha çok, kolay soruyu yanlış yapmak daha çok etkiler.
    const difficultyWeight = correct
      ? 0.6 + question.difficulty * 0.1 // d1 → 0.7, d5 → 1.1
      : 1.4 - question.difficulty * 0.1; // d1 → 1.3, d5 → 0.9

    const alpha = Math.min(0.6, ALPHA * difficultyWeight);
    const ewma = prev.ewma + alpha * ((correct ? 1 : 0) - prev.ewma);

    const box = correct ? Math.min(5, prev.box + 1) : 0;
    const streak = correct ? prev.streak + 1 : 0;

    next[topicId] = {
      topicId,
      attempts: prev.attempts + 1,
      correct: prev.correct + (correct ? 1 : 0),
      ewma: Math.max(0, Math.min(1, ewma)),
      box,
      streak,
      lastSeen: at,
      dueAt: at + BOX_INTERVALS_DAYS[box] * DAY_MS,
    };
  }

  return next;
}

/**
 * Konunun "zayıflık" skoru (0–1). Yüksek = daha çok çalışılmalı.
 * Hiç denenmemiş konular 0.55 ile başlar: bilinmeyen, zayıf kadar değil ama
 * güçlü de değildir — keşfedilmeye değer.
 */
export function weakness(m: TopicMastery | undefined): number {
  if (!m || m.attempts === 0) return 0.55;
  const base = 1 - m.ewma;
  // Az denenmiş konularda tahmine güven düşük → ortaya doğru çek.
  const confidence = Math.min(1, m.attempts / 6);
  return base * confidence + 0.55 * (1 - confidence);
}

/** Konunun tekrar zamanı geldi mi. */
export function isDue(m: TopicMastery | undefined, now: number = Date.now()): boolean {
  if (!m || m.attempts === 0) return true;
  return now >= m.dueAt;
}

/** Ustalık yüzdesi — arayüzde gösterilen 0–100 değeri. */
export function masteryPercent(m: TopicMastery | undefined): number {
  if (!m || m.attempts === 0) return 0;
  // Hem doğruluk hem de kaç kez görüldüğü sayılır: 1 doğru %100 değildir.
  const exposure = Math.min(1, m.attempts / 8);
  return Math.round(m.ewma * exposure * 100);
}

/** Denemelerden konu bazlı ustalığı sıfırdan hesaplar (içe aktarma / onarım için). */
export function rebuildMastery(
  attempts: AttemptRecord[],
  questionById: Map<string, Question>,
): Record<string, TopicMastery> {
  let map = initMasteryMap();
  for (const a of [...attempts].sort((x, y) => x.at - y.at)) {
    const q = questionById.get(a.questionId);
    if (!q) continue;
    map = applyAttempt(map, q, a.correct, a.at);
  }
  return map;
}
