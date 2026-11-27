import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { buildStudyPlan, recommendedWeeks, weeksUntil } from '../engine/scoring';
import { DIAGNOSTIC_TOTAL } from '../data/questions';
import { TOPIC_BY_ID } from '../data/topics';
import { BLUEPRINT, TYPE_SHORT, correctNeededFor } from '../data/examBlueprint';
import { Badge, Card, Empty, SectionTitle } from '../components/ui';

/** Hedef puana göre bölüm bazlı doğru dağılımı önerisi. */
function sectionTargets(targetScore: number) {
  const totalNeeded = correctNeededFor(targetScore);
  // Bölümlerin "öğrenilebilirlik" ağırlıkları: dilbilgisi ve diyalog en hızlı kazanılır,
  // paragraf tamamlama ve bozan cümle en pahalıdır.
  const ease: Record<string, number> = {
    'Kelime bilgisi': 0.95,
    Dilbilgisi: 1.15,
    'Cloze test – 1. parça': 1.0,
    'Cloze test – 2. parça': 1.0,
    'Cümle tamamlama': 1.0,
    Çeviri: 0.95,
    'Okuma parçaları (5 parça × 4 soru)': 1.0,
    'Diyalog tamamlama': 1.15,
    'Anlamca en yakın cümle': 1.05,
    'Paragraf tamamlama': 0.75,
    'Anlam bütünlüğünü bozan cümle': 0.85,
  };

  const rows = BLUEPRINT.map((s) => ({
    label: s.label,
    count: s.to - s.from + 1,
    weight: ease[s.label] ?? 1,
  }));

  const weightedTotal = rows.reduce((sum, r) => sum + r.count * r.weight, 0);
  const scale = totalNeeded / weightedTotal;

  return rows.map((r) => {
    const target = Math.min(r.count, Math.round(r.count * r.weight * scale));
    return { ...r, target, pct: Math.round((target / r.count) * 100) };
  });
}

