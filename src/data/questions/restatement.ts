import type { Question } from '../../types';

/**
 * ANLAMCA EN YAKIN CÜMLE (RESTATEMENT) — sınavda 68–71 arası, 4 soru.
 * Yönerge: "For these questions, choose the best rephrased form of the given sentence."
 *
 * Yöntem: Cümleyi üç parçaya ayırın →  ① kim/ne  ② ne yaptı/oldu  ③ hangi ilişkiyle
 * Doğru şık üçünü de korur. Çeldiriciler tam olarak birini bozar:
 *   • neden–sonuç yönünü ters çevirir
 *   • kesinlik derecesini artırır/azaltır
 *   • kapsamı genişletir (some → all)
 *   • cümlede olmayan bilgi ekler
 */

export const RESTATEMENT_QUESTIONS: Question[] = [
  {
    id: 'rst-001',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.modal'],
    difficulty: 3,
    targetSeconds: 85,
    stem: 'The equipment failed not because it was poorly designed but because it had never been properly maintained.',
    options: [
      {
        id: 'A',
        text: 'What caused the equipment to fail was inadequate maintenance rather than any flaw in its design.',
      },
      { id: 'B', text: 'The equipment was both badly designed and badly maintained, which led to its failure.' },
      { id: 'C', text: 'Had the equipment been better designed, regular maintenance would not have been necessary.' },
      { id: 'D', text: 'The design of the equipment was criticised after it failed due to poor maintenance.' },
      { id: 'E', text: 'Poor maintenance is generally a more common cause of equipment failure than poor design.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümlenin iskeleti: `not because X but because Y` — iki olası sebepten biri REDDEDİLİYOR (kötü tasarım), diğeri ONAYLANIYOR (bakımsızlık). Doğru şık bu ikili yapıyı korumalı: biri elenmiş, biri kabul edilmiş.',
      why: '**A** doğrudur. "Ekipmanın arızalanmasına yol açan şey, tasarımındaki herhangi bir kusurdan ziyade yetersiz bakımdı." `rather than` ile `not … but` yapısı birebir korunmuş: bakımsızlık sebep, tasarım kusuru değil. Üç bileşen de yerinde.',
      distractors: {
        B: '**Reddedileni kabul ediyor.** "both badly designed and badly maintained" diyerek kötü tasarımı da sebep sayıyor. Oysa özgün cümle tasarım kusurunu açıkça REDDEDİYOR.',
        C: '**Yeni bir iddia uyduruyor.** "İyi tasarlansaydı düzenli bakım gerekmezdi" cümlesi özgün metinde hiç geçmiyor; üstelik bir koşul yapısı ekleyerek anlamı tamamen değiştiriyor.',
        D: '**Bilgi ekleme.** "The design was criticised" — tasarımın eleştirildiğinden söz ediliyor; özgün cümlede böyle bir eleştiri yok, yalnızca bir sebep elenmiş.',
        E: '**Genelleme hatası.** "generally a more common cause" diyerek tekil bir olayı genel bir istatistiksel iddiaya çeviriyor. Özgün cümle YALNIZCA bu ekipman hakkındadır.',
      },
      rule:
        '**`not because X but because Y` kalıbı:** X elenir, Y kabul edilir. Eşdeğer yapılar: `rather than`, `not A but B`, `it was Y, not X, that…`',
      translation:
        'Ekipman kötü tasarlandığı için değil, hiçbir zaman düzgün biçimde bakım yapılmadığı için arızalandı.',
      tip: 'Restatement\'ta en sık tuzak, özgün cümlenin REDDETTİĞİ şeyi kabul etmektir. Önce neyin elendiğini işaretleyin.',
    },
  },

  {
    id: 'rst-002',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.modal'],
    difficulty: 4,
    targetSeconds: 85,
    stem: 'Even if the vaccine proves effective in adults, it may not be suitable for young children.',
    options: [
      { id: 'A', text: 'The vaccine is effective in adults but has been shown to be unsafe for young children.' },
      {
        id: 'B',
        text: 'Effectiveness in adults would not necessarily mean that the vaccine is appropriate for young children.',
      },
      { id: 'C', text: 'Unless the vaccine works in adults, it cannot be given to young children.' },
      { id: 'D', text: 'The vaccine will be suitable for young children only once it is proven effective in adults.' },
      { id: 'E', text: 'Young children respond to the vaccine differently from the way adults do.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki yapıyı doğru çözün: ① `Even if` = "…-se bile" — varsayımsal bir ödün. ② `may not be suitable` = "uygun olmayabilir" — OLASILIK, kesinlik değil. Şıklarda bu iki unsuru arayın.',
      why: '**B** doğrudur. "Yetişkinlerde etkili olması, aşının küçük çocuklar için uygun olduğu anlamına **zorunlu olarak gelmez**." `not necessarily` ifadesi `may not`un tam karşılığıdır: olasılık korunmuş, kesinlik eklenmemiş. "Even if" ödünü de "would not necessarily mean" yapısında aktarılmış.',
      distractors: {
        A: '**İki kat güçlendirme.** (1) "is effective" diyerek "even if"in varsayımsallığını kesinliğe çeviriyor. (2) "has been shown to be unsafe" diyerek "may not be suitable" olasılığını kanıtlanmış bir güvensizliğe dönüştürüyor. Uygun olmamak ≠ güvensiz olmak.',
        C: '**Koşul tersine çevrilmiş.** "Unless the vaccine works in adults" = yetişkinlerde işe yaramazsa. Özgün cümle ise yetişkinlerde İŞE YARASA BİLE diyor. "Even if" ile "unless" karşıt yapılardır.',
        D: '**Yanlış koşul kurma.** "only once it is proven effective in adults" ifadesi, yetişkinlerde etkililiği çocuklar için YETERLİ koşul yapıyor. Oysa cümle tam tersini söylüyor: yetişkinlerdeki etkililik, çocuklar için uygunluğu garanti etmez.',
        E: '**Bilgi ekleme.** Çocukların aşıya farklı yanıt verdiği iddiası özgün cümlede yok. Cümle yalnızca "uygun olmayabilir" diyor; nedenine ya da mekanizmasına girmiyor.',
      },
      rule:
        '**Kesinlik eşdeğerleri:**\n• `may not` ↔ `might not` ↔ `not necessarily` ↔ `it is not certain that`\n• `cannot` ↔ `it is impossible that` (çok daha güçlü — eşdeğer DEĞİL)\n⚠️ "may not be suitable" ile "is unsuitable" aynı şey değildir.',
      translation:
        'Aşı yetişkinlerde etkili olduğunu kanıtlasa bile, küçük çocuklar için uygun olmayabilir.',
      tip: '"not necessarily" ifadesini gördüğünüzde sevinin — genellikle doğru şıkta bulunur, çünkü özgün cümledeki olasılık kipini korur.',
    },
  },

  {
    id: 'rst-003',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.conditional'],
    difficulty: 4,
    targetSeconds: 85,
    stem: 'The museum would have acquired the collection had the owner’s family not objected at the last minute.',
    options: [
      { id: 'A', text: 'The museum acquired the collection despite objections from the owner’s family.' },
      {
        id: 'B',
        text: 'The museum failed to acquire the collection because the owner’s family raised an objection at the last moment.',
      },
      { id: 'C', text: 'The owner’s family will object if the museum tries to acquire the collection.' },
      { id: 'D', text: 'The museum decided not to acquire the collection before the family could object.' },
      { id: 'E', text: 'The owner’s family objected only after the museum had acquired the collection.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Cümle devrik bir Tip 3 koşuldur: "…had the owner\'s family not objected" = "if the owner\'s family had not objected". Tip 3\'ün ÖRTÜK ANLAMINI çıkarın: koşul gerçekleşmedi, sonuç da gerçekleşmedi.\n• Koşul: aile itiraz ETMESEYDİ → demek ki aile itiraz ETTİ.\n• Sonuç: müze koleksiyonu alırdı → demek ki müze ALMADI.',
      why: '**B** doğrudur. Her iki örtük anlamı da doğru ifade ediyor: müze koleksiyonu alamadı (sonuç gerçekleşmedi) çünkü aile son anda itiraz etti (koşulun olumsuzu gerçekleşti). "at the last moment" ifadesi de "at the last minute"ı doğru karşılıyor.',
      distractors: {
        A: '**Sonucu tersine çeviriyor.** "acquired the collection despite objections" = itirazlara rağmen aldı. Oysa Tip 3 koşulun örtük anlamı müzenin ALMADIĞIDIR.',
        C: '**Zaman tamamen yanlış.** "will object" geleceğe atıyor; oysa olay yaşanmış ve bitmiştir.',
        D: '**Sıra ve fail değişikliği.** Burada vazgeçen taraf müze oluyor ve aile itiraz etmeden önce karar vermiş görünüyor. Oysa cümlede müzenin isteği vardı, engelleyen aileydi.',
        E: '**Sıra tersine çevrilmiş.** İtiraz, alımdan SONRA olmuş gösteriliyor; oysa itiraz alımı ÖNLEDİ, yani önce gerçekleşti.',
      },
      rule:
        '**Tip 3 koşulun örtük anlamı (çok önemli):**\n_If X had happened, Y would have happened._ ⟹ **X olmadı, Y de olmadı.**\n_If X had **not** happened, Y would have happened._ ⟹ **X OLDU, Y olmadı.**\nRestatement\'ta koşul cümlesi gördüğünüzde önce örtük anlamı yazın, sonra şıklara bakın.',
      translation:
        'Sahibinin ailesi son dakikada itiraz etmeseydi müze koleksiyonu satın almış olacaktı.',
      tip: 'Koşul cümlelerini restatement\'ta çözerken kenara iki satır yazın: "Gerçekte olan: …" / "Gerçekte olmayan: …". Doğru şık bu ikisini anlatandır.',
    },
  },

  {
    id: 'rst-004',
    type: 'restatement',
    topicIds: ['sk.paraphrase'],
    difficulty: 4,
    targetSeconds: 85,
    stem: 'Few of the recommendations in the 2019 report have been implemented, and those that have were applied only partially.',
    options: [
      { id: 'A', text: 'None of the 2019 report’s recommendations has been put into practice.' },
      {
        id: 'B',
        text: 'Only a small number of the 2019 recommendations have been carried out, and even those incompletely.',
      },
      { id: 'C', text: 'Most of the 2019 recommendations were implemented, though some only in part.' },
      { id: 'D', text: 'The 2019 report contained very few recommendations, all of which were implemented.' },
      { id: 'E', text: 'The recommendations were rejected because they could only be applied partially.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki ayrı iddiayı ayırın: ① "**Few** … have been implemented" — çok azı uygulandı (ama SIFIR değil). ② "those that have were applied only **partially**" — uygulananlar da yalnızca kısmen. Doğru şık ikisini de taşımalı.',
      why: '**B** doğrudur. "Only a small number … have been carried out" = few (az ama var). "and even those incompletely" = kısmi uygulama. Her iki iddia da eksiksiz ve abartısız aktarılmış.',
      distractors: {
        A: '**few ≠ none.** "Few" az da olsa BAZILARININ uygulandığını söyler; zaten ikinci yarı ("those that have") bunu açıkça doğrular. "None" tam olumsuzluktur ve cümleyle çelişir.',
        C: '**Kapsam tersine çevrilmiş.** "Most" (çoğu) ile "few" (çok azı) zıt niceliklerdir. Ayrıca "some only in part" diyerek kısmiliği azınlığa indirgiyor; oysa uygulananların HEPSİ kısmi uygulanmış.',
        D: '**İki hata.** (1) "contained very few recommendations" — raporda az ÖNERİ olduğunu söylüyor; oysa cümle önerilerin SAYISINI değil, UYGULANANLARIN sayısını niteliyor. (2) "all of which were implemented" tam tersi bir iddia.',
        E: '**Neden uydurma.** Önerilerin reddedildiği ve bunun sebebinin kısmi uygulanabilirlik olduğu iddiası cümlede hiç geçmiyor.',
      },
      rule:
        '**Nicelik belirteçleri — "a" farkı hayatidir:**\n| İfade | Anlam |\n|---|---|\n| few | çok az (neredeyse hiç, olumsuz vurgu) |\n| **a** few | birkaç (var, olumlu vurgu) |\n| little | çok az (sayılamayan) |\n| **a** little | biraz |\n| none | hiçbiri (sıfır) |\n⚠️ `few` ≠ `none`. "Few" hâlâ "bazıları var" demektir.',
      translation:
        '2019 raporundaki önerilerin çok azı hayata geçirilmiş, geçirilenler de yalnızca kısmen uygulanmıştır.',
      tip: '"Few / little / hardly any" gören adayların çoğu bunları "hiç" sanır. ÖSYM bu hatayı özellikle test eder.',
    },
  },

  {
    id: 'rst-005',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.preposition'],
    difficulty: 5,
    targetSeconds: 90,
    stem: 'Far from discouraging investment, the new tax appears to have attracted several large firms to the region.',
    options: [
      { id: 'A', text: 'The new tax has discouraged investment, although a few large firms have remained in the region.' },
      {
        id: 'B',
        text: 'Rather than deterring investors, the new tax seems to have drawn a number of major companies to the area.',
      },
      { id: 'C', text: 'Several large firms left the region after the new tax was introduced.' },
      { id: 'D', text: 'The new tax was designed specifically to attract large firms to the region.' },
      { id: 'E', text: 'Investment in the region has remained unchanged despite the introduction of the new tax.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        '`Far from + -ing` kalıbını doğru çözün: "… bir yana / … şöyle dursun" — beklenen etkinin GERÇEKLEŞMEDİĞİNİ, hatta TERSİNİN olduğunu bildirir. Ayrıca `appears to have` = "görünüyor" — temkinli bir ifadedir, kesin iddia değil.',
      why: '**B** doğrudur. "Rather than deterring investors" = far from discouraging investment (beklenen olumsuz etki gerçekleşmedi). "seems to have drawn" = appears to have attracted (temkinli kip korunmuş). "a number of major companies" = several large firms. Üç bileşen de birebir.',
      distractors: {
        A: '**Tam ters okuma.** "has discouraged investment" diyor; oysa `Far from discouraging` tam olarak bunun GERÇEKLEŞMEDİĞİNİ söylüyor.',
        C: '**Yön tersine çevrilmiş.** Firmalar bölgeyi TERK etmiş gösteriliyor; oysa cümle firmaların bölgeye ÇEKİLDİĞİNİ söylüyor.',
        D: '**Niyet uydurma.** "was designed specifically to attract" — verginin AMACININ firma çekmek olduğunu iddia ediyor. Özgün cümle yalnızca SONUCU bildiriyor; verginin amacı hakkında hiçbir şey söylemiyor. Sonuç ≠ niyet.',
        E: '**Değişim yokmuş gibi gösteriyor.** "remained unchanged" diyor; oysa cümle olumlu bir değişim (firma çekme) bildiriyor.',
      },
      rule:
        '**`Far from + -ing` kalıbı:** "…-mek şöyle dursun / … bir yana". Beklentinin tersini bildirir.\n_**Far from solving** the problem, the policy made it worse._\nEşdeğerleri: `rather than`, `instead of`, `not only did it not … but it actually …`',
      translation:
        'Yeni vergi, yatırımı caydırmak bir yana, bölgeye birkaç büyük firma çekmiş görünüyor.',
      vocab: [
        { term: 'far from', meaning: '… şöyle dursun, … bir yana' },
        { term: 'deter', meaning: 'caydırmak' },
        { term: 'draw (firms)', meaning: '(firma) çekmek' },
      ],
    },
  },

  {
    id: 'rst-006',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.tense'],
    difficulty: 4,
    targetSeconds: 85,
    stem: 'It was not until the sequencing data became available that the two species were recognised as distinct.',
    options: [
      { id: 'A', text: 'The two species were recognised as distinct long before the sequencing data appeared.' },
      {
        id: 'B',
        text: 'Only after the sequencing data had become available were the two species identified as separate.',
      },
      { id: 'C', text: 'The sequencing data showed that the two species were in fact identical.' },
      { id: 'D', text: 'The two species have never been clearly distinguished from one another.' },
      { id: 'E', text: 'Sequencing data are necessary whenever two species need to be compared.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        '`It was not until X that Y` kalıbı bir VURGU yapısıdır ve şu anlama gelir: "Y, ancak X olduktan sonra gerçekleşti." Yani X, Y\'nin ön koşuludur ve Y gecikmiştir.',
      why: '**B** doğrudur. "Only after the sequencing data had become available **were** the two species identified as separate." Hem zaman sırası (önce veri, sonra tanıma) hem de "ancak … den sonra" vurgusu korunmuş. Devrik yapı ("were the two species identified") da "Only after" ile başlayan cümlelerin kuralına uygun.',
      distractors: {
        A: '**Sıra tamamen ters.** "long before the sequencing data appeared" = veriden çok önce tanındılar. Oysa cümle tam tersini söylüyor: veriye kadar tanınmadılar.',
        C: '**Bulgu tersine çevrilmiş.** "in fact identical" = aslında aynılar. Oysa veri onların FARKLI (distinct) olduğunu gösterdi.',
        D: '**Sonucu siliyor.** "have never been clearly distinguished" = hiçbir zaman ayırt edilmediler. Oysa cümle sonunda ayırt EDİLDİKLERİNİ söylüyor — sadece geç.',
        E: '**Genelleme.** Tekil bir olaydan genel bir kural çıkarıyor ("whenever two species need to be compared"). Özgün cümle yalnızca bu iki tür hakkındadır.',
      },
      rule:
        '**Vurgu kalıpları ve eşdeğerleri:**\n• `It was not until X that Y` = `Only after X did/was Y` = "ancak X olunca Y oldu"\n• `It was only with X that Y` = "Y ancak X sayesinde oldu"\n• `Not until X did Y…` (devrik)\n⚠️ "Only after/Only when/Not until" cümle başında DEVRİK yapı gerektirir.',
      translation:
        'İki tür, ancak dizileme verileri elde edildikten sonra ayrı türler olarak kabul edildi.',
      tip: '"It was not until … that …" kalıbı gördüğünüzde kenara şunu yazın: "ÖNCE olmadı, SONRA oldu." Şıklarda bu sırayı arayın.',
    },
  },

  {
    id: 'rst-007',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.connector'],
    difficulty: 5,
    targetSeconds: 90,
    stem: 'While the policy has reduced congestion in the city centre, it has done so at the cost of pushing traffic into surrounding neighbourhoods.',
    options: [
      { id: 'A', text: 'The policy has reduced congestion everywhere in the city, including the outer districts.' },
      {
        id: 'B',
        text: 'The policy has eased congestion in the centre, but only by displacing traffic into nearby areas.',
      },
      { id: 'C', text: 'The policy failed to reduce congestion either in the centre or in the surrounding areas.' },
      { id: 'D', text: 'Traffic in surrounding neighbourhoods decreased as a result of the policy.' },
      { id: 'E', text: 'The cost of implementing the policy in the city centre was higher than expected.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Üç bileşeni ayırın: ① Olumlu sonuç: merkezde trafik azaldı. ② "at the cost of" = bedeli karşılığında — bir BEDEL ödendi. ③ Bedel: trafik çevre mahallelere itildi. Doğru şık üçünü de taşımalı, özellikle ikisi arasındaki ÖDÜNLEŞMEYİ (trade-off).',
      why: '**B** doğrudur. "has eased congestion in the centre" (olumlu sonuç) + "but only by displacing traffic into nearby areas" (bedel). "only by" ifadesi "at the cost of"un işlevini yerine getiriyor: olumlu sonuç ancak bu bedelle elde edildi. Ödünleşme korunmuş.',
      distractors: {
        A: '**Bedeli siliyor ve kapsamı genişletiyor.** "everywhere in the city, including the outer districts" = her yerde azaldı. Oysa dış bölgelerde trafik ARTTI.',
        C: '**Olumlu sonucu siliyor.** "failed to reduce congestion either in the centre" — oysa merkezde azalma AÇIKÇA kabul ediliyor.',
        D: '**Yön tersine çevrilmiş.** Çevre mahallelerde trafik AZALDI diyor; oysa oraya trafik İTİLDİ, yani arttı.',
        E: '**"cost" sözcüğünü düz anlamıyla okuyor.** "at the cost of" burada parasal maliyet değil, ÖDENEN BEDEL anlamındadır. Maliyet iddiası cümlede yok.',
      },
      rule:
        '**Ödünleşme (trade-off) ifadeleri:** `at the cost of` · `at the expense of` · `only by -ing` · `but only at the price of`. Hepsi "kazanç var ama bedeli şu" der. Doğru şık hem kazancı hem bedeli taşımalıdır.',
      translation:
        'Politika şehir merkezindeki trafik yoğunluğunu azaltmış olsa da, bunu trafiği çevredeki mahallelere itme pahasına yapmıştır.',
      vocab: [
        { term: 'at the cost of', meaning: '… pahasına' },
        { term: 'displace', meaning: 'yerinden etmek, başka yere itmek' },
        { term: 'congestion', meaning: '(trafik) sıkışıklık' },
      ],
      tip: '"at the cost/expense of" içeren cümlelerde doğru şık MUTLAKA hem olumlu hem olumsuz tarafı içerir. Tek taraflı şıkları eleyin.',
    },
  },

  {
    id: 'rst-008',
    type: 'restatement',
    topicIds: ['sk.paraphrase', 'gr.modal'],
    difficulty: 4,
    targetSeconds: 85,
    stem: 'Researchers need not have worried about the sample being too small, as the effect turned out to be unusually strong.',
    options: [
      { id: 'A', text: 'Researchers should have collected a larger sample to detect the effect.' },
      {
        id: 'B',
        text: 'Researchers worried unnecessarily about the sample size, since the effect proved to be exceptionally large.',
      },
      { id: 'C', text: 'Researchers did not worry about the sample size because they expected a strong effect.' },
      { id: 'D', text: 'The small sample prevented the researchers from detecting the effect clearly.' },
      { id: 'E', text: 'Researchers had no reason to expect the effect to be strong before the study began.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        '`need not have + V3` kalıbı çok özel bir anlam taşır: **eylem GERÇEKLEŞTİ ama gereksizdi.** Yani araştırmacılar endişelendiler, ama endişelenmelerine gerek yoktu. Bunu `did not need to` (gerek yoktu, yapmadı) ile karıştırmayın.',
      why: '**B** doğrudur. "Researchers worried **unnecessarily**" — hem endişenin gerçekleştiğini hem de gereksiz olduğunu söylüyor: `need not have worried`ün tam karşılığı. "since the effect proved to be exceptionally large" da "as the effect turned out to be unusually strong" gerekçesini doğru aktarıyor.',
      distractors: {
        A: '**Tam ters.** "should have collected a larger sample" = daha büyük örneklem toplamalıydılar (ama toplamadılar) — bir ELEŞTİRİDİR. Oysa cümle örneklemin yeterli olduğunu söylüyor.',
        C: '**Endişeyi siliyor.** "did not worry" = endişelenmediler. Oysa `need not have worried` endişelendiklerini ima eder. Ayrıca "because they expected a strong effect" sırayı tersine çeviriyor: güçlü etki önceden beklenmiyordu, SONRADAN ortaya çıktı ("turned out").',
        D: '**Sonucu tersine çeviriyor.** Küçük örneklemin etkiyi saptamayı engellediğini söylüyor; oysa etki güçlü çıktığı için küçük örneklem sorun olmadı.',
        E: '**Odağı kaydırıyor.** Araştırma öncesi beklentiler hakkında bir iddia kuruyor; cümle ise sonradan ortaya çıkan bulguyu ve endişenin gereksizliğini anlatıyor.',
      },
      rule:
        '**Kritik modal ayrımı:**\n• `need not have + V3` → **yaptı ama gereksizdi**\n  _You needn\'t have cooked — we already ate._ (yemek pişirdi)\n• `did not need to + V1` → **gerek yoktu, yapmadı da**\n  _I didn\'t need to cook, so I ordered pizza._ (pişirmedi)\n• `should have + V3` → **yapmalıydı ama yapmadı** (eleştiri)',
      translation:
        'Araştırmacıların örneklemin çok küçük olmasından endişe etmelerine gerek yoktu; çünkü etki olağandışı biçimde güçlü çıktı.',
      tip: '"need not have" / "didn\'t need to" ayrımı her sınavda bir yerde karşınıza çıkar. Bir kez net öğrenin, bir daha kaybetmezsiniz.',
    },
  },
];
