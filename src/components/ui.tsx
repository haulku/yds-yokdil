import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/* Küçük paylaşılan arayüz parçaları                                   */
/* ------------------------------------------------------------------ */

export function Card({
  children,
  className = '',
  pad = true,
}: {
  children: ReactNode;
  className?: string;
  pad?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border ${pad ? 'p-5' : ''} ${className}`}
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-lg font-semibold">{children}</h2>
      {hint && (
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function Badge({
  children,
  tone = 'default',
}: {
  children: ReactNode;
  tone?: 'default' | 'ok' | 'bad' | 'warn' | 'accent';
}) {
  const tones: Record<string, { bg: string; fg: string }> = {
    default: { bg: 'var(--surface-2)', fg: 'var(--muted)' },
    ok: { bg: 'var(--ok-soft)', fg: 'var(--ok)' },
    bad: { bg: 'var(--bad-soft)', fg: 'var(--bad)' },
    warn: { bg: '#3a2c12', fg: 'var(--warn)' },
    accent: { bg: 'var(--accent-soft)', fg: '#a8c2ff' },
  };
  const t = tones[tone];
  return (
    <span
      className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium whitespace-nowrap"
      style={{ background: t.bg, color: t.fg }}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  disabled,
  full,
  size = 'md',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'danger';
  disabled?: boolean;
  full?: boolean;
  size?: 'sm' | 'md';
}) {
  const base =
    'rounded-lg font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer border';
  const sizes = size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2.5';
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: 'var(--accent)', borderColor: 'var(--accent)', color: '#071024' },
    ghost: { background: 'transparent', borderColor: 'var(--border)', color: 'var(--text)' },
    danger: { background: 'transparent', borderColor: 'var(--bad)', color: 'var(--bad)' },
  };
  return (
    <button
      className={`${base} ${sizes} ${full ? 'w-full' : ''}`}
      style={styles[variant]}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Meter({
  value,
  max = 100,
  tone = 'accent',
  height = 8,
}: {
  value: number;
  max?: number;
  tone?: 'accent' | 'ok' | 'bad' | 'warn';
  height?: number;
}) {
  const pct = max === 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));
  const colors = {
    accent: 'var(--accent)',
    ok: 'var(--ok)',
    bad: 'var(--bad)',
    warn: 'var(--warn)',
  };
  return (
    <div
      className="w-full overflow-hidden rounded-full"
      style={{ background: 'var(--surface-2)', height }}
    >
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: colors[tone] }}
      />
    </div>
  );
}

export function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: ReactNode;
  sub?: string;
  tone?: 'ok' | 'bad' | 'warn';
}) {
  const color = tone === 'ok' ? 'var(--ok)' : tone === 'bad' ? 'var(--bad)' : tone === 'warn' ? 'var(--warn)' : 'var(--text)';
  return (
    <Card>
      <div className="text-xs uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold" style={{ color }}>
        {value}
      </div>
      {sub && (
        <div className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
          {sub}
        </div>
      )}
    </Card>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <Card>
      <p className="text-sm" style={{ color: 'var(--muted)' }}>
        {children}
      </p>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Mini-markdown                                                       */
/* ------------------------------------------------------------------ */

/**
 * Açıklama metinlerinde kullandığımız sınırlı markdown'u render eder:
 *   **kalın**  ·  `kod`  ·  satır sonları  ·  | tablo | satırları |
 * Tam bir markdown ayrıştırıcısı değildir; yalnızca bu projede kullanılan
 * biçimleri destekler ve HTML enjeksiyonuna kapalıdır (React metin olarak basar).
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  // **bold** ve `code` desenlerini sırayla yakala
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  const parts = text.split(regex);
  parts.forEach((part, i) => {
    if (!part) return;
    if (part.startsWith('**') && part.endsWith('**')) {
      out.push(<strong key={`${keyPrefix}-b${i}`}>{part.slice(2, -2)}</strong>);
    } else if (part.startsWith('`') && part.endsWith('`')) {
      out.push(<code key={`${keyPrefix}-c${i}`}>{part.slice(1, -1)}</code>);
    } else {
      out.push(part);
    }
  });
  return out;
}

export function Markdownish({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Markdown tablosu: | a | b |  /  |---|---|
    if (line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      const rows = tableLines
        .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
        .map((l) =>
          l
            .slice(1, l.endsWith('|') ? -1 : undefined)
            .split('|')
            .map((c) => c.trim()),
        );
      if (rows.length > 0) {
        const [head, ...body] = rows;
        blocks.push(
          <table key={`t${key++}`}>
            <thead>
              <tr>
                {head.map((c, ci) => (
                  <th key={ci}>{renderInline(c, `th${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci}>{renderInline(c, `td${ri}-${ci}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>,
        );
      }
      continue;
    }

    if (line.trim() === '') {
      i++;
      continue;
    }

    // Ardışık normal satırları tek paragrafta, satır sonlarını koruyarak topla
    const paraLines: string[] = [];
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].trim().startsWith('|')) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push(
      <p key={`p${key++}`}>
        {paraLines.map((l, li) => (
          <span key={li}>
            {renderInline(l, `p${key}-${li}`)}
            {li < paraLines.length - 1 && <br />}
          </span>
        ))}
      </p>,
    );
  }

  return <div className="prose-mini">{blocks}</div>;
}
