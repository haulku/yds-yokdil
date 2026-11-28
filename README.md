# YDS / YÖKDİL Çalışma Uygulaması

ÖSYM'nin düzenlediği **YDS** ve **YÖKDİL** sınavlarına hazırlananlar için adaptif bir çalışma
uygulaması: sınav analizi, kişiselleştirilmiş eğitim planı, her soru için tam açıklamalı çözüm ve
yanlış yapılan konudan otomatik takviye sorusu.

**Yayındaki adres: <https://haulku.github.io/yds-yokdil/>** — telefonda açıp *Ana ekrana ekle*
derseniz uygulama simgesiyle, tam ekran ve çevrimdışı çalışır. `main` dalına her gönderimde
GitHub Actions yeniden derleyip yayınlar.

---

## Hızlı başlangıç

```powershell
npm install
```

```powershell
npm run dev
```

Tarayıcıda <http://localhost:5173> açılır. Sunucu, veritabanı yoktur; bütün ilerlemeniz kendi
tarayıcınızın `localStorage` alanında saklanır.

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Tip denetimi + üretim derlemesi (`dist/`) |
| `npm run preview` | Derlenmiş sürümü çalıştırır |
| `npm run typecheck` | Yalnızca TypeScript denetimi |
| `npm run validate` | Soru bankası tutarlılık denetimi (aşağıda) |
| `npm run dev:host` | Geliştirme sunucusunu aynı Wi-Fi'daki cihazlara da açar |
| `npm run preview:host` | Derlenmiş sürümü aynı Wi-Fi'daki cihazlara açar (telefon için en hızlısı) |

### Telefonda açma (aynı Wi-Fi)

1. Bilgisayarda: `npm run build`, ardından `npm run preview:host`.
2. Komut çıktısındaki **Network** adresini telefonun tarayıcısına yazın
   (`http://<bilgisayarın-IP'si>:4173`). IP'yi `ipconfig` ile de görebilirsiniz.
3. Windows ilk seferde güvenlik duvarı izni sorarsa **özel ağlar** için izin verin.
4. Telefonda tarayıcı menüsünden **Ana ekrana ekle** deyin.

### Ana ekran uygulaması (PWA)

Uygulama kurulabilir bir web uygulaması olarak paketlendi:

- `public/manifest.webmanifest` — ad, simge, tam ekran (`standalone`) açılış, dikey yönlendirme
- `public/icon-512.png` — ana ekran simgesi (maskelenebilir)
- `public/sw.js` — service worker: sayfa için "önce ağ", dosyalar için "önce önbellek, arkadan
  güncelle". Uygulama bir kez açıldıktan sonra **internet olmadan da** çalışır.
- Service worker yalnızca üretim derlemesinde kaydolur (`npm run dev` sırasında devre dışı).

> **Önemli:** Tarayıcılar service worker'ı yalnızca **HTTPS** üzerinden ya da `localhost`'ta
> çalıştırır. Wi-Fi üzerinden `http://192.168...` adresiyle açtığınızda simge ana ekrana eklenir
> ve uygulama tam ekran açılır, ama **çevrimdışı önbellek devreye girmez** — bilgisayardaki
> sunucunun açık olması gerekir.
>
> Tam bağımsız, çevrimdışı çalışan bir ana ekran uygulaması için `dist/` klasörünü HTTPS veren
> statik bir barındırmaya yükleyin (Netlify, Vercel, GitHub Pages, Cloudflare Pages). Derleme
> göreli yollar kullandığı için (`base: './'`) alt klasörden de sorunsuz açılır.

> İlerleme hangi cihazda çözdüyseniz orada saklanır; telefon ve bilgisayar ayrı kayıt tutar.
> Aktarmak için "Soru bankası" sekmesindeki **İlerlemeyi dışa aktar** düğmesini kullanın.

---

## Önce analiz, sonra plan

Uygulama kodlanmadan önce sınavın yapısı resmî kaynaktan doğrulandı ve iki doküman çıkarıldı:

