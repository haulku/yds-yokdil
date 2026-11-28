import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { DIAGNOSTIC_QUESTION_IDS, DIAGNOSTIC_TOTAL } from '../data/questions';
import { selectQuestions } from '../engine/selector';
import { gapToTarget, priorities, statsByType, weeksUntil } from '../engine/scoring';
import { EXAM_META, correctNeededFor } from '../data/examBlueprint';
import { Badge, Button, Card, Meter, SectionTitle, Stat } from '../components/ui';

export function Dashboard({ onNavigate }: { onNavigate: (t: 'calis' | 'plan' | 'ilerleme') => void }) {
  const profile = useStore((s) => s.profile);
  const startSession = useStore((s) => s.startSession);
  const attempts = useStore((s) => s.attempts);
  const mastery = useStore((s) => s.mastery);
  const sessions = useStore((s) => s.sessions);
  const allQuestions = useStore((s) => s.allQuestions);
  const questionById = useStore((s) => s.questionById);

  const byId = useMemo(() => questionById(), [questionById]);
  const pool = useMemo(() => allQuestions(), [allQuestions]);
  const stats = useMemo(() => statsByType(attempts, byId), [attempts, byId]);
  const gap = gapToTarget(stats, profile);
  const top = priorities(mastery, 4);
  const weeks = weeksUntil(profile.examDate);

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayCount = attempts.filter((a) => a.at >= todayStart.getTime()).length;

  function startDiagnostic() {
    startSession('diagnostic', DIAGNOSTIC_QUESTION_IDS);
  }

  function startDaily() {
    const qs = selectQuestions(pool, mastery, attempts, {
      count: profile.dailyGoal,
      preferFields: profile.field === 'genel' ? undefined : [profile.field],
    });
    if (qs.length > 0) startSession('practice', qs.map((q) => q.id));
  }

  /* --------------------------- Tanı testi yapılmadıysa --------------------------- */
  if (!profile.diagnosticDone) {
    return (
      <div className="flex flex-col gap-5">
        <Card>
          <h1 className="text-2xl font-semibold">Hoş geldiniz</h1>
          <p className="mt-2 text-[15px] leading-relaxed" style={{ color: '#d6dff2' }}>
            Bu uygulama ÖSYM'nin resmî YDS yapısına göre kurulmuştur:{' '}
            <strong>{EXAM_META.totalQuestions} soru</strong>,{' '}
            <strong>{EXAM_META.totalMinutes} dakika</strong>, 5 şık, yanlış doğruyu götürmez. Her
            sorunun ayrıntılı çözümü, çeldiricilerin neden elendiği ve arkasındaki kural
            birlikte verilir.
          </p>
          <p className="mt-3 text-sm" style={{ color: 'var(--muted)' }}>
            Başlamadan önce {DIAGNOSTIC_TOTAL} soruluk tanı testini çözün. 11 soru tipinin
            hepsinden örnek içerir ve size özel bir çalışma planı çıkarır. Yaklaşık 45 dakika sürer.
          </p>
          <div className="mt-5">
            <Button onClick={startDiagnostic}>Tanı testini başlat ({DIAGNOSTIC_TOTAL} soru)</Button>
          </div>
        </Card>

        <Card>
          <SectionTitle hint="Bu bilgiler plan uzunluğunu ve günlük hedefi belirler.">
            Önce birkaç ayar
          </SectionTitle>
          <ProfileForm />
        </Card>
      </div>
    );
  }

  /* --------------------------- Normal panel --------------------------- */
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          label="Tahmini puan"
          value={gap.current === null ? '—' : gap.current}
          sub={`hedef ${profile.targetScore} · ${correctNeededFor(profile.targetScore)} doğru gerekiyor`}
          tone={
            gap.current === null
              ? undefined
              : gap.current >= profile.targetScore
                ? 'ok'
                : gap.current >= profile.targetScore - 10
                  ? 'warn'
                  : 'bad'
          }
        />
        <Stat
          label="Çözülen soru"
          value={attempts.length}
          sub={`bugün ${todayCount} / hedef ${profile.dailyGoal}`}
        />
        <Stat
          label="Genel doğruluk"
          value={
            attempts.length === 0
              ? '—'
              : `%${Math.round((attempts.filter((a) => a.correct).length / attempts.length) * 100)}`
          }
          sub={`${sessions.length} oturum tamamlandı`}
        />
        <Stat
          label="Sınava kalan"
          value={weeks === null ? '—' : `${weeks} hafta`}
          sub={profile.examDate ? profile.examDate : 'sınav tarihi girilmedi'}
          tone={weeks !== null && weeks <= 2 ? 'warn' : undefined}
        />
      </div>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <div className="text-sm font-medium">Günlük hedef</div>
          <Badge tone={todayCount >= profile.dailyGoal ? 'ok' : 'default'}>
            {todayCount} / {profile.dailyGoal}
          </Badge>
        </div>
        <Meter
          value={todayCount}
          max={profile.dailyGoal}
          tone={todayCount >= profile.dailyGoal ? 'ok' : 'accent'}
          height={10}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={startDaily}>Günün pratiğini başlat ({profile.dailyGoal} soru)</Button>
          <Button variant="ghost" onClick={() => onNavigate('calis')}>
            Diğer çalışma modları
          </Button>
        </div>
      </Card>

      <Card>
        <SectionTitle hint="Zayıflık × sınavdaki ağırlık formülüyle hesaplanır; en çok puan getirecek konu en üsttedir.">
          Şimdi neye çalışmalısınız
        </SectionTitle>
        <div className="flex flex-col gap-3">
          {top.map((p) => (
            <div key={p.topicId} className="flex flex-wrap items-center gap-3">
              <div className="min-w-[180px] flex-1">
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>
                  {p.reason}
                </div>
              </div>
              <div className="w-28">
                <Meter
                  value={p.mastery}
                  tone={p.mastery >= 70 ? 'ok' : p.mastery >= 40 ? 'warn' : 'bad'}
                />
                <div className="mt-1 text-right text-[11px]" style={{ color: 'var(--muted)' }}>
                  ustalık %{p.mastery}
                </div>
              </div>
              <Badge tone="accent">+{p.estimatedGain} puan</Badge>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('plan')}>
            Haftalık planı gör
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('ilerleme')}>
            Ayrıntılı ilerleme
          </Button>
        </div>
      </Card>

      <Card>
        <SectionTitle>Ayarlar</SectionTitle>
        <ProfileForm />
      </Card>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm" style={{ color: 'var(--muted)' }}>
            Tanı testini yeniden çözmek veya tüm ilerlemeyi sıfırlamak isterseniz:
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={startDiagnostic}>
              Tanı testini tekrarla
            </Button>
            <ResetButton />
          </div>
        </div>
      </Card>
    </div>
  );

  function ResetButton() {
    const reset = useStore((s) => s.resetProgress);
    return (
      <Button
        size="sm"
        variant="danger"
        onClick={() => {
          if (confirm('Tüm cevaplar, ustalık skorları ve oturum geçmişi silinecek. Emin misiniz?')) {
            reset();
          }
        }}
      >
        İlerlemeyi sıfırla
      </Button>
    );
  }
}

