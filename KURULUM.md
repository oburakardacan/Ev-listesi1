# Evin Listesi: kurulum (yaklaşık 30 dakika, bilgisayardan)

Gerekenler: bilgisayar, Google hesabı, Node.js (nodejs.org, LTS sürüm).

1. console.firebase.google.com → **Proje ekle** (Analytics’i kapatabilirsin). Proje kimliğini (PROJE_ID) not al.
2. **Build → Authentication → Başlayın → Anonim** giriş yöntemini etkinleştir.
3. **Build → Firestore Database → Veritabanı oluştur** → konum **europe-west1** → üretim modunda başlat.
4. **Proje ayarları (⚙) → Genel → Uygulamalarınız → Web (</>)** ekle. Çıkan değerleri `public/firebase-config.js` dosyasına yapıştır.
5. **Proje ayarları → Cloud Messaging → Web Push sertifikaları → Anahtar çifti oluştur.** Anahtarı aynı dosyada `vapidKey` yerine yapıştır.
6. Planı **Blaze**’e (kullandıkça öde) yükselt. Bildirimi gönderen fonksiyon için şart. İki kişilik kullanım ücretsiz kotada kalır; istersen bütçe uyarısı ekle.
7. Terminalde bu klasörün içinde:

```
npm install -g firebase-tools
firebase login
cd functions && npm install && cd ..
firebase deploy --project PROJE_ID
```

8. İki telefonda `https://PROJE_ID.web.app` adresini aç:
   - **Android:** Chrome → ⋮ → Uygulamayı yükle.
   - **iPhone (iOS 16.4+):** Safari → Paylaş → Ana Ekrana Ekle. Sonra uygulamayı ana ekrandaki simgeden aç.
9. Biriniz **Yeni liste oluştur**’a dokunsun, **Kodu eşine gönder** ile kodu yollasın. Diğeri **Katıl**’a kodu girsin. İkiniz de **Bildirimleri aç**’a dokunun.

## Notlar
- Ev kodu şifre gibidir: kodu bilen listeyi görür ve değiştirir. Kimseyle paylaşma.
- Firestore konumunu europe-west1 dışında seçtiysen `functions/index.js` içindeki `REGION` değerini aynı konuma çevir.
- İlk dağıtımda izin (Eventarc) hatası çıkarsa 5 dakika bekleyip `firebase deploy` komutunu tekrarla.
- Node sürümü hatası çıkarsa `functions/package.json` içindeki `"node"` değerini CLI’nin önerdiğine çevir.
- Hosting hatası çıkarsa konsolda **Build → Hosting → Başlayın**’a bas, sonra tekrar dene.
- Bildirim gelmiyorsa: `firebase functions:log` çıktısına bak. iPhone’da uygulamanın ana ekrandan açıldığından emin ol.
- Uygulama açıkken bildirim yerine ekranın üstünde bir uyarı çıkar. Kapalıyken telefona normal bildirim düşer.