export function Plan() {
  const profile = useStore((s) => s.profile);
  const mastery = useStore((s) => s.mastery);
  const sessions = useStore((s) => s.sessions);

  const diagnostic = useMemo(() => {
    const d = sessions.find((s) => s.mode === 'diagnostic');
    return d ? { correct: d.correct, total: d.total } : { correct: 0, total: 0 };
  }, [sessions]);

  const plan = useMemo(
    () => buildStudyPlan(mastery, profile, diagnostic),
    [mastery, profile, diagnostic],
  );

  const available = weeksUntil(profile.examDate);
  const ideal = recommendedWeeks(diagnostic.correct, diagnostic.total);
  const targets = sectionTargets(profile.targetScore);
  const totalTarget = targets.reduce((s, t) => s + t.target, 0);

  if (!profile.diagnosticDone) {
    return (
      <Empty>
        Plan, tanı testi sonucuna göre kişiselleştirilir. Önce Panel sekmesinden{' '}
        {DIAGNOSTIC_TOTAL} soruluk tanı testini çözün.
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <SectionTitle hint="Program uzunluğu tanı testi sonucunuzdan, faz dağılımı ise zayıf konularınızdan türetilmiştir.">
          Kişiselleştirilmiş program
        </SectionTitle>
        <div className="flex flex-wrap gap-6 text-sm">
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Tanı sonucu
            </div>
            <div className="text-lg font-semibold">
              {diagnostic.correct}/{diagnostic.total}
            </div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Önerilen süre
            </div>
            <div className="text-lg font-semibold">{ideal} hafta</div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Sınava kalan
            </div>
            <div className="text-lg font-semibold">
              {available === null ? 'tarih girilmedi' : `${available} hafta`}
            </div>
          </div>
          <div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Uygulanan plan
            </div>
            <div className="text-lg font-semibold">{plan.length} hafta</div>
          </div>
        </div>
        {available !== null && available < ideal && (
          <div
            className="mt-4 rounded-lg p-3 text-sm"
            style={{ background: '#2a2412', border: '1px solid #4a3c18', color: '#f0d9a8' }}
          >
            <strong>Dikkat:</strong> Sınava {available} hafta kaldı ama seviyeniz için {ideal}{' '}
            haftalık bir program öneriliyor. Plan sıkıştırıldı; günlük soru hedefini artırmanız
            veya bir sonraki sınav dönemini hedeflemeniz gerekebilir.
          </div>
        )}
      </Card>

      {/* Hedef puan dağılımı */}
      <Card>
        <SectionTitle
          hint={`${profile.targetScore} puan için ${correctNeededFor(profile.targetScore)} doğru gerekiyor. Aşağıdaki dağılım, bölümlerin öğrenilebilirliğine göre hesaplandı.`}
        >
          Hedef puan için bölüm dağılımı
        </SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: 'var(--muted)' }}>
                <th className="px-2 py-2 text-left font-medium">Bölüm</th>
                <th className="px-2 py-2 text-right font-medium">Soru</th>
                <th className="px-2 py-2 text-right font-medium">Hedef doğru</th>
                <th className="px-2 py-2 text-right font-medium">Oran</th>
              </tr>
            </thead>
            <tbody>
              {targets.map((t) => (
                <tr key={t.label} style={{ borderTop: '1px solid var(--border)' }}>
                  <td className="px-2 py-1.5">{t.label}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                    {t.count}
                  </td>
                  <td className="px-2 py-1.5 text-right tabular-nums font-medium">{t.target}</td>
                  <td className="px-2 py-1.5 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                    %{t.pct}
                  </td>
                </tr>
              ))}
              <tr style={{ borderTop: '2px solid var(--border)' }}>
                <td className="px-2 py-2 font-medium">Toplam</td>
                <td className="px-2 py-2 text-right tabular-nums">80</td>
                <td className="px-2 py-2 text-right tabular-nums font-semibold">{totalTarget}</td>
                <td className="px-2 py-2 text-right tabular-nums">%{Math.round((totalTarget / 80) * 100)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Haftalık plan */}
      <div className="flex flex-col gap-3">
        {plan.map((w) => (
          <Card key={w.index}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold"
                style={{ background: 'var(--accent-soft)', color: '#bcd0ff' }}
              >
                {w.index}
              </span>
              <span className="font-medium">{w.title}</span>
              <Badge
                tone={
                  w.phase === 'keskinlestirme'
                    ? 'ok'
                    : w.phase === 'yogunlasma'
                      ? 'accent'
                      : 'default'
                }
              >
                {w.phaseLabel}
              </Badge>
              <div className="ml-auto flex flex-wrap gap-1">
                {w.focusTypes.map((t) => (
                  <Badge key={t}>{TYPE_SHORT[t]}</Badge>
                ))}
              </div>
            </div>

            {w.topicIds.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {w.topicIds.map((id) => {
                  const t = TOPIC_BY_ID.get(id);
                  if (!t) return null;
                  return (
                    <span
                      key={id}
                      className="rounded-md px-2 py-1 text-xs"
                      style={{ background: 'var(--surface-2)', color: '#cfe0ff' }}
                    >
                      {t.name}
                    </span>
                  );
                })}
              </div>
            )}

            <ul className="flex flex-col gap-1 text-sm" style={{ color: 'var(--muted)' }}>
              {w.tasks.map((task, i) => (
                <li key={i} className="flex gap-2">
                  <span style={{ color: 'var(--accent)' }}>▸</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle>Günlük rutin şablonu</SectionTitle>
        <table className="w-full text-sm">
          <tbody>
            {[
              ['15 dk', 'Dünkü yanlışların tekrarı', 'Unutma eğrisinin en dik noktası'],
              ['20 dk', 'Yeni kelime (30 adet, aralıklı tekrar)', 'Kelime puanın ~%70\'ini belirliyor'],
              ['35 dk', 'Günün konusu + 15 soru', 'Konu ve uygulama aynı oturumda'],
              ['30 dk', 'Zamanlı okuma (2 parça)', 'Okuma = 25 puan'],
              ['20 dk', 'Karışık adaptif tekrar', 'Konular arası geçiş pratiği'],
            ].map(([time, task, why]) => (
              <tr key={task} style={{ borderTop: '1px solid var(--border)' }}>
                <td className="w-16 px-2 py-2 align-top tabular-nums" style={{ color: 'var(--accent)' }}>
                  {time}
                </td>
                <td className="px-2 py-2 align-top">{task}</td>
                <td className="px-2 py-2 align-top text-xs" style={{ color: 'var(--muted)' }}>
                  {why}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