/* ------------------------------------------------------------------ */

function ProfileForm() {
  const profile = useStore((s) => s.profile);
  const setProfile = useStore((s) => s.setProfile);

  const field =
    'w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[var(--accent)]';
  const style = { background: 'var(--surface-2)', borderColor: 'var(--border)', color: 'var(--text)' };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          Sınav
        </span>
        <select
          className={field}
          style={style}
          value={profile.exam}
          onChange={(e) => setProfile({ exam: e.target.value as 'YDS' | 'YOKDIL' })}
        >
          <option value="YDS">YDS</option>
          <option value="YOKDIL">YÖKDİL</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          {profile.exam === 'YOKDIL' ? 'YÖKDİL alanı' : 'Metin ağırlığı'}
        </span>
        <select
          className={field}
          style={style}
          value={profile.field}
          onChange={(e) => setProfile({ field: e.target.value as typeof profile.field })}
        >
          <option value="genel">Genel / karma</option>
          <option value="fen">Fen Bilimleri</option>
          <option value="saglik">Sağlık Bilimleri</option>
          <option value="sosyal">Sosyal Bilimler</option>
        </select>
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          Hedef puan
        </span>
        <input
          type="number"
          min={30}
          max={100}
          className={field}
          style={style}
          value={profile.targetScore}
          onChange={(e) => setProfile({ targetScore: Number(e.target.value) || 70 })}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          Sınav tarihi
        </span>
        <input
          type="date"
          className={field}
          style={style}
          value={profile.examDate ?? ''}
          onChange={(e) => setProfile({ examDate: e.target.value || null })}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          Günlük soru hedefi
        </span>
        <input
          type="number"
          min={5}
          max={120}
          className={field}
          style={style}
          value={profile.dailyGoal}
          onChange={(e) => setProfile({ dailyGoal: Number(e.target.value) || 25 })}
        />
      </label>
    </div>
  );
}
