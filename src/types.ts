/**
 * Uygulamanın tüm veri modeli.
 * Soru tipleri ve numara aralıkları, ÖSYM 2026-YDS/2 İngilizce temel soru
 * kitapçığından (22 Kasım 2026) doğrulanmıştır.
 */

export type Choice = 'A' | 'B' | 'C' | 'D' | 'E';

export const CHOICES: Choice[] = ['A', 'B', 'C', 'D', 'E'];

/** Sınavdaki 11 soru tipi. */
export type QuestionType =
  | 'vocabulary' //        1 – 6   Kelime bilgisi
  | 'grammar' //           7 – 16  Dilbilgisi
  | 'cloze' //            17 – 26  Cloze test (2 parça)
  | 'sentence-completion' // 27 – 36  Cümle tamamlama
  | 'translation-en-tr' // 37 – 42  Çeviri (İngilizce → Türkçe)
  | 'translation-tr-en' // 37 – 42  Çeviri (Türkçe → İngilizce)
  | 'reading' //          43 – 62  Okuma parçaları (5 × 4)
  | 'dialogue' //         63 – 67  Diyalog tamamlama
  | 'restatement' //      68 – 71  Anlamca en yakın cümle
  | 'paragraph-completion' // 72 – 75  Paragraf tamamlama
  | 'irrelevant-sentence'; // 76 – 80  Anlam bütünlüğünü bozan cümle

/** Zorluk: 1 = kolay … 5 = çok zor. */
export type Difficulty = 1 | 2 | 3 | 4 | 5;

/** Okuma sorularının alt tipi — hedefli pratik için. */
export type ReadingSkill =
  | 'main-idea'
  | 'detail'
  | 'inference'
  | 'reference'
  | 'vocabulary-in-context'
  | 'author-attitude';

export interface Option {
  id: Choice;
  text: string;
}

export interface VocabNote {
  term: string;
  meaning: string;
  /** Varsa sık kullanılan eş dizim (collocation). */
  collocation?: string;
}

/**
 * Bir sorunun tam çözümü. Amaç "cevap C" demek değil, doğru cevaba giden
 * düşünme adımlarını göstermek.
 */
export interface Explanation {
  /** Bu soru tipine nasıl yaklaşılır — çözüm stratejisi, adım adım. */
  strategy: string;
  /** Doğru cevabın gerekçesi. */
  why: string;
  /** Her yanlış şıkkın neden elendiği. Anahtar = şık harfi. */
  distractors: Partial<Record<Choice, string>>;
  /** Arkasındaki dilbilgisi/anlam kuralı. */
  rule?: string;
  /** Cümlenin veya kilit bölümün Türkçe karşılığı. */
  translation?: string;
  /** Sorudan çıkarılacak kelime notları. */
  vocab?: VocabNote[];
  /** Sınavda bu kalıba dair pratik uyarı. */
  tip?: string;
}

/** Cloze ve okuma sorularının bağlı olduğu metin. */
export interface Passage {
  id: string;
  kind: 'cloze' | 'reading' | 'paragraph' | 'irrelevant';
  title: string;
  /** Cloze metinlerinde boşluklar `(17)` biçiminde numaralandırılır. */
  text: string;
  /** YÖKDİL alan etiketi — alan odaklı pratik için. */
  field?: 'fen' | 'saglik' | 'sosyal' | 'genel';
  /** Yaklaşık kelime sayısı (süre hesabı için). */
  wordCount?: number;
}

export interface Question {
  id: string;
  type: QuestionType;
  /** Bağlı olduğu konu kimlikleri (topics.ts). */
  topicIds: string[];
  difficulty: Difficulty;
  /** Cloze / okuma soruları için metin kimliği. */
  passageId?: string;
  /** Okuma sorusunun alt becerisi. */
  readingSkill?: ReadingSkill;
  /** Soru kökü. Cloze'da yalnızca boşluk numarası olabilir. */
  stem: string;
  options: Option[];
  answer: Choice;
  explanation: Explanation;
  /** Bu soru için hedeflenen çözüm süresi (saniye). */
  targetSeconds: number;
  /** Kaynak: özgün mü, kullanıcı tarafından mı eklendi. */
  source?: 'original' | 'imported';
}

/** Konu taksonomisi düğümü. */
export interface Topic {
  id: string;
  name: string;
  /** Üst konu kimliği (yoksa kök konudur). */
  parentId?: string;
  /** Bu konunun ağırlıklı olarak hangi soru tiplerinde ölçüldüğü. */
  types: QuestionType[];
  /** Kısa açıklama — konu kartında gösterilir. */
  summary: string;
  /** Konuyu anlatan madde madde özet. */
  notes?: string[];
}

/** Sınav planı: hangi numara aralığı hangi tip. */
export interface BlueprintSection {
  from: number;
  to: number;
  type: QuestionType | QuestionType[];
  label: string;
  /** ÖSYM kitapçığındaki İngilizce yönerge. */
  instruction: string;
  /** Bu bölüm için hedeflenen toplam süre (dakika). */
  targetMinutes: number;
}

/* ------------------------------------------------------------------ */
/* Kullanıcı ilerleme verisi                                           */
/* ------------------------------------------------------------------ */

export interface AttemptRecord {
  questionId: string;
  /** Kullanıcının işaretlediği şık; boş bırakıldıysa null. */
  given: Choice | null;
  correct: boolean;
  /** Harcanan süre (saniye). */
  seconds: number;
  /** Unix ms. */
  at: number;
  /** Hangi modda çözüldü. */
  mode: SessionMode;
}

export type SessionMode = 'diagnostic' | 'practice' | 'targeted' | 'exam' | 'review';

/**
 * Konu bazlı ustalık. Leitner kutusu + üstel ağırlıklı doğruluk.
 */
export interface TopicMastery {
  topicId: string;
  attempts: number;
  correct: number;
  /** Üstel ağırlıklı hareketli doğruluk (0–1). Son cevaplar daha ağırlıklı. */
  ewma: number;
  /** Leitner kutusu 0–5. Yükseldikçe tekrar aralığı uzar. */
  box: number;
  /** Son görülme zamanı (unix ms). */
  lastSeen: number;
  /** Bir sonraki tekrarın zamanı (unix ms). */
  dueAt: number;
  /** Üst üste doğru sayısı. */
  streak: number;
}

export interface SessionSummary {
  id: string;
  mode: SessionMode;
  startedAt: number;
  finishedAt: number;
  total: number;
  correct: number;
  /** Tipe göre doğru/toplam. */
  byType: Partial<Record<QuestionType, { correct: number; total: number }>>;
  /** Toplam süre (saniye). */
  seconds: number;
}

export interface UserProfile {
  /** Hedef puan (0–100). */
  targetScore: number;
  /** Sınav tarihi (ISO yyyy-mm-dd) — geri sayım ve plan uzunluğu için. */
  examDate: string | null;
  /** Hangi sınava hazırlanılıyor. */
  exam: 'YDS' | 'YOKDIL';
  /** YÖKDİL alanı. */
  field: 'fen' | 'saglik' | 'sosyal' | 'genel';
  /** Tanı testi tamamlandı mı. */
  diagnosticDone: boolean;
  /** Günlük soru hedefi. */
  dailyGoal: number;
}
