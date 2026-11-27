import type { Question } from '../../types';

/**
 * CÜMLE TAMAMLAMA — sınavda 27–36 arası, 10 soru.
 * Yönerge: "For these questions, choose the best option to complete the given sentence."
 *
 * Çözüm yöntemi her soruda aynıdır:
 *   1. Verilen yarının ZAMANINI ve KİPİNİ not et.
 *   2. Bağlacın YÖNÜNÜ belirle (zıtlık / sebep / koşul / amaç / zaman).
 *   3. Önce zaman uyumuyla ele, sonra mantıksal yönle ele.
 */

export const SENTENCE_COMPLETION_QUESTIONS: Question[] = [
  {
    id: 'sec-001',
    type: 'sentence-completion',
    topicIds: ['gr.conditional', 'gr.tense'],
    difficulty: 3,
    targetSeconds: 70,
    stem: 'If the city had invested in flood defences a decade ago, ----.',
    options: [
      { id: 'A', text: 'the damage from last winter’s storms would have been far less severe' },
      { id: 'B', text: 'the damage from last winter’s storms will be far less severe' },
      { id: 'C', text: 'the residents are now demanding an official inquiry' },
      { id: 'D', text: 'engineers warn that the river may burst its banks again' },
      { id: 'E', text: 'the council had already approved the necessary funding' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Verilen yarı: `If + had + V3` ⟹ Tip 3 koşul (geçmiş gerçek dışı). Bu yapının sonuç cümlesi sabittir. Üstelik "a decade ago" ve şıktaki "last winter" ikisi de geçmişe ait, yani sonuç da geçmişte olmalı.',
      why: '**A** doğrudur. Tip 3 koşulun sonuç kalıbı `would have + V3`\'tür: "would have been far less severe". Zaman mantığı da tutarlıdır: on yıl önce yatırım yapılsaydı (gerçekleşmedi), geçen kışki hasar daha az olurdu (gerçekleşmedi). Gerçek dışı geçmiş zinciri eksiksizdir.',
      distractors: {
        B: '"will be" gelecek zamandır. Tip 3 koşulla kullanılamaz; ayrıca "last winter" geçmişiyle doğrudan çelişir.',
        C: 'Dilbilgisel olarak bir cümle kuruyor ama bir KOŞUL SONUCU değil. "If…" ile başlayan cümle, koşula bağlı bir sonuç ister; sakinlerin şimdi soruşturma istemesi koşuldan bağımsız bir gerçektir.',
        D: 'Yine koşul sonucu değil, bağımsız bir uyarı. "would" içermediği için koşul yapısını tamamlamaz.',
        E: '"had already approved" past perfect\'tir ve bir sonuç değil, ikinci bir geçmiş olaydır. Ayrıca mantık ters döner: fon onaylandıysa yatırım neden yapılmamış olsun?',
      },
      rule:
        '**Koşul tipleri ve sonuç kalıpları:**\n| Koşul | Sonuç |\n|---|---|\n| If + present | will + V1 |\n| If + past simple | would + V1 |\n| If + had + V3 | would have + V3 |\n| If + had + V3 (+ *now*) | would + V1 (karma) |',
      translation:
        'Şehir on yıl önce sel savunmalarına yatırım yapmış olsaydı, geçen kışki fırtınalardan gelen hasar çok daha az ağır olurdu.',
      tip: 'Cümle tamamlamada ilk adım her zaman aynıdır: verilen yarının yapısını bir kalıba oturtun. Kalıp, şıkların yarısını otomatik eler.',
    },
  },

  {
    id: 'sec-002',
    type: 'sentence-completion',
    topicIds: ['gr.connector', 'sk.coherence'],
    difficulty: 3,
    targetSeconds: 70,
    stem: '---- the research team had collected more than two million observations, they were still unable to detect any clear seasonal pattern.',
    options: [
      { id: 'A', text: 'Because' },
      { id: 'B', text: 'Although' },
      { id: 'C', text: 'As soon as' },
      { id: 'D', text: 'In case' },
      { id: 'E', text: 'So that' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki yarının yönünü karşılaştırın. Birinci yarı: iki milyondan fazla gözlem toplanmış — bu bir GÜÇ/avantajdır. İkinci yarı: yine de hiçbir örüntü saptanamadı — bu bir BAŞARISIZLIKTIR. Beklenen sonuç gerçekleşmemiş ⟹ zıtlık.',
      why: '**Although** doğrudur. Bol veri toplamak normalde örüntü bulmayı kolaylaştırır; burada beklenti boşa çıkmıştır. "still" sözcüğü de bunu ele verir: "yine de" beklentinin karşılanmadığını vurgular. `Although` + tam cümle yapısı da uygundur.',
      distractors: {
        A: '"Because" sebep kurar: "çok veri topladıkları İÇİN örüntü bulamadılar" mantıksızdır — veri bolluğu, keşfetmeyi engellemez.',
        C: '"As soon as" zaman bildirir ("… yapar yapmaz"). Ama ikinci yarıdaki "still unable" anlık bir sonuç değil, süregelen bir durumdur; ayrıca zaman ilişkisi anlamsızdır.',
        D: '"In case" tedbir bildirir ("… ihtimaline karşı"). Veri toplamak bir tedbir olabilir ama ikinci yarı bir tedbirin sonucunu değil, bir başarısızlığı anlatıyor.',
        E: '"So that" amaç bildirir ("… için"). "Örüntü saptayamamak için iki milyon gözlem topladılar" anlamsızdır.',
      },
      rule:
        '**"still" bir zıtlık işaretçisidir.** Cümlede "still", "yet", "nevertheless", "even so" varsa, bağlaç neredeyse kesin olarak zıtlık bildirir.',
      translation:
        'Araştırma ekibi iki milyondan fazla gözlem toplamış olmasına rağmen, yine de belirgin bir mevsimsel örüntü saptayamadı.',
      tip: 'Beklenti kuralı: Birinci yarı ikinci yarıyı DOĞURMASI gerekirken doğurmuyorsa, bağlaç "although"dur.',
    },
  },

  {
    id: 'sec-003',
    type: 'sentence-completion',
    topicIds: ['gr.tense', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'The factory will not resume production ----.',
    options: [
      { id: 'A', text: 'until the safety inspectors have completed their assessment' },
      { id: 'B', text: 'until the safety inspectors will complete their assessment' },
      { id: 'C', text: 'although the safety inspectors completed their assessment' },
      { id: 'D', text: 'so that the safety inspectors had completed their assessment' },
      { id: 'E', text: 'unless the safety inspectors had not completed their assessment' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Verilen yarı gelecek zamandadır ("will not resume"). Şıklarda zaman bağlacı varsa, zaman bağlacından sonra "will" KULLANILMAZ — bu tek kural çoğu şıkkı eler.',
      why: '**A** doğrudur. İki kural birlikte işler: (1) Zaman bağlaçlarından sonra (`until, when, before, after, as soon as`) gelecek için present tense kullanılır. (2) Bir eylemin TAMAMLANMASI vurgulanıyorsa present perfect tercih edilir: "have completed". Anlam da tutarlıdır: müfettişler değerlendirmeyi bitirene kadar üretim başlamayacak.',
      distractors: {
        B: '"until … will complete" yanlıştır. Zaman bağlacından sonra "will" kullanılmaz — bu, YDS\'nin en sık test ettiği kurallardan biridir.',
        C: '"although" zıtlık kurar: "müfettişler değerlendirmeyi tamamladığı HÂLDE üretim başlamayacak" anlamına gelir. Mantıksızdır — tamamlanınca başlaması beklenir.',
        D: '"so that" amaç bildirir ve ardından past perfect gelmesi dilbilgisel olarak bozuktur; ayrıca amaç ilişkisi anlamsızdır.',
        E: 'Çifte olumsuzluk hatası: "will not resume **unless** … **had not** completed" anlamı tersine çevirir ve zaman uyumu da bozuktur.',
      },
      rule:
        '**Zaman bağlacından sonra "will" yok:**\n_I will call you **when I arrive**._ (❌ when I will arrive)\n_We will start **as soon as everyone has arrived**._\nBağlaçlar: when, after, before, until, till, as soon as, once, by the time.',
      translation:
        'Güvenlik müfettişleri değerlendirmelerini tamamlayana kadar fabrika üretime yeniden başlamayacak.',
      tip: 'Ana cümlede "will" görüp şıkta zaman bağlacı + "will" görüyorsanız, o şıkkı okumadan eleyin.',
    },
  },

  {
    id: 'sec-004',
    type: 'sentence-completion',
    topicIds: ['gr.clause.relative', 'gr.tense'],
    difficulty: 4,
    targetSeconds: 75,
    stem: '---- was finally published last year, more than three decades after the excavation ended.',
    options: [
      { id: 'A', text: 'The report of the findings of the site' },
      { id: 'B', text: 'A full report of what the team had found at the site' },
      { id: 'C', text: 'Reporting fully on what the team found' },
      { id: 'D', text: 'When the team reported their findings' },
      { id: 'E', text: 'That the team had found so much at the site' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluk cümlenin başında ve ardından doğrudan yüklem geliyor ("was finally published"). Demek ki boşluk ÖZNE olmalı ve TEKİL bir isim öbeği olmalı. Ayrıca anlam: "yayımlanan" şey bir rapor olmalı.',
      why: '**B** doğrudur. "A full report of what the team had found at the site" tekil bir isim öbeğidir ("A full report") ve "was published" ile uyuşur. İçindeki "what the team had found" isim cümleciği de doğru kurulmuştur: "find"ın nesnesi eksik olduğu için `what` kullanılır. Zaman da doğrudur: kazı bitti (geçmiş), bulgular daha öncesine ait (past perfect), rapor geçen yıl yayımlandı.',
      distractors: {
        A: 'Dilbilgisel olarak kurulabilir ama "the report of the findings of the site" üst üste "of" kullanımıyla bozuk ve anlamca belirsizdir ("alanın bulgularının raporu"). Akademik İngilizcede bu zincirden kaçınılır; ÖSYM bu tür hantal öbekleri çeldirici olarak kullanır.',
        C: '"Reporting fully…" bir ulaç öbeğidir ve "was published" ile uyuşmaz: bir raporlama eylemi yayımlanmaz, bir rapor yayımlanır.',
        D: '"When the team reported their findings" bir zaman cümleciğidir, özne olamaz. Ardından "was published" gelirse cümlenin öznesi kaybolur.',
        E: '"That the team had found so much" bir isim cümleciğidir ve teknik olarak özne olabilir, ama anlam bozulur: "ekibin bu kadar çok şey bulmuş olması yayımlandı" denemez — yayımlanan bir rapordur, bir olgu değil.',
      },
      rule:
        'Cümlenin başında boşluk + hemen ardından çekimli yüklem varsa, aranan ÖZNEDİR. Şıkların hangisinin tekil/çoğul isim öbeği olduğuna ve yüklemle uyuşup uyuşmadığına bakın.',
      translation:
        'Ekibin alanda bulduklarına dair tam bir rapor, kazının sona ermesinden otuz yıldan fazla süre sonra nihayet geçen yıl yayımlandı.',
      tip: 'Özne arayan sorularda şıkları tek tek yüklemle birleştirip yüksek sesle okuyun: "X was published" anlamlı mı?',
    },
  },

  {
    id: 'sec-005',
    type: 'sentence-completion',
    topicIds: ['gr.connector', 'gr.modal'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'Researchers must document every step of their procedure in detail ----.',
    options: [
      { id: 'A', text: 'so that other laboratories can replicate the experiment independently' },
      { id: 'B', text: 'because other laboratories replicated the experiment independently' },
      { id: 'C', text: 'although other laboratories can replicate the experiment independently' },
      { id: 'D', text: 'as soon as other laboratories had replicated the experiment' },
      { id: 'E', text: 'whereas other laboratories will replicate the experiment' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Verilen yarı bir ZORUNLULUK bildiriyor ("must document"). Bir zorunluluğun ardından en doğal devam AMAÇTIR: neden zorunlu? Şıklarda amaç bağlacı arayın.',
      why: '**A** doğrudur. `so that + can/could` amaç bildirir: "başka laboratuvarlar deneyi bağımsız olarak tekrarlayabilsin diye". Bilimsel yöntemin temel ilkesi olan tekrarlanabilirlik (replicability), ayrıntılı belgelemenin tam olarak nedenidir. Zaman uyumu da doğrudur: iki yarı da genel geçer bir ilkeyi anlatıyor.',
      distractors: {
        B: '"because … replicated" geçmiş zamandır ve bir sebep bildirir. Ama başka laboratuvarların geçmişte deneyi tekrarlamış olması, araştırmacıların şimdi belgelemesinin sebebi olamaz — zaman mantığı ters.',
        C: '"although" zıtlık kurar: "başka laboratuvarlar tekrarlayabildiği HÂLDE belgelemek zorundalar" anlamsızdır; tekrarlanabilirlik belgelemenin amacıdır, karşıtı değil.',
        D: '"as soon as … had replicated" zaman sıralaması kurar ve past perfect, ana cümledeki genel zorunlulukla uyuşmaz.',
        E: '"whereas" karşılaştırma yapar ve iki tarafın zıt özelliklerini sıralar. Burada karşılaştırılacak iki zıt durum yok.',
      },
      rule:
        '**Amaç bildirme biçimleri:**\n• `so that + özne + can/could/will/would + V1`\n• `in order that + özne + can/may`\n• `to + V1` / `in order to + V1` / `so as to + V1` (özne aynıysa)\n⚠️ "so that" ile "so" (sonuç) karıştırılmamalı.',
      translation:
        'Araştırmacılar, başka laboratuvarların deneyi bağımsız olarak tekrarlayabilmesi için prosedürlerinin her adımını ayrıntılı biçimde belgelemek zorundadır.',
      tip: '"must / should / need to" ile biten bir yarı gördüğünüzde, önce amaç (so that, in order to) şıklarına bakın.',
    },
  },

  {
    id: 'sec-006',
    type: 'sentence-completion',
    topicIds: ['gr.tense', 'gr.clause.relative'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'Ever since the first offshore wind farm was connected to the grid, ----.',
    options: [
      { id: 'A', text: 'the cost of generating a megawatt-hour has fallen by more than half' },
      { id: 'B', text: 'the cost of generating a megawatt-hour fell by more than half' },
      { id: 'C', text: 'the cost of generating a megawatt-hour had fallen by more than half' },
      { id: 'D', text: 'the cost of generating a megawatt-hour falls by more than half' },
      { id: 'E', text: 'the cost of generating a megawatt-hour will have fallen by more than half' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Beş şık ANLAMCA aynı, yalnızca ZAMAN farklı. Bu, sorunun saf bir zaman uyumu sorusu olduğunu gösterir. Verilen yarıdaki bağlaca bakın: "Ever since …" + simple past ("was connected").',
      why: '**A** doğrudur. `Since / Ever since` + simple past ⟹ ana cümle **present perfect**. İlk deniz üstü rüzgâr santralinin bağlandığı andan BUGÜNE kadar süren bir değişim anlatılıyor; "has fallen" bu süreyi kapsar. "Ever" sözcüğü de başlangıçtan bugüne kesintisiz süreyi vurgular.',
      distractors: {
        B: 'Simple past, "bugüne kadar" fikrini veremez. "fell" tek seferlik, bitmiş bir düşüş anlatır ve "ever since" ile kurulan süreklilikle çelişir.',
        C: 'Past perfect, geçmişte başka bir referans noktası gerektirir. Cümlede böyle bir ikinci geçmiş olay yok; referans noktası bugündür.',
        D: 'Geniş zaman genel doğruları anlatır. "Ever since" ile başlayan belirli bir süreç anlatımına uymaz.',
        E: 'Future perfect gelecekteki bir noktaya kadar tamamlanacak eylemi anlatır. Cümle geçmişten bugüne olan bir gelişmeyi anlatıyor.',
      },
      rule:
        '**Since kuralı (tekrar):** `Since/Ever since` + simple past ⟹ ana cümle present perfect (ya da present perfect continuous).\n_**Since** the law **was passed**, emissions **have dropped** sharply._',
      translation:
        'İlk deniz üstü rüzgâr santrali şebekeye bağlandığından bu yana, bir megavat-saat üretme maliyeti yarıdan fazla düşmüştür.',
      tip: 'Beş şık anlamca aynıysa soru kesinlikle dilbilgiseldir. Anlamı okumayı bırakın, yapıya odaklanın.',
    },
  },

  {
    id: 'sec-007',
    type: 'sentence-completion',
    topicIds: ['gr.connector', 'sk.coherence'],
    difficulty: 4,
    targetSeconds: 75,
    stem: '---- most of its neighbours rely heavily on imported gas, the country generates nearly all of its electricity from domestic hydropower.',
    options: [
      { id: 'A', text: 'Because' },
      { id: 'B', text: 'While' },
      { id: 'C', text: 'Now that' },
      { id: 'D', text: 'Provided that' },
      { id: 'E', text: 'In order that' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki farklı ÖZNE var: "most of its neighbours" ve "the country". İki farklı özne, iki farklı davranış ⟹ bu bir KARŞILAŞTIRMADIR, sebep-sonuç değil.',
      why: '**While** doğrudur. `While` burada zaman değil KARŞILAŞTIRMA anlamındadır ("oysa", "buna karşılık"): "Komşularının çoğu ithal gaza bağımlıyken, bu ülke elektriğinin neredeyse tamamını yerli hidroelektrikten üretiyor." İki ayrı özne arasındaki zıtlığı kurar.',
      distractors: {
        A: '"Because" sebep kurar: "komşuları ithal gaza bağımlı OLDUĞU İÇİN bu ülke hidroelektrik üretiyor". Mantıksal bağ yok — başka ülkelerin bağımlılığı, bu ülkenin kaynak yapısını belirlemez.',
        C: '"Now that" = "artık … olduğuna göre" — yeni ortaya çıkmış bir durumu sebep olarak sunar. Yine sebep ilişkisi kurulamıyor.',
        D: '"Provided that" = "şu koşulla ki". Koşul bildirir; burada koşul ilişkisi yok, iki bağımsız gerçek karşılaştırılıyor.',
        E: '"In order that" amaç bildirir. Komşuların gaza bağımlı olması bir amaç olamaz.',
      },
      rule:
        '**While iki anlamda kullanılır:**\n• ZAMAN: _**While** I was reading, the phone rang._ (aynı anda)\n• KARŞILAŞTIRMA: _**While** the north is dry, the south is humid._ (oysa)\nHangisi olduğunu ÖZNELER söyler: aynı özne/eşzamanlılık ⟹ zaman; farklı özneler/zıt özellikler ⟹ karşılaştırma.',
      translation:
        'Komşularının çoğu büyük ölçüde ithal gaza bağımlıyken, bu ülke elektriğinin neredeyse tamamını yerli hidroelektrik enerjisinden üretmektedir.',
      tip: 'İki yarıda iki FARKLI özne ve zıt özellikler varsa, bağlaç "while" ya da "whereas"tır.',
    },
  },

  {
    id: 'sec-008',
    type: 'sentence-completion',
    topicIds: ['gr.modal', 'gr.conditional'],
    difficulty: 5,
    targetSeconds: 80,
    stem: 'The signal was detected only once and never repeated, so ----.',
    options: [
      { id: 'A', text: 'astronomers cannot rule out the possibility that it was caused by interference' },
      { id: 'B', text: 'astronomers could not have ruled out the possibility of interference' },
      { id: 'C', text: 'astronomers should have ruled out the possibility of interference' },
      { id: 'D', text: 'astronomers need not have considered the possibility of interference' },
      { id: 'E', text: 'astronomers would rule out the possibility if it had been repeated' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        '"so" bir SONUÇ bağlacıdır: verilen yarıdaki durumun doğal sonucu aranıyor. Durum: sinyal bir kez saptandı, hiç tekrarlanmadı. Bunun sonucu nedir? Doğrulanamaz, dolayısıyla alternatif açıklamalar elenemez.',
      why: '**A** doğrudur. Sinyal tekrarlanmadığı için gökbilimciler onu başka kaynaklardan ayırt edemez ⟹ parazit (interference) olasılığını eleyemezler. "cannot rule out" şu anki bilgi durumunu anlatır ve "so" ile kurulan sonuç ilişkisine tam oturur. Zaman da uygundur: tespit geçmişte, çıkarım bugün geçerlidir.',
        distractors: {
        B: '"could not have ruled out" geçmişe dair bir imkânsızlık çıkarımıdır ("eleyememiş olabilirlerdi"). Oysa "so" şimdiki duruma dair bir sonuç istiyor; ayrıca anlam bulanıklaşıyor.',
        C: '"should have ruled out" bir ELEŞTİRİDİR: "elemeliydiler (ama elemediler)". Verilen yarı bir kusurdan değil, kanıtın doğasından söz ediyor — eleştiri için zemin yok.',
        D: '"need not have considered" = düşünmelerine gerek yoktu. Tam tersi: tek seferlik bir sinyalde parazit olasılığı TAM DA düşünülmesi gereken şeydir.',
        E: 'Anlam tersine döner: "tekrarlansaydı olasılığı elerlerdi" — oysa tekrarlanması sinyali DOĞRULAR, parazit olasılığını azaltır. Ayrıca "would rule out … if it had been" karma koşul yapısı burada mantıksızdır.',
      },
      rule:
        '`rule out` = elemek, dışlamak. `cannot rule out X` = X olasılığı hâlâ açık. Bilimsel yazının standart ihtiyat ifadesidir.',
      translation:
        'Sinyal yalnızca bir kez saptandı ve hiç tekrarlanmadı; bu nedenle gökbilimciler onun bir parazitten kaynaklanmış olma ihtimalini eleyemiyor.',
      tip: '"so / therefore / thus" ile biten yarılarda, şıkkın verilen bilgiden MANTIKEN ÇIKMASI gerekir. "Bu doğruysa şu zorunlu olarak doğru mu?" diye sorun.',
    },
  },

  {
    id: 'sec-009',
    type: 'sentence-completion',
    topicIds: ['gr.clause.noun', 'gr.tense'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'What makes the discovery particularly significant is ----.',
    options: [
      { id: 'A', text: 'that the fossil was preserved with its soft tissue intact' },
      { id: 'B', text: 'because the fossil was preserved with its soft tissue intact' },
      { id: 'C', text: 'the fossil preserving with its soft tissue intact' },
      { id: 'D', text: 'whether the fossil was preserved with its soft tissue intact' },
      { id: 'E', text: 'which the fossil was preserved with its soft tissue intact' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümle "What makes … is ----" kalıbıyla kurulmuş. Bu bir **pseudo-cleft** yapıdır ve "is"ten sonra bir İSİM ÖBEĞİ ya da bir **that-cümleciği** gelir. Şıkları bu kalıba göre eleyin.',
      why: '**A** doğrudur. `What … is **that** + tam cümle` kalıbı standarttır: "Keşfi özellikle önemli kılan şey, fosilin yumuşak dokusu bozulmadan korunmuş olmasıdır." "that" burada bir BİLGİ aktarır ve ardından gelen cümle tamdır (özne: the fossil, yüklem: was preserved).',
      distractors: {
        B: '"because" bir SEBEP bağlacıdır ve "is"ten sonra gelemez. "The reason is because…" bile yaygın bir hata sayılır; doğrusu "The reason is **that**…"tır.',
        C: '"the fossil preserving" etken ulaç yapısıdır: fosilin bir şeyi koruduğu anlamına gelir. Oysa fosil korunan taraftır (edilgen). Çatı hatası.',
        D: '"whether" BELİRSİZLİK bildirir ("korunup korunmadığı"). Ama cümle bir belirsizliği değil, bilinen ve önemli olan bir OLGUYU açıklıyor.',
        E: '"which" sıfat cümleciği bağlacıdır ve "is"ten sonra isim tamamlayıcısı olarak kullanılamaz; ayrıca ardından tam cümle geldiği için yeri yoktur.',
      },
      rule:
        '**Pseudo-cleft kalıbı:** `What + özne + yüklem + is/was + **that** + tam cümle`\n_**What** surprised me **was that** nobody complained._\n_**What** matters **is that** the data are reproducible._',
      translation:
        'Keşfi özellikle önemli kılan şey, fosilin yumuşak dokusu bozulmadan korunmuş olmasıdır.',
      tip: '"The reason / The problem / The point / What … is ----" kalıplarının hepsinde cevap "that + cümle"dir. "because" asla gelmez.',
    },
  },

  {
    id: 'sec-010',
    type: 'sentence-completion',
    topicIds: ['gr.tense', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'By the time the new regulations come into force next January, ----.',
    options: [
      { id: 'A', text: 'most manufacturers will have already redesigned their packaging' },
      { id: 'B', text: 'most manufacturers had already redesigned their packaging' },
      { id: 'C', text: 'most manufacturers have already redesigned their packaging' },
      { id: 'D', text: 'most manufacturers would already redesign their packaging' },
      { id: 'E', text: 'most manufacturers already redesigned their packaging' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Verilen yarı: "By the time … **come** into force **next January**". Zaman bağlacından sonra geniş zaman kullanılmış ama "next January" ifadesi bunun GELECEĞE ait olduğunu söylüyor. "By the time" + present ⟹ ana cümle future perfect.',
      why: '**A** doğrudur. Kural: `By the time` + simple present ⟹ ana cümle **future perfect** (`will have + V3`). Gelecekteki bir ana (önümüzdeki ocak) KADAR tamamlanmış olacak bir eylem anlatılıyor: "üreticilerin çoğu ambalajlarını çoktan yeniden tasarlamış olacak". "already" de tamamlanmışlığı pekiştirir.',
      distractors: {
        B: 'Past perfect geçmişe aittir; "next January" geleceğiyle doğrudan çelişir.',
        C: 'Present perfect bugüne kadar olanı anlatır. Oysa referans noktası gelecekteki bir tarihtir, bugün değil.',
        D: '"would redesign" geçmişten bakılan gelecektir (future in the past) ve tamamlanmışlık bildirmez; "already" ile uyuşmaz.',
        E: 'Simple past geçmişe aittir ve gelecekteki referans noktasıyla bağdaşmaz.',
      },
      rule:
        '**By the time ikilisi:**\n• `By the time` + **simple present** ⟹ ana cümle **future perfect**\n  _By the time you **arrive**, I **will have finished**._\n• `By the time` + **simple past** ⟹ ana cümle **past perfect**\n  _By the time you **arrived**, I **had finished**._',
      translation:
        'Yeni düzenlemeler önümüzdeki ocak ayında yürürlüğe girdiğinde, üreticilerin çoğu ambalajlarını çoktan yeniden tasarlamış olacak.',
      tip: '"already", "by then", "by next year" ifadeleri perfect zaman işaretçisidir. Referans noktası gelecekteyse future perfect.',
    },
  },

  {
    id: 'sec-011',
    type: 'sentence-completion',
    topicIds: ['gr.connector', 'sk.coherence'],
    difficulty: 5,
    targetSeconds: 80,
    stem: 'The algorithm performs extremely well on the data it was trained with, ----.',
    options: [
      { id: 'A', text: 'but its accuracy drops sharply when it encounters unfamiliar cases' },
      { id: 'B', text: 'so its accuracy drops sharply when it encounters unfamiliar cases' },
      { id: 'C', text: 'because its accuracy drops sharply when it encounters unfamiliar cases' },
      { id: 'D', text: 'and therefore it can be applied to any dataset without adjustment' },
      { id: 'E', text: 'unless its accuracy drops sharply when it encounters unfamiliar cases' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Verilen yarı olumludur: algoritma eğitim verisinde çok iyi çalışıyor. Şıkların hepsi aynı olguyu ("doğruluğu düşüyor") farklı BAĞLAÇLARLA sunuyor. Yani soru, bağlaç ilişkisinin doğru kurulmasını istiyor.',
      why: '**A** doğrudur. "but" zıtlık kurar: eğitim verisinde iyi ↔ yeni verilerde kötü. Bu, makine öğrenmesindeki **aşırı uyum (overfitting)** olgusunun klasik anlatımıdır. İki yarı birbirinin tersi yönde olduğu için zıtlık bağlacı zorunludur.',
      distractors: {
        B: '"so" sonuç kurar: "eğitim verisinde iyi çalıştığı İÇİN doğruluğu düşüyor" anlamı çıkar. Oysa iyi performans, kötü performansın sebebi değildir — ikisi karşıt gözlemlerdir.',
        C: '"because" sebep kurar ve yönü tersine çevirir: "doğruluğu düştüğü İÇİN eğitim verisinde iyi çalışıyor" mantıksızdır.',
        D: 'Anlam yanlışı: Eğitim verisinde iyi çalışması, her veri kümesine uyarlanabileceği anlamına GELMEZ — aksine bu, aşırı uyumun tam zıddı bir iddiadır. "therefore" ile kurulan çıkarım geçersizdir.',
        E: '"unless" koşul bildirir ("… olmadıkça") ve cümleyi anlamsız kılar: performans, doğruluğun düşmemesine bağlı bir koşul değildir.',
      },
      rule:
        '**Şıklar aynı içeriği farklı bağlaçlarla veriyorsa**, soru yalnızca mantıksal ilişkiyi ölçüyordur. İçeriği bir kez okuyun, sonra yalnızca bağlaçları karşılaştırın.',
      translation:
        'Algoritma, üzerinde eğitildiği veride son derece iyi performans gösteriyor; ancak tanımadığı durumlarla karşılaştığında doğruluğu keskin biçimde düşüyor.',
      tip: 'İki yarı zıt yönlüyse: but, yet, however, although. Aynı yönlüyse: and, so, therefore, because.',
    },
  },

  {
    id: 'sec-012',
    type: 'sentence-completion',
    topicIds: ['gr.gerund-infinitive', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 75,
    stem: 'Rather than building an entirely new terminal, ----.',
    options: [
      { id: 'A', text: 'the airport authority decided to expand the existing one' },
      { id: 'B', text: 'the existing one was decided to expand by the airport authority' },
      { id: 'C', text: 'it was the existing one which expanding was decided' },
      { id: 'D', text: 'expanding the existing one by the airport authority' },
      { id: 'E', text: 'the decision of the airport authority to have expanded the existing one' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümle "Rather than + -ing" ile başlıyor — bu bir indirgenmiş yapıdır. **Kural:** İndirgenmiş yapının gizli öznesi, ana cümlenin öznesiyle AYNI olmalıdır. "building" eylemini kim yapacaktı? Havalimanı idaresi. O hâlde ana cümlenin öznesi de "the airport authority" olmalıdır.',
      why: '**A** doğrudur. Ana cümlenin öznesi "the airport authority"dir ve "Rather than building…" yapısının gizli öznesiyle örtüşür: idare ya yeni terminal inşa edecekti ya da mevcudu genişletecekti; ikincisini seçti. Cümle de tamdır (özne + yüklem + nesne).',
      distractors: {
        B: 'Edilgen yapı özneyi değiştirir: ana cümlenin öznesi artık "the existing one"dır. Ama terminal bir şey "inşa edemez" — indirgenmiş yapının öznesiyle uyuşmaz. Buna **dangling participle** (sarkık ortaç) hatası denir ve YDS bunu özellikle test eder.',
        C: 'Sözdizimi bozuk: "it was … which expanding was decided" dilbilgisel olarak kurulamaz.',
        D: 'Çekimli yüklem yok. "expanding the existing one by the airport authority" bir isim öbeğidir, cümle değildir; ana cümle eksik kalır.',
        E: 'Yine çekimli yüklem yok — bu da bir isim öbeğidir. Ayrıca "to have expanded" zaman olarak uyumsuzdur.',
      },
      rule:
        '**Sarkık ortaç kuralı:** `-ing` ya da `V3` ile başlayan indirgenmiş yapının gizli öznesi, ana cümlenin öznesine eşit olmalıdır.\n❌ _Walking down the street, the building looked impressive._ (bina yürümüyor)\n✅ _Walking down the street, **I** found the building impressive._',
      translation:
        'Tamamen yeni bir terminal inşa etmek yerine, havalimanı idaresi mevcut olanı genişletmeye karar verdi.',
      tip: 'Cümle "-ing" ya da "Rather than -ing" ile başlıyorsa, şıkların ÖZNESİNE bakın. Eylemi yapamayacak bir özne varsa o şık elenir.',
    },
  },
];
