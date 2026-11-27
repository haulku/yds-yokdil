import type { Question } from '../../types';

/**
 * ÇEVİRİ — sınavda 37–42 arası, 6 soru (iki yön karışık).
 * Yönerge: "For these questions, choose the most accurate Turkish translation of the
 * sentences in English, and the most accurate English translation of the sentences
 * in Turkish."
 *
 * Çeviri sorularının dört kontrol noktası:
 *   1. KİP KESİNLİĞİ  — may/must/should doğru aktarılmış mı?
 *   2. OLUMSUZLUK/KAPSAM — "not all" ≠ "none"
 *   3. NEDEN–SONUÇ YÖNÜ — hangisi sebep, hangisi sonuç?
 *   4. EKSİK / FAZLA BİLGİ — şıkta cümlede olmayan bir şey var mı?
 */

export const TRANSLATION_QUESTIONS: Question[] = [
  /* ---------------- İngilizce → Türkçe ---------------- */
  {
    id: 'trn-001',
    type: 'translation-en-tr',
    topicIds: ['sk.translation', 'gr.modal'],
    difficulty: 3,
    targetSeconds: 90,
    stem: 'Although the drug may reduce the frequency of attacks in some patients, it should not be regarded as a cure.',
    options: [
      {
        id: 'A',
        text: 'İlaç bazı hastalarda atakların sıklığını azaltabilse de, bir tedavi olarak görülmemelidir.',
      },
      {
        id: 'B',
        text: 'İlaç bazı hastalarda atakların sıklığını azaltır; ancak kesinlikle bir tedavi değildir.',
      },
      {
        id: 'C',
        text: 'İlaç tüm hastalarda atakların sıklığını azalttığı için bir tedavi olarak görülebilir.',
      },
      {
        id: 'D',
        text: 'İlacın bazı hastalarda atakların sıklığını azaltması, onun bir tedavi olduğunu göstermez.',
      },
      {
        id: 'E',
        text: 'Bazı hastalar ilacın atakların sıklığını azalttığını düşünse de, bu bir tedavi sayılmaz.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümleyi parçalara ayırın ve her parçayı şıklarda tek tek arayın:\n① `Although` → "…-se de" (zıtlık)\n② `may reduce` → "azaltabilir" (olasılık, kesinlik DEĞİL)\n③ `in some patients` → "bazı hastalarda" (kapsam sınırlı)\n④ `should not be regarded` → "görülmemelidir" (öneri/uyarı, edilgen)',
      why: '**A** dört parçanın dördünü de doğru aktarıyor: "azaltabilse de" (may + although), "bazı hastalarda" (some), "görülmemelidir" (should not be regarded, edilgen ve öneri kipinde). Hiçbir bilgi eklenmemiş ya da çıkarılmamış.',
      distractors: {
        B: '**Kip hatası (iki kez).** "azaltır" kesinlik bildirir, oysa özgün cümlede "may" olasılık var. Ayrıca "kesinlikle bir tedavi değildir" bir OLGU iddiasıdır; özgün cümledeki "should not be regarded" ise bir ÖNERİ/uyarıdır. İkisi arasındaki fark, bilimsel yazıda kritiktir.',
        C: '**Kapsam ve yön hatası.** "tüm hastalarda" diyerek `some`u `all` yapıyor; ayrıca "Although" zıtlığını "…dığı için" sebebe çevirip cümlenin sonucunu tersine döndürüyor ("görülebilir"). Özgün cümlenin tam karşıtı.',
        D: 'Yakın ama eksik. "göstermez" bir ÇIKARIM reddidir; özgün cümledeki "should not be regarded" ise bir TAVSİYEDİR ("öyle görülmemeli"). Ayrıca "may" olasılığı kaybolmuş, "azaltması" kesinleşmiş.',
        E: '**Bilgi ekleme.** "Bazı hastalar … düşünse de" diyerek hastaların düşüncesinden söz ediyor. Oysa özgün cümlede hastaların ne düşündüğü geçmiyor; "in some patients" ilacın ETKİSİNİN kapsamını belirtiyor, hastaların görüşünü değil.',
      },
      rule:
        '**Kip merdiveni — Türkçe karşılıkları:**\n`may/might/could` → -ebilir · `can` → -ebilir (yeti) · `should/ought to` → -meli (öneri) · `must/have to` → -mek zorunda (zorunluluk) · `will` → -ecek (kesin)\n⚠️ Şıkta "kesinlikle", "mutlaka", "asla" gibi güçlendiriciler varsa, özgün cümlede karşılığını arayın.',
      vocab: [
        { term: 'regard sth as', meaning: '-i … olarak görmek' },
        { term: 'frequency', meaning: 'sıklık' },
      ],
      tip: 'Çeviri sorularında en sık tuzak KİP DEĞİŞTİRMEKTİR. Önce "may/might/should/must" arayın, sonra şıkta karşılığının korunup korunmadığına bakın.',
    },
  },

  {
    id: 'trn-002',
    type: 'translation-en-tr',
    topicIds: ['sk.translation', 'gr.preposition'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'The decline in bee populations results largely from habitat loss rather than from the pesticides that are often blamed for it.',
    options: [
      {
        id: 'A',
        text: 'Arı popülasyonlarındaki azalma, çoğunlukla bundan sorumlu tutulan böcek ilaçlarından ziyade büyük ölçüde yaşam alanı kaybından kaynaklanmaktadır.',
      },
      {
        id: 'B',
        text: 'Arı popülasyonlarındaki azalma, yaşam alanı kaybına ve çoğu zaman suçlanan böcek ilaçlarına yol açmaktadır.',
      },
      {
        id: 'C',
        text: 'Yaşam alanı kaybı ve böcek ilaçları, arı popülasyonlarındaki azalmadan eşit ölçüde sorumludur.',
      },
      {
        id: 'D',
        text: 'Arı popülasyonlarındaki azalmadan sorumlu tutulan böcek ilaçları, yaşam alanı kaybına büyük ölçüde katkıda bulunmaktadır.',
      },
      {
        id: 'E',
        text: 'Böcek ilaçları yüzünden arı popülasyonları azalmakta ve bu da yaşam alanı kaybına yol açmaktadır.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Bu soruda tek bir şey belirleyicidir: **NEDEN–SONUÇ YÖNÜ.** "results **from**" = -den KAYNAKLANIR. Yani azalma SONUÇ, yaşam alanı kaybı SEBEPTİR. İkinci olarak "rather than" bir karşılaştırma kuruyor: asıl sebep A, sanılan sebep B değil.',
      why: '**A** yönü doğru kuruyor: azalma ← yaşam alanı kaybından kaynaklanıyor. "…-den ziyade" ile "rather than" karşıtlığı korunmuş; "bundan sorumlu tutulan" ifadesiyle "that are often blamed for it" sıfat cümleciği de eksiksiz aktarılmış. "largely" = "büyük ölçüde" de yerinde.',
      distractors: {
        B: '**Yön tersine çevrilmiş.** "yol açmaktadır" = results IN. Oysa cümlede "results FROM" var. Azalma sebep değil, sonuçtur. Bu, çeviri bölümünün bir numaralı tuzağıdır.',
        C: '**Anlam tahrifi.** "eşit ölçüde sorumludur" diyor; oysa cümle tam tersini savunuyor — asıl sorumlu yaşam alanı kaybı, böcek ilaçları değil. "rather than" karşıtlığı tamamen silinmiş.',
        D: '**İki hata birden.** Özneyi değiştiriyor (böcek ilaçları özne olmuş) ve böcek ilaçlarının yaşam alanı kaybına katkıda bulunduğunu söylüyor — cümlede böyle bir iddia yok.',
        E: '**Tam ters okuma.** Böcek ilaçlarını asıl sebep yapıyor; oysa cümle onları "sıkça suçlanan ama asıl sebep olmayan" etken olarak konumlandırıyor.',
      },
      rule:
        '**Yön kontrolü — ezberleyin:**\n• `A results from B` / `A stems from B` / `A arises from B` ⟹ **B sebep**, A sonuç ⟹ "A, B\'den kaynaklanır"\n• `A results in B` / `A leads to B` / `A brings about B` ⟹ **A sebep**, B sonuç ⟹ "A, B\'ye yol açar"',
      vocab: [
        { term: 'result from', meaning: '-den kaynaklanmak' },
        { term: 'habitat loss', meaning: 'yaşam alanı kaybı' },
        { term: 'be blamed for', meaning: '-den sorumlu tutulmak' },
      ],
      tip: 'Çeviri sorusunu okurken fiilin edatını parmakla işaretleyin: from mu in mi? Yanlış yön, şıkkın geri kalanı ne kadar güzel olursa olsun onu eler.',
    },
  },

  {
    id: 'trn-003',
    type: 'translation-en-tr',
    topicIds: ['sk.translation'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'Not all of the participants who completed the first stage of the study agreed to take part in the follow-up interviews.',
    options: [
      {
        id: 'A',
        text: 'Çalışmanın ilk aşamasını tamamlayan katılımcıların hiçbiri takip görüşmelerine katılmayı kabul etmedi.',
      },
      {
        id: 'B',
        text: 'Çalışmanın ilk aşamasını tamamlayan katılımcıların tamamı takip görüşmelerine katılmayı kabul etmedi.',
      },
      {
        id: 'C',
        text: 'Takip görüşmelerine katılmayı kabul eden katılımcıların hepsi çalışmanın ilk aşamasını tamamlamamıştı.',
      },
      {
        id: 'D',
        text: 'Çalışmanın ilk aşamasını tamamlayan katılımcıların çoğu takip görüşmelerine katılmayı kabul etti.',
      },
      {
        id: 'E',
        text: 'Çalışmanın ilk aşamasını tamamlayan katılımcıların hepsi takip görüşmelerine katılmayı kabul etmiş değildi.',
      },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Bu soru tek bir mantık ayrımını ölçer: **"not all" ≠ "none".** "Not all" = "hepsi değil" — yani bazıları kabul etti, bazıları etmedi. "None" = "hiçbiri" — yani kimse kabul etmedi. Bu ikisi çok farklı iddialardır.',
      why: '**E** doğrudur. "hepsi … kabul etmiş değildi" kalıbı Türkçede tam olarak "not all" anlamını verir: kısmi olumsuzluk. Katılımcıların bir kısmı kabul etmiş, bir kısmı etmemiştir. "who completed the first stage" sıfat cümleciği de doğru yere bağlanmış.',
      distractors: {
        A: '**Tam olumsuzluk hatası.** "hiçbiri … kabul etmedi" = "none agreed". Bu, cümlenin söylediğinden çok daha güçlü bir iddiadır. En sık yapılan çeviri hatasıdır.',
        B: '**Türkçe belirsizlik tuzağı.** "tamamı … kabul etmedi" cümlesi Türkçede iki türlü okunabilir ama baskın okuma "hiçbiri kabul etmedi"dir (tam olumsuzluk). Bu yüzden "not all"un güvenli karşılığı değildir. ÖSYM bu belirsizliği bilerek çeldirici olarak koyar.',
        C: '**Yapı tersine çevrilmiş.** Burada olumsuzlanan şey "ilk aşamayı tamamlamak" olmuş; oysa özgün cümlede olumsuzlanan "takip görüşmelerine katılmayı kabul etmek"tir. İki sıfat cümleciği yer değiştirmiş.',
        D: '**Bilgi ekleme.** "çoğu … kabul etti" diyor. "Not all" yalnızca "hepsi değil" der; kabul edenlerin çoğunlukta mı azınlıkta mı olduğunu SÖYLEMEZ. Bir oran iddiası eklemek yanlıştır.',
      },
      rule:
        '**Kısmi vs. tam olumsuzluk:**\n| İngilizce | Türkçe |\n|---|---|\n| not all | hepsi … değil (bazıları öyle) |\n| none / not any | hiçbiri |\n| not every | her biri değil |\n| few | çok az (neredeyse hiç) |\n| a few | birkaç (biraz var) |\n| not necessarily | mutlaka değil |',
      translation:
        'Çalışmanın ilk aşamasını tamamlayan katılımcıların hepsi takip görüşmelerine katılmayı kabul etmiş değildi.',
      tip: 'Cümlede "not all", "not every", "not necessarily", "few" varsa şıkları KAPSAM açısından tarayın. "Hiçbiri", "hepsi", "asla" içeren şıkları önce eleyin.',
    },
  },

  {
    id: 'trn-004',
    type: 'translation-en-tr',
    topicIds: ['sk.translation', 'gr.conditional'],
    difficulty: 5,
    targetSeconds: 95,
    stem: 'Had the warning system been tested properly, the engineers would have discovered the fault long before the bridge was opened to traffic.',
    options: [
      {
        id: 'A',
        text: 'Uyarı sistemi düzgün biçimde test edilseydi, mühendisler köprü trafiğe açılmadan çok önce arızayı fark ederdi.',
      },
      {
        id: 'B',
        text: 'Uyarı sistemi düzgün biçimde test edilirse, mühendisler köprü trafiğe açılmadan önce arızayı fark edecektir.',
      },
      {
        id: 'C',
        text: 'Mühendisler arızayı köprü trafiğe açılmadan çok önce fark ettiği için uyarı sistemi düzgün biçimde test edildi.',
      },
      {
        id: 'D',
        text: 'Uyarı sistemi düzgün biçimde test edilmiş olsaydı bile, mühendisler arızayı köprü trafiğe açıldıktan sonra fark edecekti.',
      },
      {
        id: 'E',
        text: 'Köprü trafiğe açılmadan önce uyarı sisteminin düzgün test edilmesi gerekiyordu; ancak mühendisler arızayı fark etmedi.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümle "Had the warning system been tested…" ile başlıyor — bu **devrik Tip 3 koşuldur** (= If the warning system had been tested). Tip 3 = geçmişte GERÇEKLEŞMEMİŞ koşul + GERÇEKLEŞMEMİŞ sonuç. Türkçe karşılığı: "…-seydi, …-ardı/-erdi".',
      why: '**A** doğrudur. "test edilseydi" (gerçekleşmemiş geçmiş koşul) + "fark ederdi" (gerçekleşmemiş geçmiş sonuç) = Tip 3 kalıbı eksiksiz. Örtük anlam da korunuyor: sistem düzgün test EDİLMEDİ ve arıza fark EDİLMEDİ. "long before" = "çok önce" de doğru aktarılmış.',
      distractors: {
        B: '**Tip hatası.** "test edilirse … fark edecektir" Tip 1 koşuldur: gerçek, gelecekteki bir olasılık. Oysa köprü zaten açılmış ve olay yaşanmıştır; geriye dönülemez.',
        C: '**Yön tamamen ters.** Koşul cümlesini sebep-sonuç cümlesine çevirip olayları gerçekleşmiş gibi anlatıyor. Üstelik "test edildi" diyerek Tip 3\'ün örtük anlamını (test EDİLMEDİ) tersine döndürüyor.',
        D: '**İki hata.** "bile" ekleyerek ödün cümlesi (concessive) kuruyor — özgün cümlede "even if" yok. Ayrıca "açıldıktan sonra" diyerek "long before" (çok önce) ifadesini tersine çeviriyor.',
        E: '**Yapı değişikliği.** Koşul yapısını tamamen atıp bir zorunluluk ("gerekiyordu") ve bir olgu ("fark etmedi") cümlesine dönüştürüyor. Örtük anlam kısmen korunsa da çeviri sadakati bozuluyor; ayrıca "long before" kayboluyor.',
      },
      rule:
        '**Koşul tiplerinin Türkçe karşılıkları:**\n| Tip | İngilizce | Türkçe |\n|---|---|---|\n| 1 | If + present, will + V1 | …-irse, …-ecek |\n| 2 | If + past, would + V1 | …-se, …-ardı (şimdi) |\n| 3 | If + had V3, would have V3 | …-seydi, …-ardı (geçmiş) |\n| Karma | If + had V3, would + V1 | …-seydi, şimdi …-ardı |',
      translation:
        'Uyarı sistemi düzgün biçimde test edilseydi, mühendisler köprü trafiğe açılmadan çok önce arızayı fark ederdi.',
      tip: 'Devrik koşul (Had/Were/Should ile başlayan) gördüğünüzde panik yapmayın: başına "If" koyup normal sıraya çevirin, sonra tipini belirleyin.',
    },
  },

  {
    id: 'trn-005',
    type: 'translation-en-tr',
    topicIds: ['sk.translation', 'gr.clause.relative'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'The committee rejected the proposal on the grounds that it would place an unreasonable burden on small businesses.',
    options: [
      {
        id: 'A',
        text: 'Komite, küçük işletmelere makul olmayan bir yük bindireceği gerekçesiyle teklifi reddetti.',
      },
      {
        id: 'B',
        text: 'Komite teklifi reddetti ve bu durum küçük işletmelere makul olmayan bir yük bindirdi.',
      },
      {
        id: 'C',
        text: 'Küçük işletmelere makul olmayan bir yük bindiren komite, teklifi reddetmek zorunda kaldı.',
      },
      {
        id: 'D',
        text: 'Komite, teklifin küçük işletmelere makul olmayan bir yük bindirip bindirmeyeceğini tartıştı.',
      },
      {
        id: 'E',
        text: 'Teklif küçük işletmelere makul olmayan bir yük bindirdiği için komite tarafından kabul edilmedi.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'İki yapıyı doğru çözün: ① `on the grounds that` = "… gerekçesiyle / … gerekçesine dayanarak" — bu bir GEREKÇE bildirir, komitenin öne sürdüğü sebeptir. ② `would place` = "bindirecek(ti)" — bu bir ÖNGÖRÜDÜR, gerçekleşmiş bir olgu değil.',
      why: '**A** her iki yapıyı da doğru aktarıyor: "… gerekçesiyle" (on the grounds that) ve "bindireceği" (would place — gelecek/öngörü, gerçekleşmemiş). Teklif reddedildiği için yük hiç bindirilmemiştir; "bindireceği" bu varsayımsallığı korur.',
      distractors: {
        B: '**Zaman ve mantık hatası.** "bindirdi" diyerek yükü GERÇEKLEŞMİŞ gösteriyor. Oysa teklif reddedildi, dolayısıyla yük hiç doğmadı. "would place" varsayımsaldır.',
        C: '**Özne karıştırması.** Yükü bindiren taraf komite olmuş; oysa yükü bindirecek olan TEKLİFTİR. Ayrıca "reddetmek zorunda kaldı" ifadesi cümlede olmayan bir zorunluluk ekliyor.',
        D: '**Eylem değişikliği.** "tartıştı" diyor; oysa komite tartışmadı, REDDETTİ. Ayrıca "bindirip bindirmeyeceğini" ifadesi bir belirsizlik kuruyor — oysa komite karara varmış durumda.',
        E: 'Yakın ama iki kusuru var: (1) "bindirdiği için" ifadesi yükü gerçekleşmiş bir olgu gibi sunuyor ("would" varsayımsallığı kayboldu). (2) "on the grounds that" komitenin ÖNE SÜRDÜĞÜ gerekçeyi vurgular; "…-dığı için" ise bunu nesnel bir olgu hâline getirir. İnce ama ÖSYM\'nin ayırt ettiği bir fark.',
      },
      rule:
        '**"would" çevirisi:** Geçmiş bir bağlamda "would + V1" ya geleceği (geçmişten bakılan) ya da varsayımsallığı anlatır. Türkçede "-ecek(ti)" ya da "-ardı" ile karşılanır; ASLA "-di" ile değil.',
      vocab: [
        { term: 'on the grounds that', meaning: '… gerekçesiyle, … gerekçesine dayanarak' },
        { term: 'place a burden on', meaning: '-e yük bindirmek' },
        { term: 'unreasonable', meaning: 'makul olmayan, aşırı' },
      ],
    },
  },

  /* ---------------- Türkçe → İngilizce ---------------- */
  {
    id: 'trn-006',
    type: 'translation-tr-en',
    topicIds: ['sk.translation', 'gr.passive'],
    difficulty: 3,
    targetSeconds: 90,
    stem: 'Kentin su kaynaklarının önümüzdeki yirmi yıl içinde artan nüfusu karşılamakta yetersiz kalacağı tahmin ediliyor.',
    options: [
      {
        id: 'A',
        text: 'It is estimated that the city’s water resources will be insufficient to meet the growing population within the next twenty years.',
      },
      {
        id: 'B',
        text: 'The city estimates that its water resources have been insufficient for the growing population over the past twenty years.',
      },
      {
        id: 'C',
        text: 'The city’s water resources are estimated to have failed to meet the growing population in twenty years.',
      },
      {
        id: 'D',
        text: 'It was estimated that the city’s water resources would not meet the growing population twenty years ago.',
      },
      {
        id: 'E',
        text: 'The growing population of the city is estimated to exhaust the water resources within the next twenty years.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Türkçe cümleyi önce parçalara ayırın:\n① "tahmin ediliyor" → EDİLGEN + ŞİMDİKİ: "It is estimated that…"\n② "yetersiz kalacağı" → GELECEK: "will be insufficient"\n③ "önümüzdeki yirmi yıl içinde" → "within the next twenty years"\n④ "karşılamakta" → "to meet"',
      why: '**A** dört öğeyi de doğru kuruyor. "It is estimated that…" Türkçedeki edilgen "tahmin ediliyor"un standart karşılığıdır (kim tahmin ediyor belirtilmemiş). "will be insufficient to meet" geleceğe dönük yetersizliği aktarır. "within the next twenty years" zaman dilimini doğru verir.',
      distractors: {
        B: '**Üç hata.** (1) "The city estimates" etkendir ve bir özne (şehir) atar — Türkçede fail belirtilmemiş. (2) "have been insufficient" geçmişten bugüne yetersizliği anlatır; oysa cümle GELECEĞİ öngörüyor. (3) "over the past twenty years" geçmişe bakıyor, "önümüzdeki" geleceğe.',
        C: '"are estimated to **have failed**" geçmişte gerçekleşmiş bir başarısızlığı anlatır. Türkçe cümle ise henüz gerçekleşmemiş bir öngörü sunuyor. Zaman yönü ters.',
        D: '"It **was** estimated … twenty years **ago**" cümleyi tamamen geçmişe taşıyor: "yirmi yıl önce tahmin edilmişti". Türkçe cümlede tahmin ŞİMDİ yapılıyor ve gelecek yirmi yılı kapsıyor.',
        E: '**Özne ve anlam değişikliği.** Özne "the growing population" olmuş ve "exhaust" (tüketmek) fiili eklenmiş. Türkçe cümlede nüfusun kaynakları tüketeceği değil, kaynakların nüfusu karşılamaya yetmeyeceği söyleniyor. Ayrıca "exhaust" cümlede olmayan güçlü bir iddiadır.',
      },
      rule:
        '**Türkçe edilgen → İngilizce kalıplar:**\n• "… tahmin ediliyor / sanılıyor / düşünülüyor" → `It is estimated/believed/thought that…`\n• "… olduğu bildirildi" → `It was reported that…` ya da `X was reported to…`\n• "… olduğu ileri sürülüyor" → `It is argued/claimed that…`',
      vocab: [
        { term: 'insufficient', meaning: 'yetersiz' },
        { term: 'meet (a demand/need)', meaning: 'karşılamak' },
        { term: 'within the next…', meaning: 'önümüzdeki … içinde' },
      ],
      tip: 'Türkçede fail belirtilmemişse (“ediliyor”, “sanılıyor”), İngilizce karşılık da edilgen olmalıdır. Etken ve özne atayan şıkları eleyin.',
    },
  },

  {
    id: 'trn-007',
    type: 'translation-tr-en',
    topicIds: ['sk.translation', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'Yeni yasa, büyük şirketler için ağır cezalar öngörmesine rağmen, denetim mekanizması kurulmadığı için büyük ölçüde etkisiz kalmıştır.',
    options: [
      {
        id: 'A',
        text: 'Although the new law provides for heavy penalties for large companies, it has remained largely ineffective because no inspection mechanism has been established.',
      },
      {
        id: 'B',
        text: 'The new law has remained largely ineffective, so it provides for heavy penalties for large companies without an inspection mechanism.',
      },
      {
        id: 'C',
        text: 'Because the new law provides for heavy penalties for large companies, the inspection mechanism has remained largely ineffective.',
      },
      {
        id: 'D',
        text: 'The new law, which established no inspection mechanism, imposes heavy penalties on large companies and is therefore effective.',
      },
      {
        id: 'E',
        text: 'Unless an inspection mechanism is established, the new law will provide heavy penalties for large companies but remain ineffective.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Türkçe cümlede ÜÇ mantıksal parça var. Her birini ayrı ayrı etiketleyin:\n① "ağır cezalar öngörmesine rağmen" → ZITLIK (although)\n② "büyük ölçüde etkisiz kalmıştır" → ANA YARGI\n③ "denetim mekanizması kurulmadığı için" → SEBEP (because)\nDoğru şık üç ilişkiyi de aynı sırada ve aynı yönde kurmalıdır.',
      why: '**A** üç ilişkiyi de doğru kuruyor: "Although … provides for heavy penalties" (zıtlık), "it has remained largely ineffective" (ana yargı), "because no inspection mechanism has been established" (sebep). Zamanlar da uygun: present perfect ile süregelen durum, edilgen yapı ile failsiz kuruluş.',
      distractors: {
        B: '**İlişkiler karışmış.** "so" ile etkisizliği sebep, ceza öngörmeyi sonuç yapıyor. Oysa ceza öngörmek zıtlık tarafıdır. Mantık zinciri tamamen bozuk.',
        C: '**Yanlış özne + ters sebep.** Etkisiz kalan şey "the inspection mechanism" olmuş; oysa etkisiz kalan YASADIR. Ayrıca ağır ceza öngörmeyi etkisizliğin sebebi yapıyor — saçma.',
        D: '**Sonuç tersine çevrilmiş.** "and is therefore effective" diyor; Türkçe cümle tam tersini söylüyor: yasa ETKİSİZ kalmıştır. Ayrıca "although" zıtlığı kaybolmuş.',
        E: '**Kip ve zaman hatası.** "Unless … will provide" gelecekteki bir koşulu anlatıyor. Oysa Türkçe cümle GERÇEKLEŞMİŞ bir durumu bildiriyor: mekanizma kurulmadı, yasa etkisiz kaldı.',
      },
      rule:
        '**Üç parçalı Türkçe cümlelerde yöntem:** Her yan cümleyi işaretleyin ve ilişkisini adlandırın (zıtlık / sebep / koşul / amaç). Sonra şıklarda bu üç etiketi arayın. Bir etiketi bile yanlış olan şık elenir.',
      vocab: [
        { term: 'provide for (a penalty)', meaning: '(ceza) öngörmek' },
        { term: 'ineffective', meaning: 'etkisiz' },
        { term: 'inspection mechanism', meaning: 'denetim mekanizması' },
      ],
    },
  },

  {
    id: 'trn-008',
    type: 'translation-tr-en',
    topicIds: ['sk.translation', 'gr.modal'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'Araştırmacılar, bulguların yalnızca tek bir bölgeden toplanan verilere dayandığı için genellenmemesi gerektiği konusunda uyarıyor.',
    options: [
      {
        id: 'A',
        text: 'Researchers warn that the findings should not be generalised, as they are based on data collected from a single region only.',
      },
      {
        id: 'B',
        text: 'Researchers warn that the findings cannot be generalised because they collected data from a single region.',
      },
      {
        id: 'C',
        text: 'Researchers have warned that the findings were not generalised since the data came from a single region.',
      },
      {
        id: 'D',
        text: 'Researchers are warned that they should not generalise the findings of a single region.',
      },
      {
        id: 'E',
        text: 'Researchers suggest generalising the findings only if the data are collected from a single region.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Üç noktayı kontrol edin:\n① "uyarıyor" → etken, geniş zaman: "warn"\n② "genellenmemesi gerektiği" → EDİLGEN + ÖNERİ KİPİ: "should not be generalised"\n③ "… dayandığı için" → SEBEP: "as / because … are based on"',
      why: '**A** üçünü de karşılıyor. "should not be generalised" edilgen ve öneri kipindedir — Türkçedeki "genellenmemesi gerektiği" ifadesinin birebir karşılığı. "as they are based on data collected from a single region only" sebebi doğru veriyor; "only" ile "yalnızca" da korunmuş.',
      distractors: {
        B: '**İki hata.** (1) "cannot be generalised" = genellenemez (imkânsızlık). Oysa "genellenmemesi gerektiği" bir ÖNERİ/uyarıdır, imkânsızlık değil. (2) "because **they collected**" etkendir ve özneyi araştırmacılara bağlar; Türkçede verinin kimin topladığı belirtilmemiş.',
        C: '**Zaman ve anlam hatası.** "were not generalised" = genellenmedi (olgu bildirimi). Oysa cümle bir TAVSİYE veriyor: genellenmemeli. Gerçekleşmiş bir durum ile olması gereken bir durum karıştırılmış.',
        D: '**Çatı hatası.** "Researchers **are** warned" = araştırmacılar uyarılıyor. Oysa Türkçede araştırmacılar UYARAN taraftır, uyarılan değil. Özne-nesne tersine dönmüş.',
        E: '**Anlam tamamen ters.** "suggest generalising … only if the data are collected from a single region" = yalnızca tek bölgeden veri toplanırsa genelleyin. Cümlenin tam karşıtı: tek bölge verisi genellemeyi ENGELLEYEN nedendir.',
      },
      rule:
        '**Türkçe gereklilik kipleri → İngilizce:**\n• "-meli / -malı" (öneri) → `should / ought to`\n• "-mek zorunda / -mesi gerekiyor" (zorunluluk) → `must / have to`\n• "-emez" (imkânsızlık) → `cannot`\n⚠️ "genellenmemeli" ≠ "genellenemez". Birincisi tavsiye, ikincisi imkânsızlıktır.',
      vocab: [
        { term: 'generalise', meaning: 'genellemek' },
        { term: 'be based on', meaning: '-e dayanmak' },
      ],
    },
  },

  {
    id: 'trn-009',
    type: 'translation-tr-en',
    topicIds: ['sk.translation', 'gr.tense'],
    difficulty: 5,
    targetSeconds: 95,
    stem: 'Kazı ekibi bölgeye ulaştığında, yağmurlar höyüğün üst tabakasının büyük bölümünü çoktan aşındırmıştı.',
    options: [
      {
        id: 'A',
        text: 'By the time the excavation team reached the site, the rains had already eroded much of the mound’s upper layer.',
      },
      {
        id: 'B',
        text: 'When the excavation team reached the site, the rains have already eroded much of the mound’s upper layer.',
      },
      {
        id: 'C',
        text: 'As the excavation team was reaching the site, the rains were eroding much of the mound’s upper layer.',
      },
      {
        id: 'D',
        text: 'The excavation team reached the site after the rains would erode much of the mound’s upper layer.',
      },
      {
        id: 'E',
        text: 'Before the rains eroded much of the mound’s upper layer, the excavation team had reached the site.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Türkçedeki "-mıştı" eki (aşındırmıştı) **geçmişin öncesini** işaret eder: iki geçmiş olaydan DAHA ÖNCE olanı. Zaman çizgisini çizin:\n`yağmurlar aşındırdı (1) → ekip ulaştı (2)`\nDaha önceki olay ⟹ past perfect. "çoktan" = already.',
      why: '**A** doğrudur. "By the time … reached" (sonraki olay, simple past) + "had already eroded" (önceki olay, past perfect) sıralamayı doğru kuruyor. "already" = "çoktan" da yerinde. "By the time" yapısı, Türkçedeki "… ulaştığında" ifadesinin bu bağlamdaki en doğru karşılığıdır.',
      distractors: {
        B: '"have already eroded" present perfect\'tir ve geçmişteki bir anlatıya giremez. Present perfect bugüne bağlanır; oysa referans noktası ekibin ulaştığı geçmiş andır.',
        C: '"was reaching / were eroding" her iki eylemi de sürüyor gösteriyor. Oysa aşınma, ekip gelmeden ÖNCE tamamlanmıştır; "çoktan" bunu açıkça söylüyor.',
        D: '**Sıra tersine çevrilmiş** ve dilbilgisi bozuk: "after the rains **would erode**" yapısı kurulmaz; ayrıca "after" ile ekibin aşınmadan sonra geldiğini söylese de "would erode" bunu geleceğe atar.',
        E: '**Sıra tamamen ters.** "Before the rains eroded …, the team had reached" = ekip, yağmurlar aşındırmadan ÖNCE gelmişti. Türkçe cümle tam tersini söylüyor: aşınma önce olmuş.',
      },
      rule:
        '**Türkçe -mıştı / -mişti ⟹ İngilizce past perfect.**\nİki geçmiş olaydan hangisi önce? Önceki ⟹ `had + V3`, sonraki ⟹ simple past.\n_By the time we **arrived**, the meeting **had ended**._',
      vocab: [
        { term: 'erode', meaning: 'aşındırmak' },
        { term: 'mound', meaning: 'höyük, tümsek' },
        { term: 'excavation', meaning: 'kazı' },
      ],
      tip: 'Zaman sıralaması sorularında şıkları okumadan önce olayları 1-2 diye numaralayın. Sonra şıkların bu sırayı koruyup korumadığına bakın.',
    },
  },

  {
    id: 'trn-010',
    type: 'translation-tr-en',
    topicIds: ['sk.translation', 'gr.comparison'],
    difficulty: 4,
    targetSeconds: 90,
    stem: 'Yenilenebilir enerjiye geçiş, maliyetler düştükçe hükümet teşviklerine giderek daha az bağımlı hâle gelmektedir.',
    options: [
      {
        id: 'A',
        text: 'The transition to renewable energy is becoming increasingly less dependent on government incentives as costs fall.',
      },
      {
        id: 'B',
        text: 'The transition to renewable energy became less dependent on government incentives when costs fell.',
      },
      {
        id: 'C',
        text: 'As government incentives fall, the transition to renewable energy is becoming increasingly dependent on costs.',
      },
      {
        id: 'D',
        text: 'The transition to renewable energy will depend less on government incentives if costs are reduced.',
      },
      {
        id: 'E',
        text: 'Falling costs have made the transition to renewable energy completely independent of government incentives.',
      },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Üç öğeyi işaretleyin:\n① "hâle gelmektedir" → SÜREN DEĞİŞİM: "is becoming" (şimdiki/devam eden)\n② "giderek daha az bağımlı" → "increasingly less dependent"\n③ "maliyetler düştükçe" → EŞZAMANLI SÜREÇ: "as costs fall"',
      why: '**A** üçünü de karşılıyor. "is becoming" süregelen dönüşümü, "increasingly less dependent on" giderek azalan bağımlılığı, "as costs fall" ise eşzamanlı ve orantılı değişimi verir. Hiçbir abartı ya da eksiltme yok.',
      distractors: {
        B: '**Zaman hatası.** "became … when costs fell" her şeyi tamamlanmış geçmişe taşıyor. Türkçe cümle ise HÂLÂ SÜREN bir eğilimi anlatıyor ("hâle gelmektedir").',
        C: '**İki öğe yer değiştirmiş.** Düşen şey "government incentives" olmuş (oysa maliyetler düşüyor) ve bağımlılık "costs"a yönelmiş (oysa teşviklere bağımlılık azalıyor). Cümlenin iki ana kavramı takas edilmiş.',
        D: '**Kip hatası.** "will depend … if costs are reduced" koşullu bir GELECEK kurar. Türkçe cümle bir koşul değil, hâlihazırda gerçekleşen bir süreç bildiriyor.',
        E: '**Abartı.** "completely independent" = tamamen bağımsız. Türkçe cümle "giderek daha az bağımlı" diyor — bu kısmi ve süren bir azalmadır, tam bağımsızlık değil. Ayrıca "have made" süreci tamamlanmış gösteriyor.',
      },
      rule:
        '**Süreç bildiren Türkçe yapılar → İngilizce:**\n• "giderek / gitgide" → `increasingly`, `more and more`\n• "-dikçe" → `as` (eşzamanlı değişim): _**As** incomes rise, demand grows._\n• "hâle gelmektedir" → `is becoming` (devam eden dönüşüm)',
      vocab: [
        { term: 'transition to', meaning: '-e geçiş' },
        { term: 'incentive', meaning: 'teşvik' },
        { term: 'dependent on', meaning: '-e bağımlı' },
      ],
      tip: 'Şıkta "completely", "entirely", "never", "always" gibi mutlak sözcükler varsa, Türkçe cümlede karşılığını arayın. Yoksa o şık abartı yapıyordur.',
    },
  },
];
