# PREDİABET - Mobil Sağlık Uygulaması

## 1. Proje Adı ve Açıklaması
**PREDİABET**, prediyabet (gizli şeker) riski taşıyan veya teşhisi konmuş bireylerin sağlık durumlarını takip etmelerini, bilinçlenmelerini ve sağlıklı bir yaşam tarzı sürmelerini desteklemek amacıyla geliştirilmiş kapsamlı bir mobil sağlık uygulamasıdır. 

**Öne Çıkan Özellikler:**
- **Kullanıcı Dostu Arayüz:** Sade, anlaşılır ve erişilebilir modern tasarım.
- **Sağlık Takibi:** Vücut Kitle İndeksi (VKİ) hesaplama, adım sayar entegrasyonu ve günlük kalori/şeker tüketimi takibi.
- **Risk Değerlendirmesi:** FINDRISK (Diyabet Risk Testi) ve benzeri anketlerle kullanıcıların güncel risk durumlarını analiz edip puanlama.
- **Uzman Desteği:** Kullanıcıların sorularını doğrudan uzmanlara iletebileceği interaktif haberleşme arayüzü.
- **Bilgilendirme ve Kılavuzlar:** Prediyabet hakkında detaylı içerikler ve sıkça sorulan sorulara (SSS) anlık erişim.
- **Kişiselleştirilmiş İstatistikler:** Geçmiş test sonuçlarının ve günlük tüketimin grafikler aracılığıyla görselleştirilmesi.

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

### Youtube liste dışı uygulama çalışıyorken çekilmiş kısa (max 1 dk) video
[Video Linki Buraya Gelecek]

## 4. APK/IPA Dosyaları

Aşağıdaki bağlantılardan uygulamanın en güncel kurulum dosyalarına ulaşabilirsiniz:

- **Android (APK):** [APK İndirme Linki Buraya Gelecek]
- **iOS (IPA):** [IPA İndirme Linki Buraya Gelecek] *(Not: Apple Developer hesabı ve TestFlight süreci gerektirir)*

> **Bilgilendirme Notu: Nasıl APK Oluşturulur?**
>
> Projeyi test etmek amaçlı APK formatına dönüştürmek için 2 farklı yol kullanabilirsiniz:
> 
> **1. Expo EAS (Bulut Tabanlı) Üzerinden:** 
> Terminale sırasıyla `npm install -g eas-cli` yazarak CLI aracını kurun. Ardından `eas login` ile Expo hesabınıza giriş yapın. Son olarak `eas build -p android --profile preview` komutunu çalıştırın. Bulut üzerinde derleme tamamlandığında konsolda size bir APK indirme linki sunulacaktır.
>
> **2. Android Studio (Yerel Bilgisayar) Üzerinden:** 
> Projenizde `npx expo prebuild` komutunu çalıştırarak `android/` klasörünü oluşturun. Bu klasörü Android Studio üzerinde açın. Üst menü çubuğundan **Build > Build Bundle(s) / APK(s) > Build APK(s)** adımlarını takip edin. Derleme bittiğinde oluşturulan `.apk` dosyası bilgisayarınızın ilgili `android/app/build/...` dizinlerinde belirecektir.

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
