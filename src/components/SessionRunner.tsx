import { useEffect, useMemo, useRef, useState } from 'react';
import type { Choice, SessionSummary } from '../types';
import { useStore } from '../store/useStore';
import { followUpQuestions } from '../engine/selector';
import { TYPE_LABEL, toScore } from '../data/examBlueprint';
import { QuestionView } from './QuestionView';
import { Badge, Button, Card, Markdownish, Meter } from './ui';

function fmt(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function SessionRunner({ onFinish }: { onFinish: (s: SessionSummary) => void }) {
  const active = useStore((s) => s.active);
  const answer = useStore((s) => s.answer);
  const next = useStore((s) => s.next);
  const prev = useStore((s) => s.prev);
  const goTo = useStore((s) => s.goTo);
  const tick = useStore((s) => s.tick);
  const finishSession = useStore((s) => s.finishSession);
  const abandonSession = useStore((s) => s.abandonSession);
  const appendQuestions = useStore((s) => s.appendQuestions);
  const toggleFlag = useStore((s) => s.toggleFlag);
  const flagged = useStore((s) => s.flagged);
  const attempts = useStore((s) => s.attempts);
  const mastery = useStore((s) => s.mastery);
  const allQuestions = useStore((s) => s.allQuestions);
  const questionById = useStore((s) => s.questionById);

  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());
  const [followUpOffered, setFollowUpOffered] = useState<Set<string>>(new Set());
  const [followUpEmpty, setFollowUpEmpty] = useState<Set<string>>(new Set());

  const byId = useMemo(() => questionById(), [questionById]);
  const pool = useMemo(() => allQuestions(), [allQuestions]);

  const qid = active?.questionIds[active.index];
  const question = qid ? byId.get(qid) : undefined;

  // Soru değiştiğinde süre sayacını sıfırla
  useEffect(() => {
    startRef.current = Date.now();
    setElapsed(0);
  }, [qid]);

  // Saniye sayacı + deneme modunda geri sayım
  useEffect(() => {
    const id = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startRef.current) / 1000));
      if (active?.secondsLeft !== undefined) tick();
    }, 1000);
    return () => clearInterval(id);
  }, [active?.secondsLeft, tick]);

  // Süre dolunca sınavı otomatik bitir
  useEffect(() => {
    if (active?.secondsLeft === 0) {
      const s = finishSession();
      if (s) onFinish(s);
    }
  }, [active?.secondsLeft, finishSession, onFinish]);

  // Klavye kısayolları: A–E ile işaretle, ok tuşlarıyla gezin
  useEffect(() => {
    function onKey(ev: KeyboardEvent) {
      if (!active || !question) return;
      const key = ev.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
        // Sınav ve tanı testinde çözüm açılmadığı için şık değiştirilebilir.
        const changeable = active.mode === 'exam' || active.mode === 'diagnostic';
        if (active.answers[question.id] === undefined || changeable) {
          handleAnswer(key as Choice);
        }
      } else if (ev.key === 'ArrowRight') next();
      else if (ev.key === 'ArrowLeft') prev();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, question]);

  if (!active || !question) return null;

  const isExam = active.mode === 'exam';
  // Tanı testi de bir ölçümdür: çözümler oturum sonunda gösterilir, takviye eklenmez.
  const isMeasured = isExam || active.mode === 'diagnostic';
  const given = active.answers[question.id];
  const answered = given !== undefined;
  const wrong = answered && given !== question.answer;

  function handleAnswer(c: Choice) {
    answer(question!.id, c, (Date.now() - startRef.current) / 1000);
  }

  function addFollowUps() {
    const extras = followUpQuestions(
      pool,
      question!,
      attempts,
      mastery,
      2,
      active!.questionIds,
    );
    if (extras.length > 0) appendQuestions(extras.map((q) => q.id));
    else setFollowUpEmpty((s) => new Set(s).add(question!.id));
    setFollowUpOffered((s) => new Set(s).add(question!.id));
  }

  function handleFinish() {
    const s = finishSession();
    if (s) onFinish(s);
  }

  const answeredCount = Object.keys(active.answers).length;
  const isLast = active.index === active.questionIds.length - 1;
  const isFollowUp = active.followUpAdded.includes(question.id);

  return (
    <div>
      {/* Üst çubuk */}
      <Card className="mb-4" pad={false}>
        <div className="flex flex-wrap items-center gap-3 p-3">
          <Badge tone="accent">
            {active.mode === 'exam'
              ? 'Deneme sınavı'
              : active.mode === 'diagnostic'
                ? 'Tanı testi'
                : active.mode === 'targeted'
                  ? 'Hedefli çalışma'
                  : active.mode === 'review'
                    ? 'Hata günlüğü'
                    : 'Adaptif pratik'}
          </Badge>

          <div className="min-w-[140px] flex-1">
            <Meter value={answeredCount} max={active.questionIds.length} />
          </div>

          <span className="text-sm tabular-nums" style={{ color: 'var(--muted)' }}>
            {answeredCount}/{active.questionIds.length} cevaplandı
          </span>

          {active.secondsLeft !== undefined ? (
            <Badge tone={active.secondsLeft < 600 ? 'bad' : 'default'}>
              ⏱ {fmt(active.secondsLeft)}
            </Badge>
          ) : (
            <Badge tone={elapsed > question.targetSeconds * 1.5 ? 'warn' : 'default'}>
              ⏱ {fmt(elapsed)} / {question.targetSeconds} sn
            </Badge>
          )}

          <Button size="sm" variant="ghost" onClick={() => toggleFlag(question.id)}>
            {flagged.includes(question.id) ? '★ İşaretli' : '☆ İşaretle'}
          </Button>
          <Button size="sm" variant="danger" onClick={abandonSession}>
            Bırak
          </Button>
        </div>
      </Card>

      {isFollowUp && (
        <div
          className="mb-4 rounded-lg p-3 text-sm"
          style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent)' }}
        >
          <strong>Takviye sorusu.</strong> Bu soru, az önce zorlandığınız konuyu pekiştirmek için eklendi.
        </div>
      )}

      <QuestionView
        question={question}
        index={active.index}
        total={active.questionIds.length}
        given={given}
        revealed={active.revealed}
        onAnswer={handleAnswer}
        hideExplanation={isMeasured}
        canChange={isMeasured}
      />

      {isMeasured && answered && (
        <div className="mt-2 text-xs" style={{ color: 'var(--muted)' }}>
          Başka bir şıkka dokunarak cevabınızı değiştirebilirsiniz. Çözümler oturum sonunda açılır.
        </div>
      )}

      {/* Yanlış cevaptan sonra takviye önerisi */}
      {followUpEmpty.has(question.id) && (
        <div className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>
          Bu konudan bankada başka soru kalmadı. Konu anlatımını "Konular" sekmesinden
          tekrar okuyabilir, kendi sorularınızı "Soru bankası" sekmesinden ekleyebilirsiniz.
        </div>
      )}

      {wrong && !isMeasured && !followUpOffered.has(question.id) && (
        <Card className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <strong>Bu konuyu pekiştirelim mi?</strong>
              <div style={{ color: 'var(--muted)' }}>
                Aynı konudan iki soru daha ekleyip oturumun sonunda sorabilirim.
              </div>
            </div>
            <Button size="sm" onClick={addFollowUps}>
              + 2 takviye sorusu ekle
            </Button>
          </div>
        </Card>
      )}

      {/* Alt gezinme */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button variant="ghost" onClick={prev} disabled={active.index === 0}>
          ← Önceki
        </Button>
        {!isLast ? (
          <Button onClick={next}>Sonraki →</Button>
        ) : (
          <Button onClick={handleFinish}>Oturumu bitir</Button>
        )}
        <div className="ml-auto text-xs" style={{ color: 'var(--muted)' }}>
          Kısayol: A–E ile işaretle · ← → ile gezin
        </div>
      </div>

      {/* Deneme modunda soru haritası */}
      {isExam && (
        <Card className="mt-5">
          <div className="mb-2 text-sm font-medium">Soru haritası</div>
          <div className="flex flex-wrap gap-1.5">
            {active.questionIds.map((id, i) => {
              const done = active.answers[id] !== undefined;
              const isCur = i === active.index;
              return (
                <button
                  key={id}
                  onClick={() => goTo(i)}
                  className="h-8 w-8 rounded-md text-xs font-medium transition-colors"
                  style={{
                    background: isCur ? 'var(--accent)' : done ? 'var(--accent-soft)' : 'var(--surface-2)',
                    color: isCur ? '#071024' : done ? '#a8c2ff' : 'var(--muted)',
                    border: `1px solid ${isCur ? 'var(--accent)' : 'var(--border)'}`,
                    cursor: 'pointer',
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Oturum sonu özeti                                                   */
/* ------------------------------------------------------------------ */

export function SessionResult({
  summary,
  onClose,
  onReviewWrong,
}: {
  summary: SessionSummary;
  onClose: () => void;
  onReviewWrong: () => void;
}) {
  const attempts = useStore((s) => s.attempts);
  const questionById = useStore((s) => s.questionById);
  const byId = useMemo(() => questionById(), [questionById]);

  const sessionAttempts = attempts.filter(
    (a) => a.at >= summary.startedAt && a.at <= summary.finishedAt + 1000,
  );
  const wrongOnes = sessionAttempts.filter((a) => !a.correct);

  const pct = summary.total > 0 ? Math.round((summary.correct / summary.total) * 100) : 0;
  const tone = pct >= 75 ? 'ok' : pct >= 50 ? 'warn' : 'bad';

  return (
    <div>
      <Card className="mb-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="text-xs uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
              Sonuç
            </div>
            <div
              className="text-4xl font-semibold"
              style={{
                color: tone === 'ok' ? 'var(--ok)' : tone === 'warn' ? 'var(--warn)' : 'var(--bad)',
              }}
            >
              {summary.correct}/{summary.total}
            </div>
            <div className="text-sm" style={{ color: 'var(--muted)' }}>
              %{pct} doğruluk
            </div>
          </div>

          {summary.mode === 'exam' && (
            <div>
              <div className="text-xs uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
                Tahmini puan
              </div>
              <div className="text-4xl font-semibold">{toScore(summary.correct)}</div>
              <div className="text-sm" style={{ color: 'var(--muted)' }}>
                100 üzerinden
              </div>
            </div>
          )}

          <div>
            <div className="text-xs uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
              Süre
            </div>
            <div className="text-4xl font-semibold">{fmt(summary.seconds)}</div>
            <div className="text-sm" style={{ color: 'var(--muted)' }}>
              soru başına {summary.total ? Math.round(summary.seconds / summary.total) : 0} sn
            </div>
          </div>
        </div>
      </Card>

      <Card className="mb-4">
        <div className="mb-3 text-sm font-medium">Bölüm bazlı sonuç</div>
        <div className="flex flex-col gap-2.5">
          {Object.entries(summary.byType).map(([type, v]) => {
            const p = v.total ? Math.round((v.correct / v.total) * 100) : 0;
            return (
              <div key={type} className="flex items-center gap-3">
                <div className="w-44 shrink-0 text-sm" style={{ color: 'var(--muted)' }}>
                  {TYPE_LABEL[type as keyof typeof TYPE_LABEL]}
                </div>
                <div className="flex-1">
                  <Meter value={v.correct} max={v.total} tone={p >= 70 ? 'ok' : p >= 50 ? 'warn' : 'bad'} />
                </div>
                <div className="w-16 shrink-0 text-right text-sm tabular-nums">
                  {v.correct}/{v.total}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {wrongOnes.length > 0 && (
        <Card className="mb-4">
          <div className="mb-3 text-sm font-medium">
            Yanlış yapılan {wrongOnes.length} soru ve çözümleri
          </div>
          <div className="flex flex-col gap-4">
            {wrongOnes.map((a) => {
              const q = byId.get(a.questionId);
              if (!q) return null;
              return (
                <div
                  key={a.questionId}
                  className="rounded-lg p-3"
                  style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <Badge tone="bad">
                      {a.given ?? 'boş'} → doğrusu {q.answer}
                    </Badge>
                    <Badge>{TYPE_LABEL[q.type]}</Badge>
                  </div>
                  <div className="mb-2 text-sm" style={{ color: '#d6dff2' }}>
                    <Markdownish text={q.stem.length > 260 ? q.stem.slice(0, 260) + '…' : q.stem} />
                  </div>
                  <details>
                    <summary className="cursor-pointer text-sm" style={{ color: 'var(--accent)' }}>
                      Çözümü göster
                    </summary>
                    <div className="mt-2 text-sm" style={{ color: '#d6dff2' }}>
                      <Markdownish text={`**Doğru cevap ${q.answer}.** ${q.explanation.why}`} />
                      {q.explanation.rule && (
                        <div className="mt-2">
                          <Markdownish text={q.explanation.rule} />
                        </div>
                      )}
                    </div>
                  </details>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="flex gap-2">
        <Button onClick={onClose}>Panele dön</Button>
        {wrongOnes.length > 0 && (
          <Button variant="ghost" onClick={onReviewWrong}>
            Bu konulardan yeni sorular çöz
          </Button>
        )}
      </div>
    </div>
  );
}
