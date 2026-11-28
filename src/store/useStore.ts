import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AttemptRecord,
  Choice,
  Question,
  SessionMode,
  SessionSummary,
  TopicMastery,
  UserProfile,
} from '../types';
import { QUESTIONS, QUESTION_BY_ID } from '../data/questions';
import { applyAttempt, initMasteryMap, rebuildMastery } from '../engine/mastery';

export interface ActiveSession {
  id: string;
  mode: SessionMode;
  questionIds: string[];
  /** Soru kimliğine göre verilen cevap. */
  answers: Record<string, Choice | null>;
  /** Soru kimliğine göre harcanan süre (saniye). */
  times: Record<string, number>;
  index: number;
  startedAt: number;
  /** Deneme modunda kalan süre (saniye). */
  secondsLeft?: number;
  /** Pratik modunda cevap verildikten sonra çözüm gösterildi mi. */
  revealed: boolean;
  /** Yanlış cevap sonrası eklenen takviye soruları. */
  followUpAdded: string[];
}

interface StoreState {
  profile: UserProfile;
  mastery: Record<string, TopicMastery>;
  attempts: AttemptRecord[];
  sessions: SessionSummary[];
  /** Kullanıcının kendi eklediği sorular. */
  customQuestions: Question[];
  /** Yanlış yapılıp işaretlenen sorular (hata günlüğü). */
  flagged: string[];
  active: ActiveSession | null;

  setProfile: (p: Partial<UserProfile>) => void;
  startSession: (mode: SessionMode, questionIds: string[], secondsLeft?: number) => void;
  answer: (questionId: string, choice: Choice | null, seconds: number) => void;
  reveal: () => void;
  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
  appendQuestions: (ids: string[]) => void;
  tick: () => void;
  finishSession: () => SessionSummary | null;
  abandonSession: () => void;
  toggleFlag: (questionId: string) => void;
  importQuestions: (qs: Question[]) => { added: number; skipped: number };
  removeCustomQuestions: () => void;
  resetProgress: () => void;
  allQuestions: () => Question[];
  questionById: () => Map<string, Question>;
}

