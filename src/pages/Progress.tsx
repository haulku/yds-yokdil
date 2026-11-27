import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { statsByType, projectedScore, priorities } from '../engine/scoring';
import { TYPE_LABEL, toScore } from '../data/examBlueprint';
import { LEAF_TOPICS, TOPIC_BY_ID } from '../data/topics';
import { masteryPercent } from '../engine/mastery';
import { Badge, Card, Empty, Meter, SectionTitle, Stat } from '../components/ui';

function fmtDate(ms: number): string {
  return new Date(ms).toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const MODE_LABEL: Record<string, string> = {
  diagnostic: 'Tanı testi',
  practice: 'Adaptif pratik',
  targeted: 'Hedefli çalışma',
  exam: 'Deneme sınavı',
  review: 'Tekrar',
};

export function Progress() {
  const attempts = useStore((s) => s.attempts);
  const sessions = useStore((s) => s.sessions);
  const mastery = useStore((s) => s.mastery);
  const profile = useStore((s) => s.profile);
  const questionById = useStore((s) => s.questionById);

  const byId = useMemo(() => questionById(), [questionById]);
  const stats = useMemo(() => statsByType(attempts, byId), [attempts, byId]);
  const projected = projectedScore(stats);
  const ranked = priorities(mastery, 100);

  if (attempts.length === 0) {
    return <Empty>Henüz veri yok. Birkaç soru çözdükten sonra buradaki grafikler dolmaya başlar.</Empty>;
  }

  const exams = sessions.filter((s) => s.mode === 'exam');

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat
          label="Tahmini sınav puanı"
          value={projected ?? '—'}
          sub={`hedef ${profile.targetScore}`}
          tone={projected === null ? undefined : projected >= profile.targetScore ? 'ok' : 'warn'}
        />
        <Stat
          label="Toplam çözülen"
          value={attempts.length}
          sub={`${attempts.filter((a) => a.correct).length} doğru`}
        />
        <Stat
          label="Ortalama süre"
          value={`${Math.round(attempts.reduce((s, a) => s + a.seconds, 0) / attempts.length)} sn`}
          sub="soru başına"
        />
      </div>

      {/* Bölüm bazlı projeksiyon */}
      <Card>
        <SectionTitle hint="Mevcut doğruluk oranınız sınavdaki soru sayısıyla çarpılarak her bölümden beklenen doğru sayısı hesaplanır.">
          Bölüm bazlı performans ve sınav projeksiyonu
        </SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: 'var(--muted)' }}>
                <th className="px-2 py-2 text-left font-medium">Bölüm</th>
                <th className="px-2 py-2 text-right font-medium">Çözülen</th>
                <th className="px-2 py-2 text-right font-medium">Doğruluk</th>
                <th className="px-2 py-2 text-right font-medium">Ort. süre</th>
                <th className="px-2 py-2 text-right font-medium">Sınavda</th>
                <th className="px-2 py-2 text-right font-medium">Beklenen doğru</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s) => (
                <tr key={s.type} style={{ borderTop: '1px solid var(--border)' }}>
                  <td className="px-2 py-2">{TYPE_LABEL[s.type]}</td>
                  <td className="px-2 py-2 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                    {s.attempts || '—'}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums">
                    {s.attempts === 0 ? (
                      '—'
                    ) : (
                      <span
                        style={{
                          color:
                            s.accuracy >= 0.7
                              ? 'var(--ok)'
                              : s.accuracy >= 0.5
                                ? 'var(--warn)'
                                : 'var(--bad)',
                        }}
                      >
                        %{Math.round(s.accuracy * 100)}
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                    {s.avgSeconds ? `${s.avgSeconds} sn` : '—'}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                    {s.examCount}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums font-medium">
                    {s.attempts === 0 ? '—' : s.projectedCorrect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Konu ustalığı */}
      <Card>
        <SectionTitle hint="Ustalık, son cevaplara daha çok ağırlık veren bir ortalama ile hesaplanır; bir konuda tek doğru %100 yapmaz.">
          Konu bazlı ustalık
        </SectionTitle>
        <div className="grid gap-x-6 gap-y-2.5 md:grid-cols-2">
          {LEAF_TOPICS.map((t) => {
            const m = mastery[t.id];
            const pct = masteryPercent(m);
            const seen = m?.attempts ?? 0;
            return (
              <div key={t.id} className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">{t.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                    {seen === 0 ? 'hiç denenmedi' : `${seen} soru · kutu ${m.box}/5`}
                  </div>
                </div>
                <div className="w-24">
                  <Meter value={pct} tone={pct >= 70 ? 'ok' : pct >= 40 ? 'warn' : 'bad'} height={6} />
                </div>
                <div className="w-10 text-right text-xs tabular-nums" style={{ color: 'var(--muted)' }}>
                  {seen === 0 ? '—' : `%${pct}`}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Öncelik listesi */}
      <Card>
        <SectionTitle hint="Getiri = zayıflık × konunun ölçüldüğü bölümlerdeki soru sayısı. En üstteki konu en çok puan kazandırır.">
          Puan getirisine göre öncelik sırası
        </SectionTitle>
        <div className="flex flex-col gap-2">
          {ranked.slice(0, 10).map((p, i) => (
            <div key={p.topicId} className="flex items-center gap-3">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-xs font-bold"
                style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm">{p.name}</div>
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                  {TOPIC_BY_ID.get(p.topicId)?.summary}
                </div>
              </div>
              <Badge tone={p.estimatedGain > 2 ? 'bad' : p.estimatedGain > 1 ? 'warn' : 'ok'}>
                +{p.estimatedGain} puan
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Deneme geçmişi */}
      {exams.length > 0 && (
        <Card>
          <SectionTitle>Deneme sınavı geçmişi</SectionTitle>
          <div className="flex flex-col gap-2">
            {exams
              .slice()
              .reverse()
              .map((s) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center gap-3 rounded-lg p-3"
                  style={{ background: 'var(--surface-2)' }}
                >
                  <span className="text-sm" style={{ color: 'var(--muted)' }}>
                    {fmtDate(s.finishedAt)}
                  </span>
                  <span className="text-sm">
                    {s.correct}/{s.total} doğru
                  </span>
                  <Badge tone="accent">
                    {s.total === 80 ? `${toScore(s.correct)} puan` : `%${Math.round((s.correct / s.total) * 100)}`}
                  </Badge>
                  <span className="ml-auto text-xs" style={{ color: 'var(--muted)' }}>
                    {Math.round(s.seconds / 60)} dakika
                  </span>
                </div>
              ))}
          </div>
        </Card>
      )}

      {/* Oturum geçmişi */}
      <Card>
        <SectionTitle>Son oturumlar</SectionTitle>
        <div className="flex flex-col gap-1.5">
          {sessions
            .slice()
            .reverse()
            .slice(0, 15)
            .map((s) => (
              <div
                key={s.id}
                className="flex flex-wrap items-center gap-3 border-b py-2 text-sm last:border-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <span style={{ color: 'var(--muted)' }}>{fmtDate(s.finishedAt)}</span>
                <Badge>{MODE_LABEL[s.mode] ?? s.mode}</Badge>
                <span>
                  {s.correct}/{s.total}
                </span>
                <div className="w-24">
                  <Meter
                    value={s.correct}
                    max={Math.max(1, s.total)}
                    height={5}
                    tone={s.correct / Math.max(1, s.total) >= 0.7 ? 'ok' : 'warn'}
                  />
                </div>
                <span className="ml-auto text-xs" style={{ color: 'var(--muted)' }}>
                  {Math.round(s.seconds / 60)} dk
                </span>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
}
