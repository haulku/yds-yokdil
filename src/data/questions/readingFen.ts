import type { Passage, Question } from '../../types';

/**
 * FEN AĞIRLIKLI OKUMA PARÇALARI — YÖKDİL Fen ve fen alanından gelen YDS adayları için.
 *
 * Konular: moleküler biyoloji, malzeme/enerji, astrofizik, yer bilimleri.
 * Dil seviyesi ve soru tipleri ÖSYM okuma bölümüyle aynıdır:
 *   ana fikir · detay · çıkarım · gönderim/tutum
 *
 * Tüm metinler ve sorular bu proje için özgün olarak yazılmıştır.
 */

export const READING_FEN_PASSAGES: Passage[] = [
  {
    id: 'rdg-p6',
    kind: 'reading',
    title: 'Bakteri bağışıklığından gen düzenlemeye',
    field: 'fen',
    wordCount: 320,
    text: `The enzyme at the centre of modern gene editing was not designed in a laboratory; it was found in one. Bacteria defend themselves against viruses by filing away fragments of viral DNA and using those fragments as a guide: when the same sequence appears again, a protein follows the guide to the matching site and cuts it. Researchers then showed that the guide could be rewritten at will, which turned a bacterial immune system into a general-purpose tool for cutting any chosen sequence.

Cutting, however, is not the same as correcting. A cut sets off the cell's own repair machinery, and that machinery is not precise: it often inserts or deletes a few letters at the break. For switching a gene off this is sufficient, even convenient, but for repairing a faulty gene it is not. The newer techniques known as base and prime editing avoid the double-stranded break altogether, chemically rewriting a single letter or copying in a short stretch of sequence instead. They are harder to deliver into cells, but far less likely to leave damage elsewhere in the genome.

Where the edited cells live matters more than the technique does. Editing the cells of a patient — blood cells removed, corrected and returned, as in the approved treatments for sickle-cell disease — affects that patient and nobody else. Editing an embryo changes every cell of the resulting person, including the cells that produce the next generation; most countries prohibit this, and the scientific bodies that once called for a moratorium have not withdrawn their objection.

The first approvals arrived about a decade after the original demonstration, which by the standards of medicine is remarkably fast. The price is not: the approved therapies cost more than most health systems can absorb, and the diseases they correct are commonest in the countries least able to pay for them.`,
  },
  {
    id: 'rdg-p7',
    kind: 'reading',
    title: 'Pil kimyasının yavaş ilerleyişi',
    field: 'fen',
    wordCount: 310,
    text: `A lithium-ion cell works by shuttling lithium ions between two electrodes through a liquid that conducts them. The design has improved steadily for thirty years, but the improvement has come from better materials and tighter manufacturing rather than from any change in the basic arrangement, and the rate of gain has been slowing.

The liquid is the weak point. It is flammable, it limits how fast a cell can be charged without damage, and it narrows the choice of electrode materials. Replacing it with a solid conductor would in principle remove all three limits at once and allow a lithium-metal electrode that stores considerably more energy for its weight. Prototypes exist; what does not yet exist is a solid electrolyte that keeps contact with the electrodes through thousands of charging cycles. Every cycle makes the electrodes swell and shrink slightly, and a solid, unlike a liquid, does not flow back into the gaps that open.

There is a second obstacle, less often discussed. A battery factory is an enormous investment calibrated to one chemistry, and a plant built for today's cells cannot simply be switched over. A new chemistry must therefore be not merely better but better by a margin wide enough to justify rebuilding, which is why several promising laboratory results have gone nowhere.

Meanwhile the least glamorous route keeps delivering. Cells built around cheap iron and phosphate rather than cobalt and nickel hold less energy per kilogram, but they last longer, tolerate fast charging and avoid the most troubled supply chains. For a vehicle that spends most of the day parked, the extra weight matters less than the price does, and that unexciting calculation has quietly reshaped the market.`,
  },
  {
    id: 'rdg-p8',
    kind: 'reading',
    title: 'Kara deliğin fotoğrafı nasıl çekildi',
    field: 'fen',
    wordCount: 330,
    text: `The image of a black hole published in 2019 was not taken by a single instrument. No telescope on Earth is large enough: the resolution required is roughly that of reading a newspaper in another city. The solution was to combine radio telescopes on several continents and treat them as fragments of one dish the size of the planet, recording the arrival time of the same waves at each site so precisely that the signals could be matched afterwards.

The quantity of data this produces is difficult to convey. It could not be sent over any network, so the recordings were written to hard drives and flown to a central laboratory, where the drives from the South Pole had to wait months for the end of the Antarctic winter. Even then the combined dish has gaps, since the telescopes cover only a few patches of the planet's surface, and an algorithm has to reconstruct what a complete dish would have seen. To guard against the obvious danger — that software tuned to expect a ring might produce a ring out of noise — four teams worked separately, using different methods, and were not permitted to compare results until each had finished.

What the picture shows is also commonly misstated. A black hole emits nothing and has no surface to photograph. The bright ring is hot gas orbiting outside it, and the dark patch is the shadow cast on that glow: a region from which light cannot reach us. The size of that shadow depends only on the mass of the hole, and general relativity predicts it exactly, which is what made the measurement worth the effort.

Our own galaxy's black hole proved harder. It is much nearer but far smaller, and the gas around it completes an orbit in minutes rather than days, so the image changes while it is still being recorded.`,
  },
  {
    id: 'rdg-p9',
    kind: 'reading',
    title: 'Donmuş toprak ve karbon geri beslemesi',
    field: 'fen',
    wordCount: 315,
    text: `Roughly a quarter of the land in the northern hemisphere rests on ground that has stayed frozen for at least two consecutive years, and in many places for far longer. What makes this ground important is not the ice in it but the carbon: plant material that died, failed to decay in the cold and has been accumulating for tens of thousands of years. The best estimates put the total at close to twice the carbon now in the atmosphere.

When the ground thaws, microbes resume the decay that the cold interrupted, and the carbon leaves as carbon dioxide or, where the thawed ground is waterlogged, as methane. The distinction matters. Methane traps far more heat per molecule, though it breaks down within a couple of decades, while carbon dioxide persists for centuries. Which gas dominates depends on drainage, and drainage depends on the local shape of the land, which is why regional projections differ so widely from one another.

The process is often called a time bomb, a phrase the researchers who study it tend to avoid. A bomb implies a single moment; what the measurements show is a gradual release spread over centuries, large in total but modest in any given year. The troubling feature is not speed but direction: the release warms the air, and warmer air thaws more ground. Nothing in the system pushes the other way.

One complication cuts against the gloom. Thawed ground also grows more vegetation, and growing plants take up carbon. Satellite measurements show the Arctic greening, and for the moment the extra growth offsets part of the release. Whether it will continue to do so depends on how long that advantage lasts, and on this point nobody is confident.`,
  },
];

