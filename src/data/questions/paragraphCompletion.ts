import type { Question } from '../../types';

/**
 * PARAGRAF TAMAMLAMA — sınavda 72–75 arası, 4 soru.
 * Yönerge: "For these questions, choose the best option to complete the missing part
 * of the passage."
 *
 * Yöntem:
 *   1. Boşluğun YERİNİ belirle: baş (giriş), orta (köprü), son (sonuç).
 *   2. Boşluktan SONRAKİ cümledeki bağlaç ve zamir ipuçlarını oku
 *      (However, This, Such, These, Instead…) — en güçlü ipucu buradadır.
 *   3. Boşluk ortadaysa: öncesi ile sonrası arasında KÖPRÜ kuran şıkkı seç.
 */

export const PARAGRAPH_COMPLETION_QUESTIONS: Question[] = [
  {
    id: 'prc-001',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 3,
    targetSeconds: 105,
    stem: `Coral reefs cover less than one per cent of the ocean floor, yet they support roughly a quarter of all marine species. ---- Without the algae, the coral loses both its colour and its main source of energy, and if the stress continues for long enough, it dies.`,
    options: [
      {
        id: 'A',
        text: 'This extraordinary density depends on a partnership: the coral provides shelter, and microscopic algae living in its tissue provide food through photosynthesis.',
      },
      { id: 'B', text: 'Many tourists travel long distances every year to dive among them.' },
      { id: 'C', text: 'Reef fish are caught commercially in several parts of Southeast Asia.' },
      { id: 'D', text: 'The deepest reefs were only mapped accurately in the last twenty years.' },
      { id: 'E', text: 'Coral skeletons are composed largely of calcium carbonate.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Boşluk ORTADADIR: öncesi ve sonrası arasında köprü kurmalı. Sonraki cümleye bakın: "Without **the algae**, the coral loses…" — **belirli tanımlıkla ("the")** bir yosundan söz ediliyor. Belirli tanımlık, o şeyin DAHA ÖNCE tanıtıldığını gösterir. Ama önceki cümlede yosun geçmiyor. Demek ki yosunu boşluk tanıtmalı.',
      why: '**A** doğrudur. İki yönlü köprü kuruyor: (1) Geriye bağ: "This extraordinary density" ifadesi, önceki cümledeki "%1 alanda türlerin dörtte biri" olgusuna gönderme yapıyor. (2) İleriye bağ: "microscopic **algae** living in its tissue provide food" diyerek sonraki cümledeki "the algae"yi tanıtıyor. Köprü eksiksiz.',
      distractors: {
        B: 'Turizm konusu ne önceki cümledeki yoğunlukla ne de sonraki cümledeki yosunla bağ kuruyor. Sonraki cümledeki "the algae" havada kalır.',
        C: 'Ticari balıkçılık da aynı sorunu yaşar: yosunu tanıtmaz, akışı başka bir yöne çeker.',
        D: 'Haritalama tarihi, metnin simbiyoz konusuyla ilgisizdir.',
        E: 'Kalsiyum karbonat iskeleti doğru bir bilgidir ve konuyla ilgilidir, ama "the algae" göndermesini KARŞILAMAZ. Konuyla ilgili olmak yetmez; bağı kurması gerekir. Bu, sorunun ana tuzağıdır.',
      },
      rule:
        '**Belirli tanımlık (the) kuralı:** Boşluktan sonraki cümlede "the + isim" ilk kez geçiyorsa, o ismi boşluk TANITMIŞ olmalıdır. Aynı mantık "this", "these", "such" için de geçerlidir.',
      translation:
        'Mercan resifleri okyanus tabanının yüzde birinden azını kaplar, yine de tüm deniz türlerinin yaklaşık dörtte birini barındırır. Bu olağanüstü yoğunluk bir ortaklığa dayanır: mercan barınak sağlar, dokusunda yaşayan mikroskobik yosunlar ise fotosentez yoluyla besin üretir.',
      tip: 'Boşluktan sonraki cümledeki "the", "this", "such", "these" sözcüklerini daire içine alın. Her biri boşluğun ne içermesi gerektiğini söyler.',
    },
  },

  {
    id: 'prc-002',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 110,
    stem: `For years, economists assumed that people make financial decisions by calculating expected value. Experiments repeatedly showed otherwise: participants would reject a gamble with a positive expected return if it involved a chance of loss. ---- It has since been replicated across cultures and income levels, and it now underpins much of what is called behavioural economics.`,
    options: [
      { id: 'A', text: 'Expected value remains the standard tool taught in introductory finance courses.' },
      {
        id: 'B',
        text: 'This asymmetry, in which losses weigh more heavily than equivalent gains, became known as loss aversion.',
      },
      { id: 'C', text: 'Some participants were offered larger sums than others in the second round.' },
      { id: 'D', text: 'Economists have never agreed on how rationality should be defined.' },
      { id: 'E', text: 'Gambling is regulated differently in each of the countries studied.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Sonraki cümleye bakın: "**It** has since been replicated across cultures… and **it** now underpins much of what is called behavioural economics." İki kez "it" geçiyor ve bu "it" tekil, ADLANDIRILMIŞ bir olguya gönderme yapıyor — çünkü tekrarlanabilen ve bir alanın temelini oluşturan bir BULGU/KAVRAM olmalı.',
      why: '**B** doğrudur. Hem geriye hem ileriye bağlanıyor: (1) Geriye: "This asymmetry" ifadesi, önceki cümlede anlatılan davranışı (pozitif beklenen getirili bahsi kayıp riski yüzünden reddetmek) özetliyor. (2) İleriye: olguyu adlandırıyor ("loss aversion") ve böylece sonraki cümledeki "it"e somut bir gönderge sağlıyor. Davranışsal iktisadın temeli olarak anılması da tam olarak kayıptan kaçınmadır.',
      distractors: {
        A: 'Konuyu eski yönteme geri döndürüyor; "it has been replicated" ifadesi beklenen değere gönderme yaparsa anlamsız olur (beklenen değer bir deney bulgusu değil, bir hesaplama aracıdır).',
        C: 'Deney ayrıntısıdır ve genel bir olgu adlandırmaz. "It now underpins behavioural economics" cümlesi bir deney turuna gönderme yapamaz.',
        D: 'Rasyonalite tanımındaki anlaşmazlık, "replicated across cultures" ifadesiyle uyuşmaz — bir anlaşmazlık tekrarlanabilir bir bulgu değildir.',
        E: 'Kumar düzenlemeleri konuyla ilgisizdir ve akışı dağıtır.',
      },
      rule:
        '**Adlandırma cümlesi:** Boşluktan sonra bir olgunun özellikleri sayılıyorsa ("it has been replicated", "this phenomenon explains…"), boşluk o olguyu TANIMLAYAN ve ADLANDIRAN cümledir.',
      vocab: [
        { term: 'loss aversion', meaning: 'kayıptan kaçınma' },
        { term: 'asymmetry', meaning: 'asimetri, bakışımsızlık' },
        { term: 'underpin', meaning: 'temelini oluşturmak' },
      ],
    },
  },

  {
    id: 'prc-003',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 4,
    targetSeconds: 110,
    stem: `---- The first printing presses in Europe produced books that imitated manuscripts so closely that early buyers could not always tell the difference, and the layout conventions of the handwritten page survived for decades. Only gradually did printers begin to exploit what the new technology could do that scribes could not.`,
    options: [
      { id: 'A', text: 'New technologies rarely announce themselves; they usually begin by imitating what came before.' },
      { id: 'B', text: 'Printing was invented in China several centuries before it reached Europe.' },
      { id: 'C', text: 'Paper was considerably cheaper than parchment by the fifteenth century.' },
      { id: 'D', text: 'Most medieval scribes worked in monasteries under strict supervision.' },
      { id: 'E', text: 'The number of books in circulation rose sharply after 1500.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Boşluk paragrafın BAŞINDADIR. Giriş cümlesi, ardından gelenlerin ÖRNEKLEDİĞİ genel bir ilke olmalıdır. Paragrafın geri kalanını özetleyin: matbaa önce el yazmalarını taklit etti, kendi imkânlarını ancak yavaş yavaş kullandı. Bu neyin örneğidir?',
      why: '**A** doğrudur. "Yeni teknolojiler kendilerini nadiren ilan eder; genellikle kendilerinden öncekini taklit ederek başlarlar." Bu, paragrafın tamamının örneklediği GENEL İLKEDİR. Matbaa örneği (el yazması taklidi, eski sayfa düzeninin sürmesi, yeni imkânların geç keşfi) bu ilkenin tam kanıtıdır. Ayrıca son cümledeki "Only gradually" ifadesi, giriş cümlesindeki "begin by imitating" fikrini tamamlar.',
      distractors: {
        B: 'Doğru bir tarihsel bilgidir ama paragrafın geri kalanı Çin\'den hiç söz etmez. Giriş cümlesi, ardından gelenleri ÇERÇEVELEMELİDİR; bu cümle farklı bir çerçeve kurar (teknolojinin coğrafi yayılımı).',
        C: 'Kâğıt–parşömen maliyeti ekonomik bir konudur; paragraf ise TAKLİT ve biçim üzerine. Bağ kurulmuyor.',
        D: 'Manastır ve denetim konusu, paragrafın matbaa-el yazması ilişkisiyle doğrudan ilgili değil.',
        E: 'Kitap sayısındaki artış, paragrafın SONUCU gibi görünse de bir giriş cümlesi değildir; ayrıca paragraf nicelikten değil, biçimsel taklitten söz ediyor.',
      },
      rule:
        '**Giriş cümlesi testi:** Paragrafın geri kalanı, seçtiğiniz cümlenin ÖRNEĞİ ya da AÇILIMI olmalıdır. "Bu cümle doğruysa, sonrası onu kanıtlar mı?" diye sorun.',
      translation:
        'Yeni teknolojiler kendilerini nadiren ilan eder; genellikle kendilerinden öncekini taklit ederek başlarlar. Avrupa\'daki ilk matbaalar el yazmalarını o kadar yakından taklit eden kitaplar üretiyordu ki…',
      tip: 'Boşluk paragrafın başındaysa GENEL, sonundaysa SONUÇ, ortadaysa KÖPRÜ cümlesi arayın. Yer, şık tipini belirler.',
    },
  },

  {
    id: 'prc-004',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 5,
    targetSeconds: 115,
    stem: `Desalination is often presented as the obvious answer to water scarcity, and in parts of the Gulf it already supplies most of the drinking water. ---- The process is also energy-intensive, which means that in countries without cheap power it remains prohibitively expensive. For these reasons it is best regarded as one option among several rather than a universal solution.`,
    options: [
      { id: 'A', text: 'However, every litre of fresh water produced leaves behind a concentrated brine that is difficult to dispose of safely.' },
      { id: 'B', text: 'Similarly, desalination plants are usually built close to the coast.' },
      { id: 'C', text: 'As a result, many countries have abandoned desalination altogether.' },
      { id: 'D', text: 'For example, reverse osmosis membranes must be replaced every few years.' },
      { id: 'E', text: 'Therefore, desalination should be adopted wherever water is scarce.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Üç ipucunu birleştirin: ① Önceki cümle OLUMLU (çözüm olarak sunuluyor, Körfez\'te işe yarıyor). ② Sonraki cümle "The process is **also** energy-intensive" — "also" sözcüğü boşluğun ZATEN bir dezavantaj saydığını söylüyor. ③ Son cümle "For these **reasons**" (çoğul) — demek ki en az iki sakınca sıralanmış olmalı.',
      why: '**A** doğrudur. Üç koşulu da karşılıyor: (1) "However" ile olumludan olumsuza dönüş yapıyor. (2) Bir dezavantaj sunuyor (tuzlu su atığı), böylece sonraki cümledeki "also" anlamlı oluyor — ikinci dezavantaj enerji yoğunluğu. (3) İki dezavantaj birlikte "For these reasons" çoğulunu haklı çıkarıyor.',
      distractors: {
        B: '"Similarly" benzerlik kurar ve tesislerin kıyıya yakın yapılması bir DEZAVANTAJ değildir. "also energy-intensive" ifadesindeki "also" dayanaksız kalır.',
        C: '"As a result" sonuç bildirir ama henüz sunulmuş bir sebep yoktur — önceki cümle olumludur. Ayrıca "many countries have abandoned" iddiası, son cümledeki "one option among several" (hâlâ bir seçenek) ifadesiyle çelişir.',
        D: '"For example" örnek verir ve membran değişimi bir ayrıntıdır; ayrıca önceki cümle bir sorun ortaya koymadığı için örneklenecek bir şey yoktur. Dolaylı olarak maliyete işaret etse de "also energy-intensive" ile paralel bir dezavantaj kurmuyor.',
        E: '"Therefore" sonuç bildirir ve paragrafın VARDIĞI sonucun tam tersini söylüyor. Son cümle "not a universal solution" diyor; bu şık "wherever water is scarce" diyerek evrensel çözüm öneriyor.',
      },
      rule:
        '**"also" ve "these reasons" ipuçları:**\n• Sonraki cümlede "also / another / in addition" varsa ⟹ boşluk AYNI TÜRDEN ilk öğeyi vermiştir.\n• Son cümlede "for these reasons / both of these" (çoğul) varsa ⟹ metinde en az İKİ gerekçe bulunmalıdır.',
      vocab: [
        { term: 'brine', meaning: 'tuzlu su, salamura' },
        { term: 'energy-intensive', meaning: 'enerji yoğun' },
        { term: 'prohibitively expensive', meaning: 'engelleyici ölçüde pahalı' },
      ],
      tip: 'Paragraf tamamlamada bağlacı doğru seçmek yetmez; şıkkın İÇERİĞİ de sonraki cümlenin gerektirdiği türden olmalıdır.',
    },
  },

  {
    id: 'prc-005',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 110,
    stem: `Archaeologists working at the site expected to find a settlement. Instead, the excavation revealed a series of deep pits containing animal bones, broken pottery and charcoal, with no trace of dwellings anywhere nearby. ----`,
    options: [
      { id: 'A', text: 'The pottery was later dated to the early Bronze Age using thermoluminescence.' },
      {
        id: 'B',
        text: 'The most likely explanation is that the place was used for periodic feasts rather than for permanent habitation.',
      },
      { id: 'C', text: 'Settlements of this period are usually found on higher ground near a water source.' },
      { id: 'D', text: 'Excavation at the site began in the spring of the following year.' },
      { id: 'E', text: 'Animal bones are among the most common finds at prehistoric sites.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluk paragrafın SONUNDADIR ⟹ bir SONUÇ ya da YORUM cümlesi aranıyor. Paragrafın kurduğu gerilimi tespit edin: yerleşim bekleniyordu, ama bulunanlar (çukurlar, hayvan kemikleri, kırık çanak, kömür) ve bulunmayan (konut izi) farklı bir şeye işaret ediyor. Sonuç cümlesi bu gerilimi ÇÖZMELİDİR.',
      why: '**B** doğrudur. "En olası açıklama, bu yerin kalıcı yerleşim yerine dönemsel şölenler için kullanıldığıdır." Bu cümle: (1) tüm bulguları açıklıyor (yemek artıkları, kırık kaplar, ateş izi = şölen), (2) eksik olanı açıklıyor (konut yok = kalıcı yerleşim yok), (3) baştaki beklentiyle (yerleşim) karşıtlığı kapatıyor. Paragrafın mantığını tamamlıyor.',
      distractors: {
        A: 'Yeni bir teknik ayrıntı ekliyor ama paragrafın kurduğu bilmeceyi ÇÖZMÜYOR. Tarihleme, "konut neden yok?" sorusunu yanıtlamaz.',
        C: 'Genel bir bilgi veriyor ve bu bölgedeki bulgularla doğrudan bağ kurmuyor; ayrıca bir sonuç değil, bir arka plan bilgisidir.',
        D: 'Kazı takvimi, bulguların yorumuyla hiç ilgisi olmayan bir ayrıntıdır ve paragrafı sonuçsuz bırakır.',
        E: 'Doğru bir genelleme ama paragrafın özgül bulmacasını (konut izi olmaması) açıklamıyor. Hayvan kemiklerinin yaygın olması, buranın ne işe yaradığını söylemez.',
      },
      rule:
        '**Sonuç cümlesi testi:** Paragrafta kurulan BEKLENTİ–BULGU gerilimini kapatıyor mu? Hem bulunanı hem de bulunmayanı açıklıyor mu? İkisini birden yapan şık doğrudur.',
      vocab: [
        { term: 'dwelling', meaning: 'konut, mesken' },
        { term: 'periodic', meaning: 'dönemsel, aralıklı' },
        { term: 'habitation', meaning: 'yerleşim, iskân' },
      ],
    },
  },

  {
    id: 'prc-006',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 5,
    targetSeconds: 115,
    stem: `Machine translation has improved dramatically, and for routine texts it now produces output that most readers find perfectly serviceable. ---- A legal contract, a poem and a medical leaflet each demand a different kind of fidelity, and a system trained to maximise average fluency will not necessarily deliver any of them. Human translators have not become redundant; the nature of their work has changed.`,
    options: [
      {
        id: 'A',
        text: 'Its weaknesses, however, appear precisely where accuracy matters most and where the cost of a small error is high.',
      },
      { id: 'B', text: 'Moreover, translation software is now available free of charge in dozens of languages.' },
      { id: 'C', text: 'Consequently, universities have reduced the number of places on translation courses.' },
      { id: 'D', text: 'For instance, many news agencies now use automatic translation for press releases.' },
      { id: 'E', text: 'In other words, machine translation has replaced human translators in most fields.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Üç ipucu: ① Önceki cümle OLUMLU (makine çevirisi artık yeterince iyi). ② Sonraki cümle üç ZOR örnek veriyor (sözleşme, şiir, tıbbi prospektüs) ve her birinin farklı türde SADAKAT istediğini söylüyor. ③ Son cümle "Human translators have not become redundant" — insan çevirmenin hâlâ gerekli olduğu sonucuna varıyor.\nBoşluk, olumludan sınırlamaya dönüşü yapmalı ve üç örneğin hangi kategoriyi örneklediğini söylemeli.',
      why: '**A** doğrudur. "however" ile dönüşü yapıyor ve kategoriyi tanımlıyor: "doğruluğun en çok önemli olduğu ve küçük bir hatanın maliyetinin yüksek olduğu yerler". Sonraki cümledeki üç örnek tam olarak bu kategorinin örnekleridir — sözleşmede hukuki hata, şiirde anlam kaybı, prospektüste tıbbi risk. Son cümledeki sonuç da bu sınırlamadan doğar.',
      distractors: {
        B: '"Moreover" ekleme yapar ve ücretsizlik OLUMLU bir özelliktir. Ama sonraki cümle bir SINIRLAMA sıralıyor; dönüş yapılmadığı için akış kopar.',
        C: '"Consequently" sonuç bildirir ama henüz bir gerekçe sunulmamıştır; ayrıca son cümle çevirmenlerin gereksizleşmediğini söylüyor — kontenjan azaltma bununla çelişir.',
        D: '"For instance" örnek verir ve haber ajansları RUTİN metin örneğidir — yani önceki cümlenin örneği. Oysa boşluktan sonra ZOR metinler geliyor; bu şık o geçişi hazırlamaz.',
        E: '"In other words" yeniden ifade eder ve paragrafın VARDIĞI sonucun tam tersini söylüyor: son cümle "Human translators have not become redundant" diyor.',
      },
      rule:
        '**Üç örnek kuralı:** Boşluktan sonra üç farklı örnek sıralanıyorsa, boşluk bu üçünü kapsayan KATEGORİYİ tanımlamalıdır. Örneklerin ortak özelliğini bulun.',
      vocab: [
        { term: 'serviceable', meaning: 'iş gören, yeterli' },
        { term: 'fidelity', meaning: 'sadakat, aslına uygunluk' },
        { term: 'redundant', meaning: 'gereksiz, işlevsiz kalmış' },
      ],
    },
  },

  {
    id: 'prc-007',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence'],
    difficulty: 4,
    targetSeconds: 110,
    stem: `Vitamin D is unusual among vitamins because the body can manufacture it directly, using ultraviolet light absorbed through the skin. ---- As a result, deficiency is common at high latitudes during winter, and in populations that cover most of their skin or spend little time outdoors.`,
    options: [
      { id: 'A', text: 'Most other vitamins must be obtained entirely from food.' },
      {
        id: 'B',
        text: 'This route of production, however, depends entirely on sunlight of sufficient intensity reaching the skin.',
      },
      { id: 'C', text: 'Supplements are widely available and inexpensive in most countries.' },
      { id: 'D', text: 'Vitamin D also plays a role in regulating calcium absorption in the gut.' },
      { id: 'E', text: 'Several forms of the vitamin have been identified since the 1920s.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Sonraki cümle "**As a result**, deficiency is common at high latitudes **during winter**, and in populations that **cover most of their skin** or **spend little time outdoors**." Üç risk durumu da ortak bir sebebe işaret ediyor: GÜNEŞ IŞIĞININ CİLDE ULAŞAMAMASI. Boşluk bu sebebi kurmalıdır.',
      why: '**B** doğrudur. "Bu üretim yolu, ancak yeterli şiddette güneş ışığının cilde ulaşmasına bağlıdır." Bu cümle sonraki cümledeki üç durumu da açıklar: yüksek enlemde kışın ışık zayıftır, cildi örtenlerde ışık ulaşmaz, dışarı çıkmayanlar ışık almaz. "As a result" bağlacının gerektirdiği sebep tam olarak budur. "however" de "vücut kendisi üretebilir" avantajına getirilen kaydı kuruyor.',
      distractors: {
        A: 'Doğru bir bilgidir ve önceki cümleyi destekler, ama sonraki cümledeki eksikliğin SEBEBİNİ vermez. "As a result" bağlacı dayanaksız kalır.',
        C: 'Takviyeler bir ÇÖZÜMDÜR; oysa sonraki cümle bir SORUNU (eksiklik) açıklıyor. Mantık zinciri kopar.',
        D: 'Kalsiyum emilimi vitaminin işleviyle ilgilidir; eksikliğin neden belirli gruplarda görüldüğünü açıklamaz.',
        E: 'Tarihsel bir ayrıntıdır ve nedensel zincire hiç katkı yapmaz.',
      },
      rule:
        '**"As a result" testi:** Sonraki cümle "as a result / therefore / consequently" ile başlıyorsa, boşluk o sonucun SEBEBİNİ içermelidir. Sonucu okuyup "bu neden oluyor?" diye sorun.',
      vocab: [
        { term: 'deficiency', meaning: 'eksiklik, yetersizlik' },
        { term: 'latitude', meaning: 'enlem' },
        { term: 'manufacture', meaning: 'üretmek, imal etmek' },
      ],
    },
  },

  {
    id: 'prc-008',
    type: 'paragraph-completion',
    topicIds: ['sk.coherence', 'gr.connector'],
    difficulty: 5,
    targetSeconds: 115,
    stem: `When a new railway line is proposed, the forecasts presented to the public almost always overestimate passenger numbers and underestimate costs. This is not usually deliberate deception. ---- Those who produce the most optimistic figures are the ones whose projects get approved, and the forecasters whose predictions proved accurate are rarely the ones invited to prepare the next set.`,
    options: [
      { id: 'A', text: 'Railway construction costs have risen sharply in real terms since the 1990s.' },
      {
        id: 'B',
        text: 'It is better understood as the predictable outcome of a system that rewards optimism and never penalises it.',
      },
      { id: 'C', text: 'Passenger numbers are notoriously difficult to measure once a line has opened.' },
      { id: 'D', text: 'Several countries have introduced independent review bodies to check such forecasts.' },
      { id: 'E', text: 'Deliberate deception in public projects is punishable under most national legislation.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Paragrafın yapısı bir REDDET-VE-AÇIKLA kalıbıdır: ① Olgu: tahminler sistematik olarak yanlı. ② Olası açıklama REDDEDİLİYOR: "This is not usually deliberate deception." ③ Boşluk: o hâlde GERÇEK açıklama nedir? ④ Sonraki cümle bu açıklamanın kanıtını veriyor: iyimser tahmin yapanların projeleri onaylanıyor, doğru tahmin yapanlar bir daha çağrılmıyor.',
      why: '**B** doğrudur. "Bunu, iyimserliği ödüllendiren ve hiç cezalandırmayan bir sistemin öngörülebilir sonucu olarak anlamak daha doğrudur." Bu cümle: (1) reddedilen açıklamanın ("kasıtlı aldatma") yerine alternatif bir açıklama koyuyor, (2) sonraki cümledeki iki kanıtı tam olarak çerçeveliyor — ödül (projeler onaylanıyor) ve ceza yokluğu (yanlış tahmin edenler cezalandırılmıyor, doğru tahmin edenler ödüllendirilmiyor).',
      distractors: {
        A: 'Maliyet artışı bir olgudur ama tahminlerdeki YANLILIĞI açıklamaz. Sonraki cümledeki teşvik mekanizmasıyla bağ kurmaz.',
        C: 'Ölçüm zorluğu bir açıklama gibi görünür ama sonraki cümle ölçümden değil TEŞVİKLERDEN söz ediyor. Üstelik rastgele bir ölçüm hatası, sistematik olarak TEK YÖNDE sapma üretmez.',
        D: 'Bağımsız denetim organları bir ÇÖZÜMDÜR; boşluk ise sorunun SEBEBİNİ açıklamalıdır. Ayrıca sonraki cümlenin kanıtları bir çözümü desteklemez.',
        E: 'Kasıtlı aldatmanın cezalandırılması konusu, metnin açıkça REDDETTİĞİ açıklamaya geri döner. Paragraf "bu kasıtlı aldatma değil" demişti.',
      },
      rule:
        '**Reddet-ve-açıkla kalıbı:** "This is not X." cümlesinden sonra boşluk varsa, boşluk mutlaka "Bu aslında Y\'dir" biçiminde ALTERNATİF AÇIKLAMA içerir. Kalıp ifadeler: "It is better understood as…", "Rather, it is…", "The real reason is…"',
      vocab: [
        { term: 'deliberate deception', meaning: 'kasıtlı aldatma' },
        { term: 'penalise', meaning: 'cezalandırmak' },
        { term: 'predictable outcome', meaning: 'öngörülebilir sonuç' },
      ],
      tip: 'Bir açıklama REDDEDİLDİĞİNDE, o açıklamaya geri dönen şıkları (burada E) doğrudan eleyin.',
    },
  },
];
