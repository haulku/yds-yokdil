import type { Question } from '../../types';

/**
 * KELİME BİLGİSİ — sınavda 1–6 arası, 6 soru.
 * Yönerge: "For these questions, choose the best word or expression to fill the space."
 *
 * Tüm sorular bu proje için özgün olarak yazılmıştır.
 */

export const VOCABULARY_QUESTIONS: Question[] = [
  {
    id: 'voc-001',
    type: 'vocabulary',
    topicIds: ['vc.academic', 'vc.synonym-nuance'],
    difficulty: 2,
    targetSeconds: 30,
    stem: 'Although the new treatment produced encouraging results in early trials, the research team remained ---- about its long-term benefits until much larger studies had been completed.',
    options: [
      { id: 'A', text: 'indifferent' },
      { id: 'B', text: 'adamant' },
      { id: 'C', text: 'cautious' },
      { id: 'D', text: 'resentful' },
      { id: 'E', text: 'oblivious' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        'Önce cümlenin YÖNÜNÜ veren sözcüğü bulun: "Although" bir zıtlık bağlacıdır. İlk yarı olumlu ("encouraging results"), o hâlde boşluk olumsuz ya da en azından temkinli bir tutum içermelidir. İkinci ipucu "until much larger studies had been completed" — yani ekip henüz ikna olmamıştır.',
      why: '**cautious** = temkinli, ihtiyatlı. "Sonuçlar umut verici olsa da ekip temkinli kaldı" cümlesi hem "Although" zıtlığını hem de "daha büyük çalışmalar tamamlanana kadar" beklentisini doğru karşılar. Bilim insanlarının kanıt yetersizken takındığı standart tutum budur.',
      distractors: {
        A: '**indifferent** = kayıtsız, umursamaz. Zıtlığı karşılar gibi görünür, ama araştırma ekibi kendi çalışmasının sonucuna "kayıtsız" kalamaz; üstelik "daha büyük çalışmaları bekliyor" olmaları tam tersine ilgili olduklarını gösterir.',
        B: '**adamant** = kararlı, taviz vermez. Bu sözcük bir görüşte diretmeyi anlatır ve genelde "adamant that/about" ile kesin bir iddia gelir. Burada ekip kesin bir şey iddia etmiyor, aksine karar vermeyi erteliyor.',
        D: '**resentful** = içerlemiş, kırgın. Duygusal bir tepkidir; bilimsel bir bulguya karşı değil, bir haksızlığa karşı hissedilir. Cümlede kırgınlık doğuracak hiçbir unsur yok.',
        E: '**oblivious** = farkında olmayan. "oblivious to" kalıbıyla gelir ve bilgisizlik bildirir. Ekip uzun vadeli yararların farkında olmamakla suçlanmıyor; farkında ama emin değil.',
      },
      rule:
        '"Although / Even though / While" ile başlayan cümlelerde iki yarının anlam yönü terstir. Boşluk hangi yarıdaysa, diğer yarının tersi yönde bir sözcük arayın.',
      translation:
        'Yeni tedavi erken denemelerde umut verici sonuçlar üretmiş olsa da, araştırma ekibi çok daha geniş çalışmalar tamamlanana kadar uzun vadeli yararları konusunda temkinli kaldı.',
      vocab: [
        { term: 'cautious', meaning: 'temkinli, ihtiyatlı', collocation: 'cautious about / remain cautious' },
        { term: 'adamant', meaning: 'kararlı, diretken', collocation: 'adamant that…' },
        { term: 'oblivious', meaning: 'farkında olmayan', collocation: 'oblivious to' },
        { term: 'efficacy', meaning: 'etkililik (özellikle tıpta)' },
      ],
      tip: 'Akademik metinlerde "remain / stay / be" + sıfat kalıbında en sık geçen sıfatlar: cautious, sceptical, optimistic, unconvinced, divided. Bu beşlisini ezberleyin.',
    },
  },

  {
    id: 'voc-002',
    type: 'vocabulary',
    topicIds: ['vc.collocation', 'vc.academic'],
    difficulty: 3,
    targetSeconds: 30,
    stem: 'Rising sea levels ---- a serious threat to low-lying coastal cities, many of which lack the infrastructure needed to cope with regular flooding.',
    options: [
      { id: 'A', text: 'pose' },
      { id: 'B', text: 'provide' },
      { id: 'C', text: 'commit' },
      { id: 'D', text: 'undergo' },
      { id: 'E', text: 'convey' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Bu bir EŞ DİZİM (collocation) sorusudur. Boşluktan sonraki isim öbeğine bakın: "a serious threat". İngilizcede "threat" hangi fiillerle birlikte kullanılır? Anlamı değil, kalıbı sorgulayın.',
      why: '**pose a threat** = tehdit oluşturmak. İngilizcede "threat", "risk", "problem", "challenge", "question" isimleriyle kurulan standart fiil "pose"dur. "Yükselen deniz seviyeleri ciddi bir tehdit oluşturuyor" cümlesi hem dilbilgisel hem anlamsal olarak tamdır.',
      distractors: {
        B: '**provide** = sağlamak, sunmak. Olumlu bir şey verilir: "provide support / evidence / access". Bir tehdit "sağlanmaz".',
        C: '**commit** = (suç) işlemek ya da (kendini) adamak. "commit a crime", "commit to a plan". "commit a threat" diye bir kalıp yoktur.',
        D: '**undergo** = (bir sürece) maruz kalmak, geçirmek. "undergo surgery / change / testing". Özne eylemi YAPAN değil, YAŞAYAN taraftır. Burada deniz seviyeleri tehdidi yaratıyor, yaşamıyor.',
        E: '**convey** = iletmek, aktarmak. "convey a message / meaning / emotion". Bir tehdidi "iletmek" (örn. birini tehdit etmek) farklı bir anlamdır ve burada özne bir insan değil doğa olayıdır.',
      },
      rule:
        'Kelime sorularının yaklaşık üçte biri eş dizim sorusudur. Boşluğun hemen yanındaki isim ya da edat, tek başına doğru şıkkı belirler.',
      translation:
        'Yükselen deniz seviyeleri, çoğu düzenli su baskınlarıyla başa çıkmak için gereken altyapıdan yoksun olan alçak rakımlı kıyı şehirleri için ciddi bir tehdit oluşturmaktadır.',
      vocab: [
        { term: 'pose', meaning: 'oluşturmak, ortaya koymak', collocation: 'pose a threat / risk / challenge / question' },
        { term: 'undergo', meaning: 'geçirmek, maruz kalmak', collocation: 'undergo change / treatment' },
        { term: 'convey', meaning: 'iletmek, aktarmak', collocation: 'convey a message' },
        { term: 'cope with', meaning: 'başa çıkmak' },
      ],
      tip: 'Ezberlenecek eş dizim beşlisi: pose a threat · draw a conclusion · carry out research · meet a demand · raise awareness.',
    },
  },

  {
    id: 'voc-003',
    type: 'vocabulary',
    topicIds: ['vc.academic'],
    difficulty: 3,
    targetSeconds: 35,
    stem: 'The company’s rapid expansion into foreign markets was largely ---- by a sharp increase in demand for its low-cost products.',
    options: [
      { id: 'A', text: 'hindered' },
      { id: 'B', text: 'driven' },
      { id: 'C', text: 'disguised' },
      { id: 'D', text: 'postponed' },
      { id: 'E', text: 'withheld' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Cümlede bir NEDEN–SONUÇ ilişkisi var: bir yanda "rapid expansion" (hızlı büyüme), diğer yanda "a sharp increase in demand" (talepte keskin artış). İkisi de olumlu/artış yönünde. Dolayısıyla boşluk bu ikisini "sebep → sonuç" biçiminde bağlamalıdır.',
      why: '**driven by** = … tarafından yönlendirilen/tetiklenen. Pasif yapıdaki "be driven by" akademik İngilizcede bir olgunun ardındaki itici gücü gösterir. Talepteki artış, büyümenin itici gücüdür — mantık tutarlıdır.',
      distractors: {
        A: '**hindered** = engellenen. Anlam yönünü tersine çevirir: talep artarken büyümenin engellenmesi çelişkili olurdu. Cümlede hiçbir zıtlık bağlacı yok, dolayısıyla ters yön yanlıştır.',
        C: '**disguised** = gizlenen, maskelenen. Bir şeyin başka bir şey gibi gösterilmesini anlatır. Büyüme talep tarafından "gizlenemez"; mantıksal ilişki kurulamıyor.',
        D: '**postponed** = ertelenen. Yine ters yön: talep artışı bir genişlemeyi ertelemez, hızlandırır. Ayrıca "rapid" sözcüğüyle doğrudan çelişir.',
        E: '**withheld** = esirgenen, verilmeyen. Genellikle bilgi, onay veya ödeme için kullanılır ("withhold information/payment"). Bir genişleme süreci için kullanılmaz.',
      },
      rule:
        'Zıtlık bağlacı (although, however, despite, yet) YOKSA cümlenin iki yarısı aynı yönde hareket eder. Artış → artış, azalış → azalış.',
      translation:
        'Şirketin yabancı pazarlara hızlı açılımı büyük ölçüde düşük maliyetli ürünlerine yönelik talepteki keskin artıştan kaynaklanıyordu.',
      vocab: [
        { term: 'drive', meaning: 'yönlendirmek, tetiklemek', collocation: 'be driven by / a driving force' },
        { term: 'hinder', meaning: 'engellemek, geciktirmek' },
        { term: 'withhold', meaning: 'esirgemek, vermemek', collocation: 'withhold information' },
      ],
    },
  },

  {
    id: 'voc-004',
    type: 'vocabulary',
    topicIds: ['vc.synonym-nuance', 'vc.academic'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'Fossil evidence from the region is extremely ----, which is why palaeontologists have been unable to reconstruct a complete picture of how these species evolved.',
    options: [
      { id: 'A', text: 'abundant' },
      { id: 'B', text: 'durable' },
      { id: 'C', text: 'scarce' },
      { id: 'D', text: 'versatile' },
      { id: 'E', text: 'deliberate' },
    ],
    answer: 'C',
    explanation: {
      strategy:
        '"which is why" ifadesi bir SONUÇ bağlacıdır: boşluktaki özellik, ikinci yarıdaki sonucun sebebidir. Sonuç olumsuz ("unable to reconstruct a complete picture"), o hâlde sebep de olumsuz olmalıdır.',
      why: '**scarce** = kıt, az bulunur. "Fosil kanıtı son derece kıt, bu yüzden tam bir tablo oluşturulamıyor." Sebep–sonuç zinciri kusursuz işler: kanıt az → resim eksik.',
      distractors: {
        A: '**abundant** = bol, çok. Tam zıt anlam. Kanıt bolsa paleontologların resmi tamamlayabilmesi gerekirdi — "unable" ile doğrudan çelişir. Bu şık, sorunun ana tuzağıdır: adaylar hızlı okuyunca "kanıt var" diye düşünür.',
        B: '**durable** = dayanıklı, uzun ömürlü. Fosiller için anlamlı bir sıfattır ama sonuç cümlesiyle bağ kurmaz; dayanıklı olmaları resmin eksik kalmasını açıklamaz.',
        D: '**versatile** = çok yönlü, çok amaçlı. Genellikle araç, malzeme ya da kişi için kullanılır. Bir kanıtın "çok yönlü" olması anlamlı bir niteleme değildir.',
        E: '**deliberate** = kasıtlı, bilinçli. İnsan eylemleri için kullanılır. Doğal bir fosil kaydının "kasıtlı" olması mümkün değildir.',
      },
      rule:
        'Sonuç bağlaçları (which is why, therefore, thus, consequently, as a result) boşluğun yönünü sonuç cümlesinden okumanızı sağlar. Sonuç olumsuzsa sebep de olumsuzdur.',
      translation:
        'Bölgeden elde edilen fosil kanıtları son derece kıttır; paleontologların bu türlerin nasıl evrimleştiğine dair eksiksiz bir tablo oluşturamamasının nedeni budur.',
      vocab: [
        { term: 'scarce', meaning: 'kıt, az bulunur', collocation: 'scarce resources / become scarce' },
        { term: 'abundant', meaning: 'bol, bolca bulunan', collocation: 'abundant evidence' },
        { term: 'versatile', meaning: 'çok yönlü' },
        { term: 'reconstruct', meaning: 'yeniden oluşturmak' },
      ],
      tip: 'Zıt çiftleri birlikte öğrenin: scarce ↔ abundant · deliberate ↔ accidental · durable ↔ fragile. YDS bu çiftleri aynı şıklarda karşı karşıya getirmeyi sever.',
    },
  },

  {
    id: 'voc-005',
    type: 'vocabulary',
    topicIds: ['vc.academic', 'vc.wordform'],
    difficulty: 3,
    targetSeconds: 35,
    stem: 'Critics argue that the report’s conclusions are based on ---- evidence, since the sample included fewer than thirty participants.',
    options: [
      { id: 'A', text: 'compelling' },
      { id: 'B', text: 'inconclusive' },
      { id: 'C', text: 'exhaustive' },
      { id: 'D', text: 'unanimous' },
      { id: 'E', text: 'inevitable' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'İki ipucu var: (1) "Critics argue" — eleştiri geliyor, yani olumsuz bir nitelik bekleyin. (2) "since the sample included fewer than thirty participants" — "since" sebep bağlacıdır ve küçük örneklem kanıtın zayıflığını açıklar.',
      why: '**inconclusive** = kesin sonuç vermeyen, belirsiz. Otuz kişiden az bir örneklemle elde edilen kanıt kesin bir sonuca götürmez. Hem eleştirinin olumsuz tonunu hem de küçük örneklem gerekçesini karşılar.',
      distractors: {
        A: '**compelling** = ikna edici, inandırıcı. Olumlu bir niteliktir; eleştirmenlerin böyle bir kanıttan şikâyet etmesi anlamsız olurdu. Üstelik küçük örneklem gerekçesiyle çelişir.',
        C: '**exhaustive** = kapsamlı, eksiksiz. Yine olumlu ve yine örneklem büyüklüğüyle çelişiyor. Dikkat: "exhausting" (yorucu) ile karıştırmayın.',
        D: '**unanimous** = oybirliğiyle alınmış. Bir karar, oy ya da görüş için kullanılır ("a unanimous decision"), kanıt için değil. Sözcük türü uyuyor ama anlam alanı uymuyor.',
        E: '**inevitable** = kaçınılmaz. Bir sonucun önlenemezliğini anlatır. Kanıtın "kaçınılmaz" olması anlamsızdır.',
      },
      rule:
        '"since" iki işlevlidir: zaman bildirir (-den beri) ya da sebep bildirir (çünkü). Cümlede zaman ifadesi yoksa sebep anlamındadır ve boşluğun gerekçesini verir.',
      translation:
        'Eleştirmenler, örneklem otuzdan az katılımcı içerdiği için raporun sonuçlarının kesin sonuç vermeyen kanıtlara dayandığını savunuyor.',
      vocab: [
        { term: 'inconclusive', meaning: 'kesin sonuç vermeyen', collocation: 'inconclusive results / evidence' },
        { term: 'compelling', meaning: 'ikna edici', collocation: 'compelling evidence / argument' },
        { term: 'exhaustive', meaning: 'kapsamlı, eksiksiz', collocation: 'an exhaustive study' },
        { term: 'unanimous', meaning: 'oybirliğiyle', collocation: 'unanimous decision' },
      ],
    },
  },

  {
    id: 'voc-006',
    type: 'vocabulary',
    topicIds: ['vc.collocation', 'gr.preposition'],
    difficulty: 3,
    targetSeconds: 35,
    stem: 'Children raised in multilingual households appear to be less ---- to certain types of cognitive decline in later life.',
    options: [
      { id: 'A', text: 'liable' },
      { id: 'B', text: 'susceptible' },
      { id: 'C', text: 'capable' },
      { id: 'D', text: 'reluctant' },
      { id: 'E', text: 'aware' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Boşluktan sonra "**to** certain types of cognitive decline" geliyor. Önce hangi sıfatların "to" edatıyla kullanıldığını eleyin, sonra kalanlar arasında anlam seçimi yapın.',
      why: '**susceptible to** = -e yatkın, -den kolay etkilenen. Sağlık ve biyoloji metinlerinin standart kalıbıdır: "susceptible to infection / disease / decline". Çok dilli ortamda büyüyen çocukların bilişsel gerilemeye daha az yatkın olması, bilinen bilişsel rezerv bulgusuyla da uyumludur.',
      distractors: {
        A: '**liable to** dilbilgisel olarak mümkündür ("liable to break down"), ancak genellikle **eylemle** kullanılır ("liable to do sth" = yapma ihtimali olan) ya da hukuki sorumluluk bildirir ("liable for damages"). Bir hastalığa yatkınlık için standart sözcük susceptible’dır. İki şık da uyuyorsa, alan diline daha uygun olanı seçin.',
        C: '**capable** edat olarak **of** alır: "capable of learning". "capable to" yanlıştır — edat uyumundan elenir.',
        D: '**reluctant** = isteksiz; "reluctant to do sth" biçiminde fiil alır ve bilinçli bir seçimi anlatır. Bilişsel gerileme bir tercih değildir.',
        E: '**aware** edat olarak **of** alır: "aware of the risk". "aware to" yanlıştır.',
      },
      rule:
        'Sıfat + edat kalıpları ezberlenir: susceptible **to** · capable **of** · aware **of** · responsible **for** · consistent **with** · immune **to** · prone **to** · devoid **of**.',
      translation:
        'Çok dilli hanelerde büyüyen çocuklar, ileri yaşta belirli bilişsel gerileme türlerine daha az yatkın görünmektedir.',
      vocab: [
        { term: 'susceptible to', meaning: '-e yatkın, -den kolay etkilenen' },
        { term: 'prone to', meaning: '-e eğilimli (çoğunlukla olumsuz)' },
        { term: 'cognitive decline', meaning: 'bilişsel gerileme' },
      ],
      tip: 'Boşluktan hemen sonra bir EDAT varsa, önce edat uyumuna bakıp şıkları eleyin. Bu tek adım çoğu zaman 2–3 şık siler.',
    },
  },

  {
    id: 'voc-007',
    type: 'vocabulary',
    topicIds: ['vc.academic', 'vc.synonym-nuance'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'The medication does not cure the underlying condition; it merely ---- the symptoms, allowing patients to function more comfortably from day to day.',
    options: [
      { id: 'A', text: 'aggravates' },
      { id: 'B', text: 'alleviates' },
      { id: 'C', text: 'eradicates' },
      { id: 'D', text: 'diagnoses' },
      { id: 'E', text: 'replicates' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Noktalı virgülden önceki kısım bir SINIRLAMA koyuyor: "does not cure" (iyileştirmiyor). Ardından "merely" (yalnızca) geliyor — yani ilaç, iyileştirmekten daha az bir şey yapıyor. Üçüncü ipucu: "allowing patients to function more comfortably" — fayda var ama kısmi.',
      why: '**alleviate** = hafifletmek, azaltmak (ağrı, semptom, yük). İyileştirmez ama rahatlatır: "cure" ile "alleviate" arasındaki fark tam olarak cümlenin kurduğu karşıtlıktır. "merely" sözcüğü de bu kısmiliği işaret eder.',
      distractors: {
        A: '**aggravate** = kötüleştirmek, şiddetlendirmek. Son bölümdeki "function more comfortably" ifadesiyle doğrudan çelişir. Hastalar rahatlıyorsa semptomlar kötüleşmiyordur.',
        C: '**eradicate** = kökünü kazımak, tamamen yok etmek. "merely" (yalnızca) sözcüğüyle çelişir: tamamen yok etmek küçük bir etki değil, en güçlü etkidir. Ayrıca semptomları tamamen yok etmek "cure" anlamına yaklaşır ki ilk yarı bunu reddediyor.',
        D: '**diagnose** = teşhis koymak. Bunu ilaç değil hekim yapar. Özne uyumsuzluğundan elenir.',
        E: '**replicate** = çoğaltmak, (deneyi) yinelemek. Bilimsel yöntem terimidir; semptomlar için kullanılmaz.',
      },
      rule:
        '"merely / only / just" sözcükleri bir eylemin SINIRLI olduğunu bildirir. Bu sözcükleri gördüğünüzde, en güçlü/en kapsamlı anlamı taşıyan şıkları (eradicate, eliminate, completely cure) eleyin.',
      translation:
        'İlaç altta yatan hastalığı iyileştirmez; yalnızca semptomları hafifletir ve hastaların günden güne daha rahat işlev görmesini sağlar.',
      vocab: [
        { term: 'alleviate', meaning: 'hafifletmek', collocation: 'alleviate pain / symptoms / poverty' },
        { term: 'aggravate', meaning: 'kötüleştirmek' },
        { term: 'eradicate', meaning: 'kökünü kazımak', collocation: 'eradicate a disease' },
        { term: 'underlying', meaning: 'altta yatan, temeldeki' },
      ],
      tip: 'Eş anlamlı aile: alleviate ≈ mitigate ≈ ease ≈ relieve. Hepsi "hafifletmek" demektir ve YDS bunları birbirinin yerine kullanır — biri doğruysa diğerleri şıklarda olmaz.',
    },
  },

  {
    id: 'voc-008',
    type: 'vocabulary',
    topicIds: ['vc.academic'],
    difficulty: 3,
    targetSeconds: 35,
    stem: 'Early maps of the ocean floor were highly ----; it was only with the development of sonar that accurate measurements became possible.',
    options: [
      { id: 'A', text: 'elaborate' },
      { id: 'B', text: 'speculative' },
      { id: 'C', text: 'affordable' },
      { id: 'D', text: 'confidential' },
      { id: 'E', text: 'profitable' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        'Noktalı virgülden sonraki cümle boşluğu açıklıyor: "ancak sonarın geliştirilmesiyle DOĞRU ölçümler mümkün oldu." Bu, öncesinde ölçümlerin doğru OLMADIĞI anlamına gelir. Boşluk "doğru değil" fikrini taşımalıdır.',
      why: '**speculative** = tahmine dayalı, spekülatif. Sonar öncesinde okyanus tabanı doğrudan ölçülemiyordu; haritalar varsayım ve tahminle çiziliyordu. "accurate" sözcüğünün karşıtı olarak tam oturur.',
      distractors: {
        A: '**elaborate** = ayrıntılı, özenli. Bir haritanın ayrıntılı olması onun yanlış olduğunu göstermez; aksine olumlu bir niteliktir ve ikinci cümledeki karşıtlığı kurmaz.',
        C: '**affordable** = uygun fiyatlı. Maliyetle ilgilidir; doğrulukla değil. Cümlede fiyattan hiç söz edilmiyor.',
        D: '**confidential** = gizli. Erişim kısıtıyla ilgilidir. Haritaların gizli olması, ölçümlerin yanlış olduğu anlamına gelmez.',
        E: '**profitable** = kârlı. Yine ticari bir nitelik; doğrulukla ilgisi yok.',
      },
      rule:
        'Noktalı virgül (;) iki bağımsız cümleyi bağlar ve ikincisi genellikle birincisini AÇIKLAR ya da ona KARŞIT durur. İkinci cümle, boşluğun anlamını doğrudan verir.',
      translation:
        'Okyanus tabanının ilk haritaları büyük ölçüde tahmine dayalıydı; doğru ölçümler ancak sonarın geliştirilmesiyle mümkün hâle geldi.',
      vocab: [
        { term: 'speculative', meaning: 'tahmine/varsayıma dayalı' },
        { term: 'elaborate', meaning: 'ayrıntılı, özenli (sıfat) / detaylandırmak (fiil)' },
        { term: 'It was only with X that…', meaning: 'ancak X ile birlikte … (vurgu yapısı)' },
      ],
    },
  },

  {
    id: 'voc-009',
    type: 'vocabulary',
    topicIds: ['vc.collocation', 'vc.academic'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'The committee was unable to ---- a consensus, as the two factions disagreed fundamentally about how the funds should be distributed.',
    options: [
      { id: 'A', text: 'reach' },
      { id: 'B', text: 'achieve' },
      { id: 'C', text: 'gain' },
      { id: 'D', text: 'obtain' },
      { id: 'E', text: 'acquire' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Beş şıkkın hepsi "elde etmek" anlamına yakındır — bu, sorunun bir EŞ DİZİM sorusu olduğunun kesin işaretidir. Anlam değil, "consensus" ismiyle hangi fiilin standart olarak kullanıldığı belirleyicidir.',
      why: '**reach a consensus** = uzlaşıya varmak. İngilizcede bu sabit bir kalıptır. "consensus" bir noktaya VARMA fikrini taşır, bu yüzden hareket bildiren "reach" fiilini alır (aynı mantıkla: reach an agreement, reach a decision, reach a conclusion).',
      distractors: {
        B: '**achieve** büyük hedefler ve başarılar içindir: "achieve a goal / success / independence". "achieve consensus" İngilizcede duyulur ama standart ve sınavda beklenen kalıp değildir; ÖSYM tek bir net doğru arar ve o da "reach"tir.',
        C: '**gain** artış/kazanım bildirir: "gain access / experience / weight / popularity". Uzlaşı kademeli olarak "kazanılan" bir şey değildir.',
        D: '**obtain** resmî yoldan bir şeyi temin etmektir: "obtain permission / a licence / data". Bir makamdan alınan somut bir şey gerektirir.',
        E: '**acquire** zaman içinde edinmeyi anlatır: "acquire a skill / a language / property". Bir komite uzlaşıyı "edinmez".',
      },
      rule:
        'Beş şık da yakın anlamlıysa soru kesinlikle eş dizimdir. Böyle sorularda anlamı değil, yanındaki isme bakın: **reach** an agreement/consensus/conclusion · **draw** a conclusion · **make** a decision · **take** measures.',
      translation:
        'İki grup fonların nasıl dağıtılacağı konusunda temelden anlaşamadığı için komite bir uzlaşıya varamadı.',
      vocab: [
        { term: 'reach a consensus', meaning: 'uzlaşıya varmak' },
        { term: 'faction', meaning: 'hizip, grup' },
        { term: 'fundamentally', meaning: 'temelden, kökten' },
      ],
      tip: 'Beş şık da eş anlamlıysa panik yapmayın — bu soru aslında daha kolaydır, çünkü tek bir kalıp bilgisi yeterlidir.',
    },
  },

  {
    id: 'voc-010',
    type: 'vocabulary',
    topicIds: ['vc.synonym-nuance', 'vc.academic'],
    difficulty: 5,
    targetSeconds: 45,
    stem: 'What began as a minor technical fault soon ---- into a system-wide failure that left thousands of users without access for two days.',
    options: [
      { id: 'A', text: 'escalated' },
      { id: 'B', text: 'dissolved' },
      { id: 'C', text: 'conformed' },
      { id: 'D', text: 'subsided' },
      { id: 'E', text: 'lingered' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Cümle bir BÜYÜME yayını çiziyor: "minor technical fault" (küçük arıza) → "system-wide failure" (sistem geneli çöküş). Boşluk bu küçükten büyüğe geçişi anlatan fiil olmalıdır. Ayrıca boşluktan sonra "into" edatı var — bu da eleme ölçütü.',
      why: '**escalate into** = tırmanarak -e dönüşmek. Hem şiddet/ölçek artışını hem de "into" edatını karşılar. Küçük bir arızanın iki gün süren sistem çöküşüne dönüşmesi tam olarak budur.',
      distractors: {
        B: '**dissolve** = çözünmek, dağılmak (bir kurum/birlik için: feshedilmek). Yön tam tersidir: dağılma, büyüme değil küçülmedir.',
        C: '**conform** = uymak, uyum sağlamak ve edat olarak **to** alır ("conform to standards"). "conform into" diye bir kalıp yoktur — edattan elenir.',
        D: '**subside** = yatışmak, azalmak (ağrı, fırtına, öfke). Yine ters yön: arıza yatışsaydı sistem çökmezdi.',
        E: '**linger** = oyalanmak, sürüp gitmek. Süreklilik bildirir ama ŞİDDET ARTIŞI bildirmez; ayrıca "linger into" kalıbı yoktur.',
      },
      rule:
        'Fiil + edat uyumu: escalate **into** · develop **into** · turn **into** · result **in** · conform **to** · amount **to**. Edat, çoğu zaman anlamdan önce şık eler.',
      translation:
        'Küçük bir teknik arıza olarak başlayan durum kısa sürede, binlerce kullanıcıyı iki gün boyunca erişimsiz bırakan sistem çapında bir çöküşe dönüştü.',
      vocab: [
        { term: 'escalate', meaning: 'tırmanmak, şiddetlenmek', collocation: 'escalate into / escalating tensions' },
        { term: 'subside', meaning: 'yatışmak, azalmak' },
        { term: 'linger', meaning: 'sürüp gitmek, oyalanmak' },
        { term: 'fault', meaning: 'arıza, kusur' },
      ],
    },
  },

  {
    id: 'voc-011',
    type: 'vocabulary',
    topicIds: ['vc.academic', 'vc.wordform'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'Although the two theories appear to contradict each other at first glance, closer analysis reveals that they are in fact ----.',
    options: [
      { id: 'A', text: 'identical' },
      { id: 'B', text: 'compatible' },
      { id: 'C', text: 'obsolete' },
      { id: 'D', text: 'arbitrary' },
      { id: 'E', text: 'redundant' },
    ],
    answer: 'B',
    explanation: {
      strategy:
        '"Although" zıtlık kuruyor: ilk izlenim çelişki ("contradict each other"), ama daha yakın inceleme bunun tersini gösteriyor. Boşluk "çelişmiyorlar" fikrini taşımalı. Dikkat: "çelişmemek" ile "aynı olmak" aynı şey değildir.',
      why: '**compatible** = bağdaşabilir, uyumlu. Çelişkinin tam karşıtı budur: iki teori aynı anda doğru olabilir. "at first glance … closer analysis" karşıtlığını tam olarak karşılar.',
      distractors: {
        A: '**identical** = birebir aynı. Mantıksal olarak fazla güçlüdür. İki teori "çelişmiyor" diye "aynı" olmaz; üstelik cümle onların iki AYRI teori olduğunu söylüyor. Bu, sorunun ana tuzağıdır.',
        C: '**obsolete** = modası geçmiş, kullanım dışı. Teorilerin güncelliğiyle ilgilidir; birbirleriyle ilişkileriyle değil. "Although" karşıtlığını kurmaz.',
        D: '**arbitrary** = keyfî, rastgele. İki teorinin ilişkisini değil, kuruluş biçimini niteler. Çelişkinin zıttı değildir.',
        E: '**redundant** = gereksiz, fazlalık. "İkisinden biri fazla" demektir; bu da çelişkinin zıttı değil, farklı bir eleştiridir.',
      },
      rule:
        'Zıtlık kurulurken "A\'nın tersi" ile "A\'nın aşırı ucu"nu karıştırmayın. "contradict" sözcüğünün mantıksal zıttı "compatible"dır (bağdaşır), "identical" değil.',
      translation:
        'İki teori ilk bakışta birbiriyle çelişiyor görünse de, daha yakından yapılan analiz aslında bağdaşabilir olduklarını ortaya koymaktadır.',
      vocab: [
        { term: 'compatible', meaning: 'bağdaşabilir, uyumlu', collocation: 'compatible with' },
        { term: 'obsolete', meaning: 'modası geçmiş' },
        { term: 'redundant', meaning: 'gereksiz, fazlalık' },
        { term: 'at first glance', meaning: 'ilk bakışta' },
      ],
      tip: 'YDS en sık şu tuzağı kurar: doğru yönde ama fazla güçlü bir şık (identical, impossible, never) koymak. Mantıksal gücü cümlenin gerektirdiğinden fazla olan şıkkı eleyin.',
    },
  },

  {
    id: 'voc-012',
    type: 'vocabulary',
    topicIds: ['vc.phrasal', 'vc.academic'],
    difficulty: 4,
    targetSeconds: 40,
    stem: 'Before publishing their findings, the researchers had to ---- several alternative explanations for the unusual pattern they had observed.',
    options: [
      { id: 'A', text: 'rule out' },
      { id: 'B', text: 'put off' },
      { id: 'C', text: 'take up' },
      { id: 'D', text: 'bring about' },
      { id: 'E', text: 'carry on' },
    ],
    answer: 'A',
    explanation: {
      strategy:
        'Bilimsel yöntem bağlamında düşünün: Bir bulguyu yayımlamadan önce araştırmacılar "alternatif açıklamalar" ile ne yapar? Onları ELER. Phrasal verb sorularında bağlamın mantığı anlamı verir.',
      why: '**rule out** = elemek, dışlamak, olasılık dışı bırakmak. Bilimsel yazının standart ifadesidir: bir hipotezi savunmadan önce rakip açıklamalar elenir. Bulgunun yayımlanabilmesi için gereken adım tam olarak budur.',
      distractors: {
        B: '**put off** = ertelemek. Açıklamalar ertelenmez; onlarla ilgili bir karar verilir. Ayrıca erteleme, yayımlamadan önce yapılması gereken bir doğrulama adımı değildir.',
        C: '**take up** = (bir uğraşa) başlamak ya da (yer/zaman) kaplamak. "take up a hobby / take up space". Alternatif açıklamaları "başlatmak" anlamsızdır.',
        D: '**bring about** = yol açmak, neden olmak. Araştırmacılar alternatif açıklamalara yol açmaz; onları değerlendirir.',
        E: '**carry on** = devam etmek. Bir eylemin sürmesini anlatır; alternatif açıklamalarla ilgili bir karar bildirmez.',
      },
      rule:
        'Akademik metinlerde en sık geçen phrasal verb\'ler: carry out (yürütmek) · point out (belirtmek) · rule out (elemek) · put forward (öne sürmek) · bring about (yol açmak) · account for (açıklamak/oluşturmak) · come up with (bulmak).',
      translation:
        'Bulgularını yayımlamadan önce araştırmacılar, gözlemledikleri olağandışı örüntü için birkaç alternatif açıklamayı elemek zorundaydı.',
      vocab: [
        { term: 'rule out', meaning: 'elemek, dışlamak' },
        { term: 'put forward', meaning: 'öne sürmek' },
        { term: 'account for', meaning: 'açıklamak; (oran) oluşturmak' },
        { term: 'pattern', meaning: 'örüntü, düzen' },
      ],
    },
  },
];
