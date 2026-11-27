import type { Passage, Question } from '../../types';

/**
 * OKUMA PARÇALARI — sınavda 43–62 arası, 5 parça × 4 soru = 20 soru (%25).
 * Yönerge: "Answer these questions according to the passage below."
 *
 * Her parçada dört soru tipi dönüşümlü gelir:
 *   ana fikir · detay · çıkarım · gönderim/bağlamdan anlam/tutum
 *
 * Tüm metinler ve sorular bu proje için özgün olarak yazılmıştır.
 */

export const READING_PASSAGES: Passage[] = [
  {
    id: 'rdg-p1',
    kind: 'reading',
    title: 'Şehirlerde gece ışığı ve böcek popülasyonları',
    field: 'fen',
    wordCount: 285,
    text: `For most of evolutionary history, the night sky followed a predictable rhythm: moonlight waxed and waned, and the rest was darkness. Artificial lighting has changed this in little more than a century, and ecologists are only now beginning to measure the cost.

Insects are especially vulnerable. Many species navigate by keeping a fixed angle to a distant light source such as the moon. A street lamp, being close rather than distant, makes this strategy useless: the insect spirals inwards and circles the lamp until it dies of exhaustion or is eaten. One large field study in central Europe estimated that a single lamp can remove several thousand insects from the local population over one summer.

The consequences extend well beyond the insects themselves. Moths are significant nocturnal pollinators, visiting many of the same plants as bees but after dark. Where moth numbers fall, seed production in several wild plant species falls with them. Birds and bats that feed on night-flying insects are affected in turn, though the picture here is more complicated: some bat species have learned to hunt around street lamps and may actually benefit, at least in the short term.

What makes this problem unusual is that it is comparatively easy to fix. Unlike carbon emissions or habitat fragmentation, light pollution disappears the moment the light is switched off. Several municipalities have experimented with dimming lamps after midnight, shielding fixtures so that light is directed downwards, and replacing blue-rich white LEDs with warmer amber ones, which attract far fewer insects. Early results are encouraging, and the measures cost less than the lighting they replace. The obstacle, researchers say, is not technical or financial but political: residents tend to equate brightness with safety, and councils are reluctant to test that assumption.`,
  },
  {
    id: 'rdg-p2',
    kind: 'reading',
    title: 'Uyku ve bellek pekiştirmesi',
    field: 'saglik',
    wordCount: 280,
    text: `The idea that sleep does something useful for memory is old, but the mechanism has only recently come into focus. During the deepest stage of non-REM sleep, the hippocampus — a structure that stores new experiences temporarily — replays the day's activity in compressed bursts. Recordings in animals show the same sequences of neurons firing during sleep that fired during the original experience, but at roughly twenty times the speed. The cortex, where long-term memories reside, appears to receive these replays and gradually incorporate them.

This has led to what is known as the active systems consolidation hypothesis: sleep does not simply protect memories from interference, as was once assumed, but actively transfers and reorganises them. The distinction matters. If sleep merely protected memories, any quiet period would do. But experiments comparing sleep with equivalent periods of quiet wakefulness consistently find an advantage for sleep, particularly for tasks that require extracting a general rule from specific examples.

That last point is important. Participants trained on a sequence task and then allowed to sleep do not merely remember the sequence better; they are more likely to discover a hidden regularity in it that they had not noticed while awake. Sleep, in other words, seems to favour abstraction over verbatim recall.

The practical implications are frequently overstated. Playing recordings during sleep does little, and the commercial devices that claim to enhance consolidation have produced unconvincing results. What does appear to work is unglamorous: sleeping enough, and sleeping soon after learning rather than many hours later. The effect sizes are modest but reliable, which is more than can be said for most interventions marketed to students.`,
  },
  {
    id: 'rdg-p3',
    kind: 'reading',
    title: 'Ortak mülkiyet ve Ostrom’un bulguları',
    field: 'sosyal',
    wordCount: 290,
    text: `For decades, economics textbooks taught that shared resources are doomed. A pasture open to all, the argument ran, will be overgrazed, because each herder gains the full benefit of an extra animal while bearing only a fraction of the cost of the damage. The logic seemed airtight, and the policy conclusion followed easily: such resources must either be privatised or placed under state control.

Elinor Ostrom spent her career showing that this conclusion does not match what people actually do. Working with field data from irrigation systems in Spain, mountain pastures in Switzerland, forests in Nepal and fisheries in Turkey, she documented communities that had managed shared resources successfully for centuries without privatisation and without an external authority. Some of these arrangements were older than the states that nominally governed them.

Ostrom was careful not to claim that community management always works; a good deal of her later writing concerns the cases where it fails. What she identified instead were conditions under which it tends to succeed. The boundaries of the resource and of the group entitled to use it must be clear. Those who use the resource must have a say in the rules. Monitoring must be carried out by the users themselves or by people accountable to them. Penalties must begin small and escalate only for repeated violations, rather than being severe from the outset.

The last of these conditions is the one most often overlooked by outside reformers, who tend to assume that harsher penalties produce better compliance. Ostrom's data suggest the opposite: severe penalties for a first offence make users reluctant to report one another, and enforcement collapses. Her work earned the Nobel Prize in 2009 — the first awarded to a woman in that field.`,
  },
  {
    id: 'rdg-p4',
    kind: 'reading',
    title: 'Antibiyotik sonrası: faj tedavisinin dönüşü',
    field: 'saglik',
    wordCount: 300,
    text: `When penicillin entered general use in the 1940s, a bacterial infection stopped being a likely cause of death and became an inconvenience. That change was so rapid, and so complete, that it is now difficult to imagine medicine without it. Resistance, however, was anticipated almost immediately; Alexander Fleming warned of it in his Nobel lecture. What was not anticipated was how quickly the supply of new antibiotics would dry up. No genuinely new structural class has reached the clinic in decades, largely because a drug that is taken for a week and then held in reserve is a poor commercial prospect next to one taken daily for life.

This is part of why a much older idea has been revived. Bacteriophages — viruses that infect bacteria and nothing else — were used therapeutically in the Soviet Union and in parts of Eastern Europe throughout the twentieth century, while Western medicine, confident in antibiotics, largely set them aside. Phages are extraordinarily specific: a phage that destroys one strain of a species may have no effect whatsoever on another strain of the same species. That specificity is at once the method's chief advantage and its central difficulty. It spares the patient's beneficial bacteria, which broad-spectrum antibiotics do not, but it also means that a phage has to be matched to the infection, usually from a library maintained for that purpose.

Regulators, meanwhile, were built around a different kind of medicine. A standard trial tests one fixed compound against a defined condition; phage therapy may require a differently composed, individually selected preparation for each patient, and that preparation may be altered in the middle of treatment as the bacteria evolve. Several recent cases, in which patients with otherwise untreatable infections recovered after compassionate-use phage treatment, have drawn attention precisely because they fit so badly into the existing framework.`,
  },
  {
    id: 'rdg-p5',
    kind: 'reading',
    title: 'Yol genişletme ve indüklenmiş talep',
    field: 'sosyal',
    wordCount: 295,
    text: `A city whose main road is congested every morning has an obvious problem and, it would seem, an obvious solution: widen the road. The reasoning is intuitive — more lanes, more capacity, less queueing — and for a few months after the work is finished it usually appears to be correct. Then the traffic comes back.

Transport economists call this induced demand, and it is among the better-documented findings in the field. A widely cited study of American metropolitan areas found that the total number of kilometres driven rose almost exactly in proportion to the lane-kilometres added: build ten per cent more road and, within a few years, you get roughly ten per cent more driving. Congestion settles back at something close to its former level.

The mechanism is not mysterious. Travel time is a price, and lowering a price increases consumption. Drivers who had been avoiding the route return to it; drivers who had been setting out at six in the morning shift to a more convenient hour; some journeys previously made by bus or rail are made by car instead; and, over a longer period, households and firms move further out, confident that the commute will remain tolerable. Each of these responses is perfectly rational on its own, and together they refill the new capacity.

The finding is often reported as though it proved that road building is pointless, which is not quite what it shows. The additional traffic consists of journeys that people wanted to make and previously could not, and that has real value. What the evidence undermines is the narrower claim — the one usually offered in support of the spending — that widening a road will relieve congestion. On that specific point the record has been close to unambiguous for thirty years.`,
  },
];

