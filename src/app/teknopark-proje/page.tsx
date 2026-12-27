import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "./teknopark-proje.module.css";

const baslik = "Teknopark Projesi Hazırlama Uygulaması | Teknopark Proje";
const aciklama =
  "İş fikrinizi anlatın, Ar-Ge yönünü ve proje kurgusunu ödeme yapmadan görün. Teknopark başvuru dosyanız PDF olarak hazırlansın. iPhone, iPad ve Android.";

export const metadata: Metadata = {
  title: baslik,
  description: aciklama,
  keywords: ["teknopark", "teknokent", "Ar-Ge projesi", "teknopark başvurusu", "iş fikri"],
  alternates: { canonical: "/teknopark-proje" },
  openGraph: {
    title: baslik,
    description: aciklama,
    url: "/teknopark-proje",
    locale: "tr_TR",
    type: "website",
    images: [{ url: "/teknopark-proje/paylasim.jpg", width: 1200, height: 630 }],
  },
};

// Örnek fikrin bugünkü ve seçilen yönle puanları (5 üzerinden)
const olcutler = [
  { ad: "Yenilik", bugun: 2, yonle: 5 },
  { ad: "Teknik zorluk", bugun: 2, yonle: 4 },
  { ad: "Pazar ihtiyacı", bugun: 5, yonle: 5 },
  { ad: "Satılabilirlik", bugun: 4, yonle: 5 },
  { ad: "Yapılabilirlik", bugun: 4, yonle: 4 },
];

const nokta = (sira: number, puan: number) => {
  const aci = (sira * 2 * Math.PI) / 5 - Math.PI / 2;
  const r = puan * 20;
  return `${(Math.cos(aci) * r).toFixed(1)},${(Math.sin(aci) * r).toFixed(1)}`;
};
const cokgen = (puanlar: number[]) => puanlar.map((p, i) => nokta(i, p)).join(" ");

const asamalar = [
  { ad: "Görüntü toplama", ilk: 1, son: 3 },
  { ad: "Hata bulma modeli", ilk: 2, son: 7 },
  { ad: "Kamera ve cihaz", ilk: 6, son: 9 },
  { ad: "Fabrika denemesi", ilk: 9, son: 12 },
];

const sorular: [string, string][] = [
  [
    "Ücretli mi?",
    "Hesap açmak, soruları cevaplamak, fikir analizi ve proje taslağı ücretsizdir. Başvuru dosyası için proje başına tek ödeme yapılır. Abonelik ve reklam yoktur.",
  ],
  [
    "Kabul garantisi verir mi?",
    "Hayır. Kararı teknoparkın değerlendirme komisyonu verir.",
  ],
  [
    "Başvuruyu uygulama mı yapıyor?",
    "Hayır. Uygulama dosyanızı hazırlar, başvuruyu seçtiğiniz teknoparka siz yaparsınız.",
  ],
  [
    "Şirketim yok, kullanabilir miyim?",
    "Evet. Fikri olan ama şirketini henüz kurmamış kişiler de dosya hazırlayabilir.",
  ],
  [
    "Bilgilerim yapay zekâya gidiyor mu?",
    "İzin verirseniz fikriniz ve cevaplarınız projenizi hazırlamak için yapay zekâ hizmetine gönderilir. Firma adınız ve iletişim bilgileriniz gönderilmez. Konuşmanız cihazınızda yazıya çevrilir, ses kaydınız gönderilmez.",
  ],
];

function Yaprak({
  sekme,
  sira,
  baslik,
  metin,
  koyu = false,
  children,
}: {
  sekme: string;
  sira: number;
  baslik: string;
  metin: string;
  koyu?: boolean;
  children: ReactNode;
}) {
  return (
    <li className={`${s.yaprak} ${koyu ? s.koyu : ""}`} data-sira={sira}>
      <span className={s.sekme}>
        {sira}. {sekme}
      </span>
      <div className={s.kagit}>
        <div>
          <h3>{baslik}</h3>
          <p>{metin}</p>
        </div>
        <div className={s.ornek}>{children}</div>
      </div>
    </li>
  );
}

