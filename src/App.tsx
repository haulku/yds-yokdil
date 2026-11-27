import { useState } from 'react';
import type { SessionSummary } from './types';
import { useStore } from './store/useStore';
import { SessionResult, SessionRunner } from './components/SessionRunner';
import { Dashboard } from './pages/Dashboard';
import { Study } from './pages/Study';
import { Progress } from './pages/Progress';
import { Plan } from './pages/Plan';
import { Topics } from './pages/Topics';
import { ImportPage } from './pages/ImportPage';

type Tab = 'panel' | 'calis' | 'ilerleme' | 'plan' | 'konular' | 'banka';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'panel', label: 'Panel', icon: '◆' },
  { id: 'calis', label: 'Çalış', icon: '✎' },
  { id: 'ilerleme', label: 'İlerleme', icon: '▲' },
  { id: 'plan', label: 'Plan', icon: '▦' },
  { id: 'konular', label: 'Konular', icon: '☰' },
  { id: 'banka', label: 'Soru bankası', icon: '⬡' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('panel');
  const [result, setResult] = useState<SessionSummary | null>(null);
  const active = useStore((s) => s.active);

  const inSession = active !== null;

  return (
    <div className="min-h-screen">
      <header
        className="sticky top-0 z-10 border-b backdrop-blur"
        style={{ background: 'rgba(11,16,32,0.9)', borderColor: 'var(--border)' }}
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-5 py-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight">YDS / YÖKDİL</span>
            <span className="text-xs" style={{ color: 'var(--muted)' }}>
              çalışma uygulaması
            </span>
          </div>

          {!inSession && !result && (
            <nav className="flex flex-wrap gap-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="rounded-lg px-3 py-1.5 text-sm transition-colors"
                  style={{
                    background: tab === t.id ? 'var(--accent-soft)' : 'transparent',
                    color: tab === t.id ? '#bcd0ff' : 'var(--muted)',
                    cursor: 'pointer',
                  }}
                >
                  <span className="mr-1.5 opacity-70">{t.icon}</span>
                  {t.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-6">
        {inSession ? (
          <SessionRunner onFinish={setResult} />
        ) : result ? (
          <SessionResult
            summary={result}
            onClose={() => {
              setResult(null);
              setTab('panel');
            }}
            onReviewWrong={() => {
              setResult(null);
              setTab('calis');
            }}
          />
        ) : (
          <>
            {tab === 'panel' && <Dashboard onNavigate={setTab} />}
            {tab === 'calis' && <Study />}
            {tab === 'ilerleme' && <Progress />}
            {tab === 'plan' && <Plan />}
            {tab === 'konular' && <Topics />}
            {tab === 'banka' && <ImportPage />}
          </>
        )}
      </main>

      <footer
        className="mx-auto max-w-5xl border-t px-5 py-6 text-xs"
        style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
      >
        Sınav yapısı ÖSYM 2026-YDS/2 İngilizce temel soru kitapçığından (22 Kasım 2026)
        doğrulanmıştır. Uygulamadaki tüm sorular özgündür; ÖSYM soruları telifli olduğu için
        kopyalanmamıştır. İlerlemeniz yalnızca bu tarayıcıda saklanır.
      </footer>
    </div>
  );
}
