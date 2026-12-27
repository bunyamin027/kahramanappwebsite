"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import TeknoparkProjeGizlilik from "./TeknoparkProjeGizlilik";
import { uygulamalar } from "./uygulamalar";

const destek = "kahramandev01@gmail.com";
const baglanti = { color: "#00f0ff" };
const liste = {
  listStyleType: "disc",
  paddingLeft: "24px",
  marginTop: "8px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "8px",
};

// Bütün uygulamalar için geçerli bölümler. Uygulamaya özel bilgiler uygulamalar.ts dosyasındadır.
const ortak: { tr: [string, string[]]; en: [string, string[]] }[] = [
  {
    tr: [
      "Topladığımız bilgiler",
      [
        "Her uygulama farklı bilgi kullanır. Hangi uygulamanın neyi işlediği aşağıda, kendi başlığında yazar.",
        "Bazı uygulamalarımız hesap istemez ve yazdıklarınızı yalnızca cihazınızda tutar. Bu bilgileri göremeyiz. Cihaz yedekleriniz Apple veya Google’ın kurallarına tabidir.",
        "Bize e-posta yazarsanız adresinizi ve mesajınızı yanıt vermek için kullanırız.",
      ],
    ],
    en: [
      "Information we collect",
      [
        "Each app uses different information. What an app processes is listed under its own heading below.",
        "Some of our apps need no account and keep what you enter only on your device. We cannot see it. Your device backups are subject to Apple’s or Google’s terms.",
        "If you email us, we use your address and message to reply.",
      ],
    ],
  },
  {
    tr: [
      "Bilgileri ne için kullanıyoruz",
      [
        "Uygulamanın çalışması, hesabınız ve satın almalarınız, hataların bulunması, uygulamaların geliştirilmesi ve reklamlı uygulamalarda reklam gösterilmesi için kullanırız.",
      ],
    ],
    en: [
      "How we use information",
      [
        "We use it to run the app, manage your account and purchases, find errors, improve our apps and, in apps with ads, show ads.",
      ],
    ],
  },
  {
    tr: [
      "Ödemeler",
      [
        "Satın almaları ve abonelikleri Apple App Store veya Google Play yürütür. Kart bilgilerinizi görmeyiz.",
      ],
    ],
    en: [
      "Payments",
      [
        "Purchases and subscriptions are handled by the Apple App Store or Google Play. We never see your card details.",
      ],
    ],
  },
  {
    tr: [
      "Hizmet sağlayıcılar ve reklam",
      [
        "Bazı uygulamalar bilgileri Google, RevenueCat veya Supabase gibi hizmetlerle işler. Bu hizmetlerin sunucuları yurt dışında olabilir ve kendi gizlilik politikaları geçerlidir.",
        "Bilgilerinizi para karşılığı satmayız. Reklamlı uygulamalarda Google AdMob, reklam göstermek ve ölçmek için bilgi işler. Kişiselleştirilmiş reklamları cihazınızın gizlilik ayarlarından kapatabilirsiniz.",
      ],
    ],
    en: [
      "Service providers and ads",
      [
        "Some apps process information through services such as Google, RevenueCat or Supabase. Their servers may be in other countries and their own privacy policies apply.",
        "We do not sell your information for money. In apps with ads, Google AdMob processes information to show and measure ads. You can turn off personalized ads in your device’s privacy settings.",
      ],
    ],
  },
  {
    tr: [
      "Saklama ve silme",
      [
        "Cihazınızda tutulan bilgiler uygulamayı sildiğinizde silinir. Hesap bilgileri, hesabınızı silene kadar saklanır.",
        "Hesaplı uygulamalarda hesabınızı uygulamanın içinden silebilir veya silinmesini bizden e-postayla isteyebilirsiniz.",
      ],
    ],
    en: [
      "Retention and deletion",
      [
        "Information kept on your device is removed when you delete the app. Account information is kept until you delete your account.",
        "In apps with accounts, you can delete your account inside the app or ask us by email to delete it.",
      ],
    ],
  },
  {
    tr: [
      "Çocuklar",
      [
        "13 yaşından küçük çocuklardan bilerek kişisel bilgi toplamayız. Bir çocuğun bize bilgi verdiğini düşünüyorsanız bize yazın.",
      ],
    ],
    en: [
      "Children",
      [
        "We do not knowingly collect personal information from children under 13. If you believe a child has given us information, please write to us.",
      ],
    ],
  },
  {
    tr: [
      "Haklarınız",
      [
        "Bilgilerinize erişmeyi, düzeltilmesini, silinmesini ve işlenmesine itiraz etmeyi isteyebilirsiniz. Türkiye’de KVKK’nın 11. maddesi, Avrupa’da GDPR bu hakları tanır. Yaşadığınız yerdeki veri koruma kurumuna da başvurabilirsiniz.",
      ],
    ],
    en: [
      "Your rights",
      [
        "You can ask to access, correct or delete your information and object to its processing. Article 11 of the KVKK in Türkiye and the GDPR in Europe grant these rights. You can also contact the data protection authority where you live.",
      ],
    ],
  },
  {
    tr: [
      "Bu web sitesi",
      [
        "kahramanapp.com, ziyaret istatistikleri için Google Analytics kullanır ve dil seçiminizi bir çerezde saklar.",
      ],
    ],
    en: [
      "This website",
      [
        "kahramanapp.com uses Google Analytics for visit statistics and stores your language choice in a cookie.",
      ],
    ],
  },
  {
    tr: [
      "Değişiklikler",
      ["Bu politika değiştiğinde bu sayfayı ve üstteki güncelleme tarihini yenileriz."],
    ],
    en: ["Changes", ["When this policy changes, we update this page and the date at the top."]],
  },
];