export default function TeknoparkProje() {
  return (
    <main>
      <section className={s.giris}>
        <div className={s.girisYazi}>
          <h1>
            İş fikrinden <mark>teknopark</mark> dosyasına
          </h1>
          <p>
            Teknopark Proje; fikrinizi Ar-Ge yönü, iş planı, takvimi ve bütçesi olan bir başvuru
            dosyasına dönüştüren Türkçe mobil uygulamadır.
          </p>
          <p className={s.durum}>Yakında App Store ve Google Play’de</p>
        </div>
        <Image
          className={s.kapak}
          src="/teknopark-proje/kapak.webp"
          alt="Uygulamanın Ar-Ge yönü ekranı ve hazırlanan proje başvuru raporu"
          width={1600}
          height={1200}
          sizes="(max-width: 900px) 100vw, 60vw"
          loading="eager"
          fetchPriority="high"
        />
      </section>

      <section className={s.bolum}>
        <h2>Bir fikir nasıl dosya olur?</h2>
        <p className={s.altBaslik}>
          Örnek fikir: kumaş hatasını üretim anında bulan akıllı kamera. İlk dört adım ücretsizdir.
        </p>
        <ol className={s.dosya}>
          <Yaprak
            sira={1}
            sekme="Fikir"
            baslik="Fikrinizi anlatın"
            metin="Her ekranda tek soru vardır. Hazır cevaplardan birine dokunur, yazar veya konuşursunuz."
          >
            <p className={s.soru}>Nasıl bir ürün yapacaksınız?</p>
            <p className={s.cevap}>
              “Dokuma tezgâhında kumaştaki hatayı kamerayla anında bulan ve tezgâhı durduran bir
              sistem”
            </p>
          </Yaprak>
          <Yaprak
            sira={2}
            sekme="Analiz"
            koyu
            baslik="Beş ölçütte görün"
            metin="Fikrinizin güçlü yanlarını ve eksiklerini yenilik, teknik zorluk, pazar ihtiyacı, satılabilirlik ve yapılabilirlik üzerinden görürsünüz."
          >
            <figure className={s.grafik}>
              <svg viewBox="-110 -110 220 205" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((h) => (
                  <polygon key={h} points={cokgen([h, h, h, h, h])} className={s.halka} />
                ))}
                <polygon points={cokgen(olcutler.map((o) => o.yonle))} className={s.yonle} />
                <polygon points={cokgen(olcutler.map((o) => o.bugun))} className={s.bugun} />
              </svg>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Ölçüt</th>
                    <th scope="col">
                      <i className={s.bugunIsareti} />
                      Bugün
                    </th>
                    <th scope="col">
                      <i className={s.yonleIsareti} />
                      Yeni yönle
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {olcutler.map((o) => (
                    <tr key={o.ad}>
                      <th scope="row">{o.ad}</th>
                      <td>{o.bugun}</td>
                      <td>{o.yonle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>
          </Yaprak>
          <Yaprak
            sira={3}
            sekme="Yön"
            baslik="Ar-Ge yönünüzü seçin"
            metin="Fikrinizin dönüşebileceği üç yönü karşılaştırır veya kendi yönünüzü yazarsınız."
          >
            <ul className={s.yonler}>
              <li className={s.secili}>
                <strong>Yeni desen</strong> Daha önce görmediği kumaş deseninde de hatayı bulur.
              </li>
              <li>
                <strong>Erken uyarı</strong> Hata oluşmadan önce tezgâhtaki değişimi haber verir.
              </li>
              <li>
                <strong>Küçük cihaz</strong> Görüntüyü tezgâhın üstündeki küçük cihazda işler.
              </li>
            </ul>
          </Yaprak>
          <Yaprak
            sira={4}
            sekme="Kurgu"
            baslik="Kurguyu ödemeden önce inceleyin"
            metin="Projenizin taslağını, yol haritasını ve cevaplayacağı teknik soruları görürsünüz."
          >
            <ul className={s.takvim} aria-label="Örnek 12 aylık yol haritası">
              {asamalar.map((a) => (
                <li key={a.ad}>
                  <span>{a.ad}</span>
                  <span>
                    {a.ilk}–{a.son}. ay
                  </span>
                  <i
                    style={{
                      marginLeft: `${((a.ilk - 1) / 12) * 100}%`,
                      width: `${((a.son - a.ilk + 1) / 12) * 100}%`,
                    }}
                  />
                </li>
              ))}
            </ul>
          </Yaprak>
          <Yaprak
            sira={5}
            sekme="Dosya"
            baslik="Dosyanızı PDF olarak alın"
            metin="Kurguyu siz onaylarsınız, sonra yazım başlar. Yazımdan önce 2 tur değişiklik, teslimden sonraki 30 gün içinde 1 revize isteyebilirsiniz."
          >
            <ul className={s.icindekiler}>
              <li>Proje konusu, Ar-Ge niteliği ve yenilikçi yönü</li>
              <li>Ticarileşme potansiyeli, hedefler ve sonuçlar</li>
              <li>İş planı, iş paketleri ve takvim</li>
              <li>Personel ve bütçe</li>
              <li>Kaynaklı rakip, pazar ve yayın araştırması</li>
              <li>Ayrı dosyada komisyonun sorabileceği 10 soru ve cevabı</li>
            </ul>
          </Yaprak>
        </ol>
      </section>

      <div className={s.acikZemin}>
        <section className={`${s.bolum} ${s.yazi}`}>
          <h2>Teknopark projesi neye göre değerlendirilir?</h2>
          <p>
            Başvuruyu en az üç kişilik bir proje değerlendirme komisyonu inceler. Uygulama
            Yönetmeliği’nin{" "}
            <a href="https://orgtr.org/teknoloji-gelistirme-bolgeleri-uygulama-yonetmeligi/">
              14. maddesine göre
            </a>{" "}
            komisyon projenin yenilikçi olup olmadığına, bilinen tekniği aşıp aşmadığına,
            ticarileşme, ithal ikamesi veya ihracat potansiyeline ve süresine bakar. Kuluçka
            girişimlerinin projelerinde komisyon daha az kişiden oluşabilir.
          </p>

          <h2>Bir iş fikri teknopark projesine nasıl dönüşür?</h2>
          <ol>
            <li>Ürünün hangi sorunu, kimin için çözdüğünü yazın.</li>
            <li>Bugünkü çözümlerin neyi yapamadığını bulun.</li>
            <li>
              Cevabı baştan bilinmeyen teknik soruyu belirleyin. Projenin Ar-Ge yanını bu soru
              taşır.
            </li>
            <li>Soruyu cevaplayacak denemeleri iş paketlerine ve takvime bölün.</li>
            <li>Ekibi ve bütçeyi bu iş paketlerine göre hesaplayın.</li>
          </ol>

          <h2>Sık sorulanlar</h2>
          <dl>
            {sorular.map(([soru, cevap]) => (
              <div key={soru}>
                <dt>{soru}</dt>
                <dd>{cevap}</dd>
              </div>
            ))}
          </dl>
          <p>
            Yapay zekâ hata yapabilir; dosyanızı göndermeden önce okuyup kontrol edin. Başka bir
            sorunuz varsa <Link href="/teknopark-proje/destek">destek sayfasına</Link> bakın.
          </p>
        </section>
      </div>
    </main>
  );
}
