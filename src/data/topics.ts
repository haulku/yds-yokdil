import type { Topic } from '../types';

/**
 * Konu taksonomisi.
 *
 * Her soru bir veya birkaç konuya bağlanır. Kullanıcı bir soruyu yanlış
 * yaptığında ilgili konunun ustalık skoru düşer ve adaptif motor aynı
 * konudan ek soru getirir. `notes` alanı, konu kartında gösterilen
 * mini konu anlatımıdır.
 */

export const TOPICS: Topic[] = [
  /* ================= DİLBİLGİSİ ================= */
  {
    id: 'gr',
    name: 'Dilbilgisi',
    types: ['grammar', 'cloze', 'sentence-completion'],
    summary: 'Sınavda 7–16 arası doğrudan, cloze ve cümle tamamlamada dolaylı ölçülür.',
  },

  {
    id: 'gr.tense',
    name: 'Zamanlar ve zaman uyumu',
    parentId: 'gr',
    types: ['grammar', 'sentence-completion', 'cloze'],
    summary: 'Hangi zamanın hangi zaman zarfıyla ve hangi bağlamda kullanıldığı.',
    notes: [
      '**Present Perfect** geçmişte başlayıp etkisi süren ya da zamanı belirtilmemiş eylem: `since 2010`, `for a decade`, `so far`, `recently`, `already`, `yet`.',
      '**Simple Past** bitmiş ve zamanı belirtilmiş eylem: `in 1998`, `last year`, `two decades ago`. `since` ile ASLA simple past kullanılmaz (ana cümlede).',
      '**Past Perfect** geçmişteki iki olaydan ÖNCE olanı işaretler: `by the time`, `before`, `after`, `no sooner … than`, `hardly … when`.',
      '**Present Perfect Continuous** süreklilik + hâlâ devam: `has been working for three years`. Sonuç değil, süreç vurgulanır.',
      'Zaman uyumu kuralı: `since` + simple past ⇒ ana cümle present perfect. `By the time` + simple present ⇒ ana cümle future perfect.',
      'Sınav hilesi: Cümle tamamlamada önce verilen yarının zamanını not edin; şıkların yarısı zaman uyumsuzluğundan elenir.',
    ],
  },
  {
    id: 'gr.modal',
    name: 'Modal fiiller ve kesinlik dereceleri',
    parentId: 'gr',
    types: ['grammar', 'sentence-completion', 'translation-en-tr', 'translation-tr-en'],
    summary: 'must / may / might / could / should ve bunların perfect biçimleri.',
    notes: [
      'Kesinlik merdiveni (yüksekten alçağa): `must` (kesin) > `will` > `should/ought to` (beklenti) > `may` (olası) > `might/could` (düşük olasılık) > `can\'t` (kesinlikle değil).',
      '**Modal perfect** geçmişe dair çıkarım: `must have done` (kesin yapmıştır), `can\'t have done` (yapmış olamaz), `might have done` (yapmış olabilir).',
      '`should have done` = yapmalıydı (ama yapmadı) — pişmanlık/eleştiri.',
      '`need not have done` (gereksiz yere yaptı) ≠ `did not need to do` (gerek yoktu, yapmadı).',
      'Çeviri sorularında en sık tuzak: kesinlik derecesinin değiştirilmesi. `may` → "olabilir", `must` → "olmalı". Şıkta "kesinlikle" varsa `must` arayın.',
    ],
  },
  {
    id: 'gr.conditional',
    name: 'Koşul cümleleri ve wish',
    parentId: 'gr',
    types: ['grammar', 'sentence-completion'],
    summary: 'Tip 0–3, karma (mixed) koşul, devrik (inversion) yapılar ve wish/if only.',
    notes: [
      'Tip 1 (gerçek, gelecek): `If it rains, we will cancel.`',
      'Tip 2 (şimdiki gerçek dışı): `If I knew, I would tell you.`',
      'Tip 3 (geçmiş gerçek dışı): `If he had studied, he would have passed.`',
      '**Mixed** — geçmişteki koşul, şimdiki sonuç: `If he had studied, he would be a doctor now.` Sınavda en sık çıkan karma yapı budur.',
      '**Inversion** (if düşer, yardımcı fiil öne gelir): `Had I known…` = `If I had known…`; `Were it not for…` = `If it were not for…`; `Should you need…` = `If you should need…`.',
      '`wish + past simple` = şimdiki duruma dair pişmanlık; `wish + past perfect` = geçmişe dair pişmanlık; `wish + would` = başkasından davranış değişikliği isteği.',
    ],
  },
  {
    id: 'gr.clause.noun',
    name: 'İsim cümlecikleri',
    parentId: 'gr',
    types: ['grammar', 'cloze'],
    summary: 'that / whether / if / wh- ile kurulan, cümlede isim görevi gören yapılar.',
    notes: [
      '`that` + tam cümle ⇒ bilgi aktarır: `The fact that he resigned surprised us.`',
      '`whether` (or not) ⇒ iki seçenek/şüphe. Edattan sonra ve to-infinitive öncesinde `if` DEĞİL `whether` kullanılır: `the question of whether…`',
      '`wh-` sözcükleri bir boşluğu doldurur: `what he said` (nesne eksik), `that he said it` (eksik yok). **Cümlede eksik öğe varsa `what`, yoksa `that`.**',
      'Sınav tuzağı: `what` ve `that` arasında seçim. Yan cümlede özne veya nesne eksikse `what`, cümle tamsa `that`.',
    ],
  },
  {
    id: 'gr.clause.relative',
    name: 'Sıfat cümlecikleri ve indirgeme',
    parentId: 'gr',
    types: ['grammar', 'cloze', 'reading'],
    summary: 'who/which/that/whose/where ve participle ile kısaltma.',
    notes: [
      'Edat + `which` / `whom` yapısı: `the method by which`, `the scientist to whom`. `that` edattan sonra GELMEZ.',
      '`whose` sahiplik bildirir ve hem insan hem nesne için kullanılır: `a theory whose implications…`',
      '**Quantifier + of which/whom**: `There were 40 participants, 12 of whom dropped out.`',
      '**İndirgeme (reduction)**: aktif ⇒ `-ing` (`the man who is waiting` → `the man waiting`); pasif ⇒ `-ed` (`the data which was collected` → `the data collected`).',
      'Okuma parçalarında uzun cümleleri çözerken relative clause\'ları parantez içine alıp çıkarın; geriye ana cümle kalır.',
    ],
  },
  {
    id: 'gr.connector',
    name: 'Bağlaçlar ve geçiş ifadeleri',
    parentId: 'gr',
    types: ['grammar', 'cloze', 'paragraph-completion', 'irrelevant-sentence'],
    summary: 'Cümleler arası anlam ilişkisini kuran sözcükler — sınavın en getirili konusu.',
    notes: [
      '**Zıtlık:** however, nevertheless, nonetheless, yet, whereas, while, although, even though, despite/in spite of (+ isim), conversely, on the contrary.',
      '**Sebep:** because, since, as, due to / owing to (+ isim), on account of, given that.',
      '**Sonuç:** therefore, thus, hence, consequently, as a result, accordingly, so.',
      '**Ekleme:** moreover, furthermore, in addition, besides, likewise, similarly.',
      '**Örnek:** for instance, for example, namely, such as, to illustrate.',
      '**Koşul/istisna:** unless, provided that, as long as, otherwise, in case.',
      'KRİTİK AYRIM: `despite / in spite of` + İSİM veya -ing; `although / even though` + CÜMLE. `because` + cümle; `because of` + isim.',
      '`otherwise` = aksi takdirde (koşulun olumsuzu). `nonetheless` = yine de. `similarly` = benzer şekilde. Bunlar birbirinin yerine geçmez.',
      'Strateji: Boşluğun iki yanındaki cümlelerin yönü AYNI mı ZIT mı? Önce bunu belirleyin, şıkların yarısı elenir.',
    ],
  },
  {
    id: 'gr.preposition',
    name: 'Edatlar ve edat kalıpları',
    parentId: 'gr',
    types: ['grammar', 'cloze', 'vocabulary'],
    summary: 'Fiil + edat, sıfat + edat, isim + edat sabit kalıpları.',
    notes: [
      'Fiil + edat: `depend on`, `account for`, `result in` (sonuçlanmak) vs `result from` (kaynaklanmak), `contribute to`, `consist of`, `comply with`, `refer to`.',
      'Sıfat + edat: `susceptible to`, `immune to`, `capable of`, `aware of`, `consistent with`, `responsible for`, `prone to`, `devoid of`.',
      'İsim + edat: `an increase in`, `a solution to`, `an alternative to`, `the impact on`, `insight into`, `a decline in`.',
      '`result in` ≠ `result from`: A results in B ⇒ A sebep, B sonuç. A results from B ⇒ B sebep, A sonuç. Çeviri sorularında yön tuzağıdır.',
      'Bu kalıplar mantıkla çıkarılamaz, ezberlenir. Günde 10 kalıp = 2 ayda 600 kalıp.',
    ],
  },
  {
    id: 'gr.passive',
    name: 'Edilgen çatı ve nedensellik',
    parentId: 'gr',
    types: ['grammar', 'translation-tr-en', 'cloze'],
    summary: 'Pasif yapı, causative (have/get something done) ve akademik dilde kullanımı.',
    notes: [
      'Akademik İngilizce pasifi sever: `It has been argued that…`, `The samples were analysed…`',
      'Causative: `have/get + nesne + V3` (başkasına yaptırmak): `We had the data verified.`',
      '`It is said/believed/thought that X…` = `X is said/believed to…` Her iki yapı da çeviri sorularında çıkar.',
      'Pasif + modal: `must be taken into account`, `should have been reported`.',
    ],
  },
  {
    id: 'gr.gerund-infinitive',
    name: 'Gerund ve infinitive',
    parentId: 'gr',
    types: ['grammar', 'cloze'],
    summary: 'Hangi fiilden sonra -ing, hangisinden sonra to + V1 gelir.',
    notes: [
      '-ing alanlar: avoid, consider, suggest, deny, risk, involve, entail, resist, postpone, mind, practise.',
      'to + V1 alanlar: aim, manage, fail, tend, intend, refuse, seek, afford, agree, decide, hesitate.',
      'Anlam değiştirenler: `stop to do` (yapmak için durmak) ≠ `stop doing` (yapmayı bırakmak); `remember to do` (yapmayı hatırlamak) ≠ `remember doing` (yaptığını hatırlamak).',
      'Edattan sonra her zaman -ing: `capable of solving`, `in addition to providing`, `look forward to hearing`.',
    ],
  },
  {
    id: 'gr.comparison',
    name: 'Karşılaştırma ve derecelendirme',
    parentId: 'gr',
    types: ['grammar', 'sentence-completion'],
    summary: 'as…as, the more…the more, no sooner…than, such/so…that.',
    notes: [
      '`the + karşılaştırmalı, the + karşılaştırmalı`: `The more data we collect, the more reliable the model becomes.`',
      '`no sooner … than` ve `hardly/scarcely … when` ⇒ devrik yapı: `No sooner had he arrived than…`',
      '`so + sıfat/zarf + that` vs `such + (a) + sıfat + isim + that`: `so costly that…` / `such a costly process that…`',
      '`not so much A as B` = A olmaktan çok B.',
    ],
  },
  {
    id: 'gr.subject-verb',
    name: 'Özne–yüklem uyumu ve cümle yapısı',
    parentId: 'gr',
    types: ['grammar', 'reading'],
    summary: 'Uzun cümlede gerçek öznenin ve ana fiilin tespiti.',
    notes: [
      'Araya giren ifadeler özneyi değiştirmez: `The *number* of studies … **is** rising` ama `A *number* of studies … **are** showing`.',
      '`Each / every / either / neither` ⇒ tekil. `Both / several / few` ⇒ çoğul.',
      'Okuma parçalarında kilit beceri: 40 kelimelik cümlede önce ana fiili bulun, sonra öznesini, sonra gerisini.',
    ],
  },

  /* ================= KELİME ================= */
  {
    id: 'vc',
    name: 'Kelime bilgisi',
    types: ['vocabulary', 'cloze', 'reading'],
    summary: 'Sınavın en belirleyici bileşeni — puanın yaklaşık %70\'ini etkiler.',
  },
  {
    id: 'vc.academic',
    name: 'Akademik kelime hazinesi',
    parentId: 'vc',
    types: ['vocabulary', 'reading', 'cloze'],
    summary: 'Akademik metinlerde yüksek frekanslı soyut sözcükler.',
    notes: [
      'Hedef: 3000–3500 akademik kelime. Günde 30 kelime ⇒ 4 ayda tamamlanır.',
      'Kelimeyi yalnız değil, ailesiyle öğrenin: `analyse / analysis / analytical / analytically`.',
      'Türkçe karşılığı ezberlemek yetmez; kelimenin olumlu mu olumsuz mu çağrışım taşıdığını bilin (`exploit` olumsuz, `utilise` nötr).',
    ],
  },
  {
    id: 'vc.collocation',
    name: 'Eş dizim (collocation)',
    parentId: 'vc',
    types: ['vocabulary', 'cloze'],
    summary: 'Birlikte kullanılan sabit sözcük öbekleri.',
    notes: [
      'Sık kalıplar: `pose a threat`, `draw a conclusion`, `carry out research`, `meet a demand`, `raise awareness`, `pay attention to`, `take into account`, `play a role in`, `shed light on`, `bridge a gap`.',
      'Kelime bilgisi sorusunda iki şık da anlamca uyuyorsa, eş dizim kuralı belirleyicidir.',
    ],
  },
  {
    id: 'vc.synonym-nuance',
    name: 'Eş anlamlılar arasında ince fark',
    parentId: 'vc',
    types: ['vocabulary', 'restatement'],
    summary: 'Yakın anlamlı sözcüklerin yoğunluk, olumluluk ve kullanım farkları.',
    notes: [
      'Yoğunluk farkı: `surprised < astonished < stunned`; `dislike < detest < loathe`.',
      'Olumluluk farkı: `thrifty` (olumlu) vs `stingy` (olumsuz); `confident` vs `arrogant`.',
      'Sık karıştırılanlar: `affect` (fiil, etkilemek) / `effect` (isim, etki); `economic` (ekonomiyle ilgili) / `economical` (tasarruflu); `continual` (aralıklı tekrar) / `continuous` (kesintisiz).',
      'Sınav kuralı: İki şık neredeyse eşanlamlıysa, ikisi de yanlıştır — tek doğru cevap olmak zorundadır.',
    ],
  },
  {
    id: 'vc.phrasal',
    name: 'Phrasal verb ve deyimsel ifadeler',
    parentId: 'vc',
    types: ['vocabulary', 'dialogue', 'cloze'],
    summary: 'Fiil + edat birleşimiyle yeni anlam kazanan yapılar.',
    notes: [
      'Akademik metinlerde sık: `carry out`, `point out`, `bring about` (yol açmak), `rule out` (elemek), `account for` (açıklamak/oluşturmak), `come up with` (bulmak), `set out` (ortaya koymak), `put forward` (öne sürmek).',
      'Diyalog sorularında günlük phrasal verb\'ler belirleyicidir: `put up with`, `get along with`, `look into`, `call off`.',
    ],
  },
  {
    id: 'vc.wordform',
    name: 'Kelime türetme ve sözcük türü',
    parentId: 'vc',
    types: ['vocabulary', 'cloze'],
    summary: 'Ekler yoluyla sözcük türünü tanıma.',
    notes: [
      'İsim ekleri: -tion, -ment, -ness, -ity, -ance/-ence, -ism, -ship.',
      'Sıfat ekleri: -ive, -ous, -al, -ful, -less, -able/-ible, -ic.',
      'Fiil ekleri: -ise/-ize, -ify, -en, -ate.',
      'Olumsuzlayıcılar: un-, in-/im-/ir-/il-, dis-, mis-, non-.',
      'Bilinmeyen kelimeyle karşılaşınca: önce ekine bakıp türünü, sonra köküne bakıp anlam alanını kestirin.',
    ],
  },

  /* ================= BECERİLER ================= */
  {
    id: 'sk',
    name: 'Okuma ve metin becerileri',
    types: ['reading', 'paragraph-completion', 'irrelevant-sentence'],
    summary: 'Sınavın 33 sorusu (okuma + paragraf + bozan cümle) bu becerilere dayanır.',
  },
  {
    id: 'sk.reading.main-idea',
    name: 'Ana fikir ve metnin amacı',
    parentId: 'sk',
    types: ['reading'],
    summary: 'Parçanın bütününü özetleyen ifadeyi bulma.',
    notes: [
      'Ana fikir genellikle ilk paragrafın son cümlesinde ya da son paragrafın ilk cümlesinde yer alır.',
      'Çeldirici kalıbı: Parçada geçen ama yalnızca BİR detayı özetleyen şık. Ana fikir parçanın TAMAMINI kapsamalıdır.',
      'Başlık soruları (`best title`) için: şık hem yeterince kapsayıcı hem yeterince özgül olmalı.',
    ],
  },
  {
    id: 'sk.reading.detail',
    name: 'Detay ve belirli bilgi',
    parentId: 'sk',
    types: ['reading'],
    summary: 'Parçada açıkça belirtilen bilgiyi bulma.',
    notes: [
      'Sorudaki anahtar sözcüğü parçada tarayın — ama metin genelde eşanlamlısını kullanır.',
      '`According to the passage…` ⇒ cevap metinde AÇIKÇA yazılıdır; çıkarım yapmayın.',
      '"NOT mentioned / EXCEPT" soruları: dört şıkkı metinde bulun, bulamadığınız şık cevaptır.',
    ],
  },
  {
    id: 'sk.reading.inference',
    name: 'Çıkarım (inference)',
    parentId: 'sk',
    types: ['reading'],
    summary: 'Metinde doğrudan yazmayan ama mantıken çıkan sonuç.',
    notes: [
      '`It can be inferred that…`, `The passage suggests that…` ⇒ metinde birebir yazmaz.',
      'Ama metinden MUTLAKA dayanağı olmalıdır. Dayanak gösteremediğiniz şık yanlıştır.',
      'Aşırı genelleme uyarısı: `always`, `never`, `all`, `only` içeren çıkarım şıkları genelde yanlıştır.',
    ],
  },
  {
    id: 'sk.reading.reference',
    name: 'Gönderim ve bağlamdan anlam',
    parentId: 'sk',
    types: ['reading'],
    summary: 'Zamirlerin neye gönderme yaptığı ve bilinmeyen kelimenin bağlamdan anlamı.',
    notes: [
      '`it / this / they / such / the former / the latter` ⇒ genellikle bir önceki cümlenin öznesi veya nesnesi.',
      'Test yöntemi: Şıktaki ifadeyi zamirin yerine koyun; cümle anlamlı ve dilbilgisel kalmalı.',
      'Bağlamdan kelime anlamı: Kelimenin kendisini değil, cümledeki işlevini çözün — zıtlık bağlacı varsa anlamı önceki cümlenin tersidir.',
    ],
  },
  {
    id: 'sk.reading.attitude',
    name: 'Yazarın tutumu ve tonu',
    parentId: 'sk',
    types: ['reading'],
    summary: 'Metnin nesnel mi eleştirel mi destekleyici mi olduğunu belirleme.',
    notes: [
      'Tutum sıfatları: `objective`, `critical`, `sceptical`, `supportive`, `cautious`, `dismissive`, `enthusiastic`, `neutral`.',
      'Akademik metinlerin çoğu `objective` veya `cautiously optimistic`tir; `indifferent` (ilgisiz) ve `hostile` (düşmanca) nadiren doğrudur.',
      'Sinyal sözcükleri: `unfortunately`, `surprisingly`, `admittedly`, `arguably` yazarın duruşunu ele verir.',
    ],
  },
  {
    id: 'sk.coherence',
    name: 'Metin tutarlılığı ve akış',
    parentId: 'sk',
    types: ['paragraph-completion', 'irrelevant-sentence', 'cloze'],
    summary: 'Cümleler arası bağın kurulması — paragraf tamamlama ve bozan cümlenin temeli.',
    notes: [
      'Bir paragrafta her cümle, bir önceki cümlenin verdiği bilgiye bağlanır (eski bilgi → yeni bilgi).',
      'Bağ kurucular: bağlaçlar, zamirler (`this`, `such`, `these`), sözcük tekrarı ve eşanlamlılar.',
      'Paragraf tamamlamada boşluktan SONRAKİ cümle en güçlü ipucudur: `However` varsa boşluk zıt yönde bitmelidir.',
      'Bozan cümlede ölçüt KONU değil TEZDİR. Aynı konudan bahsedip tezi desteklemeyen cümle cevaptır.',
      '**Bozan cümle — 5 adımlı yöntem.** (1) Yalnızca I. cümleyi okuyun ve paragrafın CEVAPLADIĞI SORUYU bir cümleyle yazın: "X nasıl çalışır?", "X neden olur?", "X ne sonuç doğurur?"',
      '(2) II–V’i tek tek okurken her birine bir etiket verin: mekanizma / kanıt / örnek / karşılaştırma / sonuç / tarihçe / etki / öneri. Etiketi “tarihçe”, “etki”, “öneri”, “hukuk-siyaset” olan cümle güçlü adaydır.',
      '(3) Zamir ve gönderme zincirini izleyin: `this transfer`, `such a process`, `these two mechanisms`, `the missing water`. Her gönderme bir öncesini arar; zinciri koparan cümleyi işaretleyin.',
      '(4) Adayı çıkarıp paragrafı yeniden okuyun. Hiçbir şey eksilmiyorsa cevap odur. Eksiliyorsa (bir zamirin göndergesi, bir sayımın ayağı, bir sonucun öncülü kayboluyorsa) o cümle gereklidir.',
      '(5) Son kontrol: `therefore` ya da `as a result` ile başlayan cümleye öncül vermeyen hiçbir cümle paragrafa ait değildir.',
      '**Dört klasik tuzak:** (a) TARİHÇE — “ilk kez … tarafından tanımlandı”, “adını … dan alır”; (b) ETKİ/LOJİSTİK — mekanizma anlatılırken ekonomik, siyasi ya da dağıtım sonucu; (c) GENEL BİLGİ — doğru ama paragrafa hiçbir şey eklemeyen ansiklopedik cümle; (d) AYNI KONU, FARKLI TEZ — en zoru: konuyla gerçekten ilgili, ama paragrafın sorduğu sorudan başka bir soruyu yanıtlar.',
      'Cevap dağılımı konusunda sezginize güvenmeyin: bozan cümle en sık II ve III sırasında, yani paragrafın ORTASINDA gizlenir. I neredeyse hiç cevap olmaz, çünkü tezi o kurar.',
    ],
  },
  {
    id: 'sk.translation',
    name: 'Çeviri sadakati',
    parentId: 'sk',
    types: ['translation-en-tr', 'translation-tr-en'],
    summary: 'Anlamı eksiltmeden, eklemeden ve kipi bozmadan aktarma.',
    notes: [
      'Dört kontrol noktası: (1) kip kesinliği, (2) olumsuzluk ve kapsam, (3) neden–sonuç yönü, (4) eksik/fazla bilgi.',
      '`not all` = "hepsi değil" ≠ `none` = "hiçbiri". Bu en sık tuzaktır.',
      'Akıcılık ≠ doğruluk. En güzel Türkçe her zaman en doğru çeviri değildir.',
      'Önce İngilizce cümlenin iskeletini (özne–fiil–nesne) çıkarın, sonra şıkları bu iskelete göre eleyin.',
    ],
  },
  {
    id: 'sk.paraphrase',
    name: 'Yeniden ifade etme (restatement)',
    parentId: 'sk',
    types: ['restatement'],
    summary: 'Aynı anlamı farklı yapıyla kuran cümleyi tanıma.',
    notes: [
      'Orijinal cümleyi üç parçaya ayırın: kim/ne + ne yaptı + hangi ilişkiyle (sebep, zıtlık, koşul).',
      'Doğru şık üç parçanın da aynısını taşır; çeldiriciler birini değiştirir.',
      'En sık çeldirici: neden–sonuç yönünün ters çevrilmesi ya da kesinlik derecesinin artırılması.',
    ],
  },
  {
    id: 'sk.pragmatics',
    name: 'Konuşma dili ve diyalog mantığı',
    parentId: 'sk',
    types: ['dialogue'],
    summary: 'Replikler arası işlev uyumu (soru–cevap, öneri–tepki).',
    notes: [
      'Boşluktan SONRAKİ replik en güçlü ipucudur; cevabı oradan geriye doğru kurun.',
      'İşlev eşleşmesi: öneri ⇒ kabul/ret; soru ⇒ bilgi; şikâyet ⇒ empati/çözüm.',
      '`Actually`, `Well`, `I see your point, but…` gibi söylem belirteçleri repliğin yönünü verir.',
      'Fazla resmî veya fazla uzun şıklar genelde çeldiricidir; diyalog dili doğaldır.',
    ],
  },
];

export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]));

/** Yaprak konular (alt konusu olmayanlar) — ustalık takibi bunlar üzerinden yapılır. */
export const LEAF_TOPICS = TOPICS.filter((t) => !TOPICS.some((o) => o.parentId === t.id));

export function topicName(id: string): string {
  return TOPIC_BY_ID.get(id)?.name ?? id;
}
