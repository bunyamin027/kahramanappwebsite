// Uygulamaların kodundan ve mağaza kayıtlarından çıkarıldı (27 Aralık 2026).
// Bir uygulamaya hesap, reklam, istatistik veya yeni bir hizmet eklenince burası da değişmeli.

type Metin = {
  ad: string;
  ozet: string;
  bilgiler: string[];
  /** Verinin gittiği hizmetler: [hizmet, ne için] */
  hizmetler?: [string, string][];
};

export type Uygulama = { id: string; tr: Metin; en: Metin };

export const uygulamalar: Uygulama[] = [
  {
    id: "dayzero",
    tr: {
      ad: "DayZero",
      ozet: "Geri sayım ve görev uygulaması. Hesap, reklam ve kullanım istatistiği yoktur.",
      bilgiler: [
        "Etkinlikleriniz, görevleriniz ve eklediğiniz fotoğraflar yalnızca cihazınızda saklanır.",
        "İzin verirseniz takviminizdeki etkinlikleri içe aktarmak için takviminize, fotoğraf eklemek için kamera ve fotoğraflarınıza erişir. Bu bilgiler bize gönderilmez.",
      ],
    },
    en: {
      ad: "DayZero",
      ozet: "A countdown and task app. It has no accounts, ads or usage analytics.",
      bilgiler: [
        "Your events, tasks and the photos you add are stored only on your device.",
        "With your permission, it reads your calendar to import events and uses your camera and photos to attach pictures. None of this is sent to us.",
      ],
    },
  },
  {
    id: "edunote",
    tr: {
      ad: "EduNote AI",
      ozet: "Yapay zekâ destekli not ve çalışma uygulaması. Ücretsiz sürümde reklam vardır.",
      bilgiler: [
        "Hesap: e-posta adresiniz ve hesap kimliğiniz. Apple veya Google ile girişte adınız da alınabilir.",
        "Defterleriniz, çizimleriniz ve eklediğiniz dosyalar cihazınızda saklanır.",
        "Yapay zekâ özelliklerini kullandığınızda sorunuz, seçtiğiniz metin, belgenin metni veya görsel, yanıt üretmek için Google Gemini’ye gönderilir. Bu özelliklerde kişisel veya gizli bilgi paylaşmamanızı öneririz.",
        "Reklamlar için cihaz bilgileri, IP adresinden çıkarılan yaklaşık konum ve reklam etkileşimleri işlenir. Android’de reklam kimliği de kullanılabilir.",
        "Hesabınızı uygulamanın Ayarlar ekranından silebilirsiniz.",
      ],
      hizmetler: [
        ["Supabase", "Hesap ve giriş"],
        ["Google Gemini", "Yapay zekâ yanıtları"],
        ["Google AdMob", "Reklam"],
      ],
    },
    en: {
      ad: "EduNote AI",
      ozet: "An AI-assisted note-taking and study app. The free version shows ads.",
      bilgiler: [
        "Account: your email address and account ID. Signing in with Apple or Google may also provide your name.",
        "Your notebooks, drawings and the files you add are stored on your device.",
        "When you use AI features, your question, the text you select, the document’s text or the image is sent to Google Gemini to produce an answer. We recommend not sharing personal or confidential information in these features.",
        "For ads, device information, approximate location derived from your IP address and ad interactions are processed. On Android the advertising ID may also be used.",
        "You can delete your account in the app’s Settings screen.",
      ],
      hizmetler: [
        ["Supabase", "Account and sign-in"],
        ["Google Gemini", "AI answers"],
        ["Google AdMob", "Ads"],
      ],
    },
  },
  {
    id: "head2head",
    tr: {
      ad: "Head2Head (Kafa Kafaya)",
      ozet: "Arkadaşlarla oynanan kelime tahmin oyunu. Hesap ve reklam yoktur.",
      bilgiler: [
        "Hareket sensörü, telefonu eğerek oynamanız için yalnızca cihazınızda kullanılır.",
        "Kullanım istatistikleri: açılan ekranlar, oynanan deste ve skor ile cihaz bilgileri.",
        "Uygulama çökerse hata kaydı ve cihaz bilgileri.",
        "Satın alma: isimsiz kullanıcı kimliği ve satın alma geçmişi.",
      ],
      hizmetler: [
        ["Google Firebase (Analytics, Crashlytics)", "Kullanım istatistikleri ve çökme kayıtları"],
        ["RevenueCat", "Satın almanın doğrulanması"],
      ],
    },
    en: {
      ad: "Head2Head (Kafa Kafaya)",
      ozet: "A word guessing party game. It has no accounts or ads.",
      bilgiler: [
        "The motion sensor is used only on your device, so you can play by tilting the phone.",
        "Usage analytics: screens opened, deck played and score, along with device information.",
        "If the app crashes: the error report and device information.",
        "Purchases: an anonymous user ID and purchase history.",
      ],
      hizmetler: [
        ["Google Firebase (Analytics, Crashlytics)", "Usage analytics and crash reports"],
        ["RevenueCat", "Purchase verification"],
      ],
    },
  },
  {
    id: "juiceling",
    tr: {
      ad: "Juiceling",
      ozet: "Şarj animasyonu uygulaması. Hesap yoktur. Ücretsiz sürümde isteğe bağlı ödüllü reklam vardır.",
      bilgiler: [
        "Pil düzeyi ve şarj durumu animasyonu, araç takımlarını ve bildirimleri göstermek için cihazınızda kullanılır.",
        "Kullanım istatistikleri: seçilen dünya, tanıtım adımları, şarjın başlangıç ve bitiş yüzdesi ile süresi, satın alma adımları, cihaz bilgileri ve IP adresinden çıkarılan yaklaşık konum.",
        "Reklamlar için cihaz bilgileri, yaklaşık konum, reklam etkileşimleri ve reklam kimliği işlenir. iPhone’da reklam kimliği yalnızca izin verirseniz kullanılır.",
        "Satın alma: isimsiz kullanıcı kimliği ve satın alma geçmişi.",
      ],
      hizmetler: [
        ["Google Firebase (Analytics, Remote Config)", "Kullanım istatistikleri ve uygulama ayarları"],
        ["Google AdMob", "Reklam"],
        ["RevenueCat", "Aboneliğin doğrulanması"],
      ],
    },
    en: {
      ad: "Juiceling",
      ozet: "A charging animation app. It has no accounts. The free version offers optional rewarded ads.",
      bilgiler: [
        "Battery level and charging state are used on your device to show the animation, widgets and notifications.",
        "Usage analytics: selected world, onboarding steps, the start and end percentage and duration of a charge, purchase steps, device information and approximate location derived from your IP address.",
        "For ads, device information, approximate location, ad interactions and the advertising ID are processed. On iPhone the advertising ID is used only with your permission.",
        "Purchases: an anonymous user ID and purchase history.",
      ],
      hizmetler: [
        ["Google Firebase (Analytics, Remote Config)", "Usage analytics and app configuration"],
        ["Google AdMob", "Ads"],
        ["RevenueCat", "Subscription verification"],
      ],
    },
  },
  {
    id: "ne-yesek",
    tr: {
      ad: "Ne Yesek",
      ozet: "Yemek önerisi uygulaması. Hesap, reklam ve kullanım istatistiği yoktur.",
      bilgiler: [
        "Favorileriniz, geçmişiniz ve dil seçiminiz yalnızca cihazınızda saklanır.",
        "Yemek fotoğrafları Unsplash sunucularından yüklenir. Bu sırada Unsplash IP adresinizi görebilir.",
      ],
      hizmetler: [["Unsplash", "Yemek fotoğraflarının yüklenmesi"]],
    },
    en: {
      ad: "Ne Yesek",
      ozet: "A meal suggestion app. It has no accounts, ads or usage analytics.",
      bilgiler: [
        "Your favorites, history and language choice are stored only on your device.",
        "Food photos are loaded from Unsplash servers, which can see your IP address when this happens.",
      ],
      hizmetler: [["Unsplash", "Loading food photos"]],
    },
  },
  {
    id: "ninniai",
    tr: {
      ad: "NinniAI",
      ozet: "Ebeveynler için bebek uykusu ve ninni uygulaması. Hesap, reklam ve kullanım istatistiği yoktur.",
      bilgiler: [
        "Bebeğinizin adı, doğum tarihi, isteğe bağlı fotoğrafı ve uyku kayıtları yalnızca cihazınızda saklanır. Bu bilgileri göremeyiz.",
        "Bildirimler cihazınızda oluşturulur.",
      ],
    },
    en: {
      ad: "NinniAI",
      ozet: "A baby sleep and lullaby app for parents. It has no accounts, ads or usage analytics.",
      bilgiler: [
        "Your baby’s name, date of birth, optional photo and sleep records are stored only on your device. We cannot see them.",
        "Notifications are created on your device.",
      ],
    },
  },
  {
    id: "sehir-taksi",
    tr: {
      ad: "Şehir Taksi (City Taxi Simulator)",
      ozet: "Taksi sürüş oyunu. Hesap yoktur. İsteğe bağlı ödüllü reklam vardır.",
      bilgiler: [
        "Oyun kaydınız ve ayarlarınız cihazınızda saklanır. Oyun, bulunduğunuz yeri GPS ile okumaz.",
        "Reklamlar için cihaz bilgileri, IP adresinden çıkarılan yaklaşık konum, reklam etkileşimleri ve reklam kimliği işlenir. iPhone’da izin vermezseniz kişiselleştirilmemiş reklam gösterilir.",
        "Satın alma: isimsiz kullanıcı kimliği ve satın alma geçmişi.",
      ],
      hizmetler: [
        ["Google AdMob", "Reklam"],
        ["RevenueCat", "Satın almanın doğrulanması"],
      ],
    },
    en: {
      ad: "City Taxi Simulator (Şehir Taksi)",
      ozet: "A taxi driving game. It has no accounts. It offers optional rewarded ads.",
      bilgiler: [
        "Your saved game and settings are stored on your device. The game does not read your GPS location.",
        "For ads, device information, approximate location derived from your IP address, ad interactions and the advertising ID are processed. On iPhone, non-personalized ads are shown if you do not give permission.",
        "Purchases: an anonymous user ID and purchase history.",
      ],
      hizmetler: [
        ["Google AdMob", "Ads"],
        ["RevenueCat", "Purchase verification"],
      ],
    },
  },
  {
    id: "starweave",
    tr: {
      ad: "Starweave (Çizgi Bulmaca)",
      ozet: "Tek çizgi bulmaca oyunu. Hesap yoktur. Reklamlar satın alma ile kaldırılabilir.",
      bilgiler: [
        "Oyundaki ilerlemeniz ve ayarlarınız cihazınızda saklanır.",
        "Reklamlar için cihaz bilgileri, cihaz kimliği, IP adresinden çıkarılan yaklaşık konum ve reklam etkileşimleri işlenir.",
      ],
      hizmetler: [["Google AdMob", "Reklam"]],
    },
    en: {
      ad: "Starweave: One Line Puzzle",
      ozet: "A one-line puzzle game. It has no accounts. Ads can be removed with a purchase.",
      bilgiler: [
        "Your progress and settings are stored on your device.",
        "For ads, device information, a device identifier, approximate location derived from your IP address and ad interactions are processed.",
      ],
      hizmetler: [["Google AdMob", "Ads"]],
    },
  },
  {
    id: "startup-toolkit",
    tr: {
      ad: "Startup Toolkit",
      ozet: "Girişimciler için araç seti. Hesap, reklam ve kullanım istatistiği yoktur.",
      bilgiler: [
        "Proje bilgileriniz, araçlara yazdıklarınız ve favorileriniz yalnızca cihazınızda saklanır.",
        "Bunları Profil ekranındaki tüm verileri silme seçeneğiyle silebilirsiniz.",
      ],
    },
    en: {
      ad: "Startup Toolkit",
      ozet: "A set of tools for founders. It has no accounts, ads or usage analytics.",
      bilgiler: [
        "Your project details, what you enter in the tools and your favorites are stored only on your device.",
        "You can erase them with the delete all data option on the Profile screen.",
      ],
    },
  },
  {
    id: "zarfim",
    tr: {
      ad: "Zarfım (My Envelope)",
      ozet: "Zarf yöntemiyle bütçe takibi. Hesap açmadan da kullanılabilir. Ücretsiz sürümde reklam vardır.",
      bilgiler: [
        "Hesap açarsanız e-posta adresiniz, hesap kimliğiniz, dil ve para birimi seçiminiz.",
        "Hesapla kullanırken zarflarınız, harcama ve gelirleriniz, yazdığınız notlar sunucuda saklanır. Hesapsız kullanımda cihazınızda kalır.",
        "Kullanım istatistikleri: açılan ekranlar ile zarf, harcama veya gelir eklediğinizde tutar ve zarf ya da kategori adı. Ayrıca cihaz bilgileri ve IP adresinden çıkarılan yaklaşık konum.",
        "Reklamlar için cihaz bilgileri, yaklaşık konum, reklam etkileşimleri ve reklam kimliği işlenir. iPhone’da izin vermezseniz kişiselleştirilmemiş reklam gösterilir.",
        "Satın alma: hesap kimliğiniz veya isimsiz bir kimlik ile abonelik durumunuz.",
        "Hesabınızı uygulamanın Ayarlar ekranından silebilirsiniz.",
      ],
      hizmetler: [
        ["Supabase", "Hesap ve bütçe verilerinin saklanması"],
        ["Google Firebase Analytics", "Kullanım istatistikleri"],
        ["Google AdMob", "Reklam"],
        ["RevenueCat", "Aboneliğin doğrulanması"],
      ],
    },
    en: {
      ad: "My Envelope (Zarfım)",
      ozet: "Envelope budgeting. It can be used without an account. The free version shows ads.",
      bilgiler: [
        "If you create an account: your email address, account ID, language and currency choice.",
        "When you use an account, your envelopes, expenses, income and notes are stored on a server. Without an account they stay on your device.",
        "Usage analytics: screens opened and, when you add an envelope, expense or income, the amount and the envelope or category name. Also device information and approximate location derived from your IP address.",
        "For ads, device information, approximate location, ad interactions and the advertising ID are processed. On iPhone, non-personalized ads are shown if you do not give permission.",
        "Purchases: your account ID or an anonymous ID, and your subscription status.",
        "You can delete your account in the app’s Settings screen.",
      ],
      hizmetler: [
        ["Supabase", "Account and budget data storage"],
        ["Google Firebase Analytics", "Usage analytics"],
        ["Google AdMob", "Ads"],
        ["RevenueCat", "Subscription verification"],
      ],
    },
  },
  {
    id: "zikrify",
    tr: {
      ad: "Zikrify",
      ozet: "Zikir sayacı. Hesap, reklam ve kullanım istatistiği yoktur.",
      bilgiler: ["Sayımlarınız, hedefleriniz ve istatistikleriniz yalnızca cihazınızda saklanır."],
    },
    en: {
      ad: "Zikrify",
      ozet: "A dhikr counter. It has no accounts, ads or usage analytics.",
      bilgiler: ["Your counts, goals and statistics are stored only on your device."],
    },
  },
];