const DEFAULT_PROFILE: UserProfile = {
  targetScore: 70,
  examDate: null,
  exam: 'YDS',
  field: 'genel',
  diagnosticDone: false,
  dailyGoal: 25,
};

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      profile: DEFAULT_PROFILE,
      mastery: initMasteryMap(),
      attempts: [],
      sessions: [],
      customQuestions: [],
      flagged: [],
      active: null,

      allQuestions: () => [...QUESTIONS, ...get().customQuestions],

      questionById: () => {
        const map = new Map(QUESTION_BY_ID);
        for (const q of get().customQuestions) map.set(q.id, q);
        return map;
      },

      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),

      startSession: (mode, questionIds, secondsLeft) =>
        set({
          active: {
            id: uid(),
            mode,
            questionIds,
            answers: {},
            times: {},
            index: 0,
            startedAt: Date.now(),
            secondsLeft,
            revealed: false,
            followUpAdded: [],
          },
        }),

      answer: (questionId, choice, seconds) => {
        const { active, mastery, attempts } = get();
        if (!active) return;

        const q = get().questionById().get(questionId);
        if (!q) return;

        const previous = active.answers[questionId];
        const already = previous !== undefined;
        // Çözüm açılan modlarda cevap kilitlenir; sınav ve tanı testinde
        // optik formdaki gibi şık değiştirilebilir.
        const changeable = active.mode === 'exam' || active.mode === 'diagnostic';
        if (already && (!changeable || previous === choice)) return;

        const correct = choice === q.answer;
        const record: AttemptRecord = {
          questionId,
          given: choice,
          correct,
          seconds: Math.max(1, Math.round(seconds)),
          at: Date.now(),
          mode: active.mode,
        };

        if (already) {
          // Bu oturumdaki eski kaydın yerine geçsin, istatistikler şişmesin.
          const kept = attempts.filter(
            (a) => !(a.questionId === questionId && a.at >= active.startedAt),
          );
          const nextAttempts = [...kept, record];
          set({
            attempts: nextAttempts,
            mastery: rebuildMastery(nextAttempts, get().questionById()),
            active: {
              ...active,
              answers: { ...active.answers, [questionId]: choice },
              times: { ...active.times, [questionId]: record.seconds },
            },
          });
          return;
        }

        set({
          attempts: [...attempts, record],
          mastery: applyAttempt(mastery, q, correct, record.at),
          active: {
            ...active,
            answers: { ...active.answers, [questionId]: choice },
            times: { ...active.times, [questionId]: record.seconds },
            // Deneme modunda çözüm gösterilmez, pratik modunda gösterilir.
            revealed: active.mode === 'exam' || active.mode === 'diagnostic' ? false : true,
          },
        });
      },

      reveal: () => {
        const { active } = get();
        if (active) set({ active: { ...active, revealed: true } });
      },

      goTo: (index) => {
        const { active } = get();
        if (!active) return;
        const i = Math.max(0, Math.min(active.questionIds.length - 1, index));
        const qid = active.questionIds[i];
        set({
          active: {
            ...active,
            index: i,
            revealed:
              active.mode !== 'exam' &&
              active.mode !== 'diagnostic' &&
              active.answers[qid] !== undefined,
          },
        });
      },

      next: () => get().goTo((get().active?.index ?? 0) + 1),
      prev: () => get().goTo((get().active?.index ?? 0) - 1),

      appendQuestions: (ids) => {
        const { active } = get();
        if (!active || ids.length === 0) return;
        const existing = new Set(active.questionIds);
        const fresh = ids.filter((i) => !existing.has(i));
        if (fresh.length === 0) return;
        set({
          active: {
            ...active,
            questionIds: [...active.questionIds, ...fresh],
            followUpAdded: [...active.followUpAdded, ...fresh],
          },
        });
      },

      tick: () => {
        const { active } = get();
        if (!active || active.secondsLeft === undefined) return;
        const left = active.secondsLeft - 1;
        set({ active: { ...active, secondsLeft: Math.max(0, left) } });
      },

      finishSession: () => {
        const { active, sessions, attempts } = get();
        if (!active) return null;

        const byId = get().questionById();
        const relevant = attempts.filter(
          (a) => a.at >= active.startedAt && active.questionIds.includes(a.questionId),
        );

        const byType: SessionSummary['byType'] = {};
        let correct = 0;
        let seconds = 0;
        for (const a of relevant) {
          const q = byId.get(a.questionId);
          if (!q) continue;
          const cur = byType[q.type] ?? { correct: 0, total: 0 };
          cur.total += 1;
          if (a.correct) {
            cur.correct += 1;
            correct += 1;
          }
          byType[q.type] = cur;
          seconds += a.seconds;
        }

        const summary: SessionSummary = {
          id: active.id,
          mode: active.mode,
          startedAt: active.startedAt,
          finishedAt: Date.now(),
          total: active.questionIds.length,
          correct,
          byType,
          seconds,
        };

        set({
          sessions: [...sessions, summary],
          active: null,
          profile:
            active.mode === 'diagnostic'
              ? { ...get().profile, diagnosticDone: true }
              : get().profile,
        });

        return summary;
      },

      abandonSession: () => set({ active: null }),

      toggleFlag: (questionId) =>
        set((s) => ({
          flagged: s.flagged.includes(questionId)
            ? s.flagged.filter((f) => f !== questionId)
            : [...s.flagged, questionId],
        })),

      importQuestions: (qs) => {
        const existing = new Set(get().allQuestions().map((q) => q.id));
        const added: Question[] = [];
        let skipped = 0;
        for (const q of qs) {
          if (existing.has(q.id)) {
            skipped++;
            continue;
          }
          existing.add(q.id);
          added.push({ ...q, source: 'imported' });
        }
        set({ customQuestions: [...get().customQuestions, ...added] });
        return { added: added.length, skipped };
      },

      removeCustomQuestions: () => set({ customQuestions: [] }),

      resetProgress: () =>
        set({
          mastery: initMasteryMap(),
          attempts: [],
          sessions: [],
          flagged: [],
          active: null,
          profile: { ...get().profile, diagnosticDone: false },
        }),
    }),
    {
      name: 'yds-yokdil-store-v1',
      version: 1,
      partialize: (s) => ({
        profile: s.profile,
        mastery: s.mastery,
        attempts: s.attempts,
        sessions: s.sessions,
        customQuestions: s.customQuestions,
        flagged: s.flagged,
        active: s.active,
      }),
      onRehydrateStorage: () => (state) => {
        // Soru bankası güncellendiğinde ustalık haritasını yeni konularla uyumla.
        if (!state) return;
        const base = initMasteryMap();
        const merged = { ...base, ...state.mastery };
        const byId = new Map(QUESTION_BY_ID);
        for (const q of state.customQuestions ?? []) byId.set(q.id, q);
        // Konu listesi değiştiyse ustalığı denemelerden yeniden kur.
        const knownTopics = Object.keys(base).length;
        const storedTopics = Object.keys(state.mastery ?? {}).length;
        state.mastery =
          storedTopics === knownTopics ? merged : rebuildMastery(state.attempts ?? [], byId);
      },
    },
  ),
);
