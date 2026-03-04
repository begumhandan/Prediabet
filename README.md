# PREDİABET - Mobil Sağlık Uygulaması

## 1. Proje Adı ve Açıklaması
**PREDİABET**, prediyabet (gizli şeker) riski taşıyan veya teşhisi konmuş bireylerin sağlık durumlarını takip etmelerini, bilinçlenmelerini ve sağlıklı bir yaşam tarzı sürmelerini desteklemek amacıyla geliştirilmiş kapsamlı bir mobil sağlık uygulamasıdır. 

**Uygulama Temel Özellikleri ve Kullanım Amaçları:**

- **📊 Vücut Kitle İndeksi (VKİ) Hesaplama ve Takip:** Kullanıcının boy ve kilo verilerine dayanarak VKİ değerini hesaplar. Bu özellik, kişilerin riskli kilo gruplarında olup olmadığını fark etmesine ve ideal kilo standartlarına ulaşma hedefini belirlemelerine yarar.
- **⚕️ Risk Değerlendirme Testleri (Örn: FINDRISK):** Bilimsel geçerliliği olan diyabet risk anketlerini içerir. Kullanıcıların verdikleri cevaplara göre onlara bir risk skoru çıkarır ve olası bir şeker hastalığı veya prediyabet tehlikesine karşı erken uyarıda bulunur.
- **👣 Adımsayar (Günlük Aktivite Takibi):** Fiziksel hareketliliği artırmayı teşvik etmek için günlük adım sayısını takip eder ve belirlenen günlük adım hedeflerine ulaşılmasını motive ederek aktif bir yaşam tarzı alışkanlığı kazandırır.
- **🍽️ Besin ve Kalori Takibi:** Kullanıcıların öğünlerini uygulamaya girerek gün içinde aldıkları toplam **Kalori (kcal)** ve **Şeker (g)** miktarını ölçmelerine yardımcı olur. Şeker alımının sınırlandırılması prediyabette kritik olduğundan bu özellik zararlı karbonhidrat/şeker alımına karşı bireyi bilinçlendirir.
- **📈 Görsel İstatistikler:** Geçmiş anket sonuçlarını, güncel kilo değişimlerini ve besin verilerini anlaşılır grafiklerle (ör. Line Chart) gösterir. Kullanıcının önceki duruma göre ne kadar gelişme/ilerleme kaydettiğini somut olarak analiz etmesini sağlar.
- **💬 Uzmana Sor:** Sağlık profesyonellerine (doktor, diyetisyen vb.) uygulama üzerinden direkt soru sormaya ve mesajlaşmaya olanak tanıyan özel bir arayüzdür. Kullanıcının sağlığı hakkındaki kafa karışıklıklarını güvenilir bir uzmanın önerisiyle hızlıca gidermesine yardımcı olur.
- **📚 Bilgi Bankası ve Kılavuzlar:** Prediyabet nedir, doğru egzersiz nasıl yapılır ve diyabet dostu beslenme nasıl olmalıdır gibi konularda güvenilir içerikler barındırır. Web aramalarındaki bilgi kirliliğini önleyerek doğru bilinçlendirmeyi sağlar.

## 2. Yerelde Nasıl Çalıştıracağım?

Bu proje **React Native** ve **Expo** fremawork'ü kullanılarak geliştirilmiştir. Projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları sırasıyla inceleyiniz.

### Gereksinimler
- **Node.js**: (v18 veya üzeri)
- **Git**
- **Expo CLI**
- Uygulamayı emülatörde denemek için **Android Studio** (Android) veya **Xcode** (iOS / yalnızca macOS)

### Adım Adım Çalıştırma Talimatları (Expo Go ile)

1. **Projeyi Klonlayın:**
   ```bash
   git clone https://github.com/[KULLANICI_ADINIZ]/[REPO_ADINIZ].git
   cd [REPO_ADINIZ]
   ```

2. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

