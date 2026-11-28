/**
 * Soru bankası tutarlılık denetimi.
 * Kullanım: npm run validate
 *
 * TypeScript veri dosyalarını esbuild ile (vite'ın getirdiği bağımlılık)
 * geçici bir ESM paketine derler, sonra düz JavaScript ile denetler.
 */
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHOICES = ['A', 'B', 'C', 'D', 'E'];

const dir = mkdtempSync(join(tmpdir(), 'yds-validate-'));
const outfile = join(dir, 'bank.mjs');

await build({
  entryPoints: ['scripts/bank-entry.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile,
  logLevel: 'error',
});

const bank = await import(pathToFileURL(outfile).href);
rmSync(dir, { recursive: true, force: true });

const { QUESTIONS, PASSAGES, DIAGNOSTIC_QUESTION_IDS, TOPIC_BY_ID, LEAF_TOPICS, TYPE_LABEL, TYPE_COUNT } = bank;

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const ids = new Set();
const passageIds = new Set(PASSAGES.map((p) => p.id));
const types = Object.keys(TYPE_LABEL);
const perType = {};
const answerByType = {};
const topicUse = {};

for (const q of QUESTIONS) {
  const at = `${q.id}`;

  if (ids.has(q.id)) err(`${at}: kimlik tekrar ediyor.`);
  ids.add(q.id);

  if (!types.includes(q.type)) err(`${at}: bilinmeyen soru tipi "${q.type}".`);
  perType[q.type] = (perType[q.type] ?? 0) + 1;

  if (!q.stem || !q.stem.trim()) err(`${at}: soru kökü boş.`);

  if (!Array.isArray(q.options) || q.options.length !== 5)
    err(`${at}: ${q.options?.length ?? 0} şık var, 5 olmalı.`);
  else {
    const letters = q.options.map((o) => o.id);
    for (const c of CHOICES)
      if (!letters.includes(c)) err(`${at}: ${c} şıkkı eksik.`);
    for (const o of q.options)
      if (!o.text || !String(o.text).trim()) err(`${at}: ${o.id} şıkkının metni boş.`);
    const texts = q.options.map((o) => String(o.text).trim().toLowerCase());
    if (new Set(texts).size !== texts.length) err(`${at}: iki şıkkın metni aynı.`);
  }

  if (!CHOICES.includes(q.answer)) err(`${at}: cevap "${q.answer}" geçersiz.`);
  else {
    answerByType[q.type] ??= {};
    answerByType[q.type][q.answer] = (answerByType[q.type][q.answer] ?? 0) + 1;
  }

  if (!Number.isInteger(q.difficulty) || q.difficulty < 1 || q.difficulty > 5)
    err(`${at}: zorluk 1–5 aralığında olmalı (şu an ${q.difficulty}).`);

  if (!Number.isFinite(q.targetSeconds) || q.targetSeconds <= 0)
    err(`${at}: hedef süre geçersiz.`);

  // Konular
  if (!Array.isArray(q.topicIds) || q.topicIds.length === 0) err(`${at}: konu atanmamış.`);
  else
    for (const t of q.topicIds) {
      if (!TOPIC_BY_ID.has(t)) err(`${at}: tanınmayan konu "${t}".`);
      topicUse[t] = (topicUse[t] ?? 0) + 1;
    }

  // Parça bağı
  if (q.type === 'cloze' || q.type === 'reading') {
    if (!q.passageId) err(`${at}: ${q.type} sorusu bir parçaya bağlı değil.`);
    else if (!passageIds.has(q.passageId)) err(`${at}: "${q.passageId}" parçası yok.`);
  }

  // Çözüm bütünlüğü — bu uygulamanın asıl değeri burada.
  const ex = q.explanation;
  if (!ex) {
    err(`${at}: çözüm yok.`);
    continue;
  }
  if (!ex.strategy || ex.strategy.trim().length < 15) err(`${at}: çözüm stratejisi eksik/çok kısa.`);
  if (!ex.why || ex.why.trim().length < 20) err(`${at}: doğru cevabın gerekçesi eksik/çok kısa.`);

  const wrong = CHOICES.filter((c) => c !== q.answer);
  const missing = wrong.filter((c) => !ex.distractors?.[c] || !String(ex.distractors[c]).trim());
  if (missing.length > 0)
    err(`${at}: şu yanlış şıkların neden elendiği açıklanmamış: ${missing.join(', ')}.`);
  if (ex.distractors?.[q.answer])
    warn(`${at}: doğru şık (${q.answer}) çeldirici listesinde de açıklanmış.`);
}

// Cloze/okuma boşluk numaralandırması
for (const p of PASSAGES) {
  const linked = QUESTIONS.filter((q) => q.passageId === p.id);
  if (linked.length === 0) warn(`parça "${p.id}": hiçbir soru bu parçaya bağlı değil.`);
  if (p.kind === 'cloze') {
    for (const q of linked) {
      const n = (q.stem.match(/\d+/) ?? [])[0];
      if (n && !p.text.includes(`(${n})`))
        warn(`${q.id}: parça metninde "(${n})" boşluğu bulunamadı.`);
    }
  }
}

// Tanı testi
const diagMissing = DIAGNOSTIC_QUESTION_IDS.filter((id) => !ids.has(id));
if (diagMissing.length > 0) err(`tanı testi: bulunamayan sorular ${diagMissing.join(', ')}.`);
const diagTypes = new Set(
  DIAGNOSTIC_QUESTION_IDS.map((id) => QUESTIONS.find((q) => q.id === id)?.type).filter(Boolean),
);
for (const t of types)
  if (!diagTypes.has(t) && !(t.startsWith('translation') && [...diagTypes].some((d) => d.startsWith('translation'))))
    warn(`tanı testi: "${TYPE_LABEL[t]}" tipinden soru içermiyor.`);

// Cevap dağılımı — bir tipte cevaplar belirli şıklarda kümelenirse öğrenci
// konuyu değil örüntüyü öğrenir. "Hep son şık" alışkanlığı sınavda pahalıya gelir.
// Gerçek sınavda da bazı şıklar belirli tiplerde neredeyse hiç cevap olmaz:
// bozan cümle sorusunda I. cümle tezi kurduğu için A şıkkı doğal olarak çok seyrektir.
const RARE_BY_DESIGN = { 'irrelevant-sentence': ['A'] };
const distRows = [];
for (const t of types) {
  const counts = answerByType[t] ?? {};
  const total = CHOICES.reduce((n, c) => n + (counts[c] ?? 0), 0);
  if (total === 0) continue;
  distRows.push([t, counts, total]);
  if (total < 6) continue;
  const top = CHOICES.reduce((best, c) => ((counts[c] ?? 0) > (counts[best] ?? 0) ? c : best), 'A');
  const share = (counts[top] ?? 0) / total;
  if (share > 0.5)
    warn(
      `"${TYPE_LABEL[t]}": cevapların %${Math.round(share * 100)}'i ${top} şıkkı (${counts[top]}/${total}). Örüntü öğretiyor, dağıtın.`,
    );
  const expectedRare = RARE_BY_DESIGN[t] ?? [];
  const unused = CHOICES.filter((c) => !counts[c] && !expectedRare.includes(c));
  if (total >= 10 && unused.length > 0)
    warn(`"${TYPE_LABEL[t]}": ${total} soruda ${unused.join(', ')} şıkkı hiç cevap olmamış.`);
}

// Kapsama
for (const t of LEAF_TOPICS) if (!topicUse[t.id]) warn(`konu "${t.name}": bankada hiç sorusu yok.`);

/* -------------------------------- rapor -------------------------------- */
const pad = (s, n) => String(s).padEnd(n);
console.log(`\nSoru bankası: ${QUESTIONS.length} soru, ${PASSAGES.length} parça, ${LEAF_TOPICS.length} konu\n`);
console.log(`${pad('Soru tipi', 34)}${pad('banka', 8)}sınav`);
console.log('-'.repeat(50));
for (const t of types)
  console.log(`${pad(TYPE_LABEL[t], 34)}${pad(perType[t] ?? 0, 8)}${TYPE_COUNT[t] ?? 0}`);
console.log('-'.repeat(50));

console.log(`
${pad('Cevap dağılımı', 34)}${CHOICES.map((c) => pad(c, 5)).join('')}`);
console.log('-'.repeat(60));
for (const [t, counts] of distRows)
  console.log(`${pad(TYPE_LABEL[t], 34)}${CHOICES.map((c) => pad(counts[c] ?? '·', 5)).join('')}`);
console.log('-'.repeat(60));

if (warnings.length > 0) {
  console.log(`\n${warnings.length} uyarı:`);
  for (const w of warnings) console.log(`  · ${w}`);
}

if (errors.length > 0) {
  console.log(`\n${errors.length} HATA:`);
  for (const e of errors) console.log(`  ✗ ${e}`);
  process.exit(1);
}

console.log('\n✓ Banka tutarlı: tüm sorularda 5 şık, geçerli cevap, tam çözüm ve her yanlış şıkkın gerekçesi var.\n');
