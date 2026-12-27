import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "../teknopark-proje.module.css";

// App Store'daki "Support URL" bu sayfayı gösterir; iletişim adresi her zaman burada kalmalıdır.
// Düğme adları uygulamadakiyle aynı olmalıdır.
export const metadata: Metadata = {
  title: "Destek | Teknopark Proje",
  description:
    "Teknopark Proje uygulamasında giriş, sesle cevaplama, ödeme, revize ve hesap silme için yardım ve iletişim.",
  alternates: { canonical: "/teknopark-proje/destek" },
  openGraph: {
    title: "Destek | Teknopark Proje",
    description: "Teknopark Proje uygulaması için yardım ve iletişim.",
    url: "/teknopark-proje/destek",
    locale: "tr_TR",
    type: "website",
    images: [{ url: "/teknopark-proje/paylasim.jpg", width: 1200, height: 630 }],
  },
};

const destek = "kahramandev01@gmail.com";
const ileti = `mailto:${destek}?subject=${encodeURIComponent("Teknopark Proje destek")}`;

const konular: { baslik: string; sorular: [string, ReactNode][] }[] = [
  {
    baslik: "Ödeme ve proje hakkı",
    sorular: [
      [
        "Ödeme yaptım, proje hakkım görünmüyor",
        <>
          Hakkın eklenmesi birkaç dakika sürebilir; yeniden ödeme yapmayın. Görünmezse ödemeyi
          yaptığınız hesapla giriş yapıp Ayarlar’da “Satın Almaları Geri Yükle” düğmesine dokunun.
          Yine olmazsa bize yazın.
        </>,
      ],
      [
        "Nasıl iade isterim?",
        <>
          Ödemeyi App Store veya Google Play alır, iade isteği de oradan yapılır: iPhone ve iPad
          için <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, Android için{" "}
          <a href="https://support.google.com/googleplay/answer/2479637?hl=tr">
            Google Play iade sayfası
          </a>
          .
        </>,
      ],
      [
        "Hazırlanan dosyayı değiştirebilir miyim?",
        "Yazım başlamadan önce kurguda 2 tur değişiklik isteyebilirsiniz. Teslimden sonraki 30 gün içinde 1 revize hakkınız vardır; projenizi açıp “Değişiklik iste” düğmesine dokunun.",
      ],
    ],
  },
  {
    baslik: "Uygulamayı kullanma",
    sorular: [
      [
        "Mikrofon çalışmıyor",
        "Telefonun ayarlarından Teknopark Proje için mikrofon ve konuşma tanıma iznini açın. Konuşmanız yalnızca cihazınızda yazıya çevrilir. Cihazınız Türkçeyi kendi içinde yazıya çeviremiyorsa mikrofon açılmaz; yazarak devam edebilirsiniz.",
      ],
      [
        "Bugünkü değerlendirme hakkım doldu",
        "Fikir değerlendirmesi günlük bir sınırla ücretsizdir. Ertesi gün yeniden deneyebilirsiniz.",
      ],
      [
        "Projem hazırlanırken uygulamadan çıkabilir miyim?",
        "Evet. Hazırlama siz çıksanız da sürer. Uygulamayı yeniden açınca projenizi ana ekrandaki listede bulursunuz.",
      ],
    ],
  },
  {
    baslik: "Hesap ve gizlilik",
    sorular: [
      [
        "Projelerim görünmüyor",
        "İlk girişte Apple’ı mı Google’ı mı seçtiyseniz onunla girin. Farklı bir yolla girmek ayrı bir hesap açabilir.",
      ],
      [
        "Yapay zekâ iznimi nasıl geri alırım?",
        "Ayarlar’da “Yapay zekâ iznini geri al” düğmesine dokunun. Yeni bir izin verene kadar yazdıklarınız yapay zekâya gönderilmez ve projelerinizle devam edemezsiniz.",
      ],
      [
        "Hesabımı nasıl silerim?",
        <>
          Ayarlar’da “Hesabımı sil” düğmesine dokunun. Uygulamaya giremiyorsanız{" "}
          <Link href="/hesap-silme">hesap silme sayfasındaki</Link> adımları izleyin.
        </>,
      ],
    ],
  },
];

export default function Destek() {
  return (
    <main>
      <section className={s.destekGiris}>
        <h1>Nasıl yardımcı olalım?</h1>
        <p>
          Sorunuzun cevabı aşağıda yoksa bize yazın. Telefonunuzun modelini ve gördüğünüz iletiyi
          eklerseniz daha hızlı çözeriz.
        </p>
        <a className={s.dugme} href={ileti}>
          E-posta gönder
        </a>
        <p className={s.adres}>
          <a href={ileti}>{destek}</a>
        </p>
      </section>
      <div className={s.acikZemin}>
        <div className={`${s.bolum} ${s.yazi}`}>
          {konular.map((k) => (
            <section key={k.baslik}>
              <h2>{k.baslik}</h2>
              <dl>
                {k.sorular.map(([soru, cevap]) => (
                  <div key={soru}>
                    <dt>{soru}</dt>
                    <dd>{cevap}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
