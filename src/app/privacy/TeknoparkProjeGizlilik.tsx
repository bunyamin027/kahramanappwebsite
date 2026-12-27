import Link from "next/link";
import type { ReactNode } from "react";

// Avukat onaylı metin. Uygulama ve mağazalar /privacy adresini açar; metin yalnızca Türkçedir.
const destek = "kahramandev01@gmail.com";

const hizmetler = [
  ["Anthropic (Claude)", "Fikir analizi ve proje yazımı"],
  ["Google Analytics", "İzin verirseniz kullanım istatistikleri"],
  ["RevenueCat", "Satın almanın doğrulanması"],
  ["Apple App Store, Google Play", "Ödeme"],
  ["Render (sunucu, Almanya), Neon (veri tabanı)", "Bilgilerin saklanması"],
];

function Bolum({ baslik, children }: { baslik: string; children: ReactNode }) {
  return (
    <section>
      <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "#fff", marginBottom: "8px" }}>
        {baslik}
      </h3>
      {children}
    </section>
  );
}

export default function TeknoparkProjeGizlilik() {
  const baglanti = { color: "#00f0ff" };
  const hucre = {
    padding: "10px 12px 10px 0",
    borderBottom: "1px solid rgba(255,255,255,0.15)",
    textAlign: "left" as const,
    verticalAlign: "top" as const,
  };
  return (
    <section
      id="teknopark-proje"
      lang="tr"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        marginTop: "24px",
        paddingTop: "40px",
        borderTop: "1px solid rgba(255,255,255,0.2)",
        scrollMarginTop: "110px",
      }}
    >
      <div>
        <h2 style={{ fontSize: "1.8rem", fontWeight: 700, color: "#fff", lineHeight: 1.25 }}>
          Teknopark Proje gizlilik politikası
        </h2>
        <p style={{ marginTop: "8px" }}>Son güncelleme: 27 Aralık 2026</p>
        <p style={{ marginTop: "16px" }}>
          Teknopark Proje, iş fikrinizden teknopark başvuru projesi hazırlamanıza yardım eden bir
          mobil uygulamadır. Veri sorumlusu: [VERİ SORUMLUSU]. İletişim:{" "}
          <a href={`mailto:${destek}`} style={baglanti}>
            {destek}
          </a>
        </p>
      </div>

      <Bolum baslik="Topladığımız bilgiler">
        <ul
          style={{
            listStyleType: "disc",
            paddingLeft: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <li>
            Hesap: Apple veya Google ile girişte alınan hesap kimliği ve e-posta adresiniz ile
            verdiğiniz izinlerin kaydı.
          </li>
          <li>Proje: iş fikriniz, form cevaplarınız, kararlarınız ve hazırlanan belgeler.</li>
          <li>
            Firma: ticaret unvanı veya girişimcinin adı, yetkilinin adı, telefon, e-posta, vergi
            dairesi ve numarası, ticaret sicil numarası, varsa iş ortağının adı.
          </li>
          <li>
            Personel: görev, eğitim durumu ve çalışma süresi. Çalışanlarınızın adını sormayız.
          </li>
          <li>
            Satın alma: mağazanın işlem numarası ve satın alma durumu. Kart bilgilerinizi görmeyiz.
          </li>
          <li>Güvenlik: giriş kodu isteklerini sınırlamak için IP adresinizin özeti.</li>
          <li>
            Kullanım istatistikleri: yalnızca izin verirseniz, açtığınız ekranlar ve tamamladığınız
            adımlar ile Google Analytics’in topladığı cihaz ve uygulama bilgileri.
          </li>
        </ul>
      </Bolum>

      <Bolum baslik="Ses">
        <p>
          Konuşmanız telefonunuzda yazıya çevrilir. Ses kaydınız bize veya başka bir hizmete
          gönderilmez.
        </p>
      </Bolum>

      <Bolum baslik="Yapay zekâ">
        <p>
          İzin verirseniz fikriniz, form cevaplarınız ve kararlarınız, projenizi hazırlamak için
          yurt dışındaki Anthropic hizmetine (Claude) gönderilir. Firma, yetkili ve iş ortağı adı
          ile iletişim, vergi ve sicil bilgileri gönderilmez. Bu bilgiler yazdığınız metinlerde
          geçerse uygulama göndermeden önce gizler. İzninizi Ayarlar ekranından geri alabilirsiniz.
          Anthropic verileri en fazla 30 gün saklar; kullanım kurallarına aykırı olduğu belirlenen
          içeriği 2 yıla kadar, yasa gerektirirse daha uzun saklayabilir.
        </p>
      </Bolum>

      <Bolum baslik="Bilgilerinizi paylaştığımız hizmetler">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th scope="col" style={{ ...hucre, color: "#fff" }}>
                Hizmet
              </th>
              <th scope="col" style={{ ...hucre, color: "#fff" }}>
                Ne için
              </th>
            </tr>
          </thead>
          <tbody>
            {hizmetler.map(([ad, neden]) => (
              <tr key={ad}>
                <td style={hucre}>{ad}</td>
                <td style={hucre}>{neden}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ marginTop: "12px" }}>
          Bilgilerinizi satmayız. Uygulamada reklam yoktur ve reklam kimliği toplanmaz.
        </p>
      </Bolum>

      <Bolum baslik="Saklama ve silme">
        <p>
          Bilgileriniz hesabınız açık kaldıkça saklanır. Ayarlar ekranındaki “Hesabımı sil” düğmesi
          hesabınızı, projelerinizi ve firma bilgilerinizi kalıcı olarak siler. Uygulamaya
          erişemiyorsanız{" "}
          <Link href="/hesap-silme" style={baglanti}>
            kahramanapp.com/hesap-silme
          </Link>{" "}
          sayfasındaki adımları izleyebilirsiniz. Satın alma kaydı adınız olmadan [SÜRE] saklanır.
        </p>
      </Bolum>

      <Bolum baslik="Haklarınız">
        <p>
          KVKK’nın 11. maddesine göre bilgilerinize erişmeyi, düzeltilmesini, silinmesini ve
          işlenmesine itiraz etmeyi isteyebilirsiniz. Başvurunuzu{" "}
          <a href={`mailto:${destek}`} style={baglanti}>
            {destek}
          </a>{" "}
          adresine gönderin.
        </p>
      </Bolum>
    </section>
  );
}
