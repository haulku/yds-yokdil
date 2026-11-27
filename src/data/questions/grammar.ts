import type { Question } from '../../types';

/**
 * DİLBİLGİSİ — sınavda 7–16 arası, 10 soru.
 * Yönerge: "For these questions, choose the best word(s) or expression(s) to fill the space(s)."
 *
 * Tüm sorular bu proje için özgün olarak yazılmıştır.
 */

export const GRAMMAR_QUESTIONS: Question[] = [
  {
    id: 'gra-001',
    type: 'grammar',
    topicIds: ['gr.tense'],
    difficulty: 2,
    targetSeconds: 40,
    stem: 'Since the new filtering system ---- in 2019, the amount of plastic reaching the river mouth ---- by almost half.',
    options: [
      { id: 'A', text: 'has been installed / fell' },
      { id: 'B', text: 'was installed / has fallen' },
      { id: 'C', text: 'is installed / falls' },
      { id: 'D', text: 'had been installed / had fallen' },
      { id: 'E', text: 'installed / was falling' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki boşluklu zaman sorularında kilit nokta BAĞLAÇTIR. "Since" + belirli bir tarih ("in 2019") görüyorsanız, kalıp sabittir ve tek bir şık kalır.',
      why: '**was installed / has fallen** doğrudur. Kural: `Since` yan cümlesinde SIMPLE PAST (başlangıç anı), ana cümlede PRESENT PERFECT (o andan bugüne süren etki) kullanılır. Sistem 2019\'da kuruldu (bitmiş, tarihli olay); plastik miktarı o zamandan bugüne azaldı (etkisi süren değişim). Ayrıca sistem "kurulur" — edilgen çatı (was installed) doğrudur.',
      distractors: {
        A: 'Zamanlar yer değiştirmiş. "since" yan cümlesi present perfect alamaz; ayrıca ana cümlede simple past kullanmak "bugüne kadar" fikrini yok eder.',
        C: 'Geniş zaman, 2019 gibi geçmiş bir tarihle bağdaşmaz. "in 2019" bitmiş bir zamanı işaret eder.',
        D: 'Past perfect, geçmişteki başka bir olaydan ÖNCESİNİ gerektirir. Cümlede referans alınacak ikinci bir geçmiş olay yok; dayanak noktası bugündür.',
        E: '"installed" etken çatıdır: sistem kendi kendini kurmaz. Ayrıca "was falling" sürekliliği vurgular, oysa cümle tamamlanmış bir azalma oranı ("by almost half") veriyor.',
      },
      rule:
        '**Since kuralı:** `Since` + simple past ⟹ ana cümle present perfect.\n`Since 2019, X has increased.` / `Since the law was passed, emissions have dropped.`',
      translation:
        'Yeni filtreleme sistemi 2019\'da kurulduğundan beri nehir ağzına ulaşan plastik miktarı neredeyse yarı yarıya azalmıştır.',
      tip: 'Zaman sorularında önce zaman ZARFINI arayın: since, for, by the time, ago, already, yet, lately. Zarf, zamanı tek başına belirler.',
    },
  },

  {
    id: 'gra-002',
    type: 'grammar',
    topicIds: ['gr.tense'],
    difficulty: 3,
    targetSeconds: 45,
    stem: 'By the time the rescue team ---- the summit, the climbers ---- in the shelter for more than thirty hours.',
    options: [
      { id: 'A', text: 'reached / had been waiting' },
      { id: 'B', text: 'had reached / waited' },
      { id: 'C', text: 'reaches / have waited' },
      { id: 'D', text: 'was reaching / would wait' },
      { id: 'E', text: 'has reached / were waiting' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        '"By the time" iki olayı zaman çizgisine yerleştirir: biri DAHA ÖNCE başlamış, diğeri sonra gerçekleşmiştir. Hangisinin önce olduğunu belirleyin, önceki olaya perfect zaman verin.',
      why: '**reached / had been waiting** doğrudur. `By the time` + SIMPLE PAST ⟹ ana cümle PAST PERFECT. Ekip zirveye ulaştığında (daha sonraki olay, simple past), tırmanıcılar otuz saattir bekliyordu (daha önce başlamış ve o ana kadar sürmüş olay, past perfect continuous). "for more than thirty hours" süre bildirdiği için **continuous** biçim tercih edilir.',
      distractors: {
        B: 'Zamanlar ters. `By the time` yan cümlesi past perfect ALMAZ — perfect olan, ana cümledeki daha erken olaydır.',
        C: 'Geniş zaman + present perfect, geçmişte tamamlanmış bir kurtarma operasyonuna uymaz.',
        D: '"would wait" gelecek-geçmiş anlatır (geçmişte planlanan gelecek), oysa bekleme zaten yaşanmış ve sürmüştür.',
        E: '"has reached" present perfect\'tir ve belirli geçmiş bir anlatıya girmez; ayrıca "were waiting" otuz saatlik birikmiş süreyi veremez.',
      },
      rule:
        '**By the time kuralı:**\n• `By the time` + simple past ⟹ ana cümle **past perfect**\n• `By the time` + simple present ⟹ ana cümle **future perfect**\n_By the time you arrive, I **will have finished**._',
      translation:
        'Kurtarma ekibi zirveye ulaştığında tırmanıcılar otuz saatten fazla süredir barınakta bekliyordu.',
      tip: 'Süre bildiren "for + zaman" ifadesi perfect CONTINUOUS\'u işaret eder: had been waiting, has been working.',
    },
  },

  {
    id: 'gra-003',
    type: 'grammar',
    topicIds: ['gr.modal'],
    difficulty: 4,
    targetSeconds: 45,
    stem: 'The laboratory door was locked from the inside, so whoever took the samples ---- a key.',
    options: [
      { id: 'A', text: 'should have had' },
      { id: 'B', text: 'must have had' },
      { id: 'C', text: 'might have' },
      { id: 'D', text: 'needn’t have had' },
      { id: 'E', text: 'could have been' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Bu bir ÇIKARIM sorusudur. Verilen kanıta bakın: kapı içeriden kilitli. Bu kanıt, sonucu ne kadar kesin kılıyor? Kesinlik derecesine göre modal seçin.',
      why: '**must have had** = sahip olmuş olmalı (kesin çıkarım). Kapı kilitliyse ve biri örnekleri aldıysa, o kişinin anahtarı olması zorunludur. `must have + V3` geçmişe dair EN GÜÇLÜ olumlu çıkarımdır ve kanıtın kesinliğiyle örtüşür.',
      distractors: {
        A: '**should have had** = sahip olmalıydı (ama yoktu). Beklenti ya da eleştiri bildirir, çıkarım değil. Cümle bir kuralı değil, olmuş bir olayı açıklıyor.',
        C: '**might have** = olabilir (zayıf olasılık). Dilbilgisel olarak kurulabilir ama "so" bağlacı mantıksal bir ZORUNLULUK sonucu kuruyor; zayıf olasılık bu bağla uyumsuzdur. Ayrıca "might have a key" biçimi geçmiş çıkarım için eksiktir.',
        D: '**needn’t have had** = sahip olmasına gerek yoktu (ama vardı). Gereklilik yokluğu bildirir; kanıtla taban tabana zıttır.',
        E: '**could have been** yapısı bir SIFAT ya da pasif tamamlayıcı ister ("could have been stolen"). "could have been a key" = "bir anahtar olabilirdi" anlamına gelir ki özne (hırsız) ile uyuşmaz.',
      },
      rule:
        '**Geçmişe dair çıkarım merdiveni:**\n• `must have + V3` → kesinlikle öyledir\n• `may / might / could have + V3` → öyle olabilir\n• `can’t / couldn’t have + V3` → öyle olmuş olamaz\nAyrıca: `should have + V3` = yapmalıydı (yapmadı) · `needn’t have + V3` = gerek yoktu (yaptı).',
      translation:
        'Laboratuvar kapısı içeriden kilitliydi; dolayısıyla örnekleri her kim aldıysa bir anahtarı olmalı.',
      tip: 'Cümlede "so", "therefore", "it follows that" gibi sonuç bağlacı varsa, çıkarım güçlüdür ⟹ "must have" arayın.',
    },
  },

  {
    id: 'gra-004',
    type: 'grammar',
    topicIds: ['gr.conditional'],
    difficulty: 5,
    targetSeconds: 50,
    stem: 'If the museum ---- the manuscript when it was first offered, it ---- one of the most valuable items in its collection today.',
    options: [
      { id: 'A', text: 'bought / would be' },
      { id: 'B', text: 'had bought / would be' },
      { id: 'C', text: 'had bought / would have been' },
      { id: 'D', text: 'buys / will be' },
      { id: 'E', text: 'has bought / would have been' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Koşul cümlelerinde iki yarının ZAMANINI ayrı ayrı belirleyin. Bu cümlede iki farklı zaman işaretçisi var: "when it was first offered" (geçmiş) ve "today" (şimdi). Farklı zamanlar ⟹ KARMA (mixed) koşul.',
      why: '**had bought / would be** doğrudur. Bu bir **mixed conditional**\'dır: geçmişte gerçekleşmemiş bir koşulun BUGÜNE ait sonucu. Koşul geçmişe aittir ⟹ `If + had + V3`. Sonuç bugüne aittir ("today") ⟹ `would + V1`. Yani: "Müze o zaman satın almış olsaydı, bugün elinde en değerli parçalardan biri olurdu."',
      distractors: {
        A: '"bought" Tip 2 koşuldur ve ŞİMDİKİ gerçek dışılığı anlatır. Oysa "when it was first offered" koşulu açıkça geçmişe yerleştiriyor.',
        C: 'Saf Tip 3\'tür: geçmiş koşul → geçmiş sonuç. Ama "today" sözcüğü sonucun BUGÜNE ait olduğunu söylüyor; "would have been" bugünü anlatamaz. Bu, sorunun ana tuzağıdır.',
        D: 'Tip 1 koşul gerçek bir gelecek olasılığı anlatır. Oysa teklif geçmişte yapılmış ve kaçırılmıştır; olasılık kalmamıştır.',
        E: '`If` yan cümlesinde present perfect kullanılmaz; koşul cümlelerinde "has bought" biçimi yanlıştır.',
      },
      rule:
        '**Mixed conditional:** `If + had + V3, … would + V1 (now)`\n_If I had studied medicine, I **would be** a doctor now._\nTersi de mümkündür: `If + past simple, … would have + V3`\n_If he weren’t so careless, he **wouldn’t have lost** the file._',
      translation:
        'Müze, el yazması ilk teklif edildiğinde onu satın almış olsaydı, bugün koleksiyonundaki en değerli parçalardan biri olurdu.',
      tip: 'Sonuç cümlesinde "today / now / still" varsa sonuç ŞİMDİKİ zamandadır ⟹ "would + V1". Bu tek sözcük doğru şıkkı belirler.',
    },
  },

  {
    id: 'gra-005',
    type: 'grammar',
    topicIds: ['gr.conditional'],
    difficulty: 4,
    targetSeconds: 45,
    stem: '---- the storm warning earlier, the fishing boats would never have left the harbour that morning.',
    options: [
      { id: 'A', text: 'Had they received' },
      { id: 'B', text: 'If they would receive' },
      { id: 'C', text: 'Should they receive' },
      { id: 'D', text: 'Were they receiving' },
      { id: 'E', text: 'Unless they received' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Ana cümleye bakın: "would never have left" — bu `would have + V3`\'tür ve Tip 3 (geçmiş gerçek dışı) koşulun sonuç yapısıdır. O hâlde koşul yarısı da Tip 3 olmalıdır. Şıklarda "If" olmadığına göre DEVRİK (inversion) yapı aranıyor.',
      why: '**Had they received** doğrudur. Tip 3 koşulun devrik biçimi: `If they had received` ⟶ `Had they received`. `If` düşer, yardımcı fiil (`had`) özneden önce gelir. Anlam birebir aynıdır, yalnızca üslup daha resmîdir.',
      distractors: {
        B: '`If` yan cümlesinde "would" KULLANILMAZ. Bu, en sık yapılan koşul hatasıdır. (İstisna: kibar rica — "If you would kindly wait…")',
        C: '`Should they receive` = Tip 1\'in devrik biçimidir ("If they should receive" = ihtimalle gelecekte). Ana cümledeki "would have left" geçmişiyle uyuşmaz.',
        D: '`Were they receiving` Tip 2\'nin devrik biçimidir (şimdiki gerçek dışı). Yine geçmiş sonuçla uyuşmaz.',
        E: '`Unless` = "eğer … olmazsa". Anlamı tersine çevirir: "Uyarıyı almasalardı limandan çıkmazlardı" mantıksızdır — uyarıyı almadıkları için çıkmışlardır.',
      },
      rule:
        '**Üç devrik koşul:**\n• Tip 1: `Should you need help, call me.` (= If you should need)\n• Tip 2: `Were I you, I would resign.` (= If I were)\n• Tip 3: `Had I known, I would have told you.` (= If I had known)\nAyrıca: `Were it not for…` / `Had it not been for…` = … olmasaydı.',
      translation:
        'Fırtına uyarısını daha erken alsalardı, balıkçı tekneleri o sabah limandan asla ayrılmazdı.',
      tip: 'Şıklarda "If" yoksa ama koşul anlamı varsa, devrik yapı aranıyordur. Ana cümlenin yapısı (would / would have) hangi tip olduğunu söyler.',
    },
  },

  {
    id: 'gra-006',
    type: 'grammar',
    topicIds: ['gr.clause.noun'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'The researchers were unable to determine ---- the unusual readings were caused by a faulty sensor or by genuine seismic activity.',
    options: [
      { id: 'A', text: 'that' },
      { id: 'B', text: 'whether' },
      { id: 'C', text: 'what' },
      { id: 'D', text: 'which' },
      { id: 'E', text: 'unless' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Cümlenin sonunu okuyun: "… **or** by genuine seismic activity". Bir "or" ile iki seçenek sunuluyor. İki seçenek arasında belirsizlik ⟹ `whether`.',
      why: '**whether** = ... mı ... mı / olup olmadığı. "whether A or B" kalıbı iki olasılık arasındaki belirsizliği anlatır. "determine" fiili de belirsizliği çözme fiilidir ve bu yapıyla kusursuz uyuşur.',
      distractors: {
        A: '`that` KESİN bir bilgi aktarır: "They determined that the sensor was faulty." Oysa cümle tam tersini söylüyor — belirleyemediler. "that" belirsizlikle bağdaşmaz.',
        C: '`what` yan cümlede eksik bir öğe (özne veya nesne) gerektirir. Burada yan cümle tamdır: özne "the unusual readings", yüklem "were caused". Eksik öğe olmadığı için "what" kullanılamaz.',
        D: '`which` sınırlı bir küme içinden seçim yapar ve genellikle bir isimle gelir ("which sensor"). Tek başına kullanıldığında da önceden belirlenmiş bir küme gerektirir; burada yoktur.',
        E: '`unless` koşul bağlacıdır ("eğer … olmazsa") ve isim cümleciği kuramaz. "determine unless" dilbilgisel olarak kurulamaz.',
      },
      rule:
        '**whether vs. that vs. what:**\n• Belirsizlik / iki seçenek ⟹ `whether` (… or …, … or not)\n• Kesin bilgi, tam cümle ⟹ `that`\n• Yan cümlede ÖĞE EKSİK ⟹ `what`\nEdattan sonra ve to-infinitive öncesinde yalnızca `whether` kullanılır: _the question of **whether** to proceed_.',
      translation:
        'Araştırmacılar, olağandışı ölçümlerin arızalı bir sensörden mi yoksa gerçek sismik etkinlikten mi kaynaklandığını belirleyemediler.',
      tip: '"whether" mi "that" mi? Yan cümleyi tek başına okuyun: bir SORU gibi duruyorsa whether, bir BİLGİ gibi duruyorsa that.',
    },
  },

  {
    id: 'gra-007',
    type: 'grammar',
    topicIds: ['gr.clause.noun'],
    difficulty: 4,
    targetSeconds: 40,
    stem: '---- surprised the committee most was that the smallest department had produced the highest number of publications.',
    options: [
      { id: 'A', text: 'That' },
      { id: 'B', text: 'It' },
      { id: 'C', text: 'What' },
      { id: 'D', text: 'Which' },
      { id: 'E', text: 'Whether' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Boşluktan hemen sonra bir FİİL geliyor: "surprised". Demek ki boşluk, yan cümlenin ÖZNESİ görevini görüyor ve aynı zamanda tüm cümlenin öznesini kuruyor. Eksik öğe = özne.',
      why: '**What** doğrudur. `What` hem bağlaç hem de yan cümlenin öznesidir ("= the thing that"). Cümle: "[Komiteyi en çok şaşırtan şey] … idi." Bu yapıya **pseudo-cleft** denir ve bir bilgiyi vurgulamak için kullanılır.',
      distractors: {
        A: '`That` ile kurulan isim cümleciğinde yan cümle TAM olmalıdır: "That the department produced… surprised the committee." Ama burada "surprised"ın öznesi yok — "That surprised…" dersek cümle eksik kalır.',
        B: '`It` bir zamirdir, bağlaç değildir. "It surprised the committee most was that…" iki yüklemli bozuk bir cümle olur. (Doğru kullanım: "It was the small department that surprised…")',
        D: '`Which` bir isim cümleciğini cümle başında başlatamaz; sıfat cümleciği bağlacıdır ve kendinden önce bir isim ister.',
        E: '`Whether` belirsizlik bildirir ve ardından TAM cümle gelir. "Whether surprised the committee" dilbilgisel olarak kurulamaz.',
      },
      rule:
        '**Altın kural:** Yan cümlede özne ya da nesne EKSİKSE ⟹ `what`. Cümle TAMSA ⟹ `that`.\n_**What** he said was true._ (said\'in nesnesi eksik)\n_**That** he said it was surprising._ (cümle tam)',
      translation:
        'Komiteyi en çok şaşırtan şey, en küçük bölümün en yüksek sayıda yayın üretmiş olmasıydı.',
      tip: 'Cümle başında boşluk + hemen ardından fiil varsa, cevap neredeyse her zaman "What"tır.',
    },
  },

  {
    id: 'gra-008',
    type: 'grammar',
    topicIds: ['gr.clause.relative'],
    difficulty: 4,
    targetSeconds: 45,
    stem: 'The survey questioned 240 small businesses, ---- reported difficulty in securing credit during the first quarter.',
    options: [
      { id: 'A', text: 'most of them' },
      { id: 'B', text: 'most of which' },
      { id: 'C', text: 'most of whom' },
      { id: 'D', text: 'which most' },
      { id: 'E', text: 'that most of' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Virgülden sonra yeni bir YÜKLEM var ("reported") ama yeni bir özne yok. Demek ki bir sıfat cümleciği bağlacı gerekiyor. Sonra sorun: gönderme yapılan şey İNSAN mı NESNE mi?',
      why: '**most of which** doğrudur. İki gerekçe: (1) `businesses` bir kurum/nesnedir, insan değildir ⟹ `which`. (2) "Miktar belirteci + of + which/whom" yapısı, bir bütünün parçasını niteleyen standart akademik kalıptır. "240 işletmenin çoğu kredi bulmakta zorlandığını bildirdi."',
      distractors: {
        A: '`most of them` bir sıfat cümleciği kuramaz; "them" zamirdir, bağlaç değildir. İki bağımsız cümleyi virgülle birleştirmek olur (comma splice) — dilbilgisi hatasıdır. Noktalı virgül ya da "and" gerekirdi.',
        C: '`whom` yalnızca İNSANLAR için kullanılır. "businesses" işletmelerdir. (Eğer cümle "240 entrepreneurs" deseydi "most of whom" doğru olurdu.)',
        D: '`which most` sözcük sırası bozuktur. Miktar belirteci bağlaçtan ÖNCE gelir: "most of which", "several of which", "none of which".',
        E: '`that` virgülden sonra (non-defining clause) KULLANILAMAZ ve ayrıca "of" ile birleşmez.',
      },
      rule:
        '**Quantifier + of + which/whom:**\n_There were 40 participants, **12 of whom** dropped out._\n_He published six papers, **three of which** were cited widely._\nKullanılabilen belirteçler: most, many, some, several, few, none, all, both, half, a number of.',
      translation:
        'Anket 240 küçük işletmeye soruldu; bunların çoğu ilk çeyrekte kredi temin etmekte zorlandığını bildirdi.',
      tip: 'Virgülden sonra özne olmadan fiil geliyorsa, bağlaç şart. "them/it/they" içeren şıkları hemen eleyin.',
    },
  },

  {
    id: 'gra-009',
    type: 'grammar',
    topicIds: ['gr.clause.relative'],
    difficulty: 5,
    targetSeconds: 45,
    stem: 'The technique ---- the team identified the contamination has since been adopted by laboratories across Europe.',
    options: [
      { id: 'A', text: 'that' },
      { id: 'B', text: 'which' },
      { id: 'C', text: 'by which' },
      { id: 'D', text: 'whose' },
      { id: 'E', text: 'where' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Yan cümleyi tek başına yazın: "the team identified the contamination". Bu cümle TAM — öznesi ve nesnesi var. Eksik olan ne? Bir ARAÇ bildirimi: "takım kirliliği ne İLE belirledi?" Eksik öğe bir edat öbeğidir.',
      why: '**by which** doğrudur. "The team identified the contamination **by** the technique" cümlesindeki edat öbeği bağlaca taşınır: `by which`. `by` burada araç/yöntem bildirir ("bu teknik SAYESİNDE / ARACILIĞIYLA"). Akademik İngilizcede "the method by which", "the process by which" çok yaygın kalıplardır.',
      distractors: {
        A: '`that` tek başına yalnızca ÖZNE ya da NESNE boşluğunu doldurur. Burada yan cümle zaten tam; "that" koyarsak "the team identified the contamination that" gibi anlamsız bir yapı doğar.',
        B: '`which` da aynı sorunu yaşar — edatsız kullanıldığında özne/nesne boşluğu gerektirir. Yan cümle tam olduğu için yetmez.',
        D: '`whose` SAHİPLİK bildirir ve ardından bir İSİM gelmelidir: "the technique whose accuracy…". Burada ardından isim değil, tam bir cümle var.',
        E: '`where` YER bildirir. Bir teknik yer değildir. (Doğru kullanım: "the laboratory where they worked".)',
      },
      rule:
        '**Edat + which/whom:** Yan cümle tamsa ve eksik olan bir edat öbeğiyse, bağlaç edatla birlikte gelir.\n_the method **by which** · the extent **to which** · the rate **at which** · the scientist **to whom**_\n⚠️ Edattan sonra ASLA `that` gelmez.',
      translation:
        'Ekibin kirliliği belirlediği teknik, o zamandan beri Avrupa\'daki laboratuvarlar tarafından benimsenmiştir.',
      tip: 'Yan cümleyi ayrı bir cümle olarak yazın. Tam mı? O hâlde cevap "edat + which/whom" ya da "whose"dur.',
    },
  },

  {
    id: 'gra-010',
    type: 'grammar',
    topicIds: ['gr.connector'],
    difficulty: 2,
    targetSeconds: 35,
    stem: '---- the considerable cost of the restoration, the city council agreed that preserving the theatre was worthwhile.',
    options: [
      { id: 'A', text: 'Although' },
      { id: 'B', text: 'Despite' },
      { id: 'C', text: 'However' },
      { id: 'D', text: 'Because of' },
      { id: 'E', text: 'Whereas' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki adımlı eleme: **(1) YAPI** — boşluktan sonra ne geliyor, isim mi cümle mi? **(2) ANLAM** — iki yarı aynı yönde mi, zıt mı? Yapı önce gelir, çünkü anlamı doğru olup yapısı yanlış şıklar koyulur.',
      why: '**Despite** doğrudur. Boşluktan sonra "the considerable cost of the restoration" — bu bir İSİM ÖBEĞİDİR, yüklemi yoktur. `Despite` + isim kalıbı uyar. Anlam da doğrudur: maliyet yüksek (olumsuz) ama konsey korumaya değer buldu (olumlu) ⟹ zıtlık.',
      distractors: {
        A: '`Although` anlamca doğru (zıtlık) ama YAPICA yanlıştır: ardından özne + yüklemli TAM CÜMLE gerekir. "Although the cost **was** considerable, …" olsaydı doğru olurdu. Bu şık sorunun ana tuzağıdır.',
        C: '`However` bir cümle bağlacı (conjunctive adverb) değil bağlaç değildir; iki bağımsız cümleyi birleştirmek için noktalı virgül ya da nokta ister: "The cost was high; **however**, the council agreed…"',
        D: '`Because of` + isim yapıca doğrudur ama ANLAMI ters çevirir: "Yüksek maliyet YÜZÜNDEN korumaya değer buldular" mantıksızdır. Maliyet, korumayı destekleyen değil zorlaştıran bir etkendir.',
        E: '`Whereas` karşılaştırma bağlacıdır ve iki TAM CÜMLE arasında kullanılır ("X is cheap, whereas Y is expensive"). Cümle başında isim öbeğiyle kullanılmaz.',
      },
      rule:
        '**Yapı tablosu — ezberleyin:**\n| + İSİM | + CÜMLE |\n|---|---|\n| despite / in spite of | although / even though / though |\n| because of / owing to / due to | because / since / as |\n| during | while |\n⚠️ `despite of` diye bir yapı YOKTUR.',
      translation:
        'Restorasyonun hatırı sayılır maliyetine rağmen belediye meclisi tiyatroyu korumanın değerli olduğu konusunda hemfikir oldu.',
      tip: 'Boşluktan sonra YÜKLEM var mı? Varsa although/because, yoksa despite/because of. Bu tek soru 7–16 bandında neredeyse her sınavda çıkar.',
    },
  },

  {
    id: 'gra-011',
    type: 'grammar',
    topicIds: ['gr.connector'],
    difficulty: 3,
    targetSeconds: 40,
    stem: 'The vaccine must be stored below minus seventy degrees; ----, it loses its effectiveness within hours.',
    options: [
      { id: 'A', text: 'therefore' },
      { id: 'B', text: 'moreover' },
      { id: 'C', text: 'otherwise' },
      { id: 'D', text: 'similarly' },
      { id: 'E', text: 'nevertheless' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'İki cümle arasındaki mantıksal ilişkiyi tam olarak adlandırın. Birinci cümle bir KOŞUL/ZORUNLULUK getiriyor ("saklanmalıdır"). İkinci cümle, bu koşul YERİNE GETİRİLMEZSE ne olacağını söylüyor. Bu ilişkinin adı: olumsuz koşul.',
      why: '**otherwise** = aksi takdirde, yoksa. Bir koşulun sağlanmaması durumundaki sonucu bildirir: "Eksi yetmişin altında saklanmalı; aksi takdirde saatler içinde etkisini yitirir." Bu, "if it is not stored below −70°C" ifadesinin kısa karşılığıdır.',
      distractors: {
        A: '`therefore` = bu nedenle. Birinci cümlenin DOĞRUDAN sonucunu verir. Ama etkisini yitirmesi, düşük sıcaklıkta saklanmanın sonucu değildir — tam tersidir. Anlam ters döner.',
        B: '`moreover` = üstelik, ayrıca. Aynı yönde EK bilgi ekler. "Etkisini yitirir" bir ek bilgi değil, koşulun ihlali durumundaki sonuçtur.',
        D: '`similarly` = benzer şekilde. İki paralel durumu karşılaştırır. Burada karşılaştırılacak ikinci bir madde ya da durum yok.',
        E: '`nevertheless` = yine de. Zıtlık bildirir ve beklenmedik bir devam getirir. Ama ikinci cümle beklenmedik değil, tam da beklenen sonuçtur.',
      },
      rule:
        '**Bağlaçların anlam yönleri:**\n• Sonuç: therefore, thus, hence, consequently, as a result\n• Zıtlık: however, nevertheless, nonetheless, conversely\n• Ekleme: moreover, furthermore, in addition, besides\n• Olumsuz koşul: **otherwise** (= if not)\n• Benzerlik: similarly, likewise',
      translation:
        'Aşı eksi yetmiş derecenin altında saklanmalıdır; aksi takdirde saatler içinde etkinliğini kaybeder.',
      tip: '"otherwise" özel bir bağlaçtır: ancak öncesinde bir KOŞUL, ZORUNLULUK ya da EMİR varsa doğru olabilir. Öncesinde "must", "should", "have to", emir kipi arayın.',
    },
  },

  {
    id: 'gra-012',
    type: 'grammar',
    topicIds: ['gr.preposition'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'Most of the delays ---- a shortage of qualified technicians rather than from any flaw in the design itself.',
    options: [
      { id: 'A', text: 'resulted in' },
      { id: 'B', text: 'resulted from' },
      { id: 'C', text: 'led to' },
      { id: 'D', text: 'brought about' },
      { id: 'E', text: 'gave rise to' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Cümlenin ilerisine bakın: "rather than **from** any flaw". Bu "from" edatı, boşluktaki fiilin de "from" ile kullanıldığını ele veriyor. Paralel yapı kuralı burada cevabı doğrudan verir.',
      why: '**resulted from** = -den kaynaklanmak. Gecikmeler SONUÇ, teknisyen eksikliği SEBEPTİR. "rather than from any flaw" ifadesindeki "from" paralelliği de bunu doğrular: gecikmeler ne teknisyen eksikliğinden… ne de tasarım kusurundan.',
      distractors: {
        A: '`result in` = ile sonuçlanmak. Yönü TERSİNE çevirir: "gecikmeler teknisyen eksikliğine yol açtı" anlamı çıkar ki mantıksızdır. Bu, sorunun temel tuzağıdır — result in / result from ayrımı.',
        C: '`led to` = yol açtı. Yine sebep–sonuç yönü yanlış; ayrıca "rather than from" paralelliğiyle uyuşmaz.',
        D: '`brought about` = neden oldu. Aynı şekilde ters yön.',
        E: '`gave rise to` = doğurdu, yol açtı. Yine ters yön; "to" edatı alır, "from" ile paralellik kuramaz.',
      },
      rule:
        '**Sebep–sonuç yönü (hayati ayrım):**\n• A **results from** B ⟹ **B sebeptir**, A sonuçtur.\n• A **results in** B ⟹ **A sebeptir**, B sonuçtur.\nAynı mantık: `stem from` (kaynaklanmak) ↔ `lead to / give rise to / bring about` (yol açmak).',
      translation:
        'Gecikmelerin çoğu, tasarımın kendisindeki herhangi bir kusurdan değil, nitelikli teknisyen kıtlığından kaynaklanıyordu.',
      tip: 'Cümlede ileride bir edat tekrarı ("rather than from", "as well as to") varsa, paralel yapı boşluğun edatını doğrudan verir. Önce o edatı arayın.',
    },
  },

  {
    id: 'gra-013',
    type: 'grammar',
    topicIds: ['gr.passive'],
    difficulty: 3,
    targetSeconds: 40,
    stem: 'Rather than repairing the equipment themselves, the team decided to ---- by a certified technician.',
    options: [
      { id: 'A', text: 'have it serviced' },
      { id: 'B', text: 'have serviced it' },
      { id: 'C', text: 'be serviced it' },
      { id: 'D', text: 'service it' },
      { id: 'E', text: 'having it serviced' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Anahtar ifade: "Rather than repairing the equipment **themselves**". Demek ki ekip işi kendisi yapmıyor, BAŞKASINA YAPTIRIYOR. Bu, causative (ettirgen) yapı gerektirir. Ayrıca "by a certified technician" ifadesi de bunu doğruluyor.',
      why: '**have it serviced** doğrudur. Causative kalıp: `have + NESNE + V3`. "it" = the equipment (nesne), "serviced" = V3. Anlam: "ekipmanın bakımını yaptırmak". "decided to" ifadesinden sonra yalın fiil (have) gelmesi de doğrudur.',
      distractors: {
        B: 'Sözcük sırası bozuk. Causative yapıda nesne, V3\'ten ÖNCE gelir: "have **it** serviced", "have **the car** repaired". "have serviced it" yanlıştır.',
        C: '"be serviced it" iki hata içerir: causative yapıda "be" kullanılmaz ve pasif bir fiilin ardından nesne gelmez.',
        D: '"service it" etken yapıdır: ekibin kendisi bakım yapar demektir. Oysa cümle "rather than … themselves" diyerek bunu açıkça reddediyor.',
        E: '"having it serviced" ulaçtır (gerund). "decided to" kalıbı **to + V1** ister, "to having" olmaz.',
      },
      rule:
        '**Causative yapılar:**\n• `have + nesne + V3` → düzenli bir hizmet aldırmak: _I had my hair cut._\n• `get + nesne + V3` → aynı anlam, daha gayriresmî: _I got the car repaired._\n• `have/make + kişi + V1` → birine yaptırmak: _She made him apologise._\n• `get + kişi + to V1` → birini ikna ederek yaptırmak: _I got him to help me._',
      translation:
        'Ekip, ekipmanı kendisi onarmak yerine sertifikalı bir teknisyene bakımını yaptırmaya karar verdi.',
      tip: '"by + kişi" ifadesi görüyorsanız ve özne o işi kendisi yapmıyorsa, cevap neredeyse kesin olarak "have/get + nesne + V3"tür.',
    },
  },

  {
    id: 'gra-014',
    type: 'grammar',
    topicIds: ['gr.gerund-infinitive'],
    difficulty: 3,
    targetSeconds: 35,
    stem: 'The committee recommended ---- the deadline in order to give smaller applicants a realistic chance of ---- a complete proposal.',
    options: [
      { id: 'A', text: 'to extend / submitting' },
      { id: 'B', text: 'extending / to submit' },
      { id: 'C', text: 'extending / submitting' },
      { id: 'D', text: 'to extend / to submit' },
      { id: 'E', text: 'extend / submit' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'İki boşluk, iki ayrı kural. Birincisi: "recommend" fiilinin aldığı biçim. İkincisi: "of" edatından sonra gelen biçim. Her boşluğu ayrı değerlendirin.',
      why: '**extending / submitting** doğrudur. (1) `recommend` -ING alan fiillerdendir: "recommend doing sth". (2) `of` bir EDATTIR ve edattan sonra daima -ING gelir: "a chance **of** submitting". Her iki boşluk da gerund gerektirir.',
      distractors: {
        A: '"recommend to extend" yanlıştır — recommend to-infinitive almaz. (Doğru alternatif: "recommended **that** the deadline **be** extended" — subjunctive yapı.)',
        B: 'İkinci boşluk hatalı: "of to submit" dilbilgisel olarak imkânsızdır. Edattan sonra to-infinitive gelmez.',
        D: 'Her iki boşluk da hatalı — ikisi de yukarıdaki kurallara aykırı.',
        E: 'Yalın fiil biçimi ne "recommend" sonrası ne de "of" sonrası kullanılabilir.',
      },
      rule:
        '**-ING alan fiiller:** avoid, consider, suggest, recommend, deny, risk, involve, entail, postpone, resist, practise, mind, enjoy.\n**to + V1 alan fiiller:** aim, manage, fail, tend, intend, refuse, seek, afford, decide, agree, hesitate, offer.\n**EDATTAN SONRA HER ZAMAN -ING:** capable **of** solving · in addition **to** providing · look forward **to** hearing · instead **of** waiting.',
      translation:
        'Komite, daha küçük başvuru sahiplerine eksiksiz bir teklif sunma konusunda gerçekçi bir şans tanımak amacıyla son tarihin uzatılmasını önerdi.',
      tip: 'Tuzak: "look forward **to**" ve "be used **to**" kalıplarındaki "to" bir EDATTIR, mastar eki değil. Bu yüzden -ING alır: "look forward to seeing you".',
    },
  },

  {
    id: 'gra-015',
    type: 'grammar',
    topicIds: ['gr.comparison'],
    difficulty: 4,
    targetSeconds: 45,
    stem: 'No sooner ---- the preliminary results than the funding body requested a full independent review.',
    options: [
      { id: 'A', text: 'the journal published' },
      { id: 'B', text: 'did the journal publish' },
      { id: 'C', text: 'had the journal published' },
      { id: 'D', text: 'the journal had published' },
      { id: 'E', text: 'has the journal published' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        '"No sooner" cümle başında olumsuz bir zarftır ve iki şey gerektirir: (1) DEVRİK yapı, (2) belirli bir ZAMAN kalıbı. Ayrıca "than" ile eşleştiğine dikkat edin — "when" değil.',
      why: '**had the journal published** doğrudur. İki kural birlikte işler: (1) Cümle başındaki olumsuz zarf devrik yapı zorunlu kılar: yardımcı fiil (`had`) özneden önce gelir. (2) `No sooner … than` kalıbında ilk eylem PAST PERFECT, ikinci eylem SIMPLE PAST olur. Dergi yayımladı (önce) → fon kuruluşu inceleme istedi (hemen sonra).',
      distractors: {
        A: 'Devrik yapı yok. Cümle başındaki "No sooner" devrikliği zorunlu kılar; düz sıralama kullanılamaz.',
        B: '"did … publish" simple past devriğidir. Ama "No sooner … than" kalıbı past perfect ister; simple past bu kalıpla kullanılmaz.',
        D: 'Zaman doğru (past perfect) ama devrik yapı yok. Özne yardımcı fiilden önce gelmiş.',
        E: 'Present perfect, "than" sonrası simple past ("requested") ile uyuşmaz; ayrıca anlatı geçmiştedir.',
      },
      rule:
        '**Cümle başında olumsuz zarf ⟹ DEVRİK YAPI:**\n_**No sooner had** he arrived **than** the phone rang._\n_**Hardly had** she spoken **when** the lights went out._\n_**Never have I** seen such a thing._ · _**Not only did he** refuse, but he also complained._\n⚠️ Eşleşmeyi karıştırmayın: `no sooner … **than**` · `hardly/scarcely … **when**`.',
      translation:
        'Dergi ön sonuçları yayımlar yayımlamaz, fon kuruluşu tam ve bağımsız bir inceleme talep etti.',
      tip: 'Olumsuz zarf listesi: never, rarely, seldom, hardly, scarcely, no sooner, little, not only, under no circumstances, at no time. Hepsi cümle başında devrik yapı ister.',
    },
  },

  {
    id: 'gra-016',
    type: 'grammar',
    topicIds: ['gr.comparison'],
    difficulty: 3,
    targetSeconds: 40,
    stem: 'The dataset was ---- large that the team had to rewrite the analysis software before any meaningful results could be produced.',
    options: [
      { id: 'A', text: 'such' },
      { id: 'B', text: 'so' },
      { id: 'C', text: 'too' },
      { id: 'D', text: 'very' },
      { id: 'E', text: 'as' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluktan sonra ne geliyor? "large" — yalın bir SIFAT, yanında isim yok. Ve cümlenin devamında "that" var. Bu iki bilgi birlikte kalıbı belirler.',
      why: '**so** doğrudur. Kalıp: `so + sıfat/zarf + that + sonuç`. "o kadar büyüktü ki …" Veri kümesinin büyüklüğü, yazılımın yeniden yazılmasına yol açan bir SONUÇ doğuruyor.',
      distractors: {
        A: '`such` bir İSİM gerektirir: `such + a/an + sıfat + isim + that`. Doğru kullanım: "It was **such a large dataset that**…". Burada "dataset" boşluktan sonra değil, cümlenin başında özne olarak duruyor — bu yüzden "such" kullanılamaz. Sorunun ana tuzağı budur.',
        C: '`too + sıfat` yapısı olumsuz bir aşırılık bildirir ve `to + V1` ile devam eder: "too large **to** process". "too … that" kalıbı yoktur.',
        D: '`very` yalnızca derece artırır, SONUÇ cümlesi kuramaz. "very large that…" dilbilgisel olarak yanlıştır.',
        E: '`as` karşılaştırma yapar ve ikinci bir "as" ister: "as large as". Tek başına "that" ile sonuç kurmaz.',
      },
      rule:
        '**so vs. such:**\n• `so + sıfat/zarf + that` → _The test was **so difficult that** half the class failed._\n• `such + a/an + sıfat + isim + that` → _It was **such a difficult test that** half the class failed._\n• `so + many/much/few/little + isim + that` → _There were **so many errors that** we restarted._',
      translation:
        'Veri kümesi o kadar büyüktü ki, anlamlı sonuçlar üretilebilmesi için ekibin analiz yazılımını yeniden yazması gerekti.',
      tip: 'Boşluktan sonra yalnız sıfat varsa "so"; sıfat + isim varsa "such". Bu tek bakış soruyu bitirir.',
    },
  },

  {
    id: 'gra-017',
    type: 'grammar',
    topicIds: ['gr.subject-verb'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'The number of households relying on food assistance ---- steadily over the past three winters, although a number of charities ---- that the trend may now be levelling off.',
    options: [
      { id: 'A', text: 'have risen / reports' },
      { id: 'B', text: 'has risen / report' },
      { id: 'C', text: 'have risen / report' },
      { id: 'D', text: 'has risen / reports' },
      { id: 'E', text: 'rise / are reporting' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Araya giren uzun ifadeleri ("relying on food assistance") silin ve gerçek özneyi bulun. Sonra "the number of" ile "a number of" arasındaki farkı uygulayın — bu ikisi zıt davranır.',
      why: '**has risen / report** doğrudur. (1) **"The number of" ⟹ TEKİL.** Çünkü asıl özne "the number" (sayı) kelimesidir; sayı tektir. ⟹ "has risen". (2) **"A number of" ⟹ ÇOĞUL.** Burada "a number of" = "several/many" anlamında bir miktar belirtecidir; asıl özne "charities"tir. ⟹ "report". Ayrıca "over the past three winters" present perfect\'i doğrular.',
      distractors: {
        A: 'Her iki uyum da ters çevrilmiş — tam tersi hata.',
        C: 'İlk boşluk yanlış: "the number of" tekil fiil ister.',
        D: 'İkinci boşluk yanlış: "a number of charities" çoğul fiil ister.',
        E: 'Geniş zaman "over the past three winters" ile uyuşmaz; bu ifade present perfect gerektirir.',
      },
      rule:
        '**Zıt çift:**\n• `The number of X **is/has**…` → sayının kendisi (tekil)\n• `A number of X **are/have**…` → birçok X (çoğul)\nDiğer tuzaklar: `Each/Every/Either/Neither + tekil` · `Both/Several/Few + çoğul` · araya giren "of" öbekleri özneyi DEĞİŞTİRMEZ.',
      translation:
        'Gıda yardımına bağımlı hanelerin sayısı son üç kıştır istikrarlı biçimde artmıştır; ancak bazı yardım kuruluşları eğilimin artık durulmakta olabileceğini bildirmektedir.',
      tip: 'Uzun özne gördüğünüzde "of" ile başlayan her şeyi parantez içine alıp silin. Geriye kalan ilk isim gerçek öznedir.',
    },
  },

  {
    id: 'gra-018',
    type: 'grammar',
    topicIds: ['gr.clause.relative', 'gr.passive'],
    difficulty: 4,
    targetSeconds: 40,
    stem: '---- in the 1930s and largely forgotten since, the technique has recently attracted renewed interest among materials scientists.',
    options: [
      { id: 'A', text: 'Developing' },
      { id: 'B', text: 'Developed' },
      { id: 'C', text: 'Having developed' },
      { id: 'D', text: 'To develop' },
      { id: 'E', text: 'It was developed' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Bu bir INDIRGENMIŞ (reduced) cümlecik sorusudur. Kural basittir: indirgenmiş yapının öznesi, ana cümlenin öznesiyle AYNIDIR. Ana özneyi bulun ("the technique"), sonra sorun: teknik geliştiriyor mu, geliştiriliyor mu?',
      why: '**Developed** doğrudur. Teknik, 1930\'larda BAŞKALARI TARAFINDAN geliştirildi — yani edilgen. Edilgen indirgeme V3 (past participle) ile yapılır: "**Developed** in the 1930s…" = "Which **was developed** in the 1930s…". Ayrıca cümlenin devamındaki "and largely **forgotten**" de V3\'tür; paralellik bunu doğrular.',
      distractors: {
        A: '"Developing" etken indirgemedir ve "teknik bir şey geliştiriyor" anlamına gelir. Teknik bir fail değildir; ayrıca "and forgotten" ile paralellik bozulur.',
        C: '"Having developed" etken ve önceki zamanlıdır ("geliştirmiş olarak"). Yine teknik fail konumuna düşer; anlamsızdır.',
        D: '"To develop" amaç bildirir ("geliştirmek için"). Cümlede bir amaç ilişkisi yok, bir geçmiş kökeni var.',
        E: '"It was developed" tam bir cümledir; virgülle ana cümleye bağlanamaz (comma splice). Bağlaç ya da noktalı virgül gerekirdi.',
      },
      rule:
        '**Participle indirgeme:**\n• ETKEN ⟹ `-ing`: _The man **waiting** outside_ (= who is waiting)\n• EDİLGEN ⟹ `V3`: _The data **collected** last year_ (= which was collected)\n• Önce olan etken eylem ⟹ `Having + V3`: _**Having finished** the report, she left._\nKontrol: indirgenmiş yapının öznesi = ana cümlenin öznesi olmalıdır.',
      translation:
        '1930\'larda geliştirilen ve o zamandan beri büyük ölçüde unutulmuş olan teknik, son zamanlarda malzeme bilimciler arasında yeniden ilgi görmeye başlamıştır.',
      tip: 'Paralel yapı ipucu: cümlede "and + V3" görüyorsanız (burada "and forgotten"), boşluk da V3 olmalıdır.',
    },
  },

  {
    id: 'gra-019',
    type: 'grammar',
    topicIds: ['gr.conditional'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'Many of the early settlers wish they ---- more carefully before building their homes so close to the river.',
    options: [
      { id: 'A', text: 'planned' },
      { id: 'B', text: 'would plan' },
      { id: 'C', text: 'had planned' },
      { id: 'D', text: 'have planned' },
      { id: 'E', text: 'will plan' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        '"wish" üç farklı zaman alır ve her biri farklı anlam taşır. Pişmanlığın hangi zamana ait olduğunu belirleyin. İpucu: "before building their homes" — evler ZATEN yapılmıştır, yani pişmanlık GEÇMİŞE aittir.',
      why: '**had planned** doğrudur. `wish + past perfect` GEÇMİŞE dair pişmanlık bildirir: "keşke daha dikkatli planlasalardı". Evler çoktan yapıldığı ve nehre çok yakın oldukları için pişmanlık geçmişteki bir karara yöneliktir.',
      distractors: {
        A: '`wish + past simple` ŞİMDİKİ duruma dair pişmanlıktır: "wish I knew" = keşke bilsem (şu an bilmiyorum). Oysa burada eylem geçmişte tamamlanmıştır.',
        B: '`wish + would` başkasının davranışını değiştirmesine yönelik istek ya da rahatsızlık bildirir: "I wish you would stop that." Kendi geçmiş kararı için kullanılmaz.',
        D: '`wish` ile present perfect KULLANILMAZ. Dilbilgisel olarak geçersizdir.',
        E: '`wish` ile "will" kullanılmaz; gelecek için "wish + would" ya da "hope" kullanılır.',
      },
      rule:
        '**wish üçlüsü:**\n• `wish + past simple` → şimdiki duruma pişmanlık: _I wish I **had** more time._\n• `wish + past perfect` → geçmişe pişmanlık: _I wish I **had studied** harder._\n• `wish + would` → başkasının davranışı: _I wish he **would** listen._\nAynı kurallar `if only` için de geçerlidir.',
      translation:
        'İlk yerleşimcilerin çoğu, evlerini nehre bu kadar yakın inşa etmeden önce keşke daha dikkatli planlama yapsalardı diye düşünüyor.',
      tip: 'Eylem tamamlanmış ve geri alınamaz mı? ⟹ past perfect. Durum hâlâ sürüyor mu? ⟹ past simple.',
    },
  },

  {
    id: 'gra-020',
    type: 'grammar',
    topicIds: ['gr.passive', 'gr.clause.noun'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'The eruption ---- to have buried several settlements, although only two of them ---- so far.',
    options: [
      { id: 'A', text: 'believes / have excavated' },
      { id: 'B', text: 'is believed / have been excavated' },
      { id: 'C', text: 'is believing / were excavated' },
      { id: 'D', text: 'believed / had been excavated' },
      { id: 'E', text: 'has believed / are excavating' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki boşluk, iki ÇATI sorusu. Her boşluk için sorun: özne eylemi YAPIYOR mu, eyleme MARUZ mu kalıyor?',
      why: '**is believed / have been excavated** doğrudur. (1) Patlama bir şeye "inanmaz"; insanlar patlama hakkında inanır ⟹ edilgen: "is believed to have…". Bu, akademik İngilizcenin standart raporlama kalıbıdır. (2) Yerleşimler kazı YAPMAZ, kazılır ⟹ edilgen. "so far" ifadesi present perfect gerektirir ⟹ "have been excavated".',
      distractors: {
        A: 'Her iki çatı da etken — ikisi de anlamsız. Patlama inanamaz, yerleşimler kazamaz.',
        C: '"is believing" yanlıştır: "believe" bir durum fiilidir (stative verb) ve continuous biçimde kullanılmaz. Ayrıca "so far" simple past ile uyuşmaz.',
        D: '"believed" etkendir; ayrıca past perfect "so far" (şu ana kadar) ifadesiyle bağdaşmaz.',
        E: '"has believed" etkendir ve yine özne uyumsuzdur; "are excavating" de yerleşimleri fail yapar.',
      },
      rule:
        '**Akademik raporlama kalıbı (edilgen):**\n_It **is believed/said/thought/reported that** X…_ = _X **is believed/said to** …_\nGeçmişe gönderme için: `is believed **to have** + V3`\n_The manuscript **is thought to have been** written in the 9th century._',
      translation:
        'Patlamanın birkaç yerleşimi gömdüğüne inanılmaktadır; ancak bunlardan yalnızca ikisi şimdiye kadar kazılmıştır.',
      tip: '"so far", "up to now", "to date", "recently" ⟹ hepsi present perfect işaretçisidir.',
    },
  },

  {
    id: 'gra-021',
    type: 'grammar',
    topicIds: ['gr.comparison'],
    difficulty: 3,
    targetSeconds: 35,
    stem: '---- the sample size, ---- the margin of error in the final estimate.',
    options: [
      { id: 'A', text: 'The larger / the smaller' },
      { id: 'B', text: 'Larger / smaller' },
      { id: 'C', text: 'The largest / the smallest' },
      { id: 'D', text: 'As large as / as small as' },
      { id: 'E', text: 'So large / so small' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümlede iki paralel yapı var ve ikisi de boşlukla başlıyor. Bu simetrik yapı, orantısal karşılaştırma kalıbının ("ne kadar … o kadar …") işaretidir.',
      why: '**The larger / the smaller** doğrudur. Kalıp: `The + karşılaştırmalı, the + karşılaştırmalı` = "ne kadar … o kadar …". Örneklem büyüdükçe hata payı küçülür — istatistiğin temel ilkesi. Her iki tarafta da "the" ZORUNLUDUR.',
      distractors: {
        B: '"the" eksik. Bu kalıpta her iki karşılaştırmalı da belirli tanımlıkla kullanılır; "the" olmadan yapı kurulamaz.',
        C: 'Üstünlük derecesi (superlative) kullanılmış. Bu kalıp karşılaştırmalı (comparative) biçim ister: larger/smaller, not largest/smallest.',
        D: '"as … as" eşitlik karşılaştırmasıdır ve orantısal değişim bildirmez; ayrıca cümlede fiil yokluğunu açıklamaz.',
        E: '"so … so" diye bir karşılaştırma kalıbı yoktur.',
      },
      rule:
        '**The + comparative, the + comparative:**\n_**The more** you practise, **the better** you get._\n_**The higher** the temperature, **the faster** the reaction._\n⚠️ Bu kalıpta fiil (be) sıklıkla düşer: "The larger the sample(, is), the smaller the error(, is)."',
      translation:
        'Örneklem ne kadar büyükse, nihai tahmindeki hata payı o kadar küçüktür.',
      tip: 'İki boşluk da cümlenin başındaysa ve araya virgül girmişse, "The + comparative, the + comparative" kalıbını ilk sırada düşünün.',
    },
  },

  {
    id: 'gra-022',
    type: 'grammar',
    topicIds: ['gr.connector', 'gr.preposition'],
    difficulty: 5,
    targetSeconds: 45,
    stem: '---- being considerably cheaper to produce, synthetic fibres are also far more resistant to moisture ---- the natural materials they replaced.',
    options: [
      { id: 'A', text: 'Despite / from' },
      { id: 'B', text: 'In addition to / than' },
      { id: 'C', text: 'Because of / as' },
      { id: 'D', text: 'Rather than / to' },
      { id: 'E', text: 'Instead of / with' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki boşluk, iki bağımsız ipucu. **İkinci boşluk daha kolay — oradan başlayın.** Cümlede "far **more** resistant" var; karşılaştırmalı biçim "more" daima "than" ister. Bu tek bilgi şıkları B\'ye indirir. Sonra birinci boşluğu doğrulayın.',
      why: '**In addition to / than** doğrudur. (2. boşluk) `more … **than**` zorunlu eşleşmedir. (1. boşluk) Cümlede "**also**" sözcüğü var — bu bir EKLEME işaretçisidir: "hem daha ucuz hem de daha dayanıklı". `In addition to` + -ing yapısı ekleme bildirir ve "also" ile mükemmel uyum sağlar.',
      distractors: {
        A: '"Despite" zıtlık kurar, oysa "also" ekleme işaret ediyor; ayrıca "more resistant **from**" dilbilgisel olarak imkânsızdır.',
        C: '"Because of" sebep kurar — ucuz olmak, neme dayanıklı olmanın sebebi değildir. "more … as" de yanlış eşleşmedir.',
        D: '"Rather than" bir seçeneği reddeder ("ucuz olmak yerine"), ama cümle her iki özelliği birden sayıyor. "more … to" eşleşmesi de yanlıştır.',
        E: '"Instead of" yine değiştirme/yerine geçme bildirir; "also" ile çelişir. "more … with" yanlış eşleşmedir.',
      },
      rule:
        '**İki boşluklu sorularda strateji:** Kesin dilbilgisi kuralı olan boşuğu ÖNCE çözün (karşılaştırma, edat uyumu, zaman uyumu), anlam gerektiren boşluğu sonra doğrulayın.\n`more/-er … **than**` · `as … **as**` · `so … **that**` · `such … **that**` · `no sooner … **than**` · `hardly … **when**`',
      translation:
        'Üretimi çok daha ucuz olmasının yanı sıra, sentetik lifler yerini aldıkları doğal malzemelere kıyasla neme karşı çok daha dayanıklıdır.',
      tip: '"also", "too", "as well" sözcükleri cümlede EKLEME ilişkisi olduğunu söyler. Zıtlık bağlaçlarını (despite, although) hemen eleyin.',
    },
  },
];
