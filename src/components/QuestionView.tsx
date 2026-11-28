import type { Choice, Question } from '../types';
import { CHOICES } from '../types';
import { PASSAGE_BY_ID } from '../data/questions';
import { TYPE_LABEL } from '../data/examBlueprint';
import { topicName } from '../data/topics';
import { Badge, Card, Markdownish } from './ui';

/* ------------------------------------------------------------------ */

function DifficultyDots({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-0.5 align-middle" title={`Zorluk ${level}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className="inline-block h-1.5 w-1.5 rounded-full"
          style={{ background: n <= level ? 'var(--warn)' : 'var(--border)' }}
        />
      ))}
    </span>
  );
}

/** Cloze metinlerinde aktif boşluğu vurgular. */
function ClozeText({ text, activeBlank }: { text: string; activeBlank?: string }) {
  if (!activeBlank) return <span className="passage-text">{text}</span>;
  const token = `(${activeBlank})`;
  const parts = text.split(token);
  return (
    <span className="passage-text">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <mark
              className="rounded px-1.5 py-0.5 font-semibold"
              style={{ background: 'var(--accent-soft)', color: '#bcd0ff' }}
            >
              {token}
            </mark>
          )}
        </span>
      ))}
    </span>
  );
}

export function PassagePanel({ question }: { question: Question }) {
  if (!question.passageId) return null;
  const passage = PASSAGE_BY_ID.get(question.passageId);
  if (!passage) return null;

  const blankNo = question.type === 'cloze' ? question.stem.replace(/[()]/g, '').trim() : undefined;

  return (
    <Card className="mb-4">
      <div className="mb-2 flex items-center gap-2">
        <Badge tone="accent">{passage.kind === 'cloze' ? 'Cloze metni' : 'Okuma parçası'}</Badge>
        <span className="text-sm font-medium">{passage.title}</span>
        {passage.wordCount && (
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            ~{passage.wordCount} kelime
          </span>
        )}
      </div>
      <div className="text-[15px] leading-relaxed" style={{ color: '#d6dff2' }}>
        <ClozeText text={passage.text} activeBlank={blankNo} />
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */

export function QuestionView({
  question,
  index,
  total,
  given,
  revealed,
  onAnswer,
  hideExplanation,
  canChange,
}: {
  question: Question;
  index: number;
  total: number;
  given: Choice | null | undefined;
  revealed: boolean;
  onAnswer: (c: Choice) => void;
  /** Deneme sınavı modunda çözüm gösterilmez. */
  hideExplanation?: boolean;
  /** Çözüm henüz açılmadıysa (sınav/tanı) işaretlenen şık değiştirilebilir. */
  canChange?: boolean;
}) {
  const answered = given !== undefined;
  const locked = answered && !canChange;
  const isCorrect = answered && given === question.answer;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone="accent">
          {index + 1} / {total}
        </Badge>
        <Badge>{TYPE_LABEL[question.type]}</Badge>
        <DifficultyDots level={question.difficulty} />
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          hedef {question.targetSeconds} sn
        </span>
        {question.source === 'imported' && <Badge tone="warn">içe aktarıldı</Badge>}
      </div>

      <PassagePanel question={question} />

      <Card className="mb-4">
        <div className="text-[15px] leading-relaxed">
          {question.type === 'cloze' ? (
            <span style={{ color: 'var(--muted)' }}>
              Yukarıdaki metinde <strong style={{ color: 'var(--text)' }}>{question.stem}</strong>{' '}
              numaralı boşluğa uygun ifadeyi seçin.
            </span>
          ) : (
            <Markdownish text={question.stem} />
          )}
        </div>
      </Card>

      <div className="flex flex-col gap-2">
        {question.options.map((opt) => {
          const selected = given === opt.id;
          const correct = opt.id === question.answer;

          let bg = 'var(--surface)';
          let border = 'var(--border)';
          let letterBg = 'var(--surface-2)';
          let letterFg = 'var(--muted)';

          if (answered && !hideExplanation) {
            if (correct) {
              bg = 'var(--ok-soft)';
              border = 'var(--ok)';
              letterBg = 'var(--ok)';
              letterFg = '#06220f';
            } else if (selected) {
              bg = 'var(--bad-soft)';
              border = 'var(--bad)';
              letterBg = 'var(--bad)';
              letterFg = '#2a0a0b';
            }
          } else if (selected) {
            bg = 'var(--accent-soft)';
            border = 'var(--accent)';
            letterBg = 'var(--accent)';
            letterFg = '#071024';
          }

          return (
            <button
              key={opt.id}
              onClick={() => !locked && onAnswer(opt.id)}
              disabled={locked}
              className="flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors"
              style={{
                background: bg,
                borderColor: border,
                cursor: locked ? 'default' : 'pointer',
              }}
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                style={{ background: letterBg, color: letterFg }}
              >
                {opt.id}
              </span>
              <span className="text-[15px] leading-relaxed">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {answered && !hideExplanation && revealed && (
        <Explanation question={question} given={given!} isCorrect={!!isCorrect} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Block({
  title,
  tone = 'default',
  children,
}: {
  title: string;
  tone?: 'default' | 'ok' | 'bad' | 'accent';
  children: React.ReactNode;
}) {
  const colors = {
    default: 'var(--border)',
    ok: 'var(--ok)',
    bad: 'var(--bad)',
    accent: 'var(--accent)',
  };
  return (
    <div className="mb-4 last:mb-0">
      <div
        className="mb-1.5 text-xs font-semibold uppercase tracking-wide"
        style={{ color: colors[tone] }}
      >
        {title}
      </div>
      <div className="text-[14.5px]" style={{ color: '#d6dff2' }}>
        {children}
      </div>
    </div>
  );
}

export function Explanation({
  question,
  given,
  isCorrect,
}: {
  question: Question;
  given: Choice | null;
  isCorrect: boolean;
}) {
  const e = question.explanation;
  const wrongChoices = CHOICES.filter((c) => c !== question.answer && e.distractors[c]);

  return (
    <Card className="mt-4">
      <div className="mb-4 flex items-center gap-2">
        {isCorrect ? (
          <Badge tone="ok">✓ Doğru</Badge>
        ) : (
          <Badge tone="bad">
            ✕ {given ? `${given} işaretlendi` : 'Boş bırakıldı'} — doğrusu {question.answer}
          </Badge>
        )}
        <span className="text-xs" style={{ color: 'var(--muted)' }}>
          {question.topicIds.map(topicName).join(' · ')}
        </span>
      </div>

      <Block title="Nasıl yaklaşılır" tone="accent">
        <Markdownish text={e.strategy} />
      </Block>

      <Block title={`Doğru cevap: ${question.answer}`} tone="ok">
        <Markdownish text={e.why} />
      </Block>

      {wrongChoices.length > 0 && (
        <Block title="Çeldiriciler neden yanlış" tone="bad">
          <div className="flex flex-col gap-2">
            {wrongChoices.map((c) => (
              <div
                key={c}
                className="flex gap-2.5 rounded-lg p-2.5"
                style={{
                  background: given === c ? 'var(--bad-soft)' : 'var(--surface-2)',
                  border: given === c ? '1px solid var(--bad)' : '1px solid transparent',
                }}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-[11px] font-bold"
                  style={{ background: 'var(--border)', color: 'var(--muted)' }}
                >
                  {c}
                </span>
                <div className="flex-1">
                  <Markdownish text={e.distractors[c]!} />
                </div>
              </div>
            ))}
          </div>
        </Block>
      )}

      {e.rule && (
        <Block title="Kural">
          <div
            className="rounded-lg p-3"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
          >
            <Markdownish text={e.rule} />
          </div>
        </Block>
      )}

      {e.translation && (
        <Block title="Türkçesi">
          <p className="italic" style={{ color: 'var(--muted)' }}>
            {e.translation}
          </p>
        </Block>
      )}

      {e.vocab && e.vocab.length > 0 && (
        <Block title="Kelime notları">
          <div className="flex flex-wrap gap-2">
            {e.vocab.map((v) => (
              <div
                key={v.term}
                className="rounded-lg px-3 py-2 text-sm"
                style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
              >
                <span className="font-semibold" style={{ color: '#cfe0ff' }}>
                  {v.term}
                </span>
                <span style={{ color: 'var(--muted)' }}> — {v.meaning}</span>
                {v.collocation && (
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--muted)' }}>
                    kalıp: <code>{v.collocation}</code>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Block>
      )}

      {e.tip && (
        <div
          className="mt-4 rounded-lg p-3 text-sm"
          style={{ background: '#2a2412', border: '1px solid #4a3c18', color: '#f0d9a8' }}
        >
          <strong>Sınav ipucu:</strong> {e.tip}
        </div>
      )}
    </Card>
  );
}
