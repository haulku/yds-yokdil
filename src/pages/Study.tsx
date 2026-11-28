import { useMemo, useState } from 'react';
import type { QuestionType } from '../types';
import { useStore } from '../store/useStore';
import { buildMockExam, selectQuestions } from '../engine/selector';
import { BLUEPRINT, EXAM_META, TYPE_LABEL, TYPE_SHORT } from '../data/examBlueprint';
import { LEAF_TOPICS } from '../data/topics';
import { bankSummary } from '../data/questions';
import { masteryPercent } from '../engine/mastery';
import { Badge, Button, Card, Empty, Meter, SectionTitle } from '../components/ui';

const FIELD_LABEL: Record<string, string> = {
  fen: 'Fen Bilimleri',
  saglik: 'Sağlık Bilimleri',
  sosyal: 'Sosyal Bilimler',
  genel: 'Genel / karma',
};

export function Study() {
  const startSession = useStore((s) => s.startSession);
  const attempts = useStore((s) => s.attempts);
  const mastery = useStore((s) => s.mastery);
  const flagged = useStore((s) => s.flagged);
  const profile = useStore((s) => s.profile);
  const allQuestions = useStore((s) => s.allQuestions);

  const pool = useMemo(() => allQuestions(), [allQuestions]);
  const counts = useMemo(() => bankSummary(pool), [pool]);

  // Profildeki alan 'genel' değilse o alanın parçaları öne çıkarılır.
  const preferFields = profile.field === 'genel' ? undefined : [profile.field];

  const [count, setCount] = useState(20);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string>('');

  function startAdaptive() {
    const qs = selectQuestions(pool, mastery, attempts, {
      count,
      types: selectedTypes.length ? selectedTypes : undefined,
      preferFields,
    });
    if (qs.length) startSession('practice', qs.map((q) => q.id));
    else alert('Bu seçimle uygun soru bulunamadı. Filtreleri genişletin.');
  }

  function startTopic() {
    if (!selectedTopic) return;
    const qs = selectQuestions(pool, mastery, attempts, {
      count,
      topicIds: [selectedTopic],
      preferFields,
    });
    if (qs.length) startSession('targeted', qs.map((q) => q.id));
    else alert('Bu konudan soru bulunamadı.');
  }

  function startExam() {
    const { questions, shortfall } = buildMockExam(pool, attempts, preferFields);
    if (questions.length === 0) return;
    if (shortfall.length > 0) {
      const lines = shortfall.map((s) => `• ${s.label}: ${s.missing} soru eksik`).join('\n');
      const ok = confirm(
        `Soru bankasında tam 80 soruluk deneme için yeterli soru yok.\n\n${lines}\n\n` +
          `${questions.length} soruluk kısaltılmış bir deneme başlatılsın mı? ` +
          `Süre orantılı olarak ayarlanacak.\n\n` +
          `Not: "Soru bankası" sekmesinden kendi sorularınızı JSON olarak ekleyebilirsiniz.`,
      );
      if (!ok) return;
    }
    const seconds = Math.round(
      (EXAM_META.totalMinutes * 60 * questions.length) / EXAM_META.totalQuestions,
    );
    startSession('exam', questions.map((q) => q.id), seconds);
  }

  function startFlagged() {
    if (flagged.length === 0) return;
    startSession('review', flagged);
  }

  function startWrongReview() {
    // Son 200 denemede yanlış yapılan, benzersiz sorular
    const wrongIds: string[] = [];
    const seen = new Set<string>();
    for (const a of [...attempts].reverse()) {
      if (a.correct || seen.has(a.questionId)) continue;
      seen.add(a.questionId);
      wrongIds.push(a.questionId);
      if (wrongIds.length >= 30) break;
    }
    if (wrongIds.length === 0) return;
    startSession('review', wrongIds);
  }

  const wrongCount = new Set(attempts.filter((a) => !a.correct).map((a) => a.questionId)).size;

  const typeList = Object.keys(TYPE_LABEL) as QuestionType[];

  return (
    <div className="flex flex-col gap-5">
      {/* Adaptif pratik */}
      <Card>
        <SectionTitle hint="Zayıf olduğunuz ve sınavda ağırlığı yüksek konulardan otomatik seçim yapar. Yanlış yaparsanız aynı konudan takviye sorusu önerir.">
          Adaptif pratik
        </SectionTitle>

        {preferFields && (
          <div className="mb-3 text-xs" style={{ color: 'var(--muted)' }}>
            Profiliniz <strong style={{ color: '#bcd0ff' }}>{FIELD_LABEL[profile.field]}</strong>{' '}
            olduğu için okuma ve cloze parçalarında bu alandaki metinler öne çıkarılıyor. Panel
            sekmesinden değiştirebilirsiniz.
          </div>
        )}

        <div className="mb-4">
          <div className="mb-2 text-xs" style={{ color: 'var(--muted)' }}>
            Soru tipi filtresi (boş bırakırsanız tüm tiplerden seçilir)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {typeList.map((t) => {
              const on = selectedTypes.includes(t);
              const available = counts[t] ?? 0;
              return (
                <button
                  key={t}
                  disabled={available === 0}
                  onClick={() =>
                    setSelectedTypes((s) => (on ? s.filter((x) => x !== t) : [...s, t]))
                  }
                  className="rounded-lg border px-2.5 py-1 text-xs transition-colors disabled:opacity-30"
                  style={{
                    background: on ? 'var(--accent-soft)' : 'var(--surface-2)',
                    borderColor: on ? 'var(--accent)' : 'var(--border)',
                    color: on ? '#bcd0ff' : 'var(--muted)',
                    cursor: available === 0 ? 'not-allowed' : 'pointer',
                  }}
                >
                  {TYPE_SHORT[t]} <span className="opacity-60">({available})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs" style={{ color: 'var(--muted)' }}>
              Soru sayısı
            </span>
            <input
              type="number"
              min={5}
              max={80}
              value={count}
              onChange={(e) => setCount(Number(e.target.value) || 20)}
              className="w-24 rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                background: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            />
          </label>
          <Button onClick={startAdaptive}>Başlat</Button>
          {selectedTypes.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => setSelectedTypes([])}>
              Filtreyi temizle
            </Button>
          )}
        </div>
      </Card>

      {/* Konu bazlı çalışma */}
      <Card>
        <SectionTitle hint="Belirli bir konuyu hedefleyerek çalışın. Ustalık yüzdeniz her konunun yanında görünür.">
          Konu bazlı çalışma
        </SectionTitle>
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-[260px] flex-1 flex-col gap-1.5">
            <span className="text-xs" style={{ color: 'var(--muted)' }}>
              Konu seçin
            </span>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
              style={{
                background: 'var(--surface-2)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              <option value="">— seçiniz —</option>
              {LEAF_TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} (ustalık %{masteryPercent(mastery[t.id])})
                </option>
              ))}
            </select>
          </label>
          <Button onClick={startTopic} disabled={!selectedTopic}>
            Bu konudan çöz
          </Button>
        </div>
      </Card>

      {/* Deneme sınavı */}
      <Card>
        <SectionTitle hint="ÖSYM'nin resmî sırasına sadık: 1–6 kelime, 7–16 dilbilgisi, 17–26 cloze, 27–36 cümle tamamlama, 37–42 çeviri, 43–62 okuma, 63–67 diyalog, 68–71 restatement, 72–75 paragraf tamamlama, 76–80 bozan cümle.">
          Deneme sınavı
        </SectionTitle>

        <div className="mb-4 overflow-hidden rounded-lg border" style={{ borderColor: 'var(--border)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--surface-2)' }}>
                <th className="px-3 py-2 text-left font-medium">Aralık</th>
                <th className="px-3 py-2 text-left font-medium">Bölüm</th>
                <th className="px-3 py-2 text-right font-medium">Soru</th>
                <th className="px-3 py-2 text-right font-medium">Bankada</th>
              </tr>
            </thead>
            <tbody>
              {BLUEPRINT.map((s) => {
                const types = Array.isArray(s.type) ? s.type : [s.type];
                const have = types.reduce((n, t) => n + (counts[t] ?? 0), 0);
                const need = s.to - s.from + 1;
                return (
                  <tr key={`${s.from}-${s.to}`} style={{ borderTop: '1px solid var(--border)' }}>
                    <td className="px-3 py-1.5 tabular-nums" style={{ color: 'var(--muted)' }}>
                      {s.from}–{s.to}
                    </td>
                    <td className="px-3 py-1.5">{s.label}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums">{need}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums">
                      <span style={{ color: have >= need ? 'var(--ok)' : 'var(--warn)' }}>{have}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={startExam}>Denemeyi başlat</Button>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            Deneme modunda çözümler gizlenir, süre geri sayar, soru haritası açılır.
          </span>
        </div>
      </Card>

      {/* Tekrar */}
      <Card>
        <SectionTitle hint="Hata günlüğü, unutma eğrisinin en dik noktasında tekrar yapmanızı sağlar.">
          Tekrar oturumları
        </SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          <div
            className="rounded-lg p-4"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="text-sm font-medium">Yanlış yaptıklarım</span>
              <Badge tone={wrongCount > 0 ? 'bad' : 'ok'}>{wrongCount}</Badge>
            </div>
            <p className="mb-3 text-xs" style={{ color: 'var(--muted)' }}>
              Daha önce yanlış yaptığınız soruları (en fazla 30) yeniden çözün.
            </p>
            <Button size="sm" variant="ghost" onClick={startWrongReview} disabled={wrongCount === 0}>
              Başlat
            </Button>
          </div>

          <div
            className="rounded-lg p-4"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="text-sm font-medium">★ İşaretlediklerim</span>
              <Badge tone="accent">{flagged.length}</Badge>
            </div>
            <p className="mb-3 text-xs" style={{ color: 'var(--muted)' }}>
              Oturum sırasında yıldızladığınız sorular.
            </p>
            <Button size="sm" variant="ghost" onClick={startFlagged} disabled={flagged.length === 0}>
              Başlat
            </Button>
          </div>
        </div>
      </Card>

      {/* Bölüm bazlı ustalık özeti */}
      <Card>
        <SectionTitle>Soru tipi bazında durumunuz</SectionTitle>
        {attempts.length === 0 ? (
          <Empty>Henüz soru çözmediniz. Yukarıdaki modlardan biriyle başlayın.</Empty>
        ) : (
          <div className="flex flex-col gap-2.5">
            {typeList.map((t) => {
              const rel = attempts.filter((a) => {
                const q = pool.find((x) => x.id === a.questionId);
                return q?.type === t;
              });
              const correct = rel.filter((a) => a.correct).length;
              const pct = rel.length ? Math.round((correct / rel.length) * 100) : 0;
              return (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-44 shrink-0 text-sm" style={{ color: 'var(--muted)' }}>
                    {TYPE_LABEL[t]}
                  </div>
                  <div className="flex-1">
                    <Meter
                      value={correct}
                      max={Math.max(1, rel.length)}
                      tone={rel.length === 0 ? 'accent' : pct >= 70 ? 'ok' : pct >= 50 ? 'warn' : 'bad'}
                    />
                  </div>
                  <div className="w-20 shrink-0 text-right text-sm tabular-nums">
                    {rel.length === 0 ? '—' : `${correct}/${rel.length}`}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className="mt-3 text-xs" style={{ color: 'var(--muted)' }}>
          Hedef puanınız {profile.targetScore}. Bölüm hedefleri için Plan sekmesine bakın.
        </p>
      </Card>
    </div>
  );
}