function Bolum({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <section>
      <h2 style={{ fontSize: "1.5rem", fontWeight: 600, color: "#fff", marginBottom: "10px" }}>
        {baslik}
      </h2>
      {children}
    </section>
  );
}

export default function PrivacyContent() {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  return (
    <main className="marketing-container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '120px', paddingBottom: '60px', paddingLeft: '20px', paddingRight: '20px' }}>
      <div className="marketing-aura"></div>
      
      <div style={{ maxWidth: '900px', width: '100%', position: 'relative', zIndex: 10, background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(20px)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}>
        <Link href="/" style={{ color: '#00f0ff', textDecoration: 'none', marginBottom: '30px', display: 'inline-block' }}>
          &larr; {isTr ? "Ana Sayfaya Dön" : "Back to Home"}
        </Link>
        
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '30px' }}>
          {isTr ? "Gizlilik Politikası" : "Privacy Policy"}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', lineHeight: '1.7', color: 'rgba(255,255,255,0.8)' }}>
          <div>
            <p>{isTr ? "Son güncelleme: 27 Aralık 2026" : "Last updated: December 27, 2026"}</p>
            <p style={{ marginTop: "16px" }}>
              {isTr
                ? "Bu politika Kahramanapp’in bütün mobil uygulamaları ve bu web sitesi için geçerlidir. Önce ortak kurallar, ardından her uygulamanın kendi bilgileri yer alır. İkisi farklıysa uygulamanın kendi başlığı geçerlidir."
                : "This policy applies to all Kahramanapp mobile apps and this website. The common rules come first, followed by the details of each app. Where they differ, the app’s own section applies."}{" "}
              {isTr ? "İletişim:" : "Contact:"}{" "}
              <a href={`mailto:${destek}`} style={baglanti}>{destek}</a>
            </p>
          </div>

          <nav aria-label={isTr ? "Uygulamalar" : "Apps"}>
            <p style={{ color: "#fff", fontWeight: 600 }}>
              {isTr ? "Uygulamanızın bilgilerine gidin" : "Go to your app"}
            </p>
            <ul style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px", listStyle: "none", padding: 0, marginTop: "8px" }}>
              {uygulamalar.map((u) => (
                <li key={u.id}>
                  <a href={`#${u.id}`} style={{ ...baglanti, display: "inline-block", padding: "6px 0" }}>
                    {isTr ? u.tr.ad : u.en.ad}
                  </a>
                </li>
              ))}
              <li>
                <a href="#teknopark-proje" style={{ ...baglanti, display: "inline-block", padding: "6px 0" }}>
                  {isTr ? "Teknopark Proje" : "Teknopark Proje (in Turkish)"}
                </a>
              </li>
            </ul>
          </nav>

          {ortak.map((o) => {
            const [baslik, paragraflar] = isTr ? o.tr : o.en;
            return (
              <Bolum key={o.en[0]} baslik={baslik}>
                {paragraflar.map((p, i) => (
                  <p key={p} style={{ marginTop: i ? "12px" : 0 }}>{p}</p>
                ))}
              </Bolum>
            );
          })}

          {uygulamalar.map((u) => {
            const m = isTr ? u.tr : u.en;
            return (
              <section
                key={u.id}
                id={u.id}
                style={{ paddingTop: "28px", borderTop: "1px solid rgba(255,255,255,0.2)", scrollMarginTop: "110px" }}
              >
                <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#fff", lineHeight: 1.25 }}>{m.ad}</h2>
                <p style={{ marginTop: "8px" }}>{m.ozet}</p>
                <ul style={{ ...liste, marginTop: "16px" }}>
                  {m.bilgiler.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {m.hizmetler && (
                  <>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "#fff", marginTop: "20px" }}>
                      {isTr ? "Bilgi işleyen hizmetler" : "Services that process information"}
                    </h3>
                    <ul style={liste}>
                      {m.hizmetler.map(([ad, neden]) => (
                        <li key={ad}>{ad}: {neden}</li>
                      ))}
                    </ul>
                  </>
                )}
              </section>
            );
          })}

          <TeknoparkProjeGizlilik />
        </div>
      </div>
    </main>
  );
}
