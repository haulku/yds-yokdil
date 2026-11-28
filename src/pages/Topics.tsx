import { useMemo, useState } from 'react';
import { useStore } from '../store/useStore';
import { LEAF_TOPICS, TOPICS, TOPIC_BY_ID } from '../data/topics';
import { masteryPercent } from '../engine/mastery';
import { selectQuestions } from '../engine/selector';
import { TYPE_SHORT } from '../data/examBlueprint';
import { Badge, Button, Card, Markdownish, Meter, SectionTitle } from '../components/ui';

export function Topics() {
  const mastery = useStore((s) => s.mastery);
  const attempts = useStore((s) => s.attempts);
  const startSession = useStore((s) => s.startSession);
  const allQuestions = useStore((s) => s.allQuestions);
  const profile = useStore((s) => s.profile);

  const pool = useMemo(() => allQuestions(), [allQuestions]);
  const [open, setOpen] = useState<string | null>(null);

  const roots = TOPICS.filter((t) => !t.parentId);

  function practice(topicId: string) {
    const qs = selectQuestions(pool, mastery, attempts, {
      count: 10,
      topicIds: [topicId],
      preferFields: profile.field === 'genel' ? undefined : [profile.field],
    });
    if (qs.length) startSession('targeted', qs.map((q) => q.id));
    else alert('Bu konudan henüz soru yok.');
  }

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <SectionTitle hint="Her konu kartı, o konunun sınavda nasıl ölçüldüğünü ve bilmeniz gereken kuralları içerir. Kartın altından doğrudan o konudan pratik başlatabilirsiniz.">
          Konu anlatımları
        </SectionTitle>
        <div className="text-sm" style={{ color: 'var(--muted)' }}>
          {LEAF_TOPICS.length} konu · {pool.length} soru bankada
        </div>
      </Card>

      {roots.map((root) => {
        const children = TOPICS.filter((t) => t.parentId === root.id);
        return (
          <div key={root.id}>
            <div className="mb-2 flex items-baseline gap-2">
              <h2 className="text-lg font-semibold">{root.name}</h2>
              <span className="text-xs" style={{ color: 'var(--muted)' }}>
                {root.summary}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {children.map((t) => {
                const m = mastery[t.id];
                const pct = masteryPercent(m);
                const isOpen = open === t.id;
                const count = pool.filter((q) => q.topicIds.includes(t.id)).length;

                return (
                  <Card key={t.id} pad={false}>
                    <button
                      onClick={() => setOpen(isOpen ? null : t.id)}
                      className="flex w-full flex-wrap items-center gap-3 p-4 text-left"
                      style={{ cursor: 'pointer', background: 'transparent' }}
                    >
                      <span style={{ color: 'var(--muted)' }}>{isOpen ? '▾' : '▸'}</span>
                      <div className="min-w-[200px] flex-1">
                        <div className="text-sm font-medium">{t.name}</div>
                        <div className="text-xs" style={{ color: 'var(--muted)' }}>
                          {t.summary}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {t.types.slice(0, 3).map((ty) => (
                          <Badge key={ty}>{TYPE_SHORT[ty]}</Badge>
                        ))}
                      </div>
                      <div className="w-24">
                        <Meter
                          value={pct}
                          height={6}
                          tone={pct >= 70 ? 'ok' : pct >= 40 ? 'warn' : 'bad'}
                        />
                        <div className="mt-1 text-right text-[11px]" style={{ color: 'var(--muted)' }}>
                          {m?.attempts ? `%${pct}` : 'denenmedi'}
                        </div>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t px-4 pb-4 pt-3" style={{ borderColor: 'var(--border)' }}>
                        {t.notes && t.notes.length > 0 ? (
                          <ul className="flex flex-col gap-2.5">
                            {t.notes.map((n, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span
                                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold"
                                  style={{ background: 'var(--accent-soft)', color: '#a8c2ff' }}
                                >
                                  {i + 1}
                                </span>
                                <div className="flex-1 text-sm" style={{ color: '#d6dff2' }}>
                                  <Markdownish text={n} />
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm" style={{ color: 'var(--muted)' }}>
                            Bu konu için ayrıntılı not henüz eklenmedi.
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <Button size="sm" onClick={() => practice(t.id)} disabled={count === 0}>
                            Bu konudan 10 soru çöz
                          </Button>
                          <span className="text-xs" style={{ color: 'var(--muted)' }}>
                            bankada {count} soru
                            {m?.attempts ? ` · ${m.correct}/${m.attempts} doğru` : ''}
                          </span>
                        </div>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}

      <Card>
        <SectionTitle>Üst konular</SectionTitle>
        <div className="flex flex-wrap gap-2">
          {TOPICS.filter((t) => t.parentId).map((t) => (
            <span
              key={t.id}
              className="rounded-md px-2 py-1 text-xs"
              style={{ background: 'var(--surface-2)', color: 'var(--muted)' }}
              title={TOPIC_BY_ID.get(t.parentId!)?.name}
            >
              {t.name}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
