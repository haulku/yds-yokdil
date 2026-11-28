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
  {
    id: 'irr-009',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 2,
    targetSeconds: 80,
    stem: `**(I)** Tardigrades survive conditions that would kill almost any other animal, including temperatures near absolute zero and the vacuum of space. **(II)** They were first described in 1773 by a German pastor, who called them "little water bears" because of the way they walk. **(III)** Their trick is to expel almost all the water from their bodies and enter a dormant state in which metabolism effectively stops. **(IV)** In this state they produce a sugar and a set of proteins that replace the missing water and hold their cell structures in place. **(V)** Once water returns, the process reverses within hours and the animal resumes feeding as though nothing had happened.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Tez (I): **tardigradlar olağanüstü koşullarda nasıl hayatta kalıyor?** Katkıları etiketleyin:\n• II → ilk kez kim, ne zaman tanımladı, adı nereden geliyor (tarihçe/adlandırma)\n• III → mekanizma: suyu atıp metabolizmayı durdurma\n• IV → mekanizmanın molekülü: şeker ve proteinler\n• V → sürecin geri dönüşü',
      why:
        '**II** bozan cümledir. Keşif tarihi ve "su ayıcığı" adının nereden geldiği TARİHSEL/ADLANDIRMA bilgisidir; hayatta kalma mekanizmasına hiçbir şey eklemez. III-IV-V birbirine kenetlidir: III süreci başlatır ("expel almost all the water"), IV "the missing water" diyerek III\'e gönderir, V "Once water returns" ile süreci kapatır.',
      distractors: {
        A: 'I tezi kurar: hangi koşullarda hayatta kaldıklarını söyler. Giriş cümlesi bu soru tipinde neredeyse hiç cevap olmaz.',
        C: 'III mekanizmanın özüdür; onsuz IV\'teki "the missing water" ifadesinin dayanağı kalmaz.',
        D: 'IV mekanizmayı molekül düzeyine indirir ve III\'ü tamamlar.',
        E: 'V döngüyü kapatır: su geri gelince süreç tersine döner. Mekanizma anlatısının doğal sonudur.',
      },
      rule:
        '**Tarihçe tuzağı:** "ilk kez … tarafından tanımlandı", "adını … dan alır", "ilk kez 18. yüzyılda" gibi cümleler, paragrafın tezi MEKANİZMA ya da SÜREÇ ise neredeyse her zaman bozan cümledir.',
      vocab: [
        { term: 'dormant', meaning: 'uyku hâlinde, durağan' },
        { term: 'expel', meaning: 'dışarı atmak' },
        { term: 'resume', meaning: 'yeniden başlamak' },
      ],
      tip: 'Cevabın IV ya da V olmasını beklemeyin. Bozan cümle çoğu zaman II veya III sırasında, yani paragrafın ortasında gizlenir.',
    },
  },

  {
    id: 'irr-010',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 3,
    targetSeconds: 85,
    stem: `**(I)** Large volcanic eruptions often generate lightning inside the ash plume rising above the crater. **(II)** As fragments of rock and ash collide and break apart, they strip electrons from one another and build up opposing charges. **(III)** The 2010 eruption in Iceland closed much of European airspace for almost a week and stranded millions of travellers. **(IV)** When the separation of charge becomes large enough, the plume discharges in the same way a thundercloud does. **(V)** Because the flashes can be detected from hundreds of kilometres away, they now help monitoring stations confirm an eruption at night or in bad weather.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Tez (I): **volkanik sütunun içinde şimşek oluşur.** Katkılar:\n• II → yük ayrışmasının nedeni (çarpışan parçacıklar)\n• III → 2010 İzlanda patlamasının HAVACILIĞA etkisi (???)\n• IV → boşalma anı: şimşek böyle çakar\n• V → bu şimşeklerin izleme için yararı',
      why:
        '**III** bozan cümledir. Hava sahasının kapanması ve mahsur kalan yolcular, patlamanın EKONOMİK/LOJİSTİK sonucudur; paragrafın anlattığı yük ayrışması → boşalma mekanizmasına katkı yapmaz. Üstelik II ile IV arasına girerek nedeni sonucundan koparır: II "build up opposing charges" der, IV "When the separation of charge becomes large enough" diyerek doğrudan ona bağlanır.',
      distractors: {
        A: 'I tezi kurar ve olguyu tanıtır.',
        B: 'II mekanizmanın ilk adımıdır: yük nasıl ayrışır.',
        D: 'IV mekanizmanın ikinci adımıdır ve II\'deki yük birikimine "the separation of charge" ile gönderme yapar. II ile IV ayrılmaz bir çifttir.',
        E: 'V mekanizmanın pratik sonucunu verir: şimşek, patlamayı doğrulamakta kullanılır. Tezle bağı doğrudandır.',
      },
      rule:
        '**Araya giren cümle testi:** Birbirine gönderme yapan iki cümlenin (II → IV) arasına giren cümle güçlü bir bozan adayıdır. "the separation of charge" ifadesi, hemen öncesinde yük birikiminin anlatılmasını bekler.',
      vocab: [
        { term: 'plume', meaning: '(duman/kül) sütunu' },
        { term: 'strip electrons', meaning: 'elektron koparmak' },
        { term: 'discharge', meaning: 'boşalmak, deşarj olmak' },
      ],
      tip: 'Ünlü bir olay, tarih ya da sayı içeren cümle ilgi çekicidir ama paragrafın tezini taşımıyorsa bozandır. "Çarpıcı" ile "ilgili" aynı şey değildir.',
    },
  },

  {
    id: 'irr-011',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 3,
    targetSeconds: 85,
    stem: `**(I)** A city is typically several degrees warmer than the countryside around it, an effect known as the urban heat island. **(II)** The population of many such cities has more than doubled since 1980, mostly through migration from rural areas. **(III)** Asphalt and concrete absorb far more solar radiation during the day than vegetation does, and release it slowly after sunset. **(IV)** Tall buildings make matters worse by trapping that radiation between their surfaces instead of letting it escape upwards. **(V)** Measurements show the difference is largest not at noon but in the hours after dark, which is exactly what these two mechanisms predict.`,
    options: [
      { id: 'A', text: 'I' },
      { id: 'B', text: 'II' },
      { id: 'C', text: 'III' },
      { id: 'D', text: 'IV' },
      { id: 'E', text: 'V' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Tez (I): **şehirler kırsaldan neden daha sıcaktır — kentsel ısı adası.** Katkılar:\n• II → nüfus artışı ve göç (demografi)\n• III → birinci mekanizma: malzemelerin ısı tutması\n• IV → ikinci mekanizma: binaların ısıyı hapsetmesi\n• V → ölçüm, iki mekanizmayı doğruluyor',
      why:
        '**II** bozan cümledir. Nüfusun ikiye katlanması DEMOGRAFİK bir bilgidir; sıcaklık farkının fiziksel nedenini açıklamaz. Kanıtı V\'te: "exactly what **these two mechanisms** predict" — paragrafta tam olarak iki mekanizma sayılmalıdır (III ve IV). II bir mekanizma değildir, sayıya dahil olmaz.',
      distractors: {
        A: 'I hem olguyu hem terimi ("urban heat island") tanıtır; tez cümlesidir.',
        C: 'III birinci mekanizmadır ve V\'teki "two mechanisms" ifadesinin ilk ayağıdır.',
        D: 'IV ikinci mekanizmadır ("makes matters worse" ile III\'e eklenir) ve V\'in ikinci ayağıdır.',
        E: 'V ölçümle teze dönerek paragrafı kapatır; III ve IV\'ü birlikte özetler.',
      },
      rule:
        '**Sayı testi:** Paragrafın sonunda "these two reasons / both factors / all three" gibi bir sayım varsa, geri dönüp o sayıda unsur bulun. Sayıya girmeyen cümle bozandır.',
      vocab: [
        { term: 'absorb', meaning: 'soğurmak, emmek' },
        { term: 'trap', meaning: 'hapsetmek' },
        { term: 'after dark', meaning: 'hava karardıktan sonra' },
      ],
      tip: 'Şehir konusu ortaksa bile tez "şehirler neden sıcak"tır, "şehirler nasıl büyüdü" değil. Konu ortaklığı sizi yanıltmasın.',
    },
  },

  {
    id: 'irr-012',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 3,
    targetSeconds: 85,
    stem: `**(I)** Most forest trees are connected below ground by fungi that wrap around or penetrate their roots. **(II)** The fungus takes sugars from the tree and returns water and minerals that its fine threads collect from a far larger volume of soil. **(III)** Because a single fungal network may link many trees, carbon and warning signals can pass from one tree to another through it. **(IV)** Fungi have been used in traditional medicine in many parts of the world for centuries. **(V)** Seedlings growing in deep shade appear to depend on this transfer, which may explain how they survive where light alone could not sustain them.`,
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
        'Tez (I): **orman ağaçları yer altında mantarlarla bağlıdır.** Katkılar:\n• II → alışverişin içeriği (şeker ↔ su ve mineral)\n• III → ağdan ağaca aktarım (karbon ve sinyal)\n• IV → mantarların geleneksel tıpta kullanımı (???)\n• V → aktarımın sonucu: gölgedeki fidanların hayatta kalması',
      why:
        '**IV** bozan cümledir. Mantarların geleneksel tıpta kullanımı KÜLTÜREL/TIBBİ bir bilgidir ve orman altı ağının işleyişiyle ilgisizdir. V\'teki "**this transfer**" ifadesi doğrudan III\'teki aktarıma gönderir; IV araya girerek bu gönderimi koparır.',
      distractors: {
        A: 'I tezi kurar: ağaçlar mantarlarla bağlı.',
        B: 'II ortak yaşamın iki yönlü alışverişini açıklar.',
        C: 'III ağın ağaçlar arası aktarımı mümkün kıldığını söyler; V buna gönderme yapar.',
        E: 'V aktarımın gözlenen sonucunu verir ve paragrafı tezine bağlar.',
      },
      rule:
        '**Gönderim testi:** "this transfer / such a process / these signals" gibi ifadeler bir önceki cümleyi arar. Aradaki cümle o aramayı boşa çıkarıyorsa bozandır.',
      vocab: [
        { term: 'penetrate', meaning: 'içine işlemek, nüfuz etmek' },
        { term: 'thread', meaning: '(mantarda) iplikçik, hif' },
        { term: 'seedling', meaning: 'fidan, yeni sürgün' },
      ],
      tip: 'Aynı canlıdan söz eden her cümle paragrafa ait değildir. "Mantar" geçiyor diye IV uygun hâle gelmez.',
    },
  },

  {
    id: 'irr-013',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 90,
    stem: `**(I)** The speed with which mRNA vaccines can be designed comes from the fact that the manufacturing process does not change when the target does. **(II)** A conventional vaccine often requires growing the pathogen itself, and a new pathogen may demand an entirely new production line. **(III)** With mRNA, only the sequence written into the molecule differs, while the chemistry used to make and package it stays the same. **(IV)** Early distribution was complicated in warm regions by the need to keep doses at very low temperatures. **(V)** This is why a candidate could be designed within days of the viral sequence being published.`,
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
        'Tez (I): **mRNA aşıları neden bu kadar hızlı TASARLANIR?** Katkılar:\n• II → karşılaştırma: klasik aşıda üretim hattı baştan kurulur\n• III → mRNA\'da yalnızca dizi değişir, kimya aynı kalır\n• IV → soğuk zincir ve dağıtım güçlüğü (???)\n• V → sonuç: dizi yayımlandıktan günler sonra aday hazır',
      why:
        '**IV** bozan cümledir ve bu sorunun inceliği buradadır: soğuk zincir gerçekten mRNA aşılarıyla ilgilidir, ama paragrafın tezi DAĞITIM değil TASARIM HIZIDIR. V\'teki "**This** is why" ifadesi, hemen öncesinde hızın nedenini bekler; III o nedeni verir, IV ise araya girip konuyu lojistiğe kaydırır.',
      distractors: {
        A: 'I tezi açıkça kurar: hız, üretim sürecinin hedefe göre değişmemesinden gelir.',
        B: 'II karşıt örnek vererek tezi belirginleştirir; klasik aşıda süreç her seferinde değişir.',
        C: 'III tezin kanıtıdır ve V\'teki "This" zamirinin göndergesidir.',
        E: 'V tezin sonucudur: tasarım günler içinde yapılabilir.',
      },
      rule:
        '**En zor çeldirici, konuyla ilgili ama tezle ilgisiz olandır.** Soruyu "bu cümle aynı konudan mı bahsediyor?" diye değil, "paragrafın SORUSUNU yanıtlıyor mu?" diye sorarak çözün.',
      vocab: [
        { term: 'pathogen', meaning: 'hastalık yapıcı mikroorganizma' },
        { term: 'production line', meaning: 'üretim hattı' },
        { term: 'candidate', meaning: '(aşıda) aday formülasyon' },
      ],
      tip: 'Bu tipte en sık hata, "alakasız" kelimesini "konu dışı" sanmaktır. Ölçüt tezdir: aynı konunun başka bir sorusuna cevap veren cümle de atılır.',
    },
  },

  {
    id: 'irr-014',
    type: 'irrelevant-sentence',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 90,
    stem: `**(I)** The metal-rich nodules scattered across parts of the deep sea floor grow by only a few millimetres every million years. **(II)** Each one begins around a fragment such as a shark tooth, onto which metals dissolved in the water slowly precipitate. **(III)** The animals of the abyssal plain depend on these hard surfaces in a landscape otherwise made of soft mud, and many are found nowhere else. **(IV)** Several states have argued that the ocean floor should be treated as the common heritage of humankind rather than divided among them. **(V)** A mining machine therefore removes, in a single pass, both a mineral deposit and the habitat that formed with it over geological time.`,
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
        'Tez (I): **nodüller son derece yavaş oluşur.** Paragraf bunu bir sonuca doğru götürüyor:\n• II → nasıl oluşurlar (çekirdek + çökelme)\n• III → üzerlerinde yaşayan canlılar, sert zemine bağımlı\n• IV → okyanus tabanının hukuki statüsü (???)\n• V → sonuç: madencilik hem yatağı hem yaşam alanını tek seferde yok eder',
      why:
        '**IV** bozan cümledir. Tabanın "insanlığın ortak mirası" sayılıp sayılmaması HUKUKİ/SİYASİ bir tartışmadır; paragrafın kurduğu oluşum → ekoloji → kayıp zincirine katkı yapmaz. V\'teki "therefore" bir önceki cümlelerden çıkan sonucu bildirir: I-II yavaş oluşumu, III yaşam alanını verir; IV bu çıkarıma hiçbir öncül eklemez.',
      distractors: {
        A: 'I ölçüyü verir ("a few millimetres every million years") ve V\'teki "over geological time" ifadesinin dayanağıdır.',
        B: 'II oluşum mekanizmasını anlatır; I ile doğrudan bağlıdır.',
        C: 'III yaşam alanı boyutunu ekler ve V\'teki "the habitat" ifadesinin göndergesidir.',
        E: 'V "therefore" ile paragrafın sonucunu kurar; atılırsa paragraf bir yere varmadan biter.',
      },
      rule:
        '**Sonuç cümlesi testi:** "therefore / as a result" ile başlayan cümleyi okuyun ve "bu sonuca hangi cümleler öncül veriyor?" diye sorun. Öncül vermeyen cümle bozandır.',
      vocab: [
        { term: 'nodule', meaning: 'yumru, nodül' },
        { term: 'precipitate', meaning: '(kimyada) çökelmek' },
        { term: 'abyssal plain', meaning: 'derin deniz ovası' },
      ],
      tip: 'Siyasi, hukuki ya da etik değerlendirme cümleleri, teknik bir süreci anlatan paragrafta çoğu zaman bozandır — konu ilgili görünse bile.',
    },
  },
];
