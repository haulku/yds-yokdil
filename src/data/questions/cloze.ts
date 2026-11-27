import type { Passage, Question } from '../../types';

/**
 * CLOZE TEST — sınavda 17–21 ve 22–26 arası, iki parça hâlinde 10 soru.
 * Yönerge: "For these questions, choose the best word or expression to fill the
 * spaces in the passage."
 *
 * Tüm metinler ve sorular bu proje için özgün olarak yazılmıştır.
 */

export const CLOZE_PASSAGES: Passage[] = [
  {
    id: 'clz-p1',
    kind: 'cloze',
    title: 'Kent içi yeşil alanlar',
    field: 'sosyal',
    wordCount: 135,
    text: `Urban planners have long treated parks as a pleasant addition to a city rather than a necessity. Recent research, however, suggests that green space (1) ---- a measurable effect on public health. Residents living within a short walk of a park report lower levels of stress and are significantly more likely to meet recommended levels of physical activity. (2) ----, the benefits are not distributed evenly. In many cities, the wealthiest districts contain several times more green space per resident (3) ---- the poorest ones. Correcting this imbalance is expensive, since land in dense neighbourhoods is scarce and costly. Some municipalities have therefore turned to smaller interventions, (4) ---- converting disused railway lines into linear parks. Such projects are modest in scale, but their cumulative impact on a neighbourhood can be (5) ---- considerable.`,
  },
  {
    id: 'clz-p2',
    kind: 'cloze',
    title: 'Antibiyotik direnci',
    field: 'saglik',
    wordCount: 140,
    text: `Antibiotics transformed medicine in the twentieth century, turning once-fatal infections into routine complaints. That achievement is now (6) ---- threat. Bacteria reproduce rapidly, and any mutation that allows a cell to survive a drug is passed on to its descendants. Over time, the resistant strains come to (7) ---- the population. The process is accelerated whenever antibiotics are used unnecessarily, (8) ---- in agriculture, where the drugs have often been added to animal feed simply to promote growth. Several countries have now banned this practice. (9) ----, developing entirely new classes of antibiotics has proved far harder than expected, and few pharmaceutical companies consider the research commercially attractive. Unless this changes, doctors may eventually face infections for (10) ---- no effective treatment exists.`,
  },
  {
    id: 'clz-p3',
    kind: 'cloze',
    title: 'Pil geri dönüşümü',
    field: 'fen',
    wordCount: 138,
    text: `The shift to electric vehicles has created a problem that was barely discussed a decade ago: what to do with the batteries once they can no longer hold a useful charge. A battery pack that has fallen below eighty per cent of its original capacity is (11) ---- for driving, but it may still work perfectly well in a stationary storage system. Several manufacturers have begun to give such packs a second life in buildings, (12) ---- they help balance demand on the electricity grid. Eventually, though, every cell must be recycled. Current methods recover copper and aluminium efficiently, (13) ---- lithium is far more difficult to extract economically. Researchers are therefore working on processes that dissolve the cathode material (14) ---- damaging it, so that the compounds can be reused directly (15) ---- being broken down into raw elements.`,
  },
];

