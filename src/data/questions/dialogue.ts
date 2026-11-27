import type { Question } from '../../types';

/**
 * DİYALOG TAMAMLAMA — sınavda 63–67 arası, 5 soru.
 * Yönerge: "For these questions, choose the best option to complete the dialogue."
 *
 * Yöntem: Boşluktan SONRAKİ repliği okuyun. Cevap çoğu zaman geriye doğru bulunur.
 * Diyalog bir işlev zinciridir: soru → cevap, öneri → kabul/ret, şikâyet → empati/çözüm.
 */

export const DIALOGUE_QUESTIONS: Question[] = [
  {
    id: 'dlg-001',
    type: 'dialogue',
    topicIds: ['sk.pragmatics'],
    difficulty: 2,
    targetSeconds: 70,
    stem: `**Researcher I:**
— The reviewers have asked us to repeat the whole experiment with a larger sample.

**Researcher II:**
— ----

**Researcher I:**
— I know, but if we don't, the paper won't be accepted. Let's start next Monday.`,
    options: [
      { id: 'A', text: 'That would set us back at least three months.' },
      { id: 'B', text: 'I’m glad they finally approved the manuscript.' },
      { id: 'C', text: 'Which journal did you say we submitted it to?' },
      { id: 'D', text: 'The sample size was never mentioned in the original design.' },
      { id: 'E', text: 'Then we should remove the statistical analysis altogether.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Boşluktan SONRAKİ repliğe bakın: "**I know, but** if we don\'t, the paper won\'t be accepted." Bu bir İTİRAZA verilen yanıttır. "I know, but…" kalıbı, karşıdakinin haklı bir olumsuz noktayı dile getirdiğini gösterir. Boşluk bir ŞİKÂYET ya da OLUMSUZ SONUÇ ifadesi olmalıdır.',
      why: '**A** doğrudur. "Bu bizi en az üç ay geriye atar" bir itirazdır. Birinci araştırmacı bunu kabul ediyor ("I know") ama zorunluluğu hatırlatıyor ("but if we don\'t, the paper won\'t be accepted"). İşlev zinciri eksiksiz: itiraz → kabul + karşı gerekçe → karar.',
      distractors: {
        B: 'Olumlu bir tepkidir ve "I know, but…" ile kurulan direnç yanıtını anlamsız kılar. Ayrıca makale onaylanmamıştır — hakemler tekrar istemiştir.',
        C: 'Bir bilgi sorusudur; sonraki replik ise bir soruya cevap değil, bir itiraza yanıt veriyor. İşlev uyuşmazlığı.',
        D: 'Olgusal bir açıklamadır ama bir itiraz oluşturmaz. "I know, but…" yanıtı için bir sakınca dile getirilmesi gerekir; örneklem büyüklüğünün tasarımda geçmemesi bir sakınca değildir.',
        E: 'Mantıksız bir öneridir ve sonraki replikteki "Let\'s start next Monday" kararıyla hiç bağlantı kurmaz.',
      },
      rule:
        '**"I know, but…" zinciri:** Bu kalıp daima bir İTİRAZDAN sonra gelir. Boşluk öncesinde değil sonrasında bu kalıbı görüyorsanız, boşluğa olumsuz/itiraz içerikli bir replik koyun.',
      translation:
        'Hakemler deneyin tamamını daha büyük bir örneklemle tekrarlamamızı istedi. — Bu bizi en az üç ay geriye atar. — Biliyorum, ama yapmazsak makale kabul edilmeyecek. Pazartesi başlayalım.',
      tip: 'Diyalog sorularında önce boşluktan sonraki repliği okuyun. Cevabın %70\'i oradadır.',
    },
  },

  {
    id: 'dlg-002',
    type: 'dialogue',
    topicIds: ['sk.pragmatics', 'vc.phrasal'],
    difficulty: 3,
    targetSeconds: 70,
    stem: `**Student:**
— I've been struggling with the statistics module all term. I'm thinking of dropping it.

**Tutor:**
— ----

**Student:**
— I hadn't thought of that. If someone could explain it slowly, it might finally click.`,
    options: [
      { id: 'A', text: 'Dropping it is probably the sensible thing to do at this stage.' },
      { id: 'B', text: 'Before you decide, why not try the peer study group that meets on Thursdays?' },
      { id: 'C', text: 'Statistics is compulsory, so there is nothing anyone can do.' },
      { id: 'D', text: 'Did you attend the lectures regularly during the first few weeks?' },
      { id: 'E', text: 'Most students find the second module even more demanding.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Sonraki replik iki ipucu veriyor: (1) "I hadn\'t thought of that" — demek ki boşlukta bir ÖNERİ var ve bu öneri öğrenci için yeni. (2) "If **someone** could explain it slowly" — demek ki öneri BAŞKA İNSANLARDAN yardım almakla ilgili.',
      why: '**B** doğrudur. "Perşembe günleri toplanan akran çalışma grubunu denesen ya?" bir öneridir ve öğrencinin "bunu düşünmemiştim" tepkisini doğal kılar. Ayrıca "someone could explain it slowly" ifadesi doğrudan bir çalışma grubuna işaret eder — insan yardımı. İşlev zinciri: sorun → öneri → olumlu değerlendirme.',
      distractors: {
        A: 'Öğrencinin zaten düşündüğü seçeneği onaylıyor; "I hadn\'t thought of that" (bunu düşünmemiştim) yanıtıyla çelişir.',
        C: 'Umutsuz bir kapanıştır ("nothing anyone can do"). Oysa öğrenci bir çözüm ihtimalinden heyecan duyuyor ("it might finally click").',
        D: 'Bir sorudur; sonraki replik ise bir soruya cevap vermiyor, bir öneriyi değerlendiriyor. Ayrıca "that" zamirinin gönderme yapacağı bir öneri kalmaz.',
        E: 'Moral bozucu bir bilgidir ve bir öneri içermez; "I hadn\'t thought of that" yanıtı anlamsızlaşır.',
      },
      rule:
        '**Zamir takibi:** Sonraki replikte "that", "it", "this" varsa, boşluktaki replikte bu zamirin gönderme yapacağı somut bir şey (öneri, fikir, plan) bulunmalıdır.',
      vocab: [
        { term: 'it might finally click', meaning: 'nihayet kafama dank edebilir' },
        { term: 'struggle with', meaning: '-de zorlanmak' },
        { term: 'why not + V1', meaning: '… yapsan ya? (öneri kalıbı)' },
      ],
      tip: 'Öneri kalıpları: "Why not…?", "Have you considered…?", "What about…?", "You might want to…", "How about…?"',
    },
  },

  {
    id: 'dlg-003',
    type: 'dialogue',
    topicIds: ['sk.pragmatics'],
    difficulty: 3,
    targetSeconds: 70,
    stem: `**Colleague A:**
— Did you see that the conference deadline has been moved forward by two weeks?

**Colleague B:**
— ----

**Colleague A:**
— Apparently the venue changed, so everything had to be rescheduled.`,
    options: [
      { id: 'A', text: 'Yes, I submitted my abstract last month.' },
      { id: 'B', text: 'No, I haven’t decided whether to attend yet.' },
      { id: 'C', text: 'Really? Do you have any idea why they did that?' },
      { id: 'D', text: 'I agree, two weeks is more than enough time.' },
      { id: 'E', text: 'That’s why I always book my flights early.' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Sonraki replik bir GEREKÇE veriyor: "Apparently the venue changed, so everything had to be rescheduled." Bir gerekçe, ancak bir "neden?" sorusuna yanıt olarak gelir. Boşluk bir SEBEP SORUSU olmalıdır.',
      why: '**C** doğrudur. "Gerçekten mi? Bunu neden yaptıklarına dair bir fikrin var mı?" sorusu, sonraki replikteki açıklamayı ("mekân değişti, bu yüzden her şey yeniden planlandı") doğrudan talep eder. "Apparently" sözcüğü de cevabın bir soruya verilen yanıt olduğunu pekiştirir.',
      distractors: {
        A: 'Kendi özetini göndermiş olmak, mekân değişikliğiyle ilgili bir açıklamayı gerektirmez. Sonraki replik havada kalır.',
        B: 'Katılma kararı vermemiş olmak da bir "neden" sorusu içermez; gerekçe açıklaması bağlamsız olur.',
        D: 'Son tarih İLERİ alınmış, yani süre KISALMIŞ. "İki hafta fazlasıyla yeterli" demek hem yanlış anlama hem de gerekçe talebi içermiyor.',
        E: 'Konuyu uçak biletine kaydırıyor; sonraki replikteki mekân ve takvim açıklamasıyla bağ kurmuyor.',
      },
      rule:
        '**Gerekçe cümlesi = soru işareti:** Sonraki replik "because / since / apparently / that\'s because / due to" ile başlıyorsa, boşluk neredeyse kesin olarak bir NEDEN SORUSUDUR.',
      vocab: [
        { term: 'move forward (a deadline)', meaning: '(son tarihi) öne almak' },
        { term: 'apparently', meaning: 'görünüşe göre, anlaşılan' },
        { term: 'reschedule', meaning: 'yeniden planlamak' },
      ],
    },
  },

  {
    id: 'dlg-004',
    type: 'dialogue',
    topicIds: ['sk.pragmatics'],
    difficulty: 4,
    targetSeconds: 75,
    stem: `**Editor:**
— Your article is well argued, but it's nearly two thousand words over the limit.

**Author:**
— I could cut the historical background section.

**Editor:**
— ----

**Author:**
— Fair enough. I'll tighten the prose throughout instead and see how far that gets me.`,
    options: [
      { id: 'A', text: 'That section is actually what makes the argument convincing — I’d keep it.' },
      { id: 'B', text: 'Good idea. Remove it entirely and send me the revised version.' },
      { id: 'C', text: 'The word limit applies only to the main text, not the references.' },
      { id: 'D', text: 'In that case, we can publish it as it stands.' },
      { id: 'E', text: 'I’m afraid the article was rejected by both reviewers.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Son replik belirleyici: "**Fair enough.** I\'ll tighten the prose **instead**." İki ipucu: (1) "Fair enough" = haklısın, kabul ediyorum — demek ki editör yazarın önerisine KARŞI ÇIKMIŞ. (2) "instead" = onun yerine — demek ki yazar ilk planından (tarihsel bölümü kesmek) VAZGEÇİYOR.',
      why: '**A** doğrudur. Editör yazarın önerisini reddediyor: "O bölüm aslında argümanı ikna edici kılan şey — ben onu tutardım." Yazar bunu makul buluyor ("Fair enough") ve alternatif bir yol seçiyor ("instead"). Zincir kusursuz: öneri → gerekçeli ret → alternatif kabul.',
      distractors: {
        B: 'Öneriyi KABUL ediyor. O zaman yazarın "instead" (onun yerine) demesi anlamsız olurdu — zaten o planı uygulayacaktı.',
        C: 'Kelime sınırının kapsamıyla ilgili bir bilgi veriyor ama yazarın önerisine bir yanıt değil; "Fair enough" ve "instead" dayanaksız kalır.',
        D: 'Makale olduğu gibi yayımlanacaksa kısaltmaya hiç gerek kalmaz; oysa yazar hâlâ kısaltma yapmayı planlıyor.',
        E: 'Makale reddedilmişse revizyon konuşulmaz. Ayrıca editör ilk replikte makaleyi "well argued" diye övmüştü — çelişki.',
      },
      rule:
        '**"instead" güçlü bir ipucudur:** Konuşmacı önceki planından vazgeçip başka bir yol seçiyorsa, boşlukta o plana yönelik bir İTİRAZ ya da RET bulunmalıdır.',
      vocab: [
        { term: 'Fair enough', meaning: 'Haklısın / Peki, kabul' },
        { term: 'tighten the prose', meaning: 'anlatımı sıkılaştırmak, gereksiz sözcükleri atmak' },
        { term: 'as it stands', meaning: 'olduğu hâliyle' },
      ],
    },
  },

  {
    id: 'dlg-005',
    type: 'dialogue',
    topicIds: ['sk.pragmatics'],
    difficulty: 3,
    targetSeconds: 70,
    stem: `**Patient:**
— I've been taking the tablets for three weeks now and I don't feel any different.

**Doctor:**
— ----

**Patient:**
— All right, I'll keep going until the next appointment then.`,
    options: [
      { id: 'A', text: 'In that case, we should stop the treatment immediately.' },
      { id: 'B', text: 'This type of medication usually takes six to eight weeks to show an effect.' },
      { id: 'C', text: 'You should have told me before you started taking them.' },
      { id: 'D', text: 'Have you experienced any unusual side effects?' },
      { id: 'E', text: 'The tablets are no longer available on prescription.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Son replik: "All right, I\'ll **keep going** until the next appointment." Hasta ilacı SÜRDÜRMEYE karar veriyor. Demek ki doktorun repliği onu devam etmeye ikna eden bir GEREKÇE içermeli.',
      why: '**B** doğrudur. "Bu tür ilaç genellikle etkisini göstermesi için altı-sekiz hafta alır." Hasta üç haftadır kullanıyor; henüz etki beklenmemelidir. Bu bilgi, hastanın "devam edeyim" kararını doğrudan gerekçelendirir. İşlev zinciri: endişe → bilgilendirici güvence → devam kararı.',
      distractors: {
        A: 'Tedaviyi durdurmayı öneriyor; hasta ise devam edeceğini söylüyor. Doğrudan çelişki.',
        C: 'Bir sitem/eleştiridir ve hastanın ne yapması gerektiğine dair bilgi vermez. "All right" yanıtı dayanaksız kalır.',
        D: 'Bir sorudur; hasta ise soruya cevap vermiyor, bir öneriyi kabul ediyor. İşlev uyuşmazlığı.',
        E: 'İlaç artık temin edilemiyorsa hasta "devam edeceğim" diyemez. Doğrudan çelişki.',
      },
      rule:
        '**Son repliğin kararı, boşluğun içeriğini belirler.** Hasta devam ediyorsa boşluk güven veren bir bilgi; vazgeçiyorsa boşluk bir uyarı ya da alternatif içermelidir.',
      tip: 'Diyalog sorularında dört replikten üçü verilir. Verilen üçünü de okuyup zinciri kurun — tek bir repliğe bakarak karar vermeyin.',
    },
  },

  {
    id: 'dlg-006',
    type: 'dialogue',
    topicIds: ['sk.pragmatics', 'vc.phrasal'],
    difficulty: 4,
    targetSeconds: 75,
    stem: `**Project manager:**
— The client wants the prototype delivered a month earlier than agreed.

**Engineer:**
— That's simply not feasible with the current team.

**Project manager:**
— ----

**Engineer:**
— Two more developers might just do it, provided they start this week.`,
    options: [
      { id: 'A', text: 'Then we’ll have to tell them it can’t be done.' },
      { id: 'B', text: 'What if we brought in additional staff for the final phase?' },
      { id: 'C', text: 'The contract clearly states the original delivery date.' },
      { id: 'D', text: 'I’ll ask the client to reduce the scope of the prototype.' },
      { id: 'E', text: 'Perhaps we should postpone the project until next year.' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Son repliğe bakın: "**Two more developers** might just do it, provided they start this week." Mühendis EK PERSONEL üzerinden bir hesap yapıyor. Demek ki boşlukta personel takviyesi önerilmiş olmalı.',
      why: '**B** doğrudur. "Son aşama için ek personel alsak ne olur?" sorusu, mühendisin "iki geliştirici daha olursa belki yetişir" yanıtını doğrudan davet eder. İki replik arasındaki konu sürekliliği (ek personel) kusursuzdur.',
      distractors: {
        A: 'Vazgeçme kararıdır; mühendis ise bir çözüm hesaplıyor. Son replik anlamsız kalır.',
        C: 'Sözleşmeye atıf yapıyor ama bir çözüm önermiyor. "Two more developers" nereden çıktığı açıklanamaz.',
        D: 'Kapsamı daraltmayı öneriyor — bu da bir çözümdür, ama mühendisin yanıtı PERSONEL hakkında, kapsam hakkında değil. Konu uyuşmazlığı.',
        E: 'Projeyi ertelemeyi öneriyor; müşteri ise erken teslim istiyor. Taban tabana zıt ve son replikle bağlantısız.',
      },
      rule:
        '**Konu sürekliliği kuralı:** Son replikteki somut öğeyi ("two more developers") bulun. Boşluk bu öğeyi GÜNDEME GETİREN replik olmalıdır.',
      vocab: [
        { term: 'feasible', meaning: 'yapılabilir, uygulanabilir' },
        { term: 'bring in (staff)', meaning: '(personel) devreye almak, getirmek' },
        { term: 'provided (that)', meaning: '… şartıyla' },
        { term: 'might just do it', meaning: 'belki tam yetişir' },
      ],
    },
  },

  {
    id: 'dlg-007',
    type: 'dialogue',
    topicIds: ['sk.pragmatics'],
    difficulty: 4,
    targetSeconds: 75,
    stem: `**Librarian:**
— I'm afraid that volume is kept in the closed stacks and can't be borrowed.

**Reader:**
— ----

**Librarian:**
— Yes, you can consult it in the reading room, but it has to stay in the building.`,
    options: [
      { id: 'A', text: 'Could I at least look at it here?' },
      { id: 'B', text: 'When was it last borrowed by someone else?' },
      { id: 'C', text: 'I’ll order a copy from another library then.' },
      { id: 'D', text: 'Is there a fine for returning books late?' },
      { id: 'E', text: 'I didn’t realise the library closed so early.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Sonraki replik "**Yes**, you can consult it in the reading room" diye başlıyor. "Yes" ile başlayan bir yanıt, EVET/HAYIR sorusuna verilir. Ayrıca içerik "binada okumak" üzerine — demek ki soru da bu konuda olmalı.',
      why: '**A** doğrudur. "En azından burada bakabilir miyim?" bir evet/hayır sorusudur ve kütüphanecinin "Evet, okuma salonunda inceleyebilirsiniz, ama binadan çıkaramazsınız" yanıtını tam olarak karşılar. "at least" ifadesi de ödünç alamama kısıtına verilen uzlaşmacı tepkiyi gösterir.',
      distractors: {
        B: 'Bir zaman sorusudur ("when"); yanıtı "Yes" ile başlayamaz. Ayrıca kitap ödünç verilmiyor, dolayısıyla soru da anlamsız.',
        C: 'Bir karardır, soru değil. "Yes, you can consult it" yanıtı dayanaksız kalır.',
        D: 'Gecikme cezası farklı bir konudur; kütüphanecinin okuma salonu yanıtıyla bağ kurmaz.',
        E: 'Kapanış saatiyle ilgilidir; yanıttaki "reading room" ve "stay in the building" içeriğiyle ilgisizdir.',
      },
      rule:
        '**"Yes/No" ile başlayan yanıt ⟹ boşluk bir EVET/HAYIR sorusudur.** Yardımcı fiille başlayan soruları arayın: Can/Could/Is/Are/Do/Did/Would…',
      vocab: [
        { term: 'closed stacks', meaning: 'kapalı raf (doğrudan erişilemeyen bölüm)' },
        { term: 'consult (a book)', meaning: '(kitaba) başvurmak, incelemek' },
      ],
      tip: 'Yanıtın ilk sözcüğü soru tipini ele verir: "Yes/No" → evet-hayır sorusu · "Because…" → neden sorusu · "In 1998" → ne zaman sorusu.',
    },
  },

  {
    id: 'dlg-008',
    type: 'dialogue',
    topicIds: ['sk.pragmatics', 'vc.phrasal'],
    difficulty: 5,
    targetSeconds: 80,
    stem: `**Supervisor:**
— You've collected far more data than your thesis actually requires.

**Student:**
— I wasn't sure which variables would turn out to matter, so I measured everything.

**Supervisor:**
— ----

**Student:**
— So I should present the rest as supplementary material rather than leaving it out completely?`,
    options: [
      { id: 'A', text: 'That’s understandable, but the thesis itself should only include what supports your argument.' },
      { id: 'B', text: 'You should have consulted me before designing the study.' },
      { id: 'C', text: 'In that case, you will need to collect a further set of measurements.' },
      { id: 'D', text: 'There is no limit on the length of a doctoral thesis.' },
      { id: 'E', text: 'Supplementary material is not accepted by this department.' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Son replik iki kavram içeriyor: "the **rest**" (geri kalanı) ve "rather than **leaving it out** completely" (tamamen çıkarmak yerine). Demek ki danışman bir AYIKLAMA önermiş: bir kısmı tezde kalsın, bir kısmı kalmasın. Öğrenci bu ayıklamanın nasıl yapılacağını soruyor.',
      why: '**A** doğrudur. "Anlaşılır, ama tezin kendisi yalnızca argümanını destekleyeni içermeli." Bu, veriyi ikiye ayırmayı öneriyor: argümanı destekleyen (tezde kalır) ve geri kalanı. Öğrencinin "geri kalanı ek materyal olarak sunayım mı?" sorusu bu ayrımdan doğrudan türüyor. Ayrıca "That\'s understandable" ifadesi öğrencinin gerekçesini ("hangi değişkenlerin önemli çıkacağını bilmiyordum") nazikçe kabul ediyor.',
      distractors: {
        B: 'Bir sitemdir ve ne yapılacağına dair yön vermez. "the rest" zamirinin gönderme yapacağı bir ayrım ortaya çıkmaz.',
        C: 'Daha fazla veri toplamayı istiyor; oysa sorun veri FAZLALIĞIDIR. Doğrudan çelişki.',
        D: 'Uzunluk sınırı olmadığını söylerse, veriyi ayıklama gereği ortadan kalkar. Öğrencinin sorusu anlamsızlaşır.',
        E: 'Ek materyal kabul edilmiyorsa, öğrenci "ek materyal olarak sunayım mı?" diye soramaz. Doğrudan çelişki.',
      },
      rule:
        '**"the rest" ipucu:** Son replikte "the rest / the others / the remainder" geçiyorsa, boşlukta bir BÖLME ya da AYIRMA ölçütü verilmiş olmalıdır.',
      vocab: [
        { term: 'supplementary material', meaning: 'ek materyal (makale/tez eki)' },
        { term: 'leave out', meaning: 'dışarıda bırakmak, çıkarmak' },
        { term: 'turn out to', meaning: '… olduğu ortaya çıkmak' },
      ],
      tip: 'Zor diyalog sorularında son repliği bir DENKLEM gibi okuyun: hangi kavramlar geçiyor? Boşluk, o kavramların hepsini doğuran replik olmalıdır.',
    },
  },
];
