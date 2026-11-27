import type { Question } from '../../types';

/**
 * ANLAM BÜTÜNLÜĞÜNÜ BOZAN CÜMLE — sınavda 76–80 arası, 5 soru.
 * Yönerge: "For these questions, choose the irrelevant sentence in the passage."
 *
 * Yöntem:
 *   1. İlk cümleden paragrafın TEZİNİ çıkar (ilk cümle neredeyse hiç cevap olmaz).
 *   2. Her cümlenin teze ne KATTIĞINI tek kelimeyle not et.
 *   3. Katkı yapmayan ya da konuyu başka bir yöne çeken cümle cevaptır.
 *
 * ⚠️ Ölçüt KONU değil TEZDİR. Aynı konudan bahseden bir cümle de bozan cümle olabilir.
 */

export const IRRELEVANT_SENTENCE_QUESTIONS: Question[] = [
  {
    id: 'irr-001',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 3,
    targetSeconds: 85,
    stem: `**(I)** Honeybees communicate the location of food through a movement known as the waggle dance. **(II)** The angle of the dance relative to vertical indicates the direction of the food source in relation to the sun. **(III)** The duration of the waggling phase corresponds to the distance the other bees must fly. **(IV)** Beekeeping has been practised in Anatolia for at least four thousand years. **(V)** Remarkably, other bees can decode both pieces of information from inside a dark hive, without ever seeing the dance.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Tezi birinci cümleden çıkarın: **arılar yiyecek yerini "waggle dance" ile iletir.** Sonra her cümlenin katkısını etiketleyin:\n• II → dansın AÇISI yönü verir (mekanizma)\n• III → dansın SÜRESİ mesafeyi verir (mekanizma)\n• IV → Anadolu\'da arıcılığın tarihi (???)\n• V → diğer arılar bu bilgiyi karanlıkta çözüyor (mekanizmanın şaşırtıcılığı)',
      why: '**IV** bozan cümledir. Anadolu\'da arıcılığın dört bin yıllık geçmişi TARİHSEL/KÜLTÜREL bir bilgidir; paragrafın tezi olan iletişim mekanizmasına hiçbir katkı yapmaz. Üstelik II, III ve V birbirine kenetlenmiş: II ve III iki bilgi türünü (yön ve mesafe) açıklar, V de "both pieces of information" diyerek doğrudan bu ikisine gönderme yapar. IV bu zincirin dışında kalır.',
      distractors: {
        A: 'I. cümle tezi KURAN cümledir. Giriş cümlesi neredeyse hiçbir zaman cevap olmaz — o olmadan paragrafın konusu belirsizleşir.',
        B: 'II mekanizmanın ilk bileşenini (yön) açıklar ve V\'teki "both pieces of information" ifadesinin ilk ayağıdır.',
        C: 'III mekanizmanın ikinci bileşenini (mesafe) açıklar ve V\'in ikinci ayağıdır. II ile III birlikte V\'i mümkün kılar.',
        E: 'V paragrafı sonuca bağlar ve II–III\'ü özetleyerek ("both pieces of information") şaşırtıcılığını vurgular. Zincirin kapanışıdır.',
      },
      rule:
        '**Zincir testi:** Bir cümleyi çıkarın ve paragrafı okuyun. Akış bozulmuyorsa o cümle bozan cümledir. IV çıkarıldığında III → V geçişi kusursuz işler.',
      tip: 'Konu aynı olabilir (burada hepsi arılarla ilgili), ama tez farklıdır. "Arı" geçiyor diye bir cümlenin uyumlu olduğunu sanmayın.',
    },
  },

  {
    id: 'irr-002',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 85,
    stem: `**(I)** The placebo effect is not simply a matter of patients imagining that they feel better. **(II)** Measurable physiological changes have been recorded, including the release of endogenous opioids in response to an inert tablet. **(III)** In some trials, placebo responses have been strong enough to make genuinely effective drugs appear no better than the control. **(IV)** Brain imaging shows activity in regions associated with pain modulation when a placebo is administered. **(V)** Clinical trials are usually funded either by pharmaceutical companies or by public research bodies.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tez (I): **plasebo etkisi sadece hayal gücü değildir — gerçektir.** Her cümlenin katkısı:\n• II → endojen opioid salınımı = fizyolojik kanıt\n• III → etkili ilaçları bile gölgeleyebilecek güçte = etkinin büyüklüğü kanıtı\n• IV → beyin görüntülemede ağrı bölgelerinde aktivite = nörolojik kanıt\n• V → klinik denemelerin FİNANSMANI (???)',
      why: '**V** bozan cümledir. Klinik denemelerin kim tarafından finanse edildiği bir ARAŞTIRMA EKONOMİSİ konusudur; plasebo etkisinin fizyolojik gerçekliğiyle hiçbir bağı yoktur. II, III ve IV\'ün üçü de tezin KANITIDIR; V ise bir kanıt sunmaz, konuyu kurumsal bir zemine kaydırır.',
      distractors: {
        A: 'I tezi kuran cümledir; onsuz paragrafın iddiası ortadan kalkar.',
        B: 'II doğrudan fizyolojik kanıt sunar ("endogenous opioids") ve "not simply imagining" iddiasını destekler.',
        C: 'III etkinin ne kadar güçlü olabileceğini göstererek tezi pekiştirir. Hayal gücü, etkili ilaçları gölgeleyecek kadar güçlü olamaz.',
        D: 'IV beyin görüntüleme kanıtı sunar — II ile aynı işlevi görür, farklı bir yöntemle.',
      },
      rule:
        '**Kanıt paragrafı kalıbı:** Tez + kanıt + kanıt + kanıt. Kanıt sunmayan, bağlam/kurum/tarih bilgisi veren cümle bozandır.',
      vocab: [
        { term: 'endogenous', meaning: 'içsel, vücudun kendi ürettiği' },
        { term: 'inert', meaning: 'etkisiz, hareketsiz' },
        { term: 'pain modulation', meaning: 'ağrı düzenlenmesi' },
      ],
      tip: 'Son cümlenin bozan olması sık görülür ama otomatik değildir. Her cümleyi teze göre sınayın.',
    },
  },

  {
    id: 'irr-003',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 85,
    stem: `**(I)** Venice has been sinking for centuries, partly because the city rests on wooden piles driven into soft sediment. **(II)** The problem was made considerably worse in the twentieth century by the extraction of groundwater from beneath the lagoon. **(III)** Once this practice was banned in the 1960s, the rate of subsidence slowed markedly. **(IV)** The city now attracts more than twenty million visitors a year, most of whom stay only a single day. **(V)** Rising sea levels, however, have since cancelled out much of that improvement.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Tez (I): **Venedik yüzyıllardır batıyor ve bunun fiziksel nedenleri var.** Paragraf bir NEDENSEL ANLATI kuruyor:\n• II → kötüleştiren etken (yeraltı suyu çekimi)\n• III → iyileştirici müdahale (yasak, çökme yavaşladı)\n• IV → turist sayısı (???)\n• V → iyileşmeyi silen yeni etken (deniz seviyesi yükselmesi)',
      why: '**IV** bozan cümledir. Turist sayısı ve ziyaret süresi TURİZM istatistiğidir; paragrafın anlattığı çökme–müdahale–yeni tehdit zincirine hiçbir katkı yapmaz. Üstelik V\'teki "**that** improvement" ifadesi doğrudan III\'teki iyileşmeye gönderme yapar; IV bu iki cümlenin arasına girerek gönderimi bulandırır. IV çıkarıldığında III → V geçişi doğal akar.',
      distractors: {
        A: 'I tezi ve ilk nedeni (ahşap kazıklar, yumuşak tortu) kurar.',
        B: 'II "made considerably worse" diyerek nedensel zinciri sürdürür.',
        C: 'III müdahaleyi ve sonucunu verir; V\'in gönderme yaptığı "improvement" buradadır.',
        E: 'V "however" ile dönüş yaparak tezi günümüze taşır ve paragrafı kapatır.',
      },
      rule:
        '**Gönderim testi:** Bir cümledeki "that / this / such" ifadesi, kendisinden ÖNCEKİ bir cümleye gönderme yapar. Araya giren ve o gönderimi bozan cümle çoğu zaman bozan cümledir.',
      vocab: [
        { term: 'subsidence', meaning: 'çökme, zemin alçalması' },
        { term: 'pile', meaning: 'kazık, direk' },
        { term: 'cancel out', meaning: 'etkisini sıfırlamak, telafi etmek' },
      ],
    },
  },

  {
    id: 'irr-004',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 5,
    targetSeconds: 90,
    stem: `**(I)** Peer review is often described as the mechanism that guarantees the reliability of published science. **(II)** In practice, reviewers rarely have access to the raw data and almost never attempt to reproduce the analysis. **(III)** What they assess is whether the argument is coherent and whether the methods, as described, are appropriate. **(IV)** Peer review is also widely used in the assessment of grant applications. **(V)** This makes it a useful filter for obvious error, but a poor safeguard against fabrication.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Bu soru, "aynı konu ≠ aynı tez" ilkesinin klasik örneğidir. Tez (I): **hakem değerlendirmesinin güvenilirliği garanti ettiği SÖYLENİR** — ve II ile bu iddiaya kayıt düşülür.\n• II → hakemler ham veriye erişemez, analizi tekrarlamaz (sınır)\n• III → o hâlde ne değerlendiriyorlar? Tutarlılık ve yöntem uygunluğu (kapsam)\n• IV → hakem değerlendirmesi hibe başvurularında DA kullanılır (???)\n• V → sonuç: açık hataya karşı iyi, uydurmaya karşı kötü bir filtre',
      why: '**IV** bozan cümledir. Hakem değerlendirmesinin hibe başvurularında da kullanılması DOĞRU ve KONUYLA İLGİLİ bir bilgidir — ama paragrafın tezi, hakemliğin YAYIMLANMIŞ BİLİMİN güvenilirliğini ne ölçüde garanti ettiğidir. Hibe başvuruları bu yargıya hiçbir katkı yapmaz. Üstelik V\'teki "**This** makes it a useful filter" ifadesi, II ve III\'te anlatılan SINIRLI DEĞERLENDİRME KAPSAMINA gönderme yapar; IV araya girerek bu gönderimi bozar.',
      distractors: {
        A: 'I tezi (ve sorgulanacak iddiayı) kurar.',
        B: 'II iddiaya ilk kaydı düşer: hakemler ham veriyi görmez.',
        C: 'III neyin değerlendirildiğini tanımlar ve V\'in dayanağını hazırlar.',
        E: 'V paragrafın sonucudur ve "This" ile II–III\'ü özetler. Çıkarılırsa paragraf sonuçsuz kalır.',
      },
      rule:
        '**En zor bozan cümleler, konuyla ilgili ama tezle ilgisiz olanlardır.** Sorulacak soru: "Bu cümle, paragrafın VARDIĞI SONUCA katkı yapıyor mu?" Yapmıyorsa cevaptır.',
      vocab: [
        { term: 'peer review', meaning: 'hakem değerlendirmesi' },
        { term: 'fabrication', meaning: '(veri) uydurma' },
        { term: 'safeguard', meaning: 'güvence, koruma' },
      ],
      tip: 'Bir cümlenin DOĞRU ve İLGİLİ olması onu uyumlu yapmaz. Ölçüt: paragrafın argümanını ilerletiyor mu?',
    },
  },

  {
    id: 'irr-005',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 85,
    stem: `**(I)** Most of the world's languages have no written form, and several hundred are expected to disappear within a generation. **(II)** When a language dies, what is lost is not only vocabulary but entire systems of classification built up over centuries. **(III)** Speakers of some Pacific languages, for instance, distinguish dozens of named states of the sea that have no single-word equivalent in English. **(IV)** Linguists working on documentation now routinely record video as well as audio, since gesture carries meaning that transcription cannot. **(V)** English is currently the most widely taught second language in the world.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tez (I–II): **diller yok oluyor ve kaybedilen şey sadece sözcükler değil, bütün sınıflandırma sistemleri.** Katkılar:\n• III → somut örnek (Pasifik dillerinde deniz durumları)\n• IV → belgeleme yöntemi (video kaydı), çünkü jest de anlam taşır — kaybı önleme çabası\n• V → İngilizcenin en yaygın öğretilen ikinci dil olması (???)',
      why: '**V** bozan cümledir. İngilizcenin yaygınlığı bir DİL EĞİTİMİ istatistiğidir. Paragraf ise dil ÖLÜMÜ ve kaybedilen bilgi sistemleri üzerinedir. V, kaybın ne olduğuna dair bir örnek de, belgeleme çabasına dair bir bilgi de vermez; konuyu küresel dil yaygınlığına kaydırır.',
      distractors: {
        A: 'I paragrafın konusunu ve aciliyetini kurar ("several hundred are expected to disappear").',
        B: 'II tezi derinleştirir: kaybedilen şey sözcükten fazlasıdır.',
        C: 'III "for instance" ile II\'yi doğrudan örnekler — deniz durumları, İngilizcede karşılığı olmayan bir sınıflandırma sistemidir.',
        D: 'IV, kaybı belgeleme çabasını anlatır ve "gesture carries meaning that transcription cannot" diyerek II\'deki "sadece sözcük değil" fikrini sürdürür. Tezle bağı vardır.',
      },
      rule:
        '**"for instance" zinciri:** Bir cümle önceki cümleyi örnekliyorsa ikisi birbirine kenetlidir ve ikisi de bozan olamaz. Önce bu kenetli çiftleri işaretleyip eleyin.',
      vocab: [
        { term: 'classification system', meaning: 'sınıflandırma sistemi' },
        { term: 'transcription', meaning: 'yazıya dökme, çevriyazı' },
        { term: 'documentation', meaning: 'belgeleme' },
      ],
    },
  },

  {
    id: 'irr-006',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 85,
    stem: `**(I)** Concrete is responsible for around eight per cent of global carbon dioxide emissions, most of it released during the production of cement. **(II)** The chemistry is unavoidable: heating limestone to make cement drives off carbon dioxide as a by-product, regardless of how the kiln is powered. **(III)** This means that switching to renewable electricity, while helpful, cannot solve the problem on its own. **(IV)** Researchers are therefore investigating alternative binders and ways of capturing the gas at the kiln. **(V)** Roman concrete structures such as the Pantheon have survived for nearly two thousand years.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tez (I): **beton, küresel CO₂ salımının %8\'inden sorumlu ve bunun çoğu çimento üretiminden.** Paragraf bir SORUN–NEDEN–SONUÇ–ÇÖZÜM zinciri kuruyor:\n• II → nedenin kimyasal kaçınılmazlığı\n• III → bu yüzden yenilenebilir elektrik tek başına yetmez (sonuç)\n• IV → bu yüzden alternatif bağlayıcılar araştırılıyor (çözüm)\n• V → Roma betonunun dayanıklılığı (???)',
      why: '**V** bozan cümledir. Pantheon\'un iki bin yıl ayakta kalması betonun DAYANIKLILIĞI hakkındadır; paragrafın tezi ise betonun KARBON SALIMIDIR. İlginç ve konuyla ilgili bir bilgi olsa da, emisyon zincirine hiçbir katkı yapmaz ve paragraf IV\'te çözüm önerisiyle zaten sonuçlanmıştır.',
      distractors: {
        A: 'I sorunu ve ölçeğini ortaya koyar.',
        B: 'II nedeni açıklar ve III\'teki çıkarımın dayanağını kurar ("regardless of how the kiln is powered").',
        C: 'III, II\'den doğrudan çıkan sonucu verir ("This means that…").',
        D: 'IV, III\'ten doğan araştırma yönelimini anlatır ("therefore") ve zinciri kapatır.',
      },
      rule:
        '**Bağlaç zinciri testi:** "This means that…", "therefore", "regardless of" gibi ifadeler cümleleri birbirine kenetler. Hiçbir bağlaçla zincire bağlanmayan cümleyi arayın.',
      vocab: [
        { term: 'by-product', meaning: 'yan ürün' },
        { term: 'binder', meaning: 'bağlayıcı (madde)' },
        { term: 'kiln', meaning: 'fırın (çimento/seramik)' },
      ],
      tip: 'Paragraf çözüm önerisiyle bitmişse, çözümden sonra gelen ve zincire bağlanmayan cümle güçlü bir bozan cümle adayıdır.',
    },
  },

  {
    id: 'irr-007',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 5,
    targetSeconds: 90,
    stem: `**(I)** Standardised testing was introduced partly to make admissions fairer by replacing the judgement of individual interviewers with a common measure. **(II)** Yet scores correlate strongly with family income, which suggests that the measure is not as neutral as intended. **(III)** Families who can afford intensive preparation gain an advantage that has nothing to do with the aptitude the test claims to assess. **(IV)** Some institutions have responded by making tests optional, though the early evidence on whether this widens access is mixed. **(V)** Interview panels were traditionally composed of senior academics from the relevant department.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tez (I–II): **standart testler adaleti artırmak için getirildi, ama gelirle güçlü ilişkisi bu tarafsızlığı sorgulatıyor.** Katkılar:\n• III → mekanizma: hazırlık kursu alabilen aileler avantaj kazanıyor\n• IV → kurumsal tepki: testleri isteğe bağlı yapma, sonuçlar karışık\n• V → mülakat komisyonlarının KİMLERDEN oluştuğu (???)',
      why: '**V** bozan cümledir. Mülakat komisyonlarının bileşimi, I. cümlede yalnızca KARŞILAŞTIRMA NOKTASI olarak geçen eski sisteme ait bir ayrıntıdır. Paragrafın argümanı (testlerin tarafsız olmadığı ve buna verilen tepkiler) bu ayrıntıdan hiçbir şey kazanmaz. Üstelik V, paragraf IV\'te güncel kurumsal tepkiye ulaşmışken geriye, konu dışı bir arka plana döner.',
      distractors: {
        A: 'I testlerin gerekçesini kurar ve II\'deki "Yet" dönüşünün karşıtlık zeminini hazırlar.',
        B: 'II tezin asıl iddiasını getirir: ölçüt tarafsız değil.',
        C: 'III bu tarafsızlık eksikliğinin MEKANİZMASINI açıklar — II\'nin doğrudan açılımıdır.',
        D: 'IV argümanın pratik sonucunu verir ve dengeli biçimde kapatır ("evidence … is mixed").',
      },
      rule:
        '**Arka plan tuzağı:** İlk cümlede geçen bir yan öğeyi (burada "interviewers") alıp onu ayrıntılandıran cümleler sık kullanılan çeldiricilerdir. Tezin öznesi o yan öğe değildir.',
      vocab: [
        { term: 'aptitude', meaning: 'yetenek, kabiliyet' },
        { term: 'correlate with', meaning: '-ile ilişkili olmak' },
        { term: 'widen access', meaning: 'erişimi genişletmek' },
      ],
    },
  },

  {
    id: 'irr-008',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 5,
    targetSeconds: 90,
    stem: `**(I)** Birds that migrate at night appear to use several navigational systems at once, switching between them as conditions change. **(II)** Experiments in planetaria show that young birds learn the pattern of rotation of the night sky and use it to find north. **(III)** Other work indicates that they can detect the Earth's magnetic field, possibly through light-sensitive proteins in the retina. **(IV)** When cloud obscures the stars, the magnetic sense appears to take over, and the birds hold their course. **(V)** Migration routes are increasingly disrupted by the loss of wetland stopover sites along the major flyways.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tez (I): **gece göç eden kuşlar birden fazla navigasyon sistemini aynı anda kullanır ve koşullara göre aralarında GEÇİŞ YAPAR.** Dikkat: tezin iki parçası var — çoklu sistem ve geçiş. Katkılar:\n• II → birinci sistem (yıldız dönüşü)\n• III → ikinci sistem (manyetik alan)\n• IV → GEÇİŞ kanıtı: bulut yıldızları kapatınca manyetik duyu devralıyor\n• V → sulak alan kaybı ve göç yollarının bozulması (???)',
      why: '**V** bozan cümledir. Sulak alan konaklama noktalarının kaybı bir KORUMA/ekoloji sorunudur; paragrafın tezi ise kuşların navigasyon MEKANİZMASIDIR. II ve III iki sistemi tanıtır, IV ise tezin ikinci yarısını (sistemler arası geçiş) kanıtlar — zincir IV\'te tamamlanır. V, mekanizmaya değil göçün tehditlerine geçerek konuyu değiştirir.',
      distractors: {
        A: 'I tezi kurar; hem "several systems" hem "switching between them" ifadeleriyle paragrafın iki eksenini belirler.',
        B: 'II birinci sistemi kanıtlarıyla sunar (planetaryum deneyleri).',
        C: 'III ikinci sistemi sunar ve olası mekanizmayı verir (retinadaki ışığa duyarlı proteinler).',
        D: 'IV tezin en kritik parçasını kanıtlar: koşullar değişince sistemler arası GEÇİŞ. Bu cümle olmadan "switching between them" iddiası kanıtsız kalır.',
      },
      rule:
        '**Tezin bütün parçalarını işaretleyin.** Burada tez iki parçalıydı: çoklu sistem + geçiş. IV, ikinci parçanın tek kanıtıdır — bu yüzden vazgeçilmezdir. Bozan cümle, tezin HİÇBİR parçasına hizmet etmeyendir.',
      vocab: [
        { term: 'stopover site', meaning: 'konaklama/mola noktası' },
        { term: 'flyway', meaning: 'göç yolu (kuş)' },
        { term: 'obscure', meaning: 'gizlemek, görünmez kılmak' },
        { term: 'hold one’s course', meaning: 'rotasını korumak' },
      ],
      tip: 'Paragrafın konusu ile sorunu/tehditleri farklı şeylerdir. "Nasıl çalışıyor?" anlatan bir paragrafta "ne tehdit ediyor?" cümlesi bozandır.',
    },
  },
];