3. **Uygulamayı Başlatın:**
   ```bash
   npx expo start
   ```
   *Bu komut, metro bundler'ı başlatır ve terminalde bir QR kod gösterir. Ağınızdaki fiziksel cihazınıza **Expo Go** uygulamasını indirerek bu QR kodu okutabilir veya `a` tuşuna basarak cihazınızda kurulu ve açık olan Android Emulator'de uygulamayı görüntüleyebilirsiniz.*

### Android Studio'da Çalıştırma ve Expo Prebuild (Native Kodlar)

Projeyi doğrudan native Android kodlarıyla Android Studio üzerinden çalıştırmak veya derlemek isterseniz aşağıdaki adımları takip edin:

1. **Native Cihaz Klasörlerini Oluşturun:**
   ```bash
   npx expo prebuild
   ```
   *Bu komut Expo ortamından çıkarak, projenizin ana dizininde `android` (ve Mac kullanıyorsanız `ios`) isimli platform bazlı klasörleri oluşturur.*

2. **Android Studio'yu Açın:**
   - Android Studio'yu başlatın ve **"Open" (Aç)** seçeneğine tıklayın.
   - Projenizin içerisinde `npx expo prebuild` ile yeni oluşturulan **`android`** klasörünü seçip açın.

3. **Gradle Senkronizasyonu ve Çalıştırma:**
   - Android Studio proje dosyalarınızı indeksleyecek ve Gradle Sync işlemini başlatacaktır. Alt kısımda işlemlerin başarıyla tamamlandığından emin olun.
   - Üst araç çubuğunda bulunan cihaz menüsünden bir **Android Virtual Device (AVD)** (sanal cihaz) veya USB hata ayıklama modu açık bir fiziksel Android cihazınızı seçin.
   - Yeşil **"Run" (Play/Çalıştır)** butonuna basarak uygulamayı cihazınızda doğrudan derleyip açabilirsiniz.

## 3. Uygulama Videosu

### Youtube video
[https://www.youtube.com/shorts/bdlrJiTQSqE]

## 4. APK Kurulum Dosyası

Bu uygulama tam bir mobil proje olduğu için .apk uzantılı kurulum dosyasına sahiptir. Expo EAS (Expo Application Services) kullanılarak doğrudan Android telefonlara indirilebilir hale getirilmiştir.

Derlenmiş en güncel Android APK Dosyasına ulaşmak ve indirmek için [Buraya Tıklayın](https://expo.dev/accounts/begummmm/projects/Prediabet/builds/393a3886-c3f9-424e-ba1d-9b19cf0c25dd). (Linke gittiğinizde "Download" veya "Install" butonuna basarak telefonunuza kurabilirsiniz).

---

## Proje Klasör Yapısı ve Mimarisi

Daha sonra projeyi geliştirmek veya incelemek isteyenler için, projenin mevcut dosya/klasör dizin yapısı standart `create-expo-app` layout'una uygun olarak aşağıdaki şekilde yapılandırılmıştır:
```text
📦 PREDİABET
 ┣ 📂 app                   # Sayfaların barındığı bölge (Expo Router file-based routing kullanılmıştır)
 ┣ 📂 assets                # Uygulama ikonları, resimler ve font dosyaları
 ┣ 📂 components            # Sayfalarda tekrar tekrar kullanılabilen ortak bileşenler (Card, Button, Modal vb.)
 ┣ 📂 constants             # Tema ayarları, renk paleti (Colors.ts) ve statik sabitler
 ┣ 📂 hooks                 # Yeniden kullanılabilir React Hook fonksiyonları
 ┣ 📂 store                 # Zustand veya context tabanlı global durum (State) yönetimi
 ┣ 📜 app.json              # Expo konfigürasyon ve meta verileri (Uygulama adı, paket kimliği vb.)
 ┣ 📜 package.json          # Proje bağımlılıkları ve genel terminal komutları betikleri
 ┗ 📜 README.md             # Proje detayları ve çalıştırma talimatları
```
