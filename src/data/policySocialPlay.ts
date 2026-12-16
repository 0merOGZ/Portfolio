import type { Policy } from './policies';

export const socialPlayPolicy: Policy = {
  slug: 'SocialPlay',
  appName: 'Social Play',
  developer: 'OGZ Interactives',
  email: 'ogz.interactives@gmail.com',
  effectiveDate: { tr: "16 Aralık 2026", en: "16 December 2026" },
  tr: {
    meta: {
      appLabel: "Uygulama Adı",
      developerLabel: "Geliştirici / Yayıncı",
      updatedLabel: "Yürürlük ve Son Güncelleme Tarihi",
      contactLabel: "E-posta",
      updated: "16 Aralık 2026",
    },
    intro: [
      "Social Play (\"uygulama\"), OGZ Interactives (\"biz\") tarafından geliştirilen, tek telefonla yüz yüze oynanan bir parti oyunları uygulamasıdır. Bu politika Android ve iOS sürümlerinde hangi verilerin neden işlendiğini ve seçeneklerini anlatır.",
    ],
    sections: [
      {
        title: "Kısaca",
        bullets: [
          "Hesap açman gerekmez. E-posta, telefon numarası ya da doğum tarihi istemeyiz.",
          "Yazdığın oyuncu adları ve oyun geçmişin telefonunda kalır; bizim sunucumuza gönderilmez. Böyle bir sunucumuz yok.",
          "Reklamları Google AdMob gösterir ve bunun için bazı cihaz verilerini işler. Yalnız kişiselleştirilmemiş reklam isteriz.",
          "Satın almaları Google Play ya da App Store yürütür, RevenueCat doğrular. Kart bilgin bize ulaşmaz.",
          "Uygulama hata verirse teknik bir hata raporu GlitchTip'e gider. Raporda oyuncu adları ve oyunda yazdıkların yer almaz.",
          "Uygulama kamera, mikrofon, rehber, fotoğraf ya da GPS konumu izni istemez.",
        ],
      },
      {
        title: "1. Telefonunda saklanan veriler",
        paragraphs: [
          "Uygulamanın çalışması için şunlar yalnız cihazındaki kayıt dosyasında tutulur:",
        ],
        bullets: [
          "Yazdığın oyuncu adları, takma adlar, seçilen renk ve simgeler, kayıtlı arkadaş grupları",
          "Son 20 maç ve son 20 oyun raporu: oynayanlar, puanlar, kazanan, tarih ve süre",
          "İstatistikler, rozetler, rekorlar ve favori oyunlar",
          "Kendi hazırladığın kart listeleri ve kaydettiğin çark seçenekleri",
          "Dil, ses, görünüm ve oyun ayarların, daha önce gördüğün kartlar",
          "Satın aldığın ürünlerin bilgisi (internet yokken de açık kalsın diye)",
        ],
        after: [
          "Oyun sırasında yazdığın cevaplar, sorular ve çizimler yalnız o maç boyunca bellekte durur. Tek istisna: Doğruluk mu Cesaret mi oyununda grubun en yüksek puan verdiği soru ya da görev, sen yazmış olsan bile oyun raporunda saklanır. Gerçek ad yazmak zorunda değilsin, takma ad da kullanabilirsin. Başkasının adını yazmadan önce onun da haberi olsun.",
          "Telefonunda yedekleme açıksa Google ya da Apple, uygulamanın kayıt dosyasını senin kendi bulut yedeğine ekleyebilir. Bu yedeğe biz erişemeyiz; telefonunun yedekleme ayarlarından kapatabilirsin.",
        ],
      },
      {
        title: "2. Hareket sensörü",
        paragraphs: [
          "Alında Kelime oyununda telefonu eğme hareketini algılamak için ivmeölçer kullanılır. Bu veri yalnız oyun sırasında anlık okunur; kaydedilmez ve gönderilmez.",
        ],
      },
      {
        title: "3. Reklamlar (Google AdMob)",
        paragraphs: [
          "Uygulama maç aralarında geçiş reklamı gösterebilir. Ayrıca bir özelliği denemek ya da reklamsız süre kazanmak için isteğe bağlı video reklam sunabilir. AdMob şu verileri otomatik olarak toplayabilir:",
        ],
        bullets: [
          "IP adresi (yaklaşık konumunu tahmin etmek için kullanılabilir)",
          "Reklam kimliği ve benzeri cihaz tanımlayıcıları",
          "Uygulamayı açma, reklama dokunma ve video izleme gibi etkileşimler",
          "Açılış süresi ve takılma gibi performans ve tanılama bilgileri",
        ],
        after: [
          "Google bu verileri reklam göstermek, ölçmek, analiz etmek ve sahteciliği önlemek için kullanır. iOS'ta uygulama takip izni istemez, bu yüzden Apple reklam kimliğine erişmez.",
          "Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre gibi izin gereken yerlerde reklamlardan önce Google'ın izin formu gösterilir. Seçimini Ayarlar içindeki \"Reklam gizlilik seçenekleri\" satırından değiştirebilirsin; bu satır yalnız izin gereken yerlerde görünür.",
          "Reklamsız ürününü alanlara geçiş reklamı gösterilmez. İsteğe bağlı video reklam sunulan bir ekranı açarlarsa reklam hizmeti yine başlayabilir.",
        ],
        link: { label: "Google'ın açıklaması", url: "https://policies.google.com/technologies/ads" },
      },
      {
        title: "4. Satın almalar (Google Play, App Store ve RevenueCat)",
        paragraphs: [
          "Ödemeyi Google Play ya da App Store alır. Kart ve fatura bilgilerin bize ya da RevenueCat'e ulaşmaz. RevenueCat, satın almayı doğrulamak ve \"Satın alımları geri yükle\" özelliğini çalıştırmak için şunları işler:",
        ],
        bullets: [
          "Rastgele üretilen anonim bir kullanıcı kimliği",
          "Satın alma geçmişi: ürün, tarih ve mağaza işlem kaydı",
          "IP adresinden çıkarılan ülke ile cihaz ve uygulama sürümü gibi teknik bilgiler",
        ],
        after: [
          "Bu bağlantı uygulama açılırken satın almalarını kontrol etmek için kurulur; bir şey satın almamış olsan da anonim kimlik oluşabilir.",
        ],
        link: { label: "RevenueCat'in politikası", url: "https://www.revenuecat.com/privacy" },
      },
      {
        title: "5. Hata raporları (GlitchTip)",
        paragraphs: [
          "Uygulamada beklenmedik bir hata ya da çökme olursa, sorunu bulup düzeltebilmemiz için hata takip hizmeti GlitchTip'e otomatik bir rapor gönderilir. Raporda şunlar bulunabilir:",
        ],
        bullets: [
          "Hatanın türü ve kodda oluştuğu yer",
          "Cihaz modeli, işletim sistemi ve uygulama sürümü, dil, boş bellek gibi teknik durum bilgileri",
          "Uygulama kurulumuna özel rastgele bir kimlik; adını ya da hesabını içermez",
        ],
        after: [
          "Açılış süresi gibi performans ölçümleri de kullanımların yaklaşık yüzde birinde gönderilir. Her internet bağlantısında olduğu gibi GlitchTip sunucusu IP adresini görebilir. Oyuncu adları, oyunda yazdıkların ve ekran görüntüleri rapora eklenmez.",
        ],
        link: { label: "GlitchTip'in politikası", url: "https://glitchtip.com/legal/privacy" },
      },
      {
        title: "6. Senin başlattığın paylaşımlar",
        paragraphs: [
          "Parti sonucunu görsel olarak paylaşırsan görsel, seçtiğin uygulamaya gönderilir. Görsel önce telefonunun geçici klasöründe oluşturulur. Görselde oyuncu adları olabilir; paylaşmadan önce adların nasıl görüneceğini seçebilirsin. Sonrasında seçtiğin uygulamanın politikası geçerlidir.",
        ],
      },
      {
        title: "7. Verileri neden işliyoruz",
        bullets: [
          "Oyunu çalıştırmak, kayıtlarını ve satın aldığın ürünleri sunmak için (seninle aramızdaki hizmet ilişkisi)",
          "İznin gereken yerlerde reklam göstermek için (açık rızan)",
          "Uygulamayı reklamla ücretsiz sunmak, hataları düzeltmek ve sahteciliği önlemek için (meşru menfaat, yasanın izin verdiği yerlerde)",
        ],
        after: [
          "Kişisel verilerini para karşılığı satmayız. Uygulamada ayrı bir kullanım analizi hizmeti yoktur. Google, RevenueCat ve GlitchTip verileri ABD dahil başka ülkelerdeki sunucularda işleyebilir. Bu hizmetlere giden veriler aktarım sırasında şifrelenir.",
        ],
      },
      {
        title: "8. Saklama ve silme",
        bullets: [
          "Bir oyuncunun istatistiğini silmek için: Oyuncular ekranında adın yanındaki menüden \"İstatistiğini sil\". Adın geçtiği maç geçmişi ve raporlar bununla silinmez.",
          "Tüm istatistiği silmek için: Ayarlar, \"Tüm istatistiği sıfırla\".",
          "Geçmiş ve raporlar dahil her şeyi silmek için: telefonunun ayarlarından uygulamanın verilerini temizle ya da uygulamayı kaldır. Bulut yedeğin varsa onu da telefonunun yedekleme ayarlarından sil.",
          "Reklam kimliğini telefonunun ayarlarından sıfırlayabilir ya da silebilirsin.",
          "RevenueCat'teki anonim satın alma kaydının silinmesini bizden isteyebilirsin. Kaydı bulabilmemiz için mağaza sipariş numaranı yazman gerekir. Mağazanın kendi satın alma kaydı Google ya da Apple'da kalır.",
        ],
        after: [
          "AdMob, RevenueCat ve GlitchTip'teki kayıtların ne kadar tutulduğu bu şirketlerin politikalarına bağlıdır.",
        ],
      },
      {
        title: "9. Haklarının kullanımı",
        paragraphs: [
          "Yaşadığın yere göre (KVKK, GDPR ve benzeri yasalar) verilerin hakkında bilgi isteme, düzeltme, silme, itiraz etme ve verdiğin izni geri çekme hakkın vardır. Bunun için bize yazabilirsin. Yaşadığın ülkenin veri koruma kurumuna da başvurabilirsin; Türkiye'de bu kurum Kişisel Verileri Koruma Kurumu'dur.",
        ],
      },
      {
        title: "10. Çocuklar",
        paragraphs: [
          "Uygulama 13 yaş ve üzeri içindir ve çocuklara yönelik değildir. 13 yaşından küçük çocuklardan bilerek kişisel veri toplamayız. Böyle bir durum fark edersen bize yaz, elimizdeki veriyi silelim.",
        ],
      },
      {
        title: "11. Değişiklikler",
        paragraphs: [
          "Politika değişirse yeni hâli burada yayınlanır ve üstteki tarih güncellenir.",
        ],
      },
      {
        title: "12. İletişim",
        paragraphs: [
          "Geliştirici: OGZ Interactives",
          "E-posta: ogz.interactives@gmail.com",
        ],
      },
    ],
  },
  en: {
    meta: {
      appLabel: "App Name",
      developerLabel: "Developer / Publisher",
      updatedLabel: "Effective & Last Updated Date",
      contactLabel: "Email",
      updated: "16 December 2026",
    },
    intro: [
      "Social Play (the \"app\") is a collection of face-to-face party games played on one phone, developed by OGZ Interactives (\"we\", \"us\"). This policy explains what data the Android and iOS versions process, why, and the choices you have.",
    ],
    sections: [
      {
        title: "In short",
        bullets: [
          "No account is needed. We do not ask for your email, phone number or date of birth.",
          "The player names you type and your game history stay on your phone. They are not sent to a server of ours, because we do not run one.",
          "Ads are shown by Google AdMob, which processes some device data to do so. We only request non-personalized ads.",
          "Purchases are handled by Google Play or the App Store and verified by RevenueCat. We never receive your card details.",
          "If the app runs into an error, a technical error report is sent to GlitchTip. It does not include player names or anything you type in a game.",
          "The app does not ask for access to your camera, microphone, contacts, photos or GPS location.",
        ],
      },
      {
        title: "1. Data stored on your phone",
        paragraphs: [
          "To make the app work, the following is kept only in a save file on your device:",
        ],
        bullets: [
          "Player names or nicknames you type, chosen colours and symbols, and saved friend groups",
          "The last 20 matches and the last 20 game reports: players, scores, winner, date and duration",
          "Statistics, badges, records and favourite games",
          "Card lists you create yourself and wheel options you save",
          "Your language, sound, display and game settings, and which cards you have already seen",
          "Which products you own (so they keep working offline)",
        ],
        after: [
          "Answers, questions and drawings you enter during a game are kept in memory only during that match. The one exception: in Truth or Dare, the question or dare your group rates highest is kept in the game report, even if you wrote it yourself. You do not have to use real names; nicknames work too. Please let people know before you enter their name.",
          "If backup is turned on, Google or Apple may include the app's save file in your own cloud backup. We cannot access that backup, and you can turn it off in your phone's backup settings.",
        ],
      },
      {
        title: "2. Motion sensor",
        paragraphs: [
          "Forehead Guess uses the accelerometer to detect when you tilt the phone. The reading is used live during the game only; it is never stored or sent anywhere.",
        ],
      },
      {
        title: "3. Ads (Google AdMob)",
        paragraphs: [
          "The app may show full-screen ads between matches. It may also offer an optional video ad that lets you try a feature or earn ad-free time. AdMob may automatically collect:",
        ],
        bullets: [
          "IP address (which may be used to estimate your approximate location)",
          "Advertising ID and similar device identifiers",
          "Interactions such as opening the app, tapping an ad or watching a video",
          "Performance and diagnostic information such as launch time and hang rate",
        ],
        after: [
          "Google uses this data to show and measure ads, for analytics and to prevent fraud. On iOS the app does not ask for permission to track you, so it does not access Apple's advertising identifier.",
          "Where consent is required, such as the European Economic Area, the United Kingdom and Switzerland, Google's consent form is shown before any ads. You can change your choice under \"Ad privacy options\" in Settings; that row only appears where consent is required.",
          "If you buy the ad-free product, full-screen ads between matches are not shown. The ad service may still start if you open a screen that offers an optional video ad.",
        ],
        link: { label: "Google's explanation", url: "https://policies.google.com/technologies/ads" },
      },
      {
        title: "4. Purchases (Google Play, App Store and RevenueCat)",
        paragraphs: [
          "Payments are taken by Google Play or the App Store. Your card and billing details never reach us or RevenueCat. To verify purchases and make \"Restore purchases\" work, RevenueCat processes:",
        ],
        bullets: [
          "A randomly generated, anonymous user ID",
          "Purchase history: product, date and store transaction record",
          "The country derived from your IP address, and technical details such as device and app version",
        ],
        after: [
          "This connection is made when the app starts, to check your purchases. An anonymous ID may be created even if you have never bought anything.",
        ],
        link: { label: "RevenueCat's policy", url: "https://www.revenuecat.com/privacy" },
      },
      {
        title: "5. Error reports (GlitchTip)",
        paragraphs: [
          "If the app runs into an unexpected error or crashes, an automatic report is sent to the error tracking service GlitchTip so that we can find and fix the problem. A report may include:",
        ],
        bullets: [
          "The type of error and where in the code it happened",
          "Device model, operating system and app version, language, and technical details such as free memory",
          "A random ID for this installation of the app; it does not contain your name or account",
        ],
        after: [
          "Performance measurements such as launch time are also sent for about one percent of uses. As with any internet connection, the GlitchTip server can see your IP address. Player names, anything you type in a game and screenshots are not added to reports.",
        ],
        link: { label: "GlitchTip's policy", url: "https://glitchtip.com/legal/privacy" },
      },
      {
        title: "6. Sharing that you start",
        paragraphs: [
          "If you share a party result as a picture, it is sent to the app you pick. The picture is first created in your phone's temporary folder. It may contain player names; you can choose how names appear before sharing. After that, the policy of the app you picked applies.",
        ],
      },
      {
        title: "7. Why we process data",
        bullets: [
          "To run the game and provide your saves and purchases (our service relationship with you)",
          "To show ads where your permission is required (your consent)",
          "To offer the app for free with ads, fix errors and prevent fraud (legitimate interests, where the law allows)",
        ],
        after: [
          "We do not sell your personal data for money. The app contains no separate usage analytics service. Google, RevenueCat and GlitchTip may process data on servers in other countries, including the United States. Data sent to these services is encrypted in transit.",
        ],
      },
      {
        title: "8. Keeping and deleting data",
        bullets: [
          "To delete one player's statistics: on the Players screen, open the menu next to the name and choose \"Delete their stats\". This does not remove match history and reports that mention the name.",
          "To delete all statistics: Settings, \"Reset all statistics\".",
          "To delete everything, including history and reports: clear the app's data in your phone's settings or uninstall the app. If you have a cloud backup, delete it in your phone's backup settings as well.",
          "You can reset or delete your advertising ID in your phone's settings.",
          "You can ask us to delete your anonymous purchase record at RevenueCat. Please include your store order number so that we can find it. The store's own purchase record stays with Google or Apple.",
        ],
        after: [
          "How long AdMob, RevenueCat and GlitchTip keep their records depends on the policies of those companies.",
        ],
      },
      {
        title: "9. Your rights",
        paragraphs: [
          "Depending on where you live (GDPR, UK GDPR, KVKK, US state laws and similar), you may have the right to ask about your data, correct it, delete it, object to its use and withdraw consent. Contact us to use these rights. You can also complain to your local data protection authority.",
        ],
      },
      {
        title: "10. Children",
        paragraphs: [
          "The app is meant for people aged 13 and over and is not directed at children. We do not knowingly collect personal data from children under 13. If you believe this has happened, contact us and we will delete any data we hold.",
        ],
      },
      {
        title: "11. Changes",
        paragraphs: [
          "If this policy changes, the new version is published here and the date at the top is updated.",
        ],
      },
      {
        title: "12. Contact",
        paragraphs: [
          "Developer: OGZ Interactives",
          "Email: ogz.interactives@gmail.com",
        ],
      },
    ],
  },
};
