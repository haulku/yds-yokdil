import { useMemo, useState } from 'react';
import { useStore } from '../store/useStore';
import { QUESTIONS, bankSummary } from '../data/questions';
import { TYPE_LABEL } from '../data/examBlueprint';
import { validateQuestions } from '../engine/validate';
import { Badge, Button, Card, Markdownish, SectionTitle } from '../components/ui';

const TEMPLATE = `[
  {
    "id": "my-001",
    "type": "grammar",
    "topicIds": ["gr.connector"],
    "difficulty": 3,
    "targetSeconds": 45,
    "stem": "---- the heavy rain, the match went ahead as planned.",
    "options": [
      { "id": "A", "text": "Although" },
      { "id": "B", "text": "Despite" },
      { "id": "C", "text": "However" },
      { "id": "D", "text": "Because of" },
      { "id": "E", "text": "Whereas" }
    ],
    "answer": "B",
    "explanation": {
      "strategy": "Boşluktan sonra isim öbeği var, yüklem yok.",
      "why": "Despite + isim kalıbı uyar ve zıtlık kurar.",
      "distractors": {
        "A": "Although tam cümle ister.",
        "C": "However bağlaç değil, cümle bağlayıcıdır.",
        "D": "Because of sebep kurar, anlam ters döner.",
        "E": "Whereas iki tam cümle arasında kullanılır."
      },
      "rule": "despite/in spite of + İSİM · although/even though + CÜMLE",
      "translation": "Şiddetli yağmura rağmen maç planlandığı gibi oynandı."
    }
  }
]`;