export const READING_FEN_QUESTIONS: Question[] = [
  /* ---------------- Parça 6: gen düzenleme ---------------- */
  {
    id: 'rdg-021',
    type: 'reading',
    passageId: 'rdg-p6',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 2,
    targetSeconds: 95,
    stem: 'According to the passage, bacteria use the system described in the first paragraph in order to ----.',
    options: [
      { id: 'A', text: 'produce proteins they could not otherwise make' },
      { id: 'B', text: 'exchange genetic material with neighbouring bacteria' },
      { id: 'C', text: 'recognise and cut viral DNA they have met before' },
      { id: 'D', text: 'repair breaks that appear in their own chromosomes' },
      { id: 'E', text: 'slow down the rate at which their genes mutate' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'İlk paragrafta mekanizma iki adımda anlatılıyor: saklama ("filing away fragments") ve tanıyıp kesme ("follows the guide to the matching site and cuts it"). Soru amacı sorduğu için ikinci adım cevabı verir.',
      why:
        '**C** doğrudur. Metin: "Bacteria defend themselves against viruses by filing away fragments of viral DNA… when the same sequence appears again, a protein follows the guide to the matching site and cuts it." Yani daha önce karşılaşılan viral DNA tanınır ve kesilir.',
      distractors: {
        A: 'Protein üretimi metinde hiç geçmiyor; geçen protein, kesme işini yapan enzimdir, üretilen bir ürün değil.',
        B: 'Bakteriler arası gen alışverişi (konjugasyon) metinde yok. Konuyla ilgili ama metin dışı bilgi — sınavda en sık kullanılan çeldirici türü.',
        D: 'Metinde onarım var ama bakterinin değil, DÜZENLENEN hücrenin onarım mekanizması; üstelik ikinci paragrafta geçiyor ve kesmenin sonucudur, amacı değil.',
        E: 'Mutasyon hızından söz edilmiyor. Sistem virüse karşı savunmadır, mutasyon kontrolü değil.',
      },
      rule: 'Amaç soruları ("in order to", "so as to") metinde çoğu zaman "to + fiil" ya da "by + V-ing" kalıbıyla işaretlenir. Önce o kalıbı bulun.',
      vocab: [
        { term: 'file away', meaning: 'kaydedip saklamak, dosyalamak' },
        { term: 'guide', meaning: '(moleküler biyolojide) kılavuz dizi', collocation: 'follow the guide' },
        { term: 'sequence', meaning: 'dizi, sıra (DNA dizisi)' },
      ],
      tip: 'Alan bilginiz metne ters düşüyorsa metin kazanır: soru "metne göre" diye sorar, "biyolojiye göre" diye değil.',
    },
  },
  {
    id: 'rdg-022',
    type: 'reading',
    passageId: 'rdg-p6',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be inferred from the passage that base and prime editing were developed because ----.',
    options: [
      { id: 'A', text: 'they are easier to deliver into living cells' },
      { id: 'B', text: 'the bacterial enzyme could not be rewritten for new targets' },
      { id: 'C', text: 'switching a gene off is of little practical use' },
      { id: 'D', text: 'the first clinical approvals had taken too long to arrive' },
      { id: 'E', text: 'repair after a cut is left to an imprecise process' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Çıkarım sorusunda "neden geliştirildi" diye soruluyorsa, metinde ESKİ yöntemin kusurunun anlatıldığı yeri bulun. Burada ikinci paragrafın ilk yarısı: "that machinery is not precise".',
      why:
        '**E** doğrudur. Metin önce sorunu koyuyor ("A cut sets off the cell\'s own repair machinery, and that machinery is not precise"), sonra çözümü: "base and prime editing avoid the double-stranded break altogether". Yeni yöntemlerin varlık sebebi, kesme sonrası onarımın kontrolsüz olmasıdır.',
      distractors: {
        A: 'Metin tam tersini söylüyor: "They are harder to deliver into cells." Avantajları teslimat kolaylığı değil, isabet.',
        B: 'Kılavuzun yeniden yazılabilmesi zaten yöntemin can alıcı buluşu: "the guide could be rewritten at will".',
        C: 'Metin geni kapatmayı yararsız saymıyor; "this is sufficient, even convenient" diyor. Yetersiz kaldığı yer, bozuk geni ONARMAK.',
        D: 'Onay süresi son paragrafta ve olumlu anlamda geçiyor ("remarkably fast"); yeni tekniklerin gerekçesiyle ilgisi yok.',
      },
      rule: 'Sorun → çözüm kurgusunda "avoid / instead of / rather than" sözcükleri çözümü işaretler; gerekçe hep bir önceki cümledeki sorundur.',
      vocab: [
        { term: 'double-stranded break', meaning: 'çift zincir kırığı' },
        { term: 'imprecise', meaning: 'kesin olmayan, şaşabilen' },
        { term: 'deliver into cells', meaning: 'hücre içine ulaştırmak', collocation: 'hard to deliver' },
      ],
      tip: 'Bir şıkta metindeki sıfatın zıttı varsa (harder ↔ easier) o şık neredeyse her zaman yanlıştır.',
    },
  },
  {
    id: 'rdg-023',
    type: 'reading',
    passageId: 'rdg-p6',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'It is stated in the passage that editing an embryo differs from treating a patient’s blood cells in that ----.',
    options: [
      { id: 'A', text: 'the change is carried on to the person’s descendants' },
      { id: 'B', text: 'it is permitted in the majority of countries' },
      { id: 'C', text: 'it requires no delivery of the editing tool into cells' },
      { id: 'D', text: 'it has already produced approved therapies' },
      { id: 'E', text: 'it leaves the rest of the genome completely untouched' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Karşılaştırma sorusunda iki tarafı ayrı ayrı işaretleyin. Üçüncü paragraf: hastanın kendi hücreleri → "affects that patient and nobody else"; embriyo → "changes every cell… including the cells that produce the next generation".',
      why:
        '**A** doğrudur. Embriyo düzenlemesinde değişiklik, bir sonraki kuşağı üreten hücrelere de girer; yani kalıtsaldır. Metnin kurduğu asıl fark budur.',
      distractors: {
        B: 'Metin tam tersini söylüyor: "most countries prohibit this".',
        C: 'Teslimat sorunu ikinci paragrafta geçiyor ve embriyo için kaldırıldığına dair hiçbir ifade yok.',
        D: 'Onaylanmış tedavi örneği orak hücre hastalığıdır ve bu, hastanın KENDİ kan hücrelerinin düzenlenmesidir; embriyonun değil.',
        E: 'Genomun geri kalanına dokunmama iddiası base/prime editing ile ilgilidir, embriyo düzenlemesiyle değil. Doğru bilgi, yanlış yere bağlanmış.',
      },
      rule: 'somatic (bedensel) düzenleme yalnızca hastayı etkiler; germline (üreme hattı) düzenlemesi kuşaklara geçer. Metin bu ayrımı adını anmadan kuruyor.',
      vocab: [
        { term: 'embryo', meaning: 'embriyo' },
        { term: 'moratorium', meaning: '(bilimsel) geçici durdurma çağrısı' },
        { term: 'withdraw an objection', meaning: 'itirazını geri çekmek' },
      ],
      tip: 'Şıktaki bilgi metinde geçiyorsa, aynı cümlede hangi şey hakkında söylendiğini mutlaka doğrulayın (E şıkkı bu tuzaktır).',
    },
  },
  {
    id: 'rdg-024',
    type: 'reading',
    passageId: 'rdg-p6',
    readingSkill: 'author-attitude',
    topicIds: ['sk.reading.attitude'],
    difficulty: 4,
    targetSeconds: 105,
    stem: 'The final paragraph suggests that the writer regards gene-editing therapies as ----.',
    options: [
      { id: 'A', text: 'scientifically premature and clinically unsafe' },
      { id: 'B', text: 'likely to become affordable within a few years' },
      { id: 'C', text: 'proof that medicine adopts discoveries too slowly' },
      { id: 'D', text: 'a scientific success whose benefit is limited by its price' },
      { id: 'E', text: 'of little interest to the health systems that could use them' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Tutum sorularında son paragraftaki zıtlığı yakalayın. Burada iki yarı var: hız ("remarkably fast") ve fiyat ("The price is not"). Yazarın tutumu bu zıtlıkta saklıdır.',
      why:
        '**D** doğrudur. Yazar bilimsel başarıyı kabul ediyor, ardından sınırı koyuyor: tedaviler sağlık sistemlerinin karşılayamayacağı kadar pahalı ve bu hastalıklar en çok ödeme gücü en düşük ülkelerde görülüyor. Yani başarı var, erişim yok.',
      distractors: {
        A: 'Güvenlik ya da erkenlik eleştirisi yok; aksine onaylar "remarkably fast" diye olumlu anılıyor.',
        B: 'Fiyatın düşeceğine dair tek bir ifade bile yok. Umut, metne eklenmiş bir yorum olur.',
        C: 'Yazar tıbbın yavaşlığından değil, bu örnekte hızından söz ediyor: "by the standards of medicine is remarkably fast".',
        E: 'Sorun ilgisizlik değil, ödeme gücü: "cost more than most health systems can absorb".',
      },
      rule: 'Yazar tutumu çoğu kez "X, however/but Y" ya da "A is fast. B is not." gibi iki kutuplu bir kapanışla verilir; doğru şık iki kutbu da içerir.',
      vocab: [
        { term: 'absorb (a cost)', meaning: '(masrafı) kaldırmak, karşılamak' },
        { term: 'by the standards of', meaning: '… ölçülerine göre' },
        { term: 'approval', meaning: '(ilaçta) ruhsat, onay' },
      ],
      tip: 'Yalnızca olumlu ya da yalnızca olumsuz şıklar genellikle yanlıştır; akademik yazar iki yanı birden söyler.',
    },
  },

  /* ---------------- Parça 7: pil kimyası ---------------- */
  {
    id: 'rdg-025',
    type: 'reading',
    passageId: 'rdg-p7',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 3,
    targetSeconds: 105,
    stem: 'The passage is mainly concerned with ----.',
    options: [
      { id: 'A', text: 'the chemical behaviour of lithium ions in solution' },
      { id: 'B', text: 'the environmental damage caused by mining cobalt' },
      { id: 'C', text: 'why battery technology advances more slowly than expected' },
      { id: 'D', text: 'the safety record of electric vehicles in recent years' },
      { id: 'E', text: 'the history of the first commercial lithium-ion cell' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Ana fikir için her paragrafın işlevini tek kelimeyle not edin: yavaşlama → sıvının sınırı → fabrika engeli → ucuz kimyanın kazanması. Ortak eksen "ilerleme neden yavaş".',
      why:
        '**C** doğrudur. Metin hem teknik engeli (katı elektrolitin temasını koruyamaması) hem de ekonomik engeli (fabrikanın tek kimyaya göre kurulmuş olması) sayar ve "the rate of gain has been slowing" ifadesiyle açılır.',
      distractors: {
        A: 'Lityum iyonunun kimyası yalnızca ilk cümlede, arka plan olarak geçiyor; metnin konusu değil.',
        B: 'Kobalt yalnızca tedarik zinciri bağlamında bir kez anılıyor; çevresel zarardan hiç söz edilmiyor.',
        D: 'Yanıcılık güvenlikle ilgilidir ama metin kaza istatistiği ya da güvenlik sicili vermiyor.',
        E: 'Otuz yıllık gelişme bir cümlede özetleniyor; metin tarihçe anlatmıyor.',
      },
      rule: 'Ana fikir şıkkı metnin SORUSUNU karşılamalıdır. Metin "neden" diye ilerliyorsa, doğru şık da bir "neden" içerir.',
      vocab: [
        { term: 'electrode', meaning: 'elektrot' },
        { term: 'rate of gain', meaning: 'kazanım hızı, iyileşme temposu' },
        { term: 'calibrated to', meaning: '… için ayarlanmış', collocation: 'calibrated to one chemistry' },
      ],
      tip: 'Metinde bir kez geçen somut ayrıntıları (kobalt, yanıcılık) ana fikir sanmayın; bunlar destek malzemesidir.',
    },
  },
  {
    id: 'rdg-026',
    type: 'reading',
    passageId: 'rdg-p7',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'According to the passage, the main obstacle to a solid electrolyte is that ----.',
    options: [
      { id: 'A', text: 'it cannot conduct lithium ions at all' },
      { id: 'B', text: 'it loses contact with electrodes that swell and shrink' },
      { id: 'C', text: 'it is more flammable than the liquid it would replace' },
      { id: 'D', text: 'it requires even larger quantities of cobalt' },
      { id: 'E', text: 'it has never been produced even as a prototype' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        '"What does not yet exist is…" kalıbı, metinde çözülmemiş sorunun tam adresidir. Soruyu okuduktan sonra doğrudan o cümleye gidin.',
      why:
        '**B** doğrudur. Metin: "what does not yet exist is a solid electrolyte that keeps contact with the electrodes through thousands of charging cycles… a solid, unlike a liquid, does not flow back into the gaps that open."',
      distractors: {
        A: 'Katı iletken olarak tanımlanıyor zaten ("a solid conductor"); iletmemesi söz konusu değil.',
        C: 'Yanıcı olan SIVIDIR. Katının vaadi tam da bu riski kaldırmaktır; şık metni ters çeviriyor.',
        D: 'Kobalt yalnızca son paragrafta, demir-fosfat karşılaştırmasında geçiyor; katı elektrolitle ilişkilendirilmiyor.',
        E: 'Metin açıkça "Prototypes exist" diyor.',
      },
      rule: '"unlike a liquid, does not flow back" gibi karşılaştırmalı cümleler, sorunun fiziksel nedenini verir; detay soruları sıklıkla buradan çıkar.',
      vocab: [
        { term: 'swell and shrink', meaning: 'şişip büzülmek' },
        { term: 'charging cycle', meaning: 'şarj döngüsü' },
        { term: 'flammable', meaning: 'yanıcı, kolay tutuşan' },
      ],
      tip: 'Metindeki olumsuz yapıları (does not, no longer, unlike) şıkka taşırken yönünü koruyun; en sık puan kaybı buradadır.',
    },
  },
  {
    id: 'rdg-027',
    type: 'reading',
    passageId: 'rdg-p7',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be understood from the passage that a new battery chemistry may still fail commercially even if ----.',
    options: [
      { id: 'A', text: 'it is cheaper to manufacture than today’s cells' },
      { id: 'B', text: 'it contains no cobalt whatsoever' },
      { id: 'C', text: 'it charges more slowly than today’s cells' },
      { id: 'D', text: 'it performs better in the laboratory than today’s cells' },
      { id: 'E', text: 'it is backed by the major vehicle manufacturers' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Üçüncü paragraf bir koşul kuruyor: yeni kimya "not merely better but better by a margin wide enough to justify rebuilding" olmalı. Soru, bu koşulun hangi durumda yetmediğini soruyor.',
      why:
        '**D** doğrudur. Laboratuvarda daha iyi olmak tek başına yetmez; fabrikayı yeniden kurmayı haklı çıkaracak kadar büyük bir fark gerekir. Metin bunu sonuçla da bağlıyor: "several promising laboratory results have gone nowhere."',
      distractors: {
        A: 'Daha ucuz üretim, yeniden kurulumu haklı çıkaracak türden bir üstünlüktür; metin bunu engel olarak saymıyor.',
        B: 'Kobaltsızlık metinde avantaj olarak geçiyor (demir-fosfat örneği), başarısızlık nedeni olarak değil.',
        C: 'Daha yavaş şarj zaten bir dezavantajdır; soru "daha iyi olmasına rağmen başarısız olabilir" durumunu arıyor.',
        E: 'Üretici desteği metinde hiç geçmiyor; ayrıca destek başarısızlık gerekçesi olmaz.',
      },
      rule: '"not merely X but X by a margin…" kalıbı eşiği anlatır: koşul sağlanmış görünse de yetersiz kalabilir. Çıkarım soruları bu eşikten doğar.',
      vocab: [
        { term: 'margin', meaning: 'fark, pay', collocation: 'by a wide margin' },
        { term: 'justify', meaning: 'haklı çıkarmak' },
        { term: 'go nowhere', meaning: 'sonuç vermemek, yolda kalmak' },
      ],
      tip: '"even if" içeren sorularda doğru şık, beklentinin TERSİNİ gösteren durumdur: iyi olduğu hâlde başarısız olmak.',
    },
  },
  {
    id: 'rdg-028',
    type: 'reading',
    passageId: 'rdg-p7',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'It is pointed out in the passage that iron-phosphate cells have become attractive because ----.',
    options: [
      { id: 'A', text: 'their lower energy density is outweighed by price, lifetime and charging speed' },
      { id: 'B', text: 'they store more energy per kilogram than nickel-based cells' },
      { id: 'C', text: 'they remove the need for a liquid electrolyte' },
      { id: 'D', text: 'they are the only chemistry suitable for parked vehicles' },
      { id: 'E', text: 'they were developed earlier than cobalt-based cells' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Son paragrafta bir takas (trade-off) anlatılıyor: ne kaybediliyor, ne kazanılıyor. Doğru şık takasın İKİ yanını da taşır.',
      why:
        '**A** doğrudur. Metin: "hold less energy per kilogram, but they last longer, tolerate fast charging and avoid the most troubled supply chains" ve park hâlindeki araç için "the extra weight matters less than the price does".',
      distractors: {
        B: 'Metnin tersi: enerji yoğunlukları daha DÜŞÜK.',
        C: 'Sıvı elektrolitten kurtulma vaadi katı hâl pillere aittir; demir-fosfat hücreler de sıvı kullanır.',
        D: '"Tek uygun kimya" gibi mutlak bir iddia metinde yok; yalnızca o kullanım için hesabın tuttuğu söyleniyor.',
        E: 'Geliştirilme sırasına dair hiçbir bilgi verilmiyor.',
      },
      rule: 'Takas cümlelerinde "but / though / while" sonrası kazanç, öncesi kayıptır. Doğru şık ikisini birden içerdiği için genellikle daha uzundur — uzunluk burada bir ipucudur.',
      vocab: [
        { term: 'energy density', meaning: 'enerji yoğunluğu (kg başına enerji)' },
        { term: 'supply chain', meaning: 'tedarik zinciri' },
        { term: 'outweigh', meaning: 'ağır basmak, baskın gelmek' },
      ],
      tip: 'Fen metinlerinde sayısal karşılaştırmaların yönünü (more/less per kilogram) okur okumaz kenara not edin.',
    },
  },

  /* ---------------- Parça 8: kara delik görüntüsü ---------------- */
  {
    id: 'rdg-029',
    type: 'reading',
    passageId: 'rdg-p8',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 2,
    targetSeconds: 95,
    stem: 'According to the passage, radio telescopes on different continents were combined because ----.',
    options: [
      { id: 'A', text: 'a single telescope would have been too expensive to build' },
      { id: 'B', text: 'no single telescope could provide the resolution required' },
      { id: 'C', text: 'the black hole is visible only from certain latitudes' },
      { id: 'D', text: 'radio waves cannot be recorded at a single site' },
      { id: 'E', text: 'several teams insisted on using their own instruments' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İlk paragraf sorunu ve çözümü arka arkaya veriyor. Sebep cümlesini bulun: "No telescope on Earth is large enough: the resolution required is…"',
      why:
        '**B** doğrudur. Gereken çözünürlük tek bir teleskopla elde edilemiyor; bu yüzden teleskoplar birleştirilip gezegen büyüklüğünde tek bir çanak gibi davranılıyor.',
      distractors: {
        A: 'Maliyetten söz edilmiyor; engel fiziksel büyüklük ve çözünürlük.',
        C: 'Enlem ya da görünürlük kısıtı metinde yok; teleskopların yeryüzünde yalnızca birkaç noktada olması veri BOŞLUĞU yaratır, görünürlük sorunu değil.',
        D: 'Tek merkezde kayıt yapılabiliyor; zaten her merkez kendi kaydını alıyor ve diskler sonradan birleştiriliyor.',
        E: 'Dört ayrı ekip görüntüyü yeniden kurma aşamasında ve farklı bir amaçla (yanlılığı önlemek için) çalıştı.',
      },
      rule: 'İki nokta üst üste (:) çoğu zaman "çünkü" görevi görür; sebep cümlesi onun sağındadır.',
      vocab: [
        { term: 'resolution', meaning: 'çözünürlük, ayırma gücü' },
        { term: 'dish', meaning: '(radyo teleskopta) çanak' },
        { term: 'arrival time', meaning: 'varış zamanı' },
      ],
      tip: 'Benzetmeler ("reading a newspaper in another city") soru çözerken atlanabilir; ölçüyü anlatır, bilgi eklemez.',
    },
  },
  {
    id: 'rdg-030',
    type: 'reading',
    passageId: 'rdg-p8',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be inferred from the passage that the four teams worked separately in order to ----.',
    options: [
      { id: 'A', text: 'finish the reconstruction more quickly than one team could' },
      { id: 'B', text: 'share the cost of the computing equipment involved' },
      { id: 'C', text: 'test four different telescopes against one another' },
      { id: 'D', text: 'make sure the ring was not produced by their own expectations' },
      { id: 'E', text: 'compare the Antarctic recordings with the others' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Metin tehlikeyi açıkça adlandırıyor: "that software tuned to expect a ring might produce a ring out of noise". Ekiplerin ayrı çalışması bu tehlikeye karşı alınmış bir önlemdir.',
      why:
        '**D** doğrudur. Farklı yöntemlerle, birbirinden habersiz çalışıp sonuçları ancak bitince karşılaştırmak, halkanın beklentiden değil veriden geldiğini gösterir. Bu, bilimsel körleme (blinding) mantığıdır.',
      distractors: {
        A: 'Hız amaçlansaydı ekiplerin sonuçları paylaşması engellenmezdi; ayrıca metin hızdan söz etmiyor.',
        B: 'Maliyet paylaşımı metinde geçmiyor.',
        C: 'Ekipler teleskopları değil, yeniden kurma YÖNTEMLERİNİ farklılaştırdı; veriler ortaktı.',
        E: 'Antarktika kayıtları veri taşıma sorunuyla ilgilidir, ekiplerin ayrılmasıyla değil.',
      },
      rule: 'Bilimsel metinlerde "to guard against / to rule out / as a check" ifadeleri bir önlemin amacını verir ve doğrudan çıkarım sorusuna dönüşür.',
      vocab: [
        { term: 'guard against', meaning: '… karşı önlem almak' },
        { term: 'tuned to expect', meaning: '(bir şeyi) bekleyecek biçimde ayarlanmış' },
        { term: 'noise', meaning: '(ölçümde) gürültü, anlamsız sinyal' },
      ],
      tip: 'Yöntem paragraflarında "neden böyle yapıldı" sorusu neredeyse garantidir; önlem cümlelerinin altını çizin.',
    },
  },
  {
    id: 'rdg-031',
    type: 'reading',
    passageId: 'rdg-p8',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'It is stated in the passage that the dark patch in the image is ----.',
    options: [
      { id: 'A', text: 'the shadow cast on glowing gas by a region light cannot escape' },
      { id: 'B', text: 'the visible surface of the black hole itself' },
      { id: 'C', text: 'a gap left by the missing telescopes' },
      { id: 'D', text: 'an artefact produced by the reconstruction algorithm' },
      { id: 'E', text: 'the cooler part of the orbiting gas cloud' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Üçüncü paragraf doğrudan "ne yanlış anlaşılıyor" diye açılıyor. Doğru tanım o paragrafın ortasındadır; şıkları ona göre eleyin.',
      why:
        '**A** doğrudur. Metin: "The bright ring is hot gas orbiting outside it, and the dark patch is the shadow cast on that glow: a region from which light cannot reach us."',
      distractors: {
        B: 'Metin bunu açıkça reddediyor: "A black hole emits nothing and has no surface to photograph."',
        C: 'Teleskop boşlukları veri eksikliğidir ve algoritmayla tamamlanır; görüntüdeki karanlık leke değildir.',
        D: 'Algoritma yanlılığı metinde tehlike olarak anılıp önlem alındığı söyleniyor; sonucun yapay olduğu söylenmiyor.',
        E: 'Gazın sıcaklık farkından söz edilmiyor; parlak halka zaten sıcak gazdır.',
      },
      rule: 'Metinde "is often misstated / contrary to popular belief" gibi bir uyarı varsa, soru büyük olasılıkla tam da o yanlış anlamayı çeldirici yapar (burada B).',
      vocab: [
        { term: 'cast a shadow', meaning: 'gölge düşürmek' },
        { term: 'emit', meaning: 'yaymak, salmak' },
        { term: 'orbit', meaning: 'yörüngede dönmek' },
      ],
      tip: 'Popüler bilgiyle metin çatışıyorsa, çeldirici neredeyse her zaman popüler bilgidir.',
    },
  },
  {
    id: 'rdg-032',
    type: 'reading',
    passageId: 'rdg-p8',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail', 'sk.reading.inference'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'According to the passage, imaging our own galaxy’s black hole was more difficult because ----.',
    options: [
      { id: 'A', text: 'it lies much further away than the one imaged in 2019' },
      { id: 'B', text: 'no telescope in the southern hemisphere could observe it' },
      { id: 'C', text: 'it emits no radio waves at all' },
      { id: 'D', text: 'its mass has never been measured' },
      { id: 'E', text: 'the gas around it moves fast enough to change the image during recording' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Son paragraf tek cümlelik bir gerekçe taşıyor. "but far smaller… completes an orbit in minutes rather than days, so the image changes while it is still being recorded." — "so" sonrası sonuçtur ve cevabı verir.',
      why:
        '**E** doğrudur. Çevresindeki gaz dakikalar içinde tur attığı için, kayıt sürerken görüntü değişiyor; uzun pozlama gibi düşünün, nesne hareket ederse görüntü bulanıklaşır.',
      distractors: {
        A: 'Metin tersini söylüyor: "It is much nearer but far smaller."',
        B: 'Güney yarımküre teleskopları zaten kullanıldı (Güney Kutbu kayıtları).',
        C: 'Radyo dalgası yaymadığı söylenmiyor; zaten etrafındaki gaz gözleniyor.',
        D: 'Kütle ölçümü metinde gölgenin boyutuyla ilişkilendiriliyor; ölçülemediğine dair ifade yok.',
      },
      rule: '"A but B, so C" zincirinde soru genellikle C’yi sorar, çeldiriciler ise A’nın tersini kullanır.',
      vocab: [
        { term: 'complete an orbit', meaning: 'bir turu tamamlamak' },
        { term: 'recording', meaning: 'kayıt (alma)' },
      ],
      tip: 'Son paragraflar kısa olduğunda soru çıkma olasılığı yüksektir; süre azsa önce oraya bakın.',
    },
  },

  /* ---------------- Parça 9: donmuş toprak ---------------- */
  {
    id: 'rdg-033',
    type: 'reading',
    passageId: 'rdg-p9',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 3,
    targetSeconds: 105,
    stem: 'Which of the following best expresses the main idea of the passage?',
    options: [
      { id: 'A', text: 'Methane is a more dangerous greenhouse gas than carbon dioxide.' },
      { id: 'B', text: 'The Arctic is greening faster than models had predicted.' },
      { id: 'C', text: 'Frozen ground holds a vast carbon store whose release is slow but self-reinforcing.' },
      { id: 'D', text: 'Regional climate projections are too uncertain to be of any use.' },
      { id: 'E', text: 'Microbial decay stops completely below freezing point.' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Ana fikir sorusunda paragraf işlevlerini izleyin: depo büyüklüğü → salımın biçimi → hız değil YÖN → kısmi denge. Hepsini kapsayan tek şık aranır.',
      why:
        '**C** doğrudur. Metin hem deponun büyüklüğünü veriyor ("close to twice the carbon now in the atmosphere") hem de kendini besleyen döngüyü: "the release warms the air, and warmer air thaws more ground. Nothing in the system pushes the other way."',
      distractors: {
        A: 'Metan karşılaştırması bir ayrıntıdır ve metin dengeli anlatır: metan daha güçlü ama kısa ömürlü. Ana fikir olamaz.',
        B: 'Yeşillenme son paragrafta bir "complication" olarak geçer; üstelik modellerle karşılaştırma yapılmıyor.',
        D: 'Metin bölgesel tahminlerin neden farklılaştığını açıklıyor, hepsini işe yaramaz ilan etmiyor.',
        E: 'Metin "failed to decay in the cold" diyor; soğukta yavaşlayan/duran süreç çözülünce yeniden başlıyor. Üstelik bu bir ayrıntıdır.',
      },
      rule: 'Ana fikir şıkkı metnin en güçlü iddiasını taşır. Burada iddia "büyük depo + geri besleme"dir.',
      vocab: [
        { term: 'thaw', meaning: 'çözülmek, erimek (donmuş toprak)' },
        { term: 'waterlogged', meaning: 'suya doymuş' },
        { term: 'feedback', meaning: 'geri besleme (kendini güçlendiren döngü)' },
      ],
      tip: '"Nothing in the system pushes the other way" gibi cümleler yazarın tezidir; ana fikir sorusunun cevabı oradan çıkar.',
    },
  },
  {
    id: 'rdg-034',
    type: 'reading',
    passageId: 'rdg-p9',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'According to the passage, whether the thawing ground releases methane rather than carbon dioxide depends on ----.',
    options: [
      { id: 'A', text: 'how well the ground drains' },
      { id: 'B', text: 'how long the carbon has been stored' },
      { id: 'C', text: 'the species of microbes present' },
      { id: 'D', text: 'the average winter temperature' },
      { id: 'E', text: 'the amount of vegetation above the ground' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Soru bir koşul soruyor: "depends on". Metinde aynı fiili arayın — "Which gas dominates depends on drainage".',
      why:
        '**A** doğrudur. Metin önce koşulu veriyor ("where the thawed ground is waterlogged" → metan), sonra açıkça yazıyor: "Which gas dominates depends on drainage, and drainage depends on the local shape of the land."',
      distractors: {
        B: 'Depolama süresi (on binlerce yıl) deponun büyüklüğünü anlatır, hangi gazın çıkacağını değil.',
        C: 'Mikrop türlerinden söz edilmiyor; yalnızca "microbes resume the decay" deniyor.',
        D: 'Kış sıcaklığı değil, çözülme ve drenaj belirleyici.',
        E: 'Bitki örtüsü son paragrafta, karbon TUTULUMU bağlamında geçiyor; salınan gazın türüyle ilgisi yok.',
      },
      rule: 'Soru kökündeki fiil metinde birebir geçiyorsa (depend on), cevabı o cümlede arayın: ÖSYM detay sorularında en hızlı yol budur.',
      vocab: [
        { term: 'drainage', meaning: 'drenaj, suyun süzülmesi' },
        { term: 'dominate', meaning: 'baskın olmak' },
        { term: 'persist', meaning: 'kalıcı olmak, varlığını sürdürmek' },
      ],
      tip: 'Zincirleme bağımlılıklarda (gaz → drenaj → arazi şekli) soru hangi halkayı soruyorsa onu verin; bir sonraki halka çeldirici olur.',
    },
  },
  {
    id: 'rdg-035',
    type: 'reading',
    passageId: 'rdg-p9',
    readingSkill: 'author-attitude',
    topicIds: ['sk.reading.attitude'],
    difficulty: 4,
    targetSeconds: 110,
    stem: 'It is clear from the passage that the writer finds the expression “time bomb” ----.',
    options: [
      { id: 'A', text: 'accurate, since the release will happen suddenly' },
      { id: 'B', text: 'misleading, because the release is gradual rather than sudden' },
      { id: 'C', text: 'too mild for the scale of the danger involved' },
      { id: 'D', text: 'irrelevant, as the carbon will never actually be released' },
      { id: 'E', text: 'useful for persuading the public to act' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Yazarın bir ifadeyi nasıl değerlendirdiğini soruyorsa, o ifadeyi tanıttığı cümleden hemen sonrasına bakın: itiraz ya da onay orada gelir.',
      why:
        '**B** doğrudur. Metin: "a phrase the researchers who study it tend to avoid. A bomb implies a single moment; what the measurements show is a gradual release spread over centuries." Yazar benzetmeyi yanıltıcı buluyor — ama tehlikeyi yadsımıyor, yalnızca "hız" değil "yön" diyor.',
      distractors: {
        A: 'Ani salım tam da reddedilen görüştür.',
        C: 'Yazar ifadeyi hafif bulmuyor; yanlış BİÇİMDE güçlü, yani olayın biçimini yanlış resmettiğini söylüyor.',
        D: 'Salımın gerçekleşmeyeceği iddiası metne tamamen aykırı; salım sürüyor ve kendini besliyor.',
        E: 'İkna değeri üzerine hiçbir yorum yok; aksine araştırmacıların kaçındığı bir ifade olarak anılıyor.',
      },
      rule: 'Bir terim tırnak içinde ya da "often called" ile veriliyorsa, yazar çoğu zaman o terimi tartışmaya açar; cevabı takip eden cümlede bulursunuz.',
      vocab: [
        { term: 'imply', meaning: 'ima etmek, çağrıştırmak' },
        { term: 'gradual', meaning: 'kademeli, yavaş yavaş' },
        { term: 'tend to avoid', meaning: 'kaçınma eğiliminde olmak' },
      ],
      tip: 'Yazar bir benzetmeyi reddediyorsa, tehlikeyi de reddettiğini sanmayın: genelde "tehlike var ama şekli farklı" der.',
    },
  },
  {
    id: 'rdg-036',
    type: 'reading',
    passageId: 'rdg-p9',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be inferred from the last paragraph that the greening of the Arctic ----.',
    options: [
      { id: 'A', text: 'has already cancelled out the carbon released by thawing' },
      { id: 'B', text: 'proves that the feedback described earlier does not exist' },
      { id: 'C', text: 'is expected to accelerate indefinitely' },
      { id: 'D', text: 'has been observed only in computer models' },
      { id: 'E', text: 'offsets part of the release, though perhaps not permanently' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Son paragraf iki kayıt içeriyor: "for the moment" ve "nobody is confident". Çıkarım şıkkı bu iki kaydı da taşımalı.',
      why:
        '**E** doğrudur. Metin: "for the moment the extra growth offsets part of the release. Whether it will continue to do so depends on how long that advantage lasts, and on this point nobody is confident." Yani kısmi ve belirsiz bir denge.',
      distractors: {
        A: '"Part of the release" kısmi demektir; tamamen dengelediği söylenmiyor.',
        B: 'Yeşillenme geri beslemeyi çürütmüyor, yalnızca bir miktar hafifletiyor ("cuts against the gloom").',
        C: 'Süresiz hızlanma iddiası metindeki belirsizlikle çelişir.',
        D: 'Uydu ÖLÇÜMLERİ var: "Satellite measurements show the Arctic greening." Model değil, gözlem.',
      },
      rule: '"for the moment", "so far", "as yet" gibi zaman kayıtları geçiciliği işaretler; doğru şık bu geçiciliği korur.',
      vocab: [
        { term: 'offset', meaning: 'dengelemek, telafi etmek' },
        { term: 'cut against', meaning: '(bir görüşün) tersine işlemek' },
        { term: 'take up carbon', meaning: 'karbon tutmak' },
      ],
      tip: 'Mutlak ifadeli şıklar (already cancelled out, indefinitely, proves) belirsizlik taşıyan paragraflarda neredeyse hep yanlıştır.',
    },
  },
];