export const CLOZE_QUESTIONS: Question[] = [
  /* ---------------- Parça 1 ---------------- */
  {
    id: 'clz-001',
    type: 'cloze',
    passageId: 'clz-p1',
    topicIds: ['vc.collocation', 'gr.subject-verb'],
    difficulty: 2,
    targetSeconds: 45,
    stem: '(1)',
    options: [
      { id: 'A', text: 'makes' },
      { id: 'B', text: 'has' },
      { id: 'C', text: 'takes' },
      { id: 'D', text: 'does' },
      { id: 'E', text: 'gives' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluktan sonraki isme bakın: "a measurable **effect** on". "effect" ismiyle hangi fiil standart olarak kullanılır? Bu bir eş dizim sorusudur.',
      why: '**has** doğrudur. `have an effect on` = üzerinde etkisi olmak. İngilizcede "effect" ismi "have" fiiliyle eşleşir. Ayrıca özne "green space" tekildir, "has" uyumludur.',
      distractors: {
        A: '"make an effect" diye bir kalıp yoktur. "make a difference" ya da "make an impression" doğrudur ama "effect" ile değil.',
        C: '"take effect" (yürürlüğe girmek) farklı bir kalıptır ve nesne almaz: "The law takes effect in May." Burada "a measurable effect on public health" bir nesne öbeğidir.',
        D: '"do an effect" dilbilgisel olarak yanlıştır.',
        E: '"give an effect" de standart İngilizcede kullanılmaz.',
      },
      rule: '`have an effect/impact/influence on` · `make a difference/contribution to` · `take effect`.',
      vocab: [{ term: 'have an effect on', meaning: '-üzerinde etkisi olmak' }],
    },
  },
  {
    id: 'clz-002',
    type: 'cloze',
    passageId: 'clz-p1',
    topicIds: ['gr.connector', 'sk.coherence'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(2)',
    options: [
      { id: 'A', text: 'Similarly' },
      { id: 'B', text: 'For instance' },
      { id: 'C', text: 'However' },
      { id: 'D', text: 'Therefore' },
      { id: 'E', text: 'In short' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Bağlaç boşluklarında öncesini ve sonrasını ayrı ayrı özetleyin, sonra yönü belirleyin. ÖNCESİ: parklar sağlığa iyi geliyor (olumlu). SONRASI: "the benefits are not distributed evenly" (faydalar eşit dağılmıyor — olumsuz). Yön değişiyor.',
      why: '**However** doğrudur. Olumlu bir bulgudan onun sınırına geçiş yapılıyor: "Ancak faydalar eşit dağılmıyor." Zıtlık bağlacı gerekir. Devam eden cümleler de (zengin mahallelerde daha çok yeşil alan) bu eşitsizliği örnekliyor.',
      distractors: {
        A: '"Similarly" benzerlik kurar; oysa burada bir sınırlama/çelişki geliyor.',
        B: '"For instance" örnek verir. Eşit dağılmama, önceki cümlenin bir örneği değil, ona getirilen bir kayıttır.',
        D: '"Therefore" sonuç bildirir. Parkların sağlığa iyi gelmesi, faydaların eşitsiz dağılmasına yol açmaz.',
        E: '"In short" özet yapar. Burada yeni bir bilgi geliyor, özet değil.',
      },
      rule:
        'Cümlede "not", "fail to", "unfortunately", "yet" gibi olumsuz bir dönüş varsa ve öncesi olumluysa, zıtlık bağlacı (however, nevertheless, yet) arayın.',
      tip: 'Cloze metinlerinde bağlaç boşlukları en kolay puandır. Önce onları doldurun, metnin iskeleti ortaya çıkar.',
    },
  },
  {
    id: 'clz-003',
    type: 'cloze',
    passageId: 'clz-p1',
    topicIds: ['gr.comparison'],
    difficulty: 2,
    targetSeconds: 40,
    stem: '(3)',
    options: [
      { id: 'A', text: 'than' },
      { id: 'B', text: 'as' },
      { id: 'C', text: 'from' },
      { id: 'D', text: 'to' },
      { id: 'E', text: 'of' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Boşluktan önceki ifadeyi tarayın: "several times **more** green space per resident ----". "more" karşılaştırmalı bir biçimdir ve tek bir eşleşmesi vardır.',
      why: '**than** doğrudur. `more … than` zorunlu eşleşmedir. "En zengin bölgeler, en yoksul bölgelerden birkaç kat daha fazla yeşil alan içeriyor."',
      distractors: {
        B: '"as" eşitlik karşılaştırmasında kullanılır ve "as … as" biçiminde çift gelir. "more … as" diye bir yapı yoktur.',
        C: '"different from" kalıbında "from" doğrudur, ama "more" ile kullanılmaz.',
        D: '"superior to", "prior to" gibi kalıplarda "to" kullanılır; "more" ile değil.',
        E: '"of" burada dilbilgisel bir bağ kuramaz.',
      },
      rule: 'Zorunlu eşleşmeler: `more/-er … **than**` · `as … **as**` · `so … **that**` · `such … **that**`.',
      tip: 'Bu tip "otomatik" boşluklar cloze testinde her zaman bulunur. 10 saniyede çözüp okuma zamanı kazanın.',
    },
  },
  {
    id: 'clz-004',
    type: 'cloze',
    passageId: 'clz-p1',
    topicIds: ['gr.connector', 'vc.academic'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(4)',
    options: [
      { id: 'A', text: 'in spite of' },
      { id: 'B', text: 'such as' },
      { id: 'C', text: 'instead of' },
      { id: 'D', text: 'owing to' },
      { id: 'E', text: 'apart from' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluktan önce genel bir ifade var: "smaller interventions" (daha küçük müdahaleler). Boşluktan sonra somut bir şey: "converting disused railway lines into linear parks". Genel → özel geçişi bir ÖRNEKLEME ilişkisidir.',
      why: '**such as** doğrudur. "such as" örnek verir: "daha küçük müdahaleler — örneğin kullanılmayan demiryolu hatlarını doğrusal parklara dönüştürmek gibi". Ardından -ing gelmesi de uygundur (edat benzeri kullanım).',
      distractors: {
        A: '"in spite of" zıtlık kurar. Demiryolu dönüştürmek, küçük müdahalelere karşıt değil, onun bir örneğidir.',
        C: '"instead of" yerine geçmeyi bildirir: "küçük müdahaleler yerine" anlamı çıkar ki metin tam tersini söylüyor — belediyeler bu küçük müdahalelere yöneliyor.',
        D: '"owing to" sebep bildirir. Demiryolu dönüşümü, küçük müdahalelerin sebebi değildir.',
        E: '"apart from" dışlama ya da ekleme bildirir ("… dışında / … bir yana"). Burada bir dışlama yok; aksine kapsama var.',
      },
      rule:
        'Genel ifade → somut örnek geçişinde: `such as`, `for instance`, `for example`, `including`, `namely`.',
      tip: 'Boşluktan sonra somut, sayılabilir bir şey varsa ve öncesinde genel bir kategori varsa, cevap neredeyse kesin "such as"tır.',
    },
  },
  {
    id: 'clz-005',
    type: 'cloze',
    passageId: 'clz-p1',
    topicIds: ['vc.academic', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(5)',
    options: [
      { id: 'A', text: 'hardly' },
      { id: 'B', text: 'barely' },
      { id: 'C', text: 'nonetheless' },
      { id: 'D', text: 'scarcely' },
      { id: 'E', text: 'merely' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Cümleyi bir bütün olarak okuyun: "Such projects are **modest in scale**, **but** their cumulative impact … can be ---- considerable." "but" zaten zıtlığı kurmuş. Boşluk bu zıtlığı PEKİŞTİREN bir sözcük olmalı, olumsuzlayan değil.',
      why: '**nonetheless** = yine de, buna rağmen. "but" ile birlikte kullanılarak zıtlığı vurgular: "Projeler ölçek olarak mütevazıdır, ama yine de birikimli etkileri hatırı sayılır olabilir." Metnin bütün mantığı (küçük müdahalelerin anlamlı olduğu) bu okumayı destekler.',
      distractors: {
        A: '"hardly" = neredeyse hiç. "hardly considerable" = "neredeyse hiç kayda değer değil" anlamına gelir ve metnin tezini (küçük projeler işe yarıyor) çürütür.',
        B: '"barely" de olumsuzlayıcıdır: "barely considerable" = zar zor kayda değer. Aynı mantık hatası.',
        D: '"scarcely" yine olumsuzlayıcıdır ("neredeyse hiç"). Üç olumsuz zarf (hardly/barely/scarcely) birbirinin eşanlamlısıdır — üçü birden şıkta olduğuna göre üçü de yanlıştır.',
        E: '"merely" = yalnızca, sadece. Küçültür: "sadece kayda değer" ifadesi anlamsızdır ve "but" ile kurulan olumlu dönüşü bozar.',
      },
      rule:
        '**Altın eleme kuralı:** Şıklarda birbirinin eşanlamlısı olan birden fazla sözcük varsa (hardly / barely / scarcely), hepsi birden yanlıştır. Tek bir doğru cevap olmak zorundadır.',
      vocab: [
        { term: 'nonetheless', meaning: 'yine de, buna rağmen' },
        { term: 'cumulative', meaning: 'birikimli, kümülatif' },
        { term: 'modest in scale', meaning: 'ölçek olarak mütevazı' },
      ],
    },
  },

  /* ---------------- Parça 2 ---------------- */
  {
    id: 'clz-006',
    type: 'cloze',
    passageId: 'clz-p2',
    topicIds: ['gr.preposition', 'vc.collocation'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(6)',
    options: [
      { id: 'A', text: 'on' },
      { id: 'B', text: 'at' },
      { id: 'C', text: 'in' },
      { id: 'D', text: 'for' },
      { id: 'E', text: 'by' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluk bir edat boşluğudur ve çevresindeki sabit kalıbı bulmak gerekir: "That achievement is now ---- threat." Hangi edat "threat" ile bu anlamda eşleşir?',
      why: '**at** doğrudur. `be at risk / at threat / at stake` kalıbı tehlike altında olmayı anlatır. "O başarı artık tehdit altında." (En yaygın biçimi "under threat"tir; "at threat" de kullanılır ve şıklar arasında tek dilbilgisel seçenek budur.)',
      distractors: {
        A: '"on threat" diye bir kalıp yoktur. "on the threat of" ancak farklı bir yapıda gelir.',
        C: '"in threat" kullanılmaz. "in danger" doğrudur ama "in threat" değildir.',
        D: '"for threat" anlamsızdır; amaç bildirir.',
        E: '"by threat" araç bildirir ("tehdit yoluyla") ve cümlenin öznesiyle uyuşmaz: başarı tehdit yoluyla bir şey yapmıyor, tehdide maruz kalıyor.',
      },
      rule:
        'Tehlike kalıpları: `at risk` · `at stake` · `under threat` · `in danger` · `in jeopardy`. Her biri sabit edat alır.',
      tip: 'Edat boşluklarında anlam kurmaya çalışmayın — kalıbı hatırlayın. Hatırlamıyorsanız, tanıdık gelen tek biçimi seçin.',
    },
  },
  {
    id: 'clz-007',
    type: 'cloze',
    passageId: 'clz-p2',
    topicIds: ['vc.academic', 'vc.phrasal'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(7)',
    options: [
      { id: 'A', text: 'dominate' },
      { id: 'B', text: 'eliminate' },
      { id: 'C', text: 'reverse' },
      { id: 'D', text: 'imitate' },
      { id: 'E', text: 'withstand' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Önceki cümlenin mantığını takip edin: dirençli bakteriler hayatta kalıyor ve bu özelliği yavrularına aktarıyor. Zaman içinde ("Over time") dirençli suşların popülasyondaki payına ne olur? Artar — hatta baskın hâle gelir.',
      why: '**dominate** = baskın hâle gelmek, egemen olmak. Doğal seçilimin doğrudan sonucudur: hayatta kalan ve çoğalan suşlar popülasyonun çoğunluğunu oluşturur. "come to dominate the population" bu süreci anlatan standart ifadedir.',
      distractors: {
        B: '"eliminate" = ortadan kaldırmak. Dirençli suşlar popülasyonu yok etmez; onun bir parçası olarak çoğalır. Mantık tersine döner.',
        C: '"reverse" = tersine çevirmek. Dirençli suşlar süreci tersine çevirmez, sürdürür.',
        D: '"imitate" = taklit etmek. Bakteriler popülasyonu taklit etmez; bu biyolojik olarak anlamsızdır.',
        E: '"withstand" = dayanmak, direnmek. Dirençli bakteriler ilaca direnir — popülasyona değil. Nesne uyumsuzdur.',
      },
      rule:
        '`come to + V1` = zamanla … hâle gelmek. _They came to realise…_ / _The strain came to dominate…_',
      vocab: [
        { term: 'dominate', meaning: 'baskın olmak, egemen olmak' },
        { term: 'strain', meaning: '(mikrop) suş, tür' },
        { term: 'descendant', meaning: 'soyundan gelen' },
      ],
    },
  },
  {
    id: 'clz-008',
    type: 'cloze',
    passageId: 'clz-p2',
    topicIds: ['gr.connector'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(8)',
    options: [
      { id: 'A', text: 'rather than' },
      { id: 'B', text: 'as well as' },
      { id: 'C', text: 'as in' },
      { id: 'D', text: 'despite' },
      { id: 'E', text: 'because of' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Boşluktan önce genel bir durum: "antibiotics are used unnecessarily" (gereksiz kullanım). Boşluktan sonra somut bir alan: "agriculture, where the drugs have often been added to animal feed". Genelden özele, örnekleme ilişkisi.',
      why: '**as in** = … olduğu gibi, örneğin … alanında. Genel bir ilkenin somut bir örneğini verir: "antibiyotikler gereksiz yere kullanıldığında — tarımda olduğu gibi…". Ardından gelen "where" cümleciği de bir alanı tanımladığını doğrular.',
      distractors: {
        A: '"rather than" iki seçenekten birini reddeder. Tarım, gereksiz kullanımın alternatifi değil, bir örneğidir.',
        B: '"as well as" ekleme yapar ve iki PARALEL öğe ister. Burada "agriculture" ikinci bir eşdeğer öğe değil, örnektir. Ayrıca "unnecessarily" bir zarftır; onunla paralel bir isim gelmesi bozuk olur.',
        D: '"despite" zıtlık kurar; tarım örneği önceki cümleye karşıt değil, onu destekler.',
        E: '"because of" sebep bildirir. Tarım, gereksiz kullanımın sebebi değil, gerçekleştiği yerdir.',
      },
      rule:
        'Örnekleme ifadeleri: `such as` · `as in` · `for instance` · `including` · `notably` · `particularly`.',
      tip: 'Boşluktan sonra bir yer/alan adı ve ardından "where" geliyorsa, örnekleme ilişkisi kurulmuş demektir.',
    },
  },
  {
    id: 'clz-009',
    type: 'cloze',
    passageId: 'clz-p2',
    topicIds: ['gr.connector', 'sk.coherence'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(9)',
    options: [
      { id: 'A', text: 'As a result' },
      { id: 'B', text: 'Meanwhile' },
      { id: 'C', text: 'Likewise' },
      { id: 'D', text: 'In other words' },
      { id: 'E', text: 'Consequently' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Önceki cümle: bazı ülkeler hayvan yeminde antibiyotik kullanımını yasakladı (olumlu, çözüm yönünde bir gelişme). Sonraki cümle: yeni antibiyotik geliştirmek beklenenden zor çıktı ve şirketler ilgilenmiyor (olumsuz, ayrı bir sorun). İki cümle AYNI anda yaşanan FARKLI gelişmelerdir.',
      why: '**Meanwhile** = bu arada, aynı zamanda. İki paralel ama bağımsız gelişmeyi yan yana koyar: bir yanda yasaklar geliyor, öte yanda ilaç geliştirme tıkanmış durumda. Sonuç ilişkisi değil, eşzamanlılık ilişkisi vardır.',
      distractors: {
        A: '"As a result" sonuç bildirir. Yasakların, yeni antibiyotik geliştirmeyi zorlaştırdığı iddia edilmiyor — ikisi bağımsız gerçeklerdir.',
        C: '"Likewise" benzerlik kurar. Yasak koymak (ilerleme) ile araştırmanın tıkanması (geri adım) benzer değildir — aksine karşıt tondadırlar.',
        D: '"In other words" yeniden ifade eder. İkinci cümle birincisinin yeniden söylenişi değil, tamamen yeni bir bilgidir.',
        E: '"Consequently" de sonuç bildirir — A ile aynı sorunu taşır. Not: "As a result" ve "Consequently" eşanlamlıdır; ikisi birden şıkta olduğuna göre ikisi de yanlıştır.',
      },
      rule:
        '`Meanwhile` iki şeyi anlatır: (1) aynı anda olan farklı olaylar, (2) konu değiştirip başka bir cepheye geçiş. Akademik metinlerde ikinci kullanım yaygındır.',
      tip: 'Yine eleme kuralı: "As a result" ve "Consequently" aynı anlamdadır. İkisi de şıktaysa ikisi de elenir — bu tek adım soruyu üçe indirir.',
    },
  },
  {
    id: 'clz-010',
    type: 'cloze',
    passageId: 'clz-p2',
    topicIds: ['gr.clause.relative'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(10)',
    options: [
      { id: 'A', text: 'that' },
      { id: 'B', text: 'whom' },
      { id: 'C', text: 'which' },
      { id: 'D', text: 'what' },
      { id: 'E', text: 'whose' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Boşluktan hemen önce bir EDAT var: "for ----". Edattan sonra hangi bağlaçlar gelebilir? Bu tek bilgi şıkların çoğunu eler. Sonra gönderilen şeyin insan mı nesne mi olduğuna bakın.',
      why: '**which** doğrudur. (1) Edattan sonra yalnızca `which` ya da `whom` gelebilir. (2) Gönderme yapılan şey "infections" — bir nesne/durum, insan değil ⟹ `which`. Açılımı: "infections **for which** no effective treatment exists" = "kendileri için etkili bir tedavi bulunmayan enfeksiyonlar".',
      distractors: {
        A: '`that` edattan SONRA asla gelmez. Bu mutlak bir kuraldır: "for that" sıfat cümleciği kuramaz.',
        B: '`whom` yalnızca insanlar içindir. "infections" insan değildir.',
        D: '`what` bir isim cümleciği bağlacıdır, sıfat cümleciği kuramaz ve kendinden önce bir isim (antecedent) alamaz.',
        E: '`whose` sahiplik bildirir ve ardından İSİM gelmelidir: "infections whose treatment…". Burada ardından "no effective treatment exists" tam cümlesi var ve ayrıca "for" edatı "whose" ile bu biçimde kullanılmaz.',
      },
      rule:
        '**Edat + bağlaç:** `for which` · `in which` · `to which` · `by which` · `with whom` · `to whom`.\n⚠️ Edattan sonra ASLA `that` ve ASLA `who` gelmez.',
      translation:
        '… doktorlar sonunda etkili bir tedavinin bulunmadığı enfeksiyonlarla karşı karşıya kalabilir.',
      tip: 'Cloze metinlerinde edat + bağlaç boşlukları çok sık gelir. "for ----", "in ----", "to ----" gördüğünüzde doğrudan which/whom ikilisine bakın.',
    },
  },

  /* ---------------- Parça 3 ---------------- */
  {
    id: 'clz-011',
    type: 'cloze',
    passageId: 'clz-p3',
    topicIds: ['vc.academic', 'gr.preposition'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(11)',
    options: [
      { id: 'A', text: 'suitable' },
      { id: 'B', text: 'inadequate' },
      { id: 'C', text: 'essential' },
      { id: 'D', text: 'responsible' },
      { id: 'E', text: 'available' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Cümlenin yapısına dikkat: "… is ---- for driving, **but** it may still work perfectly well in a stationary storage system." "but" zıtlık kuruyor. İkinci yarı OLUMLU ("gayet iyi çalışabilir"), o hâlde boşluk OLUMSUZ olmalı.',
      why: '**inadequate** = yetersiz. Kapasitesi %80\'in altına düşmüş bir batarya artık araç sürmek için yetersizdir, ama sabit depolama için hâlâ işe yarar. "but" ile kurulan karşıtlık tam oturur. Edat uyumu da doğrudur: "inadequate for".',
      distractors: {
        A: '"suitable for" = uygun. Olumlu bir sözcüktür ve "but" ile kurulan zıtlığı yok eder: "sürüş için uygun ama depolama için de iyi" ifadesi çelişki değil, tekrardır.',
        C: '"essential for" = gerekli. Yine olumlu; aynı mantık hatası. Ayrıca kapasitesi düşmüş bir bataryanın sürüş için "gerekli" olması anlamsızdır.',
        D: '"responsible for" = sorumlu. Kişi ya da kurum için kullanılır; bir batarya sürüşten "sorumlu" olmaz.',
        E: '"available for" = mevcut, hazır. Erişilebilirlik bildirir; yeterlilik değil. Ayrıca olumlu olduğu için zıtlığı kuramaz.',
      },
      rule:
        '"but / however / yet" içeren cümlelerde iki yarı zıt yönlüdür. Bir yarının tonunu okuyup diğerini tersine çevirin.',
      vocab: [
        { term: 'inadequate', meaning: 'yetersiz', collocation: 'inadequate for' },
        { term: 'stationary', meaning: 'sabit, hareketsiz' },
      ],
    },
  },
  {
    id: 'clz-012',
    type: 'cloze',
    passageId: 'clz-p3',
    topicIds: ['gr.clause.relative'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(12)',
    options: [
      { id: 'A', text: 'which' },
      { id: 'B', text: 'where' },
      { id: 'C', text: 'that' },
      { id: 'D', text: 'whose' },
      { id: 'E', text: 'when' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluktan önceki isme bakın: "**in buildings**, ---- they help balance demand". Gönderme yapılan şey bir YERDİR (buildings). Sonra yan cümlenin tam olup olmadığını kontrol edin: "they help balance demand" — özne (they) ve yüklem (help) var, TAM.',
      why: '**where** doğrudur. İki gerekçe: (1) "buildings" bir yer bildirir. (2) Yan cümle tamdır; eksik bir özne/nesne yoktur. Bu iki koşul birlikte yer zarfı bağlacı "where"i gerektirir. Açılımı: "in buildings, **in which** they help balance demand".',
      distractors: {
        A: '"which" kullanılabilmesi için yan cümlede bir öğe EKSİK olmalıdır. Burada "they help balance demand" tam bir cümledir — "which" için boşluk yoktur. (Ancak "in which" doğru olurdu; edatsız "which" yanlıştır.)',
        C: '"that" virgülden sonra (non-defining clause) kullanılamaz. Ayrıca aynı eksik-öğe sorunu vardır.',
        D: '"whose" sahiplik bildirir ve ardından İSİM gerektirir: "buildings whose owners…". Burada ardından tam cümle var.',
        E: '"when" ZAMAN bildirir. "buildings" bir zaman dilimi değildir.',
      },
      rule:
        '**Hangi bağlaç?**\n• Yan cümle TAM + yer ⟹ `where` (= in/at which)\n• Yan cümle TAM + zaman ⟹ `when`\n• Yan cümle EKSİK (özne/nesne yok) ⟹ `which / who / that`\n• Ardından isim var ⟹ `whose`',
      tip: 'Bu, YDS\'nin en sık sorduğu bağlaç ayrımıdır. Her seferinde aynı iki soruyu sorun: (1) Gönderme yapılan ne? (2) Yan cümle tam mı?',
    },
  },
  {
    id: 'clz-013',
    type: 'cloze',
    passageId: 'clz-p3',
    topicIds: ['gr.connector'],
    difficulty: 3,
    targetSeconds: 45,
    stem: '(13)',
    options: [
      { id: 'A', text: 'so' },
      { id: 'B', text: 'because' },
      { id: 'C', text: 'whereas' },
      { id: 'D', text: 'unless' },
      { id: 'E', text: 'since' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'İki yarıyı karşılaştırın: "Current methods recover copper and aluminium **efficiently**" (verimli — olumlu) ↔ "lithium is far more **difficult** to extract economically" (zor — olumsuz). İki madde arasında bir KARŞITLIK kuruluyor.',
      why: '**whereas** = oysa, buna karşılık. İki şeyi doğrudan karşılaştırarak aralarındaki farkı vurgular: bakır ve alüminyum kolay geri kazanılıyor, buna karşılık lityum zor. Karşılaştırmalı zıtlık bağlacı tam burada kullanılır.',
      distractors: {
        A: '"so" sonuç bildirir. Bakırın verimli geri kazanılması, lityumun zor olmasına yol açmaz.',
        B: '"because" sebep bildirir. Yine mantıksal bağ kurulamıyor: lityumun zorluğu bakırın kolaylığının sebebi değildir.',
        D: '"unless" koşul bildirir ("… olmadıkça"). Cümlede bir koşul ilişkisi yok, bir karşılaştırma var.',
        E: '"since" burada sebep anlamında okunur ve B ile aynı sorunu yaşar. (Zaman anlamı da uymaz: cümlede zaman ifadesi yok.)',
      },
      rule:
        '**Zıtlık bağlaçlarının farkı:**\n• `whereas / while` → iki şeyi KARŞILAŞTIRIR (A böyle, B şöyle)\n• `although / even though` → BEKLENTİYİ boşa çıkarır (A olmasına rağmen B)\n• `however / nevertheless` → cümleler arası dönüş yapar',
      vocab: [
        { term: 'whereas', meaning: 'oysa, buna karşılık' },
        { term: 'extract', meaning: 'çıkarmak, ayrıştırmak' },
      ],
    },
  },
  {
    id: 'clz-014',
    type: 'cloze',
    passageId: 'clz-p3',
    topicIds: ['gr.preposition', 'gr.gerund-infinitive'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(14)',
    options: [
      { id: 'A', text: 'without' },
      { id: 'B', text: 'besides' },
      { id: 'C', text: 'despite' },
      { id: 'D', text: 'through' },
      { id: 'E', text: 'towards' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümlenin amacını okuyun: "processes that dissolve the cathode material ---- damaging it, **so that** the compounds can be **reused directly**". Bileşiklerin doğrudan yeniden kullanılabilmesi için malzemenin ZARAR GÖRMEMESİ gerekir. Boşluk bu olumsuzlamayı sağlamalı.',
      why: '**without** doğrudur. "without damaging it" = ona zarar vermeden. Amaç cümlesiyle ("so that the compounds can be reused directly") tam uyumludur: malzeme bozulmazsa doğrudan yeniden kullanılabilir. Edattan sonra -ing gelmesi de kuralına uygundur.',
      distractors: {
        B: '"besides damaging it" = ona zarar vermenin yanı sıra. Zararın GERÇEKLEŞTİĞİNİ varsayar ve amaç cümlesiyle çelişir.',
        C: '"despite damaging it" = zarar vermesine rağmen. Yine zararın olduğunu kabul eder; oysa süreç tam da zararı önlemek için tasarlanıyor.',
        D: '"through damaging it" = ona zarar vererek. Zararı bir ARAÇ hâline getirir — amaçla taban tabana zıttır.',
        E: '"towards damaging it" anlamsızdır; "towards" yönelim bildirir ve burada mantıklı bir okuma üretmez.',
      },
      rule:
        'Bir eylemin GERÇEKLEŞMEDİĞİNİ bildirmenin en kısa yolu: `without + -ing`.\n_He left **without saying** goodbye._ · _The reaction proceeds **without releasing** heat._',
      tip: '"so that" amaç cümlesi, boşluğun yönünü belirler. Amaca hizmet eden şıkkı seçin.',
    },
  },
  {
    id: 'clz-015',
    type: 'cloze',
    passageId: 'clz-p3',
    topicIds: ['gr.connector', 'gr.preposition'],
    difficulty: 4,
    targetSeconds: 50,
    stem: '(15)',
    options: [
      { id: 'A', text: 'in addition to' },
      { id: 'B', text: 'as a result of' },
      { id: 'C', text: 'rather than' },
      { id: 'D', text: 'in spite of' },
      { id: 'E', text: 'in terms of' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'İki seçenek karşı karşıya: bileşikler ya (a) "reused **directly**" ya da (b) "broken down into raw elements". Metnin tezi hangisini savunuyor? Doğrudan yeniden kullanımı. O hâlde ikincisi REDDEDİLİYOR.',
      why: '**rather than** = yerine, -mektense. İki seçenekten birini seçip diğerini dışlar: "ham elementlere ayrıştırılmak yerine doğrudan yeniden kullanılabilsin diye". "directly" sözcüğü de bu karşıtlığı destekler — doğrudan kullanım, parçalama işleminin alternatifidir.',
      distractors: {
        A: '"in addition to" ekleme yapar: "hem doğrudan kullanılsın hem de parçalansın" anlamı çıkar ki bu çelişkilidir — bir bileşik aynı anda hem korunup hem parçalanamaz.',
        B: '"as a result of" sebep bildirir: "parçalanmanın sonucu olarak doğrudan kullanılabilsin" mantıksızdır.',
        D: '"in spite of" zıtlık kurar ama yanlış türden: "parçalanmasına rağmen doğrudan kullanılabilsin" ifadesi, parçalanmanın gerçekleştiğini varsayar. Oysa amaç parçalamayı ÖNLEMEKTİR.',
        E: '"in terms of" = açısından, bakımından. Bir ölçüt bildirir; burada seçenekler arası bir tercih söz konusudur.',
      },
      rule:
        '**Seçenek reddetme ifadeleri:** `rather than` · `instead of` · `as opposed to`. Hepsi "A yerine B" yapısını kurar ve ardından -ing ya da isim alır.',
      translation:
        '… bileşiklerin ham elementlere ayrıştırılmak yerine doğrudan yeniden kullanılabilmesi için.',
      tip: 'Cloze\'un son boşuğu genelde metnin tezini özetler. Metnin ana fikrini destekleyen şıkkı seçin.',
    },
  },
];