export function ImportPage() {
  const customQuestions = useStore((s) => s.customQuestions);
  const importQuestions = useStore((s) => s.importQuestions);
  const removeCustomQuestions = useStore((s) => s.removeCustomQuestions);
  const attempts = useStore((s) => s.attempts);
  const allQuestions = useStore((s) => s.allQuestions);

  const [raw, setRaw] = useState('');
  const [report, setReport] = useState<{ ok: boolean; lines: string[] } | null>(null);

  const pool = useMemo(() => allQuestions(), [allQuestions]);
  const counts = useMemo(() => bankSummary(pool), [pool]);
  const originalCounts = useMemo(() => bankSummary(QUESTIONS), []);

  function handleImport() {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      setReport({ ok: false, lines: [`JSON ayrıştırılamadı: ${(err as Error).message}`] });
      return;
    }
    if (!Array.isArray(parsed)) {
      setReport({ ok: false, lines: ['Beklenen biçim: soru nesnelerinden oluşan bir dizi ([...]).'] });
      return;
    }

    const { valid, errors } = validateQuestions(parsed);
    if (errors.length > 0 && valid.length === 0) {
      setReport({ ok: false, lines: errors });
      return;
    }

    const { added, skipped } = importQuestions(valid);
    const lines = [
      `${added} soru eklendi.`,
      skipped > 0 ? `${skipped} soru aynı kimlikle zaten var olduğu için atlandı.` : '',
      ...errors,
    ].filter(Boolean);
    setReport({ ok: added > 0, lines });
    if (added > 0) setRaw('');
  }

  function exportProgress() {
    const data = {
      exportedAt: new Date().toISOString(),
      attempts,
      customQuestions,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yds-ilerleme-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-5">
      <Card>
        <SectionTitle hint="Uygulamadaki tüm sorular bu proje için özgün yazılmıştır. ÖSYM yalnızca her sınavın %10'unu kamuya açar ve bu sorular telif korumalıdır; bu yüzden uygulamaya kopyalanmamıştır.">
          Soru bankası
        </SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: 'var(--muted)' }}>
                <th className="px-2 py-2 text-left font-medium">Soru tipi</th>
                <th className="px-2 py-2 text-right font-medium">Özgün</th>
                <th className="px-2 py-2 text-right font-medium">Eklediğiniz</th>
                <th className="px-2 py-2 text-right font-medium">Toplam</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(TYPE_LABEL) as (keyof typeof TYPE_LABEL)[]).map((t) => {
                const total = counts[t] ?? 0;
                const orig = originalCounts[t] ?? 0;
                return (
                  <tr key={t} style={{ borderTop: '1px solid var(--border)' }}>
                    <td className="px-2 py-1.5">{TYPE_LABEL[t]}</td>
                    <td className="px-2 py-1.5 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                      {orig}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums" style={{ color: 'var(--muted)' }}>
                      {total - orig || '—'}
                    </td>
                    <td className="px-2 py-1.5 text-right tabular-nums font-medium">{total}</td>
                  </tr>
                );
              })}
              <tr style={{ borderTop: '2px solid var(--border)' }}>
                <td className="px-2 py-2 font-medium">Toplam</td>
                <td className="px-2 py-2 text-right tabular-nums">{QUESTIONS.length}</td>
                <td className="px-2 py-2 text-right tabular-nums">{customQuestions.length || '—'}</td>
                <td className="px-2 py-2 text-right tabular-nums font-semibold">{pool.length}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <SectionTitle hint="Kendi sorularınızı (örneğin çalıştığınız kitaplardan ya da ÖSYM'nin yayımladığı %10'luk kitapçıklardan derlediklerinizi) JSON olarak ekleyebilirsiniz. Eklenen sorular adaptif seçime ve deneme sınavına dahil olur.">
          Soru ekle
        </SectionTitle>

        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder="Soru dizisini buraya yapıştırın…"
          rows={10}
          className="w-full rounded-lg border p-3 font-mono text-xs outline-none"
          style={{
            background: 'var(--surface-2)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
          }}
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button onClick={handleImport} disabled={!raw.trim()}>
            İçe aktar
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setRaw(TEMPLATE)}>
            Örnek şablonu doldur
          </Button>
          <Button variant="ghost" size="sm" onClick={exportProgress}>
            İlerlemeyi dışa aktar
          </Button>
          {customQuestions.length > 0 && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (confirm(`${customQuestions.length} adet eklediğiniz soru silinecek. Emin misiniz?`))
                  removeCustomQuestions();
              }}
            >
              Eklediğim soruları sil
            </Button>
          )}
        </div>

        {report && (
          <div
            className="mt-4 rounded-lg p-3 text-sm"
            style={{
              background: report.ok ? 'var(--ok-soft)' : 'var(--bad-soft)',
              border: `1px solid ${report.ok ? 'var(--ok)' : 'var(--bad)'}`,
              color: report.ok ? '#b8f0d4' : '#ffc9c9',
            }}
          >
            {report.lines.map((l, i) => (
              <div key={i}>{l}</div>
            ))}
          </div>
        )}
      </Card>

      <Card>
        <SectionTitle>JSON biçimi</SectionTitle>
        <div className="text-sm" style={{ color: '#d6dff2' }}>
          <Markdownish
            text={`Bir soru nesnesinde bulunması gerekenler:

\`id\` — benzersiz metin · \`type\` — soru tipi · \`topicIds\` — konu kimlikleri dizisi · \`difficulty\` — 1–5 · \`targetSeconds\` — hedef süre · \`stem\` — soru kökü · \`options\` — A–E beş şık · \`answer\` — doğru şık harfi · \`explanation\` — çözüm nesnesi

\`explanation\` içinde: \`strategy\` (nasıl yaklaşılır), \`why\` (doğru cevabın gerekçesi), \`distractors\` (her yanlış şıkkın neden elendiği), isteğe bağlı \`rule\`, \`translation\`, \`vocab\`, \`tip\`.

Geçerli \`type\` değerleri:`}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(Object.keys(TYPE_LABEL) as (keyof typeof TYPE_LABEL)[]).map((t) => (
              <Badge key={t}>
                <code>{t}</code>
              </Badge>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: 'var(--muted)' }}>
            Cloze ve okuma soruları için ayrıca <code>passageId</code> gerekir; bu sürümde metin
            ekleme desteklenmediği için bu iki tipi tek tek (metinsiz) eklemek yerine, metni soru
            kökünün içine yazmanız önerilir.
          </p>
        </div>
      </Card>

      <Card>
        <SectionTitle>Telif notu</SectionTitle>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          ÖSYM'nin yayımladığı soru kitapçıklarının telif hakkı ÖSYM'ye aittir ve kitapçıkların
          kapağında çoğaltılması ile yayımlanmasının yasak olduğu belirtilir. Bu uygulama, ÖSYM
          sorularını içermez; yalnızca sınavın <strong>yapısını</strong> (soru sayısı, süre, soru
          tipleri ve numara aralıkları) resmî kitapçıktan doğrulayarak kullanır. Buraya kendi
          kişisel çalışmanız için eklediğiniz içeriğin sorumluluğu size aittir; eklenen sorular
          yalnızca sizin tarayıcınızda saklanır, hiçbir yere gönderilmez.
        </p>
      </Card>
    </div>
  );
}