export const READING_QUESTIONS: Question[] = [
  /* ---------------- Parça 1 ---------------- */
  {
    id: 'rdg-001',
    type: 'reading',
    passageId: 'rdg-p1',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 3,
    targetSeconds: 110,
    stem: 'It is pointed out in the passage that light pollution differs from many other environmental problems in that ----.',
    options: [
      { id: 'A', text: 'its effects are limited to a small number of insect species' },
      { id: 'B', text: 'it can be reversed immediately and at relatively low cost' },
      { id: 'C', text: 'it has been studied far longer than carbon emissions' },
      { id: 'D', text: 'it affects birds and bats more severely than insects' },
      { id: 'E', text: 'no practical technology exists to reduce it' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Soru "differs from many other environmental problems" diyor. Metinde bu karşılaştırmanın yapıldığı yeri bulun: dördüncü paragrafın ilk cümleleri. Anahtar ifade: "What makes this problem **unusual**…"',
      why: '**B** doğrudur. Metin açıkça şöyle diyor: "it is comparatively easy to fix. Unlike carbon emissions or habitat fragmentation, light pollution disappears the moment the light is switched off." Ayrıca "the measures cost less than the lighting they replace" ifadesi düşük maliyeti doğruluyor. İki unsur — anında geri döndürülebilirlik ve düşük maliyet — şıkta birleştirilmiş.',
      distractors: {
        A: 'Metnin söylediğinin tersi. Etkiler böceklerle sınırlı kalmıyor: "The consequences extend well beyond the insects themselves" — güveler, tohum üretimi, kuşlar ve yarasalar sayılıyor.',
        C: 'Metinde böyle bir karşılaştırma yok. Aksine "ecologists are only now beginning to measure the cost" ifadesi araştırmanın YENİ olduğunu söylüyor.',
        D: 'Metin bunun tersini ima ediyor: bazı yarasa türleri sokak lambalarının etrafında avlanmayı öğrenmiş ve "may actually benefit". Kuşlar ve yarasalar için tablo "more complicated" deniyor.',
        E: 'Doğrudan çürütülüyor. Metin üç somut çözüm sayıyor: lambaları kısmak, ışığı aşağı yönlendirmek, kehribar rengi LED kullanmak. Engel teknik değil "political" olarak tanımlanıyor.',
      },
      rule:
        'Karşılaştırma soruları ("differs from", "unlike", "in contrast to") metinde bir karşıtlık işaretçisi arar: unlike, whereas, however, what makes X unusual.',
      tip: 'Soruda geçen anahtar sözcüğü ("differs") metinde aynen aramayın; metin eşanlamlısını kullanır ("unusual", "unlike").',
    },
  },
  {
    id: 'rdg-002',
    type: 'reading',
    passageId: 'rdg-p1',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 100,
    stem: 'According to the passage, street lamps disrupt insect navigation because ----.',
    options: [
      { id: 'A', text: 'their light is too dim for insects to detect at a distance' },
      { id: 'B', text: 'insects mistake them for predators and attempt to escape' },
      { id: 'C', text: 'they are near the insect, unlike the distant light sources it evolved to use' },
      { id: 'D', text: 'they emit a wavelength that insects are physically unable to see' },
      { id: 'E', text: 'they are switched on and off at irregular intervals' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        '"According to the passage" ⟹ cevap metinde AÇIKÇA yazılıdır, çıkarım yapmayın. İkinci paragrafta navigasyon mekanizmasının anlatıldığı cümleleri bulun.',
      why: '**C** doğrudur. Metin: "Many species navigate by keeping a fixed angle to a **distant** light source such as the moon. A street lamp, being **close rather than distant**, makes this strategy useless." Sorun ışığın parlaklığı ya da rengi değil, MESAFESİDİR. Uzak bir kaynağa sabit açı tutmak düz bir rota verir; yakın bir kaynağa sabit açı tutmak spiral çizdirir.',
      distractors: {
        A: 'Metinde ışığın "too dim" olduğundan hiç söz edilmiyor. Sorun görünürlük değil, geometridir.',
        B: 'Avcı/kaçış açıklaması metinde yok. Böcekler lambadan kaçmıyor, ona doğru spiral çiziyor ("spirals inwards").',
        D: 'Metin dalga boyundan söz ediyor ama farklı bir bağlamda: mavi ağırlıklı LED\'ler daha çok böcek ÇEKİYOR, yani böcekler onları görüyor. "Göremedikleri" iddiası metnin tersi.',
        E: 'Düzensiz yanıp sönmeden hiç bahsedilmiyor. Metinde geçen zamanlama konusu gece yarısından sonra kısma uygulamasıdır — farklı bir konu.',
      },
      rule:
        '**Detay sorusunda altın kural:** Cevabın metindeki DAYANAK CÜMLESİNİ gösterebilmelisiniz. Gösteremiyorsanız o şık yanlıştır.',
      tip: 'Metinde geçen ama soruyu yanıtlamayan bilgiler (D şıkkındaki dalga boyu gibi) ÖSYM\'nin en sevdiği çeldiricidir. Bilginin metinde geçmesi yetmez, soruya cevap vermesi gerekir.',
    },
  },
  {
    id: 'rdg-003',
    type: 'reading',
    passageId: 'rdg-p1',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be inferred from the passage that the author considers the main barrier to reducing light pollution to be ----.',
    options: [
      { id: 'A', text: 'the high cost of replacing existing street lighting' },
      { id: 'B', text: 'disagreement among ecologists about the severity of the problem' },
      { id: 'C', text: 'a widely held public belief that has not been properly examined' },
      { id: 'D', text: 'the absence of reliable data on insect populations' },
      { id: 'E', text: 'the benefit that some bat species derive from street lamps' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Çıkarım soruları metinde birebir yazmaz ama DAYANAĞI olmalıdır. Son cümleye gidin: "The obstacle, researchers say, is not technical or financial but **political**: residents tend to equate brightness with safety, and councils are reluctant to test that assumption."',
      why: '**C** doğrudur. Son cümle engeli tanımlıyor: sakinler parlaklığı güvenlikle eşitliyor ("equate brightness with safety") ve meclisler bu varsayımı sınamaya isteksiz ("reluctant to test that **assumption**"). "Assumption" sözcüğü bu inancın SINANMAMIŞ olduğunu söylüyor. Şık bunu "a widely held public belief that has not been properly examined" diye doğru biçimde yeniden ifade ediyor.',
      distractors: {
        A: 'Metin tam tersini söylüyor: "the measures cost less than the lighting they replace" ve engel "not technical or financial" deniyor. Maliyet açıkça elenmiş.',
        B: 'Metinde ekologlar arasında bir anlaşmazlıktan söz edilmiyor. Aksine bulgular ortak bir yönde sunuluyor.',
        D: 'Metin veri eksikliğinden değil, mevcut verilerden söz ediyor (örneğin Orta Avrupa\'daki saha çalışması). Ayrıca engel açıkça "political" olarak adlandırılmış.',
        E: 'Yarasa konusu bir yan ayrıntıdır ve metinde tablonun "more complicated" olduğunu göstermek için verilmiştir; bir ENGEL olarak sunulmamıştır.',
      },
      rule:
        '**Çıkarım sorusu ≠ tahmin.** Metinde açıkça yazmaz ama mantıken zorunlu olarak çıkar. Şıkkın dayanağını metinde parmakla gösteremiyorsanız seçmeyin.',
      vocab: [
        { term: 'equate A with B', meaning: 'A ile B\'yi bir tutmak' },
        { term: 'assumption', meaning: 'varsayım' },
        { term: 'reluctant', meaning: 'isteksiz' },
      ],
      tip: 'Metin bir şeyi açıkça REDDEDİYORSA ("not technical or financial"), o şeyi içeren şıkları doğrudan eleyin. Bu, çıkarım sorularında en hızlı eleme yöntemidir.',
    },
  },
  {
    id: 'rdg-004',
    type: 'reading',
    passageId: 'rdg-p1',
    readingSkill: 'vocabulary-in-context',
    topicIds: ['sk.reading.reference', 'vc.academic'],
    difficulty: 4,
    targetSeconds: 100,
    stem: 'In the passage, the phrase “the picture here is more complicated” is used to indicate that ----.',
    options: [
      { id: 'A', text: 'the effect on birds and bats is not uniformly negative' },
      { id: 'B', text: 'photographic evidence of the decline is difficult to obtain' },
      { id: 'C', text: 'moths are harder to count than other nocturnal insects' },
      { id: 'D', text: 'the decline in seed production cannot be measured accurately' },
      { id: 'E', text: 'artificial lighting has no measurable effect on vertebrates' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Bağlamdan anlam sorularında ifadenin GEÇTİĞİ CÜMLEYİ ve HEMEN SONRASINI okuyun. Metin: "Birds and bats that feed on night-flying insects are affected in turn, **though the picture here is more complicated**: some bat species have learned to hunt around street lamps and may actually benefit."',
      why: '**A** doğrudur. İki nokta üst üste (:) işaretinden sonra gelen açıklama ifadeyi tanımlıyor: bazı yarasa türleri lambaların etrafında avlanmayı öğrenmiş ve FAYDA görüyor olabilir. Yani etki her canlı için olumsuz değil — kimisi için olumlu. "More complicated" tam olarak bu tek yönlü olmayan tabloyu anlatıyor.',
      distractors: {
        B: '"Picture" burada mecazi anlamdadır ("tablo, durum"), fotoğraf anlamında değil. Sözcüğü düz anlamıyla okumak klasik bir tuzaktır.',
        C: 'Güvelerin sayımı kolaylığı metinde hiç geçmiyor.',
        D: 'Tohum üretimindeki düşüş metinde bir GERÇEK olarak sunuluyor ("seed production in several wild plant species falls with them"); ölçüm zorluğundan söz edilmiyor.',
        E: 'Metnin tersi. Kuşlar ve yarasalar (omurgalılar) "are affected in turn" deniyor — etki var, ama yönü karışık.',
      },
      rule:
        '**Bağlamdan anlam yöntemi:** İfadeden sonra gelen iki nokta (:), tire (—) veya "that is" varsa, açıklama oradadır. Sözcüğün sözlük anlamını değil, metindeki işlevini çözün.',
      tip: 'Mecazi ifadeleri düz anlamıyla veren şıklar (picture → fotoğraf) her zaman çeldiricidir.',
    },
  },

  /* ---------------- Parça 2 ---------------- */
  {
    id: 'rdg-005',
    type: 'reading',
    passageId: 'rdg-p2',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 4,
    targetSeconds: 110,
    stem: 'Which of the following best expresses the main idea of the passage?',
    options: [
      { id: 'A', text: 'Commercial sleep devices offer the most promising route to better memory.' },
      {
        id: 'B',
        text: 'Sleep actively reorganises memories rather than merely shielding them, though the practical gains are modest.',
      },
      { id: 'C', text: 'The hippocampus is the only brain structure involved in storing memories.' },
      { id: 'D', text: 'Quiet wakefulness is as effective as sleep for consolidating what has been learned.' },
      { id: 'E', text: 'Research on sleep and memory has produced contradictory findings over the past century.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Ana fikir, parçanın TAMAMINI kapsamalıdır. Her paragrafı tek cümleyle özetleyin:\n① Mekanizma: hippokampus tekrar oynatıyor, korteks alıyor.\n② Hipotez: uyku korumuyor, AKTİF olarak aktarıyor ve yeniden düzenliyor.\n③ Kanıt: uyuyanlar gizli kuralı daha çok keşfediyor (soyutlama).\n④ Sınır: pratik faydalar abartılıyor; etki "modest but reliable".\nOrtak çizgi: aktif yeniden düzenleme + ölçülü fayda.',
      why: '**B** doğrudur. İki ana unsuru da kapsıyor: (1) "sleep does not simply protect memories from interference, as was once assumed, but actively transfers and reorganises them" — aktif yeniden düzenleme. (2) "The effect sizes are modest but reliable" — ölçülü pratik kazanım. Dördüncü paragrafın uyarısı da ("frequently overstated") bu ölçülülüğü destekliyor.',
      distractors: {
        A: 'Metnin doğrudan tersi: "the commercial devices that claim to enhance consolidation have produced **unconvincing** results".',
        C: 'Aşırı ve yanlış genelleme ("the only"). Metin korteksin de rol aldığını açıkça söylüyor: "The cortex, where long-term memories reside…"',
        D: 'Metnin tersi: "experiments comparing sleep with equivalent periods of quiet wakefulness consistently find an **advantage for sleep**".',
        E: 'Metin çelişkili bulgulardan söz etmiyor; aksine "consistently" ve "reliable" gibi tutarlılık bildiren sözcükler kullanıyor.',
      },
      rule:
        '**Ana fikir kontrolü:** Seçtiğiniz şık (1) parçanın tamamını kapsamalı, (2) hiçbir paragrafla çelişmemeli, (3) tek bir ayrıntıya indirgenmemeli.',
      tip: '"the only", "always", "never", "most promising" gibi mutlak ifadeler içeren ana fikir şıkları genelde yanlıştır. Akademik metinler ölçülü konuşur.',
    },
  },
  {
    id: 'rdg-006',
    type: 'reading',
    passageId: 'rdg-p2',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 4,
    targetSeconds: 105,
    stem: 'According to the passage, what distinguishes the active systems consolidation hypothesis from the earlier view of sleep?',
    options: [
      { id: 'A', text: 'It claims that memories are stored permanently in the hippocampus.' },
      { id: 'B', text: 'It holds that sleep transforms memories rather than simply preserving them.' },
      { id: 'C', text: 'It denies that REM sleep plays any role in learning.' },
      { id: 'D', text: 'It argues that replay occurs at the same speed as the original experience.' },
      { id: 'E', text: 'It suggests that any period of rest produces the same benefit as sleep.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Soru iki görüşü karşılaştırıyor. Metinde karşılaştırmanın yapıldığı cümleyi bulun: ikinci paragrafın ilk cümlesi, "rather than" ve "as was once assumed" ifadeleriyle eski ve yeni görüşü yan yana koyuyor.',
      why: '**B** doğrudur. Metin: "sleep does not simply protect memories from interference, **as was once assumed**, but actively **transfers and reorganises** them." Eski görüş: koruma. Yeni görüş: aktif aktarım ve yeniden düzenleme. Şık bunu "transforms rather than simply preserving" diye doğru özetliyor. Üçüncü paragraf da bunu destekliyor: uyku "favours abstraction over verbatim recall".',
      distractors: {
        A: 'Metnin tersi. Hippokampus yeni deneyimleri GEÇİCİ olarak saklıyor ("stores new experiences **temporarily**"); kalıcı bellek kortekste.',
        C: 'Metin REM uykusunun rolünü ne onaylıyor ne reddediyor — yalnızca non-REM\'in en derin evresinden söz ediyor. Metinde olmayan bir iddiadır.',
        D: 'Metnin tersi: tekrar oynatma "at roughly **twenty times** the speed" yani yaklaşık yirmi kat hızlı gerçekleşiyor.',
        E: 'Bu, metnin AÇIKÇA ÇÜRÜTTÜĞÜ görüştür: "If sleep merely protected memories, any quiet period would do. But experiments … consistently find an advantage for sleep."',
      },
      rule:
        '"X yerine Y" (rather than), "bir zamanlar sanıldığı gibi değil" (as was once assumed) ifadeleri eski ve yeni görüşü ayırır. Karşılaştırma soruları doğrudan buralara bakar.',
      vocab: [
        { term: 'consolidation', meaning: 'pekiştirme (bellekte)' },
        { term: 'interference', meaning: 'girişim, karışma' },
        { term: 'verbatim', meaning: 'kelimesi kelimesine' },
      ],
    },
  },
  {
    id: 'rdg-007',
    type: 'reading',
    passageId: 'rdg-p2',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 5,
    targetSeconds: 120,
    stem: 'It can be understood from the passage that a student who sleeps shortly after studying is most likely to gain an advantage in ----.',
    options: [
      { id: 'A', text: 'recalling the exact wording of a text' },
      { id: 'B', text: 'recognising an underlying principle behind a set of examples' },
      { id: 'C', text: 'learning material presented through audio recordings during sleep' },
      { id: 'D', text: 'shortening the total number of hours needed for study' },
      { id: 'E', text: 'remembering information learned several days earlier' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki bilgiyi birleştirmeniz gerekiyor — çıkarım sorularının tipik yapısı budur.\n① Üçüncü paragraf: uyuyanlar "more likely to discover a hidden regularity"; "sleep … seems to favour **abstraction** over verbatim recall".\n② Dördüncü paragraf: "sleeping soon after learning rather than many hours later" işe yarıyor.\nİkisini birleştirin: öğrendikten hemen sonra uyuyan biri en çok SOYUTLAMADA kazanır.',
      why: '**B** doğrudur. "Recognising an underlying principle behind a set of examples" ifadesi, metindeki "extracting a general rule from specific examples" ve "discover a hidden regularity" ifadelerinin birebir karşılığıdır. Uykunun en belirgin üstünlüğü tam bu alanda gösteriliyor.',
      distractors: {
        A: 'Metnin tersi. Uyku "favours abstraction **over verbatim recall**" — yani kelimesi kelimesine hatırlama uykunun güçlü olduğu alan DEĞİLDİR.',
        C: 'Metin bunu açıkça reddediyor: "Playing recordings during sleep does little."',
        D: 'Metinde böyle bir iddia yok. Aksine "sleeping enough" (yeterince uyumak) öneriliyor — toplam çalışma süresinin kısalmasından hiç söz edilmiyor.',
        E: 'Metin tam tersini vurguluyor: fayda, öğrenmeden HEMEN SONRA uyumaktan gelir ("rather than many hours later"). Günler önce öğrenilen bilgi bu avantajdan yararlanmaz.',
      },
      rule:
        '**Çok adımlı çıkarım:** ÖSYM çıkarım sorularının çoğu iki ayrı paragraftaki bilgiyi birleştirmeyi gerektirir. Tek bir cümleden çıkan şık genelde fazla kolaydır — şüphelenin.',
      tip: 'Çıkarım şıklarını metindeki ifadelerle EŞLEŞTİRİN: "underlying principle behind examples" ↔ "a general rule from specific examples". Bu eşleşmeyi kuramıyorsanız şık yanlıştır.',
    },
  },
  {
    id: 'rdg-008',
    type: 'reading',
    passageId: 'rdg-p2',
    readingSkill: 'author-attitude',
    topicIds: ['sk.reading.attitude'],
    difficulty: 4,
    targetSeconds: 105,
    stem: 'The author’s attitude towards commercially marketed sleep-learning products can best be described as ----.',
    options: [
      { id: 'A', text: 'enthusiastic' },
      { id: 'B', text: 'dismissive' },
      { id: 'C', text: 'neutral' },
      { id: 'D', text: 'apologetic' },
      { id: 'E', text: 'alarmed' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Tutum sorularında yazarın SEÇTİĞİ SÖZCÜKLERE bakın, konuya değil. Son paragrafı tarayın: "frequently **overstated**", "does **little**", "**unconvincing** results", "which is more than can be said for most interventions marketed to students".',
      why: '**B — dismissive** (küçümseyici, geçersiz sayan) doğrudur. Yazar bu ürünleri açıkça değersizleştiriyor: iddialar abartılı, kayıt çalmak neredeyse hiçbir şey yapmıyor, sonuçlar ikna edici değil. Son cümledeki iğneleyici karşılaştırma ("more than can be said for most interventions marketed to students") da ticari ürünlere yönelik olumsuz bir yargı taşıyor.',
      distractors: {
        A: '"Enthusiastic" (coşkulu) tam tersidir. Yazarın coşkuyla söz ettiği tek şey yok; olumlu değerlendirdiği şeyler bile "unglamorous" ve "modest" diye nitelenmiş.',
        C: '"Neutral" (yansız) olsaydı yazar yalnızca bulguları aktarır, değer yüklü sözcükler kullanmazdı. Oysa "overstated", "unconvincing", "does little" açıkça yargı bildiriyor.',
        D: '"Apologetic" (özür dileyen, savunmacı) metinde hiçbir karşılığı olmayan bir tutumdur. Yazar savunma pozisyonunda değil.',
        E: '"Alarmed" (telaşlı, endişeli) bir tehlike algısı gerektirir. Yazar bu ürünleri tehlikeli değil, ETKİSİZ buluyor. İkisi farklı tutumlardır.',
      },
      rule:
        '**Tutum sıfatları sözlüğü:**\n• objective / neutral → yansız aktarım\n• critical / sceptical → eleştirel, kuşkucu\n• **dismissive** → küçümseyici, ciddiye almayan\n• cautious / tentative → temkinli\n• supportive / enthusiastic → destekleyici, coşkulu\n• alarmed / apprehensive → endişeli',
      tip: 'Tutum sorusunda metnin TAMAMININ tonuna değil, sorunun sorduğu KONUYLA ilgili cümlelerin tonuna bakın. Yazar bir konuda yansız, başka bir konuda eleştirel olabilir.',
    },
  },

  /* ---------------- Parça 3 ---------------- */
  {
    id: 'rdg-009',
    type: 'reading',
    passageId: 'rdg-p3',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 4,
    targetSeconds: 110,
    stem: 'The passage is mainly concerned with ----.',
    options: [
      {
        id: 'A',
        text: 'how field evidence challenged the assumption that shared resources must be privatised or state-controlled',
      },
      { id: 'B', text: 'the history of irrigation systems in southern Europe' },
      { id: 'C', text: 'why severe penalties are the most effective means of protecting common resources' },
      { id: 'D', text: 'the economic reasons why pastures open to all are inevitably overgrazed' },
      { id: 'E', text: 'the process by which the Nobel Prize in economics is awarded' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Parçanın yapısını çıkarın: ① Yerleşik görüş (ortak kaynaklar mahvolur, özelleştirin ya da devletleştirin). ② Bu görüşe meydan okuyan saha verisi (Ostrom). ③ Başarının koşulları. ④ En çok gözden kaçan koşul ve sonuç. Omurga: yerleşik varsayım → ampirik çürütme.',
      why: '**A** doğrudur. Parça bir ders kitabı varsayımıyla açılıyor ("must either be privatised or placed under state control") ve Ostrom\'un SAHA VERİSİYLE bunun "does not match what people actually do" olduğunu gösterdiğini anlatıyor. İspanya, İsviçre, Nepal ve Türkiye örnekleri tam da bu ampirik meydan okumanın kanıtıdır.',
      distractors: {
        B: 'Sulama sistemleri yalnızca bir örnek olarak, tek bir cümlede geçiyor. Bir ayrıntıyı ana fikir sanmak en sık yapılan hatadır.',
        C: 'Metnin TERSİ. Ostrom\'un verisi ağır cezaların işe yaramadığını gösteriyor: "severe penalties for a first offence make users reluctant to report one another, and enforcement collapses."',
        D: 'Bu, parçanın başında sunulup ardından ÇÜRÜTÜLEN görüştür. Metnin savunduğu tez değil, karşı çıktığı tezdir.',
        E: 'Nobel Ödülü son cümlede bir ayrıntı olarak geçiyor; parçanın konusu değil.',
      },
      rule:
        '**Yapı tanıma:** "For decades, X was taught… / The logic seemed airtight… / [Kişi] spent her career showing that…" kalıbı klasik bir ÇÜRÜTME metnidir. Ana fikir daima çürüten taraftadır, çürütülen tarafta değil.',
      tip: 'Parçanın ilk paragrafı çoğu zaman REDDEDİLECEK görüşü sunar. İlk paragrafı ana fikir sanmak tuzağa düşmektir.',
    },
  },
  {
    id: 'rdg-010',
    type: 'reading',
    passageId: 'rdg-p3',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 4,
    targetSeconds: 105,
    stem: 'Which of the following is NOT mentioned in the passage as a condition for successful community management?',
    options: [
      { id: 'A', text: 'The limits of the resource and of its user group must be clearly defined.' },
      { id: 'B', text: 'Users must have a role in making the rules they live by.' },
      { id: 'C', text: 'Monitoring must be done by users or by those answerable to them.' },
      { id: 'D', text: 'Penalties should start mildly and increase only for repeat offences.' },
      { id: 'E', text: 'An external authority must approve the rules before they take effect.' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        '"NOT mentioned" soruları TERSİNE çalışır: dört şıkkı metinde BULUN, bulamadığınız şık cevaptır. Üçüncü paragrafta koşullar sıralanmış — her şıkkı oradan işaretleyin.',
      why: '**E** doğrudur — metinde geçmez, üstelik metnin söylediğinin tersidir. Ostrom\'un belgelediği topluluklar "without privatisation and **without an external authority**" başarılı olmuştur. Dış bir otoritenin onayı bir koşul değil, tam da Ostrom\'un gereksiz olduğunu gösterdiği şeydir.',
      distractors: {
        A: 'Metinde var: "The boundaries of the resource and of the group entitled to use it must be clear."',
        B: 'Metinde var: "Those who use the resource must have a say in the rules."',
        C: 'Metinde var: "Monitoring must be carried out by the users themselves or by people accountable to them."',
        D: 'Metinde var: "Penalties must begin small and escalate only for repeated violations, rather than being severe from the outset."',
      },
      rule:
        '**NOT / EXCEPT soruları için yöntem:** Dört şıkkı metinde tek tek işaretleyin ve yanına metin satırını not edin. Geriye kalan tek şık cevaptır. Tahminle değil, elemeyle çözülür.',
      tip: 'Bu tip sorular zaman alır ama hata payı düşüktür. Dört şıkkı da bulamadıysanız, metinle ÇELİŞEN şıkkı arayın — o da cevap olabilir.',
    },
  },
  {
    id: 'rdg-011',
    type: 'reading',
    passageId: 'rdg-p3',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 5,
    targetSeconds: 120,
    stem: 'It can be inferred from the passage that outside reformers often fail because they ----.',
    options: [
      { id: 'A', text: 'underestimate the economic value of shared resources' },
      {
        id: 'B',
        text: 'assume that tougher sanctions improve compliance, which can undermine enforcement from within',
      },
      { id: 'C', text: 'refuse to collect any field data before designing policy' },
      { id: 'D', text: 'believe that community management succeeds under all circumstances' },
      { id: 'E', text: 'place too much emphasis on clearly defining the boundaries of the resource' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Son paragrafa gidin — soru doğrudan oraya işaret ediyor ("outside reformers"). Metin: "…the one most often overlooked by outside reformers, who tend to assume that harsher penalties produce better compliance. Ostrom\'s data suggest the opposite: severe penalties for a first offence make users reluctant to report one another, and enforcement collapses."',
      why: '**B** doğrudur. İki adımlı mantık: (1) Reformcular ağır cezaların uyumu artırdığını varsayıyor. (2) Oysa ağır cezalar kullanıcıları birbirlerini ihbar etmekten alıkoyuyor ve denetim çöküyor. Yani varsayımın kendisi, içeriden denetimi baltalıyor. Şık bu nedensel zinciri doğru kuruyor.',
      distractors: {
        A: 'Ekonomik değerin küçümsenmesi metinde hiç geçmiyor. Metin değerle değil, YÖNETİM BİÇİMİYLE ilgileniyor.',
        C: 'Metin reformcuların veri toplamayı reddettiğini söylemiyor; yanlış bir VARSAYIMLA hareket ettiklerini söylüyor. Bu farklı bir eleştiridir.',
        D: 'Bu, Ostrom\'un kendisine atfedilebilecek olsaydı yanlış olurdu zaten: metin açıkça "Ostrom was careful **not** to claim that community management always works" diyor. Üstelik iddia reformculara değil Ostrom\'a yönelik olurdu.',
        E: 'Metnin tersi. Sınırların açıkça tanımlanması Ostrom\'un SAYDIĞI bir başarı koşuludur, bir hata değil.',
      },
      rule:
        '**"Why do they fail?" soruları** bir nedensellik zinciri ister. Şıkkın hem yanlış varsayımı hem de doğurduğu sonucu kapsaması gerekir.',
      vocab: [
        { term: 'compliance', meaning: 'uyum, kurallara uyma' },
        { term: 'enforcement', meaning: 'yaptırım, uygulama' },
        { term: 'accountable to', meaning: '-e karşı hesap verebilir' },
      ],
    },
  },
  {
    id: 'rdg-012',
    type: 'reading',
    passageId: 'rdg-p3',
    readingSkill: 'reference',
    topicIds: ['sk.reading.reference'],
    difficulty: 4,
    targetSeconds: 100,
    stem: 'In the passage, “this conclusion” refers to the idea that ----.',
    options: [
      { id: 'A', text: 'shared resources must be privatised or brought under state control' },
      { id: 'B', text: 'herders gain the full benefit of adding an extra animal' },
      { id: 'C', text: 'community arrangements can be older than the states that govern them' },
      { id: 'D', text: 'monitoring should be performed by the users themselves' },
      { id: 'E', text: 'penalties must escalate only after repeated violations' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Gönderim sorularında kesin bir yöntem vardır: ifadenin geçtiği cümleyi bulun, sonra BİR ÖNCEKİ cümleye bakın. "Ostrom spent her career showing that **this conclusion** does not match what people actually do." Bir önceki cümle: "the policy conclusion followed easily: such resources must either be privatised or placed under state control."',
      why: '**A** doğrudur. Bir önceki cümlede "the policy **conclusion**" sözcüğü aynen geçiyor ve iki nokta üst üste ile tanımlanıyor: kaynaklar ya özelleştirilmeli ya devlet denetimine alınmalı. "This conclusion" doğrudan buna gönderme yapar. Ostrom\'un çürüttüğü şey de tam budur.',
      distractors: {
        B: 'Bu, sonuca GÖTÜREN akıl yürütmenin bir parçasıdır ("the argument ran…"), sonucun kendisi değildir. Gönderim, akıl yürütmeye değil vardığı yargıya yapılıyor.',
        C: 'Bu bilgi metinde DAHA SONRA geliyor (ikinci paragraf). Bir zamir, kendisinden sonra gelen bir bilgiye geriye dönük olarak gönderilmez.',
        D: 'Bu, üçüncü paragraftaki bir başarı koşuludur ve "this conclusion" ifadesinden sonra gelir.',
        E: 'Bu da üçüncü paragraftaki bir koşuldur; gönderimin konumuyla uyuşmaz.',
      },
      rule:
        '**Gönderim çözme yöntemi:**\n1. İfadenin geçtiği cümleyi bulun.\n2. Bir ÖNCEKİ cümleye bakın (zamirler %80 oranında oraya gönderir).\n3. Şıkkı zamirin yerine koyup cümleyi okuyun — anlamlı ve dilbilgisel olmalı.\nTest: "Ostrom showed that [the idea that resources must be privatised or state-controlled] does not match what people actually do." ✅',
      tip: 'Zamir, kendisinden SONRA gelen bilgiye gönderme yapmaz. Metinde zamirden sonra yer alan şıkları doğrudan eleyin.',
    },
  },
  /* ---------------- Parça 4 ---------------- */
  {
    id: 'rdg-013',
    type: 'reading',
    passageId: 'rdg-p4',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 105,
    stem: 'According to the passage, almost no new class of antibiotics has reached the clinic for decades mainly because ----.',
    options: [
      { id: 'A', text: 'bacteria evolve resistance faster than clinical trials can be completed' },
      { id: 'B', text: 'regulators have withdrawn approval from several structural classes' },
      { id: 'C', text: 'a drug taken briefly and then kept in reserve brings little commercial return' },
      { id: 'D', text: 'phage preparations have already replaced antibiotics in most hospitals' },
      { id: 'E', text: 'the warning in Fleming’s Nobel lecture discouraged further research' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Detay sorusunda soru kökündeki en nadir ifadeyi metinde arayın: "new structural class". Birinci paragrafın son cümlesi. Sebep bildiren "largely because" kalıbının hemen ardındaki bölüm cevabı verir.',
      why:
        '**C** doğrudur. Metin şöyle diyor: "largely because a drug that is taken for a week and then held in reserve is a poor commercial prospect next to one taken daily for life." Yani kısa süre kullanılıp yedekte tutulan bir ilaç ticari olarak cazip değildir — şık bunu birebir yeniden ifade ediyor.',
      distractors: {
        A: 'Direncin hızlı geliştiği doğrudur ama metin bunu "yeni sınıf çıkmamasının" nedeni olarak göstermez; "largely because" ile işaretlenen neden ticaridir. Doğru bilgi + yanlış ilişki = klasik çeldirici.',
        B: 'Metinde ruhsatı geri çekilen ilaç sınıflarından hiç söz edilmiyor. Düzenleyici kurumlar üçüncü paragrafta, tamamen başka bir bağlamda geçiyor.',
        D: 'Metin bunun tersini söylüyor: faj tedavisi birkaç olağanüstü vakada, "compassionate-use" kapsamında uygulanıyor; hastanelerin çoğunda antibiyotiklerin yerini almış değil.',
        E: 'Fleming direnç konusunda uyardı; metin bu uyarının araştırmayı caydırdığını söylemiyor. Tam tersine, beklenmeyen şeyin yeni antibiyotik akışının kuruması olduğunu belirtiyor.',
      },
      rule: 'Sebep soruları ("because", "due to", "owing to") metinde çoğu zaman aynı bağlaçla işaretlenir. Soruyu okur okumaz metinde "because / since / as / this is why" arayın.',
      vocab: [
        { term: 'in reserve', meaning: 'yedekte, ihtiyaç hâlinde kullanılmak üzere', collocation: 'hold something in reserve' },
        { term: 'commercial prospect', meaning: 'ticari beklenti, kazanç ihtimali' },
        { term: 'structural class', meaning: '(ilaçta) yapısal sınıf, yeni bir molekül ailesi' },
      ],
      tip: 'Şıkta geçen bilgi metinde geçiyor diye doğru olmaz; sorunun kurduğu İLİŞKİYİ (sebep, sonuç, karşıtlık) de doğrulamanız gerekir.',
    },
  },
  {
    id: 'rdg-014',
    type: 'reading',
    passageId: 'rdg-p4',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be inferred from the passage that the specificity of phages means that ----.',
    options: [
      { id: 'A', text: 'they damage beneficial bacteria more than antibiotics do' },
      { id: 'B', text: 'a single preparation cannot be assumed to work against every strain of a species' },
      { id: 'C', text: 'they are able to infect a wide range of organisms, including human cells' },
      { id: 'D', text: 'they were abandoned in Eastern Europe for precisely this reason' },
      { id: 'E', text: 'bacteria are unable to evolve any defence against them' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Çıkarım sorusunda dayanağınız metinde açıkça yazar, sonucu siz kurarsınız. Önce "specificity" tanımını bulun: "a phage that destroys one strain of a species may have no effect whatsoever on another strain of the same species." Sonra bunun pratikte ne anlama geldiğini sorun.',
      why:
        '**B** doğrudur. Aynı türün bir suşunu öldüren faj başka bir suşa etki etmiyorsa, tek bir hazır preparatın her hastada işe yarayacağı varsayılamaz. Metin bunu uygulamaya da bağlıyor: "a phage has to be matched to the infection, usually from a library maintained for that purpose."',
      distractors: {
        A: 'Tam tersi yazıyor: "It spares the patient’s beneficial bacteria, which broad-spectrum antibiotics do not." Zıt çeldirici — metindeki karşılaştırmanın yönünü ters çevirir.',
        C: 'Metin fajları "viruses that infect bacteria and nothing else" diye tanımlıyor. Geniş konak yelpazesi, özgüllüğün tanımının tersidir.',
        D: 'Fajlar Doğu Avrupa’da terk edilmedi; metne göre orada yüzyıl boyunca KULLANILDILAR, terk eden Batı tıbbıydı. Coğrafya ters çevrilmiş.',
        E: 'Metin bakterilerin tedavi sırasında evrimleştiğini söylüyor: "the preparation may be altered in the middle of treatment as the bacteria evolve."',
      },
      rule: 'Çıkarım şıkkı, metinde yazanı bir adım ileri taşır; metinde hiç geçmeyen yeni bir bilgi eklemez. "Metinden çıkar mı?" diye değil, "metindeki cümle bunu zorunlu kılıyor mu?" diye sorun.',
      vocab: [
        { term: 'strain', meaning: '(mikrobiyoloji) suş, bir türün alt kolu' },
        { term: 'spare', meaning: 'zarar vermemek, esirgemek', collocation: 'spare the beneficial bacteria' },
        { term: 'broad-spectrum', meaning: 'geniş spektrumlu, birçok bakteriye etkili' },
      ],
      tip: 'Metindeki bir cümlenin yönünü ters çeviren şıklar (A ve D gibi) okuma bölümünün en sık çeldiricisidir; "not", "unlike", "while" gibi sözcükleri atlamayın.',
    },
  },
  {
    id: 'rdg-015',
    type: 'reading',
    passageId: 'rdg-p4',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 3,
    targetSeconds: 105,
    stem: 'It is stated in the passage that phage therapy fits badly into the existing regulatory framework because ----.',
    options: [
      { id: 'A', text: 'phages are legally classified as antibiotics in most countries' },
      { id: 'B', text: 'the compassionate use of experimental treatments is forbidden' },
      { id: 'C', text: 'trials of phage therapy have repeatedly produced negative results' },
      { id: 'D', text: 'phages have to be taken daily for the rest of the patient’s life' },
      { id: 'E', text: 'the preparation may differ from patient to patient and change during treatment' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Soru son paragrafı işaret ediyor ("regulatory framework"). O paragrafta standart denemenin ne yaptığı ile faj tedavisinin ne gerektirdiği karşılaştırılıyor; cevap bu karşıtlığın ikinci yarısındadır.',
      why:
        '**E** doğrudur. Metin: "A standard trial tests one fixed compound against a defined condition; phage therapy may require a differently composed, individually selected preparation for each patient, and that preparation may be altered in the middle of treatment." Sorun tam da budur: sabit bir bileşik yoktur.',
      distractors: {
        A: 'Metinde fajların hukuki sınıflandırmasına dair tek kelime yok. Uydurulmuş ayrıntı.',
        B: 'Metin bunun tersini gösteriyor: "compassionate-use phage treatment" ile iyileşen hastalardan söz ediliyor, yani yasak değil.',
        C: 'Metinde faj denemelerinin başarısız olduğu söylenmiyor; aksine son vakaların başarılı olduğu belirtiliyor. Sorun sonuçlar değil, denemenin biçimi.',
        D: 'Günlük ve ömür boyu kullanım, birinci paragrafta ANTİBİYOTİKLERİN ticari rakibi olarak geçen ilaç tipidir; fajlarla ilgisi yoktur. Doğru ifade, yanlış özne.',
      },
      rule: 'Noktalı virgülle (;) kurulan cümlelerde iki yarı birbirinin karşıtıdır. ÖSYM bu yapıyı sever: soru bir yarıyı sorar, çeldirici diğer yarıyı gösterir.',
      vocab: [
        { term: 'compassionate use', meaning: 'ruhsatsız ilacın zorunlu hâllerde kullanımı' },
        { term: 'fixed compound', meaning: 'sabit bileşik, içeriği değişmeyen ilaç' },
        { term: 'framework', meaning: 'çerçeve, düzenleme yapısı', collocation: 'fit into the existing framework' },
      ],
      tip: 'Bir şıktaki ifadeyi metinde gördüyseniz, o ifadenin metinde KİMİN hakkında söylendiğine bakın. D şıkkı tam da bu tuzaktır.',
    },
  },
  {
    id: 'rdg-016',
    type: 'reading',
    passageId: 'rdg-p4',
    readingSkill: 'reference',
    topicIds: ['sk.reading.reference'],
    difficulty: 3,
    targetSeconds: 90,
    stem: 'In the passage, “That change” in the second sentence refers to ----.',
    options: [
      { id: 'A', text: 'a bacterial infection ceasing to be a likely cause of death' },
      { id: 'B', text: 'the rediscovery of bacteriophages by Western medicine' },
      { id: 'C', text: 'the slowing of antibiotic development after the 1940s' },
      { id: 'D', text: 'the appearance of the resistance Fleming had predicted' },
      { id: 'E', text: 'the shift of regulators towards individualised medicine' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Gönderim sorusunda kural basittir: işaret sıfatı + isim ("that change") neredeyse her zaman BİR ÖNCEKİ cümlede anlatılan olaya gönderir. Önceki cümleyi tek başına okuyun ve "değişim" neymiş bulun.',
      why:
        '**A** doğrudur. Önceki cümle: "a bacterial infection stopped being a likely cause of death and became an inconvenience." Değişim budur; "so rapid, and so complete" nitelemesi de buna uyar — ölümcüllükten sıradanlığa geçiş hızlı ve eksiksizdi.',
      distractors: {
        B: 'Fajların yeniden gündeme gelmesi İKİNCİ paragrafta anlatılır; "That change" ifadesinden çok sonra gelir, oysa gönderim geriye yapılır.',
        C: 'Antibiyotik gelişiminin yavaşlaması aynı paragrafın SONUNDA ve "What was not anticipated" diye ayrı bir cümleyle tanıtılarak geçer.',
        D: 'Direnç, "That change" cümlesinden SONRA geliyor ("Resistance, however…"); ayrıca "however" bağlacı onun yeni bir bilgi olduğunu gösterir.',
        E: 'Düzenleyici kurumlar son paragrafta geçiyor ve metin onların bireyselleşmiş tıbba geçtiğini değil, ona UYMADIĞINI söylüyor.',
      },
      rule: 'this / that / these / such + isim → geriye gönderim (anaphora). Cevabı metinde İLERİDE değil, GERİDE arayın.',
      vocab: [
        { term: 'inconvenience', meaning: 'can sıkıcı ama önemsiz sorun' },
        { term: 'anticipate', meaning: 'önceden görmek, beklemek', collocation: 'resistance was anticipated' },
      ],
      tip: 'Gönderim sorularını 30–40 saniyede bitirin: cümleyi bulup bir önceki cümleyi okumak yeterlidir, tüm paragrafı yeniden okumayın.',
    },
  },

  /* ---------------- Parça 5 ---------------- */
  {
    id: 'rdg-017',
    type: 'reading',
    passageId: 'rdg-p5',
    readingSkill: 'main-idea',
    topicIds: ['sk.reading.main-idea'],
    difficulty: 3,
    targetSeconds: 105,
    stem: 'The main point made in the passage about widening a congested road is that ----.',
    options: [
      { id: 'A', text: 'it is always a waste of public money' },
      { id: 'B', text: 'it relieves congestion only in the largest metropolitan areas' },
      { id: 'C', text: 'it should be abandoned in favour of investment in rail' },
      { id: 'D', text: 'the extra capacity attracts additional traffic until congestion returns' },
      { id: 'E', text: 'its benefits become visible only after several decades' },
    ],
    answer: 'D',
    explanation: {
      strategy:
        'Ana fikir tek bir cümlede değil, paragrafların ortak yönünde saklıdır. Burada her paragraf aynı zinciri kuruyor: yol genişler → trafik artar → tıkanıklık geri döner. Şıkları bu zincire göre eleyin.',
      why:
        '**D** doğrudur. İkinci paragraf ölçüyü veriyor ("build ten per cent more road and… roughly ten per cent more driving. Congestion settles back at something close to its former level"), üçüncü paragraf da mekanizmayı açıklıyor. Metnin omurgası budur.',
      distractors: {
        A: '"Her zaman kaynak israfı" aşırı bir genellemedir ve son paragraf bunu açıkça reddeder: ek trafik "journeys that people wanted to make… and that has real value".',
        B: 'Metin büyük/küçük şehir ayrımı yapmıyor; bulgu metropol alanlarında ÖLÇÜLDÜ, ama yalnız oralarda geçerli denmiyor.',
        C: 'Toplu taşıma yalnızca mekanizmanın bir parçası olarak geçiyor (otobüs/trenden otomobile kayış). Yazar demiryoluna yatırım önerisinde bulunmuyor.',
        E: 'Metin tersini söylüyor: etki birkaç ay içinde başlar ve birkaç yıl içinde tamamlanır; onlarca yıl beklemek gerekmez.',
      },
      rule: 'Ana fikir şıkkı metnin TAMAMINI kapsamalıdır. Yalnızca bir paragrafta geçen bir ayrıntı ya da metinden daha iddialı bir genelleme ana fikir olamaz.',
      vocab: [
        { term: 'induced demand', meaning: 'indüklenmiş talep: arz artınca doğan yeni talep' },
        { term: 'capacity', meaning: 'kapasite, taşıma gücü', collocation: 'refill the new capacity' },
        { term: 'settle back', meaning: 'eski düzeyine geri oturmak' },
      ],
      tip: '"always", "never", "only" içeren şıklara dikkat: metin böyle mutlak bir şey söylemiyorsa şık yanlıştır.',
    },
  },
  {
    id: 'rdg-018',
    type: 'reading',
    passageId: 'rdg-p5',
    readingSkill: 'detail',
    topicIds: ['sk.reading.detail'],
    difficulty: 2,
    targetSeconds: 95,
    stem: 'According to the passage, the widely cited study of American metropolitan areas found that ----.',
    options: [
      { id: 'A', text: 'the distance driven rose roughly in proportion to the road capacity added' },
      { id: 'B', text: 'congestion fell permanently in the cities that widened their roads' },
      { id: 'C', text: 'drivers were unwilling to change the time at which they travelled' },
      { id: 'D', text: 'the use of buses and trains increased once new lanes were opened' },
      { id: 'E', text: 'the effect of the new lanes disappeared within a few months' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Bir çalışmaya gönderme yapan sorularda sayısal ya da oransal ifadeyi arayın: "almost exactly in proportion", "ten per cent… ten per cent". Cevap neredeyse her zaman o cümlededir.',
      why:
        '**A** doğrudur. Metin: "the total number of kilometres driven rose almost exactly in proportion to the lane-kilometres added". Şık bunu "in proportion to the road capacity added" diye yeniden ifade ediyor.',
      distractors: {
        B: 'Metin tam tersini söylüyor: tıkanıklık eski düzeyine geri oturuyor. Kalıcı düşüş iddiası metne aykırı.',
        C: 'Üçüncü paragraf sürücülerin saat değiştirdiğini söylüyor: "drivers who had been setting out at six in the morning shift to a more convenient hour".',
        D: 'Metne göre toplu taşımadan otomobile geçiş olur; otobüs ve tren kullanımı artmaz.',
        E: 'Birkaç ay içinde kaybolan şey, genişletmenin OLUMLU etkisidir ("for a few months… it usually appears to be correct"). Soru ise çalışmanın bulgusunu soruyor; süre ifadesi başka bir cümleden alınıp buraya yapıştırılmış.',
      },
      rule: 'in proportion to = ile orantılı olarak. Oran bildiren ifadeler (proportion, ratio, correspondingly, respectively) detay sorularının anahtar sözcükleridir.',
      vocab: [
        { term: 'in proportion to', meaning: 'bir şeyle orantılı olarak' },
        { term: 'lane-kilometre', meaning: 'şerit-kilometre: yol kapasitesi ölçüsü' },
        { term: 'widely cited', meaning: 'çok atıf alan, sıkça anılan' },
      ],
      tip: 'Metindeki bir zaman ifadesinin başka bir cümleye taşındığı çeldiriciler (E) sıktır; şıktaki her öğeyi aynı cümlede doğrulayın.',
    },
  },
  {
    id: 'rdg-019',
    type: 'reading',
    passageId: 'rdg-p5',
    readingSkill: 'inference',
    topicIds: ['sk.reading.inference'],
    difficulty: 4,
    targetSeconds: 115,
    stem: 'It can be understood from the passage that the individual responses of drivers to a wider road are ----.',
    options: [
      { id: 'A', text: 'irrational and therefore impossible to predict' },
      { id: 'B', text: 'mainly the result of poor public information' },
      { id: 'C', text: 'sensible on their own yet collectively self-defeating' },
      { id: 'D', text: 'evidence that travel time has little influence on behaviour' },
      { id: 'E', text: 'a problem that stricter traffic enforcement could solve' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Üçüncü paragraf dört ayrı sürücü davranışını sayar ve sonunda bir değerlendirme cümlesiyle bağlar. Çıkarım sorularında bu "özet cümle" altın değerindedir.',
      why:
        '**C** doğrudur. Metin: "Each of these responses is perfectly rational on its own, and together they refill the new capacity." Tek tek akıllıca olan davranışlar, toplamda genişletmenin faydasını yok ediyor; "collectively self-defeating" bunun tam karşılığıdır.',
      distractors: {
        A: 'Metin davranışları "perfectly rational" diye niteliyor; üstelik hepsini tek tek sayarak öngörülebilir olduklarını gösteriyor.',
        B: 'Bilgi eksikliğinden hiç söz edilmiyor. Sürücüler yanlış bilgilendirildikleri için değil, seyahat süresi ucuzladığı için davranış değiştiriyor.',
        D: 'Metnin mekanizması tam olarak seyahat süresinin davranışı belirlediğidir: "Travel time is a price, and lowering a price increases consumption."',
        E: 'Denetim ya da cezadan söz edilmiyor; metin bir davranış ekonomisi açıklaması yapıyor, polisiye bir öneri değil.',
      },
      rule: 'Bireysel akılcılık ile toplu sonuç arasındaki çelişki ("each… yet together…") akademik metinlerin klasik kalıbıdır ve sınavda çıkarım sorusuna dönüşür.',
      vocab: [
        { term: 'self-defeating', meaning: 'kendi amacını baltalayan' },
        { term: 'rational', meaning: 'akılcı, mantıklı', collocation: 'perfectly rational on its own' },
        { term: 'refill', meaning: 'yeniden doldurmak' },
      ],
      tip: '"Each… and together…" yapısını gördüğünüzde altını çizin: soru büyük ihtimalle bu cümleden gelir.',
    },
  },
  {
    id: 'rdg-020',
    type: 'reading',
    passageId: 'rdg-p5',
    readingSkill: 'author-attitude',
    topicIds: ['sk.reading.attitude'],
    difficulty: 4,
    targetSeconds: 110,
    stem: 'It is clear from the passage that the writer ---- the claim that the evidence proves road building to be pointless.',
    options: [
      { id: 'A', text: 'fully endorses' },
      { id: 'B', text: 'considers irrelevant to policy' },
      { id: 'C', text: 'regards as proven beyond doubt' },
      { id: 'D', text: 'rejects together with the evidence behind it' },
      { id: 'E', text: 'accepts the evidence for but finds the conclusion overstated' },
    ],
    answer: 'E',
    explanation: {
      strategy:
        'Tutum sorularında yazarın NİTELEYİCİ sözcüklerini toplayın: "often reported as though", "which is not quite what it shows", "the narrower claim". Bu sözcükler kabul ile itirazın nerede ayrıldığını gösterir.',
      why:
        '**E** doğrudur. Yazar kanıtı benimsiyor ("one of the better-documented findings", "the record has been close to unambiguous for thirty years") ama ondan çıkarılan "yol yapımı anlamsızdır" sonucunu fazla buluyor: "which is not quite what it shows… that has real value." Kanıta evet, çıkarılan sonuca hayır.',
      distractors: {
        A: 'Tam destek olsaydı "not quite what it shows" demezdi. Yazarın bu cümlesi iddiayı düzeltmek için kurulmuş.',
        B: 'Yazar bulguyu politika açısından son derece önemli buluyor; harcamayı savunan iddiayı ("widening a road will relieve congestion") çürüttüğünü söylüyor.',
        C: 'Kesin kanıtlanmış saydığı şey DAHA DAR olan iddiadır (genişletmek tıkanıklığı azaltmaz), "yol yapımı anlamsızdır" iddiası değil.',
        D: 'Yazar kanıtı reddetmiyor; aksine otuz yıllık tutarlı bir kayıt olarak sunuyor. Reddettiği yalnızca aşırı yorum.',
      },
      rule: 'Tutum şıklarında uç ifadeler (fully, completely, entirely, totally) genellikle yanlıştır; akademik yazar neredeyse her zaman kısmi, kayıtlı bir tutum alır.',
      vocab: [
        { term: 'overstated', meaning: 'abartılmış, fazla iddialı' },
        { term: 'undermine', meaning: 'temelini zayıflatmak, çürütmek', collocation: 'undermine a claim' },
        { term: 'unambiguous', meaning: 'kesin, yoruma açık olmayan' },
      ],
      tip: 'Yazar tutumunu çoğu zaman son paragrafta açıklar. Süre darsa tutum sorusunu son paragrafı okuyarak çözün.',
    },
  },
];