- **[docs/01-sinav-analizi.md](docs/01-sinav-analizi.md)** — ÖSYM 2026-YDS/2 İngilizce soru
  kitapçığından (22 Kasım 2026, kamuya açık %10'luk kitapçık) doğrulanmış soru dağılımı, bölüm
  yönergeleri, çeldirici örüntüleri, puan ↔ doğru sayısı tablosu, YÖKDİL farkları.
- **[docs/02-egitim-plani.md](docs/02-egitim-plani.md)** — tanı testiyle başlayan 4 fazlı program,
  haftalık tablolar, günlük 2 saatlik rutin, 11 soru tipinin her biri için çözüm tekniği ve kelime
  çalışma yöntemi.

Doğrulanmış sınav yapısı (80 soru / 180 dakika / 5 şık / yanlış doğruyu götürmez):

| Aralık | Bölüm | Soru |
| --- | --- | --- |
| 1–6 | Kelime bilgisi | 6 |
| 7–16 | Dilbilgisi | 10 |
| 17–26 | Cloze test (2 parça × 5) | 10 |
| 27–36 | Cümle tamamlama | 10 |
| 37–42 | Çeviri (her iki yön) | 6 |
| 43–62 | Okuma parçaları (5 parça × 4) | 20 |
| 63–67 | Diyalog tamamlama | 5 |
| 68–71 | Anlamca en yakın cümle | 4 |
| 72–75 | Paragraf tamamlama | 4 |
| 76–80 | Anlam bütünlüğünü bozan cümle | 5 |

---

## Uygulama ne yapıyor

**Panel** — İlk girişte 23 soruluk tanı testi. Tanı testi bir ölçümdür: çözümler soru sırasında
gösterilmez, oturum sonunda topluca açılır. Sonuç; program uzunluğunu, zayıf bölümleri ve tahmini
puanı belirler.

**Çalış**
- *Adaptif pratik* — zayıflık × sınav ağırlığı × tekrar zamanı × zorluk uyumu × tazelik ile
  ağırlıklandırılmış seçim. Cloze ve okuma soruları parçasıyla birlikte, blok hâlinde gelir.
- *Konu bazlı çalışma* — tek bir konudan 10 soru.
- *Deneme sınavı* — 80 soru, 180 dakika geri sayım, resmî sıraya sadık, soru haritalı; çözümler
  sınav bitince açılır, puan `doğru × 1,25` ile hesaplanır.
- *Tekrar oturumları* — yanlış yaptıklarınız ve yıldızladıklarınız.

**İlerleme** — bölüm bazlı doğruluk ve süre, sınav projeksiyonu, konu ustalık ızgarası, puan
getirisine göre öncelik sırası, deneme geçmişi.

**Plan** — tanı sonucuna ve sınav tarihine göre üretilen haftalık program, hedef puan için bölüm
bazlı doğru dağılımı, günlük rutin şablonu.

**Konular** — 25 konunun her biri için anlatım notları ve o konudan doğrudan pratik başlatma.

**Soru bankası** — banka dökümü ve kendi sorularınızı JSON ile ekleme/dışa aktarma.

### Açıklamalı çözümler

Her sorunun çözümü dört parçadan oluşur; amaç "cevap C" demek değil, doğru cevaba giden yolu
göstermektir:

1. **Nasıl yaklaşılır** — o soru tipinde izlenecek adımlar (önce ne okunur, neye bakılır).
2. **Doğru cevap neden doğru** — metinden/cümleden kanıtla.
3. **Her yanlış şık neden yanlış** — dört çeldiricinin dördü de tek tek açıklanır.
4. **Kural + çeviri + kelime notları + sınav ipucu.**

### Zayıf konuyu kapatan döngü

Pratik modunda bir soruyu yanlış yaptığınızda çözüm hemen açılır ve altında
**"+ 2 takviye sorusu ekle"** çıkar. Takviye seçimi şu sırayı izler: aynı konudan parçaya bağlı
olmayan bir tık daha kolay soru → aynı/üst zorlukta soru → aynı konudan **başka** bir parçaya ait
soru → aynı soru tipinden benzer beceriyi ölçen soru. Oturumda zaten bulunan sorular dışlanır.

Arka planda her konu için üstel ağırlıklı doğruluk (EWMA, α = 0,3) ve Leitner kutusu
(0/1/3/7/16/35 gün) tutulur; ustalık yüzdesi `doğruluk × maruziyet` ile ölçülür, yani bir konuda
tek doğru cevap sizi %100 yapmaz.

---

## Soru bankası ve telif

| | |
| --- | --- |
| Toplam | **145 özgün soru**, 12 okuma/cloze parçası, 25 konu |
| Alan dağılımı | Okuma parçalarının 5'i fen, 2'si sağlık, 2'si sosyal; profilde seçtiğiniz alanın parçaları seçimde öne çıkarılır |
| Kapsam | 11 soru tipinin hepsi; her bölümde en az bir tam deneme kadar soru |

ÖSYM her sınavın yalnızca **%10'unu** kamuya açar ve kitapçıkların üzerinde çoğaltma ve yayma
yasağı bulunur. Bu yüzden uygulamaya **hiçbir ÖSYM sorusu kopyalanmadı**; kitapçıktan yalnızca
sınavın *yapısı* (soru sayısı, süre, tipler, numara aralıkları, yönergeler) doğrulandı ve aynı
formatta özgün sorular yazıldı.

Kendi materyalinizi eklemek isterseniz **Soru bankası** sekmesinden JSON olarak aktarabilirsiniz;
"Örnek şablonu doldur" düğmesi beklenen biçimi kutuya yazar. Eklenen sorular doğrulamadan geçer,
adaptif seçime ve deneme sınavına dahil olur ve yalnızca sizin tarayıcınızda kalır.

### Banka denetimi

```powershell
npm run validate
```

Her soruda 5 şık, geçerli cevap, tanımlı konu, parça bağı ve **her yanlış şık için gerekçe**
bulunduğunu denetler; banka dökümünü sınavdaki soru sayılarıyla yan yana yazar ve **cevap
dağılımını** tipe göre tablolar — bir soru tipinde cevaplar tek bir şıkta kümelenirse uyarır,
çünkü böyle bir banka konuyu değil örüntüyü öğretir. Eksik varsa
çıkış kodu 1 döner.

---

## Teknik

Vite 7 · React 19 · TypeScript (strict) · Tailwind CSS 4 · Zustand (persist)

```
docs/            sınav analizi ve eğitim planı
scripts/         banka denetim betiği
src/
  data/
    examBlueprint.ts   resmî sınav yapısı, puan dönüşümü
    topics.ts          25 konuluk taksonomi + anlatım notları
    questions/         soru bankası (tipe göre dosyalar)
  engine/
    mastery.ts         EWMA + Leitner ustalık modeli
    selector.ts        adaptif seçim, takviye soruları, deneme kurucu
    scoring.ts         istatistik, puan projeksiyonu, plan üretimi
    validate.ts        içe aktarılan soruların doğrulaması
  components/          soru görünümü, oturum yürütücü, arayüz parçaları
  pages/               panel, çalış, ilerleme, plan, konular, soru bankası
  store/useStore.ts    kalıcı durum (localStorage)
```

Verilerinizi sıfırlamak için Panel sekmesinin altındaki **"Tüm ilerlemeyi sıfırla"** düğmesini
kullanabilirsiniz.
